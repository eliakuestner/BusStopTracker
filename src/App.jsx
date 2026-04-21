import React, { useCallback, useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { BusFront, Activity, Info, RefreshCw, Trash2 } from 'lucide-react';
import { fetchBusStopDots, fetchDachBusStops, testDataApiConnection } from './api/busStopsApi';

const CONFIG = {
  DEFAULT_BOUNDS: [[45.7, 5.8], [55.1, 15.3]],
};

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

const SQUARE_SIZE_METERS = 3000;
const BUCKET_DEGREES = 0.1;
const HEATMAP_VIEW_PADDING = 0.12;
const STOP_DOT_BUCKET_DEGREES = 0.05;
const EARTH_RADIUS_METERS = 6378137;
const STOP_DOTS_FADE_START_ZOOM = 8;
const STOP_DOTS_FADE_FULL_ZOOM = 10;

const getStopDotsFade = (zoom) => clamp(
  (zoom - STOP_DOTS_FADE_START_ZOOM) / (STOP_DOTS_FADE_FULL_ZOOM - STOP_DOTS_FADE_START_ZOOM),
  0,
  1,
);

const getStopDotDisplayLimit = (zoom) => {
  if (zoom >= 13) {
    return Number.POSITIVE_INFINITY;
  }

  if (zoom >= 11) {
    return 8000;
  }

  if (zoom >= 9) {
    return 3000;
  }

  if (zoom >= 7) {
    return 1200;
  }

  return 450;
};

const getStopDotGroupScale = (zoom) => {
  if (zoom <= 6) {
    return 18;
  }

  if (zoom <= 7) {
    return 14;
  }

  if (zoom <= 8) {
    return 10;
  }

  if (zoom <= 9) {
    return 6;
  }

  if (zoom <= 10) {
    return 3;
  }

  return 1;
};

const getHeatmapGroupScale = (zoom) => {
  if (zoom <= 6) {
    return 8;
  }

  if (zoom <= 7) {
    return 6;
  }

  if (zoom <= 8) {
    return 4;
  }

  if (zoom <= 9) {
    return 3;
  }

  if (zoom <= 10) {
    return 2;
  }

  return 1;
};

const projectToWebMercator = (lat, lng) => {
  const x = EARTH_RADIUS_METERS * (lng * Math.PI / 180);
  const y = EARTH_RADIUS_METERS * Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI / 360)));
  return { x, y };
};

const unprojectFromWebMercator = (x, y) => {
  const lng = (x / EARTH_RADIUS_METERS) * (180 / Math.PI);
  const lat = (2 * Math.atan(Math.exp(y / EARTH_RADIUS_METERS)) - Math.PI / 2) * (180 / Math.PI);
  return { lat, lng };
};

const getSquareColor = (ratio) => {
  const clamped = clamp(ratio, 0, 1);
  const hue = 5 + clamped * 75;
  return `hsl(${hue} 88% 50%)`;
};

const escapeHtml = (value) => String(value || '')
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;')
  .replace(/'/g, '&#39;');

const App = () => {
  const [heatSummary, setHeatSummary] = useState({ points: [], peakCount: 0, totalStops: 0, clusterCount: 0 });
  const [connectionStatus, setConnectionStatus] = useState('IDLE');
  const [dataSource, setDataSource] = useState('local-fallback');
  const [sourceError, setSourceError] = useState('');
  const [keyTestMessage, setKeyTestMessage] = useState('');
  const [isTestingKey, setIsTestingKey] = useState(false);
  const [showHeatmap, setShowHeatmap] = useState(true);
  const [stopDotsMeta, setStopDotsMeta] = useState({ totalInView: 0, sampledCount: 0 });
  const [allStopDots, setAllStopDots] = useState([]);

  const mapContainer = useRef(null);
  const mapInstance = useRef(null);
  const heatCanvas = useRef(null);
  const stopDotsLayerRef = useRef(null);
  const stopDotsPaneRef = useRef(null);
  const hasAutoLoaded = useRef(false);
  const activeRequestId = useRef(0);
  const drawSquaresRef = useRef(() => {});
  const drawRafRef = useRef(null);
  const pointsByBucketRef = useRef(new Map());
  const stopDotsByBucketRef = useRef(new Map());
  const stopDotsRequestId = useRef(0);
  const allStopDotsLoadedRef = useRef(false);
  const showHeatmapRef = useRef(true);

  useEffect(() => {
    showHeatmapRef.current = showHeatmap;
  }, [showHeatmap]);

  const getHeatmapCellAt = useCallback((lat, lng) => {
    const bucketMap = pointsByBucketRef.current;
    const latBucket = Math.floor(lat / BUCKET_DEGREES);
    const lngBucket = Math.floor(lng / BUCKET_DEGREES);

    // Search neighboring buckets to robustly catch edge clicks.
    for (let latOffset = -1; latOffset <= 1; latOffset += 1) {
      for (let lngOffset = -1; lngOffset <= 1; lngOffset += 1) {
        const key = `${latBucket + latOffset}:${lngBucket + lngOffset}`;
        const cells = bucketMap.get(key);

        if (!cells?.length) {
          continue;
        }

        const match = cells.find((cell) => {
          const north = Math.max(cell.northWestLat, cell.southEastLat);
          const south = Math.min(cell.northWestLat, cell.southEastLat);
          const east = Math.max(cell.northWestLng, cell.southEastLng);
          const west = Math.min(cell.northWestLng, cell.southEastLng);

          return lat >= south && lat <= north && lng >= west && lng <= east;
        });

        if (match) {
          return match;
        }
      }
    }

    return null;
  }, []);

  const handleHeatmapSquareClick = useCallback((event) => {
    const map = mapInstance.current;

    if (!map || !showHeatmapRef.current) {
      return;
    }

    const { lat, lng } = event.latlng;
    const cell = getHeatmapCellAt(lat, lng);

    if (!cell) {
      map.closePopup();
      return;
    }

    const countLabel = `${cell.count} bus stop${cell.count === 1 ? '' : 's'}`;
    L.popup({ closeButton: true, autoPan: true })
      .setLatLng(event.latlng)
      .setContent(`<div><strong>${countLabel}</strong><br/>inside this 3km × 3km square</div>`)
      .openOn(map);
  }, [getHeatmapCellAt]);

  const resizeCanvas = useCallback(() => {
    const map = mapInstance.current;
    const canvas = heatCanvas.current;

    if (!map || !canvas) {
      return;
    }

    const size = map.getSize();
    const zoom = map.getZoom();
    const devicePixelRatio = window.devicePixelRatio || 1;
    // Lower canvas resolution when zoomed out to reduce redraw cost.
    const pixelRatio = zoom <= 7
      ? 1
      : zoom <= 9
        ? Math.min(devicePixelRatio, 1.5)
        : devicePixelRatio;

    canvas.width = Math.max(1, Math.round(size.x * pixelRatio));
    canvas.height = Math.max(1, Math.round(size.y * pixelRatio));
    canvas.style.width = `${size.x}px`;
    canvas.style.height = `${size.y}px`;

    const context = canvas.getContext('2d');
    if (context) {
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    }

    const topLeft = map.containerPointToLayerPoint([0, 0]);
    L.DomUtil.setPosition(canvas, topLeft);
  }, []);

  const drawSquares = useCallback(() => {
    const map = mapInstance.current;
    const canvas = heatCanvas.current;

    if (!map || !canvas) {
      return;
    }

    const context = canvas.getContext('2d');
    if (!context) {
      return;
    }

    resizeCanvas();

    const width = map.getSize().x;
    const height = map.getSize().y;
    context.clearRect(0, 0, width, height);

    if (!showHeatmap) {
      return;
    }

    if (!heatSummary.points.length) {
      return;
    }

    const paddedBounds = map.getBounds().pad(HEATMAP_VIEW_PADDING);
    const south = paddedBounds.getSouth();
    const north = paddedBounds.getNorth();
    const west = paddedBounds.getWest();
    const east = paddedBounds.getEast();

    const minLatBucket = Math.floor(south / BUCKET_DEGREES);
    const maxLatBucket = Math.floor(north / BUCKET_DEGREES);
    const minLngBucket = Math.floor(west / BUCKET_DEGREES);
    const maxLngBucket = Math.floor(east / BUCKET_DEGREES);

    const visibleCells = [];
    const bucketMap = pointsByBucketRef.current;

    for (let latBucket = minLatBucket; latBucket <= maxLatBucket; latBucket += 1) {
      for (let lngBucket = minLngBucket; lngBucket <= maxLngBucket; lngBucket += 1) {
        const bucketCells = bucketMap.get(`${latBucket}:${lngBucket}`);
        if (bucketCells?.length) {
          visibleCells.push(...bucketCells);
        }
      }
    }

    const zoom = map.getZoom();
    const groupScale = getHeatmapGroupScale(zoom);
    const peak = Math.max(heatSummary.peakCount || 1, 1);
    const origin = map.containerPointToLayerPoint([0, 0]);

    const groupedCells = new Map();

    visibleCells.forEach((cell) => {
      if (cell.lat < south || cell.lat > north || cell.lng < west || cell.lng > east) {
        return;
      }

      const projected = projectToWebMercator(cell.lat, cell.lng);
      const xIndex = Math.floor(projected.x / SQUARE_SIZE_METERS);
      const yIndex = Math.floor(projected.y / SQUARE_SIZE_METERS);

      const groupX = Math.floor(xIndex / groupScale);
      const groupY = Math.floor(yIndex / groupScale);
      const key = `${groupX}:${groupY}`;

      if (!groupedCells.has(key)) {
        groupedCells.set(key, {
          sumCount: 0,
          cellCount: 0,
          minX0: Infinity,
          maxX1: -Infinity,
          minY0: Infinity,
          maxY1: -Infinity,
        });
      }

      const group = groupedCells.get(key);
      const x0 = xIndex * SQUARE_SIZE_METERS;
      const x1 = (xIndex + 1) * SQUARE_SIZE_METERS;
      const y0 = yIndex * SQUARE_SIZE_METERS;
      const y1 = (yIndex + 1) * SQUARE_SIZE_METERS;

      group.sumCount += cell.count;
      group.cellCount += 1;
      group.minX0 = Math.min(group.minX0, x0);
      group.maxX1 = Math.max(group.maxX1, x1);
      group.minY0 = Math.min(group.minY0, y0);
      group.maxY1 = Math.max(group.maxY1, y1);
    });

    groupedCells.forEach((group) => {
      const averageCount = group.cellCount > 0 ? group.sumCount / group.cellCount : 0;
      const northWestLatLng = unprojectFromWebMercator(group.minX0, group.maxY1);
      const southEastLatLng = unprojectFromWebMercator(group.maxX1, group.minY0);

      const northWest = map.latLngToLayerPoint([northWestLatLng.lat, northWestLatLng.lng]);
      const southEast = map.latLngToLayerPoint([southEastLatLng.lat, southEastLatLng.lng]);

      const x = Math.min(northWest.x, southEast.x) - origin.x;
      const y = Math.min(northWest.y, southEast.y) - origin.y;
      const squareWidth = Math.max(1, Math.abs(southEast.x - northWest.x));
      const squareHeight = Math.max(1, Math.abs(southEast.y - northWest.y));

      const ratio = Math.log(averageCount + 1) / Math.log(peak + 1);
      context.fillStyle = getSquareColor(ratio);
      context.globalAlpha = 0.4 + ratio * 0.55;
      context.fillRect(x, y, squareWidth, squareHeight);
    });

    context.globalAlpha = 1;
  }, [heatSummary, resizeCanvas, showHeatmap]);

  const updateStopDotsPaneOpacity = useCallback(() => {
    const map = mapInstance.current;
    const pane = stopDotsPaneRef.current;

    if (!map || !pane) {
      return;
    }

    pane.style.opacity = String(getStopDotsFade(map.getZoom()));
  }, []);

  useEffect(() => {
    drawSquaresRef.current = drawSquares;
  }, [drawSquares]);

  const scheduleDraw = useCallback(() => {
    if (drawRafRef.current !== null) {
      cancelAnimationFrame(drawRafRef.current);
    }

    drawRafRef.current = requestAnimationFrame(() => {
      drawRafRef.current = null;
      drawSquaresRef.current();
    });
  }, []);

  useEffect(() => {
    const bucketMap = new Map();

    heatSummary.points.forEach((cell) => {
      const latBucket = Math.floor(cell.lat / BUCKET_DEGREES);
      const lngBucket = Math.floor(cell.lng / BUCKET_DEGREES);
      const key = `${latBucket}:${lngBucket}`;

      if (!bucketMap.has(key)) {
        bucketMap.set(key, []);
      }

      bucketMap.get(key).push(cell);
    });

    pointsByBucketRef.current = bucketMap;
  }, [heatSummary.points]);

  useEffect(() => {
    const bucketMap = new Map();

    allStopDots.forEach((dot) => {
      const latBucket = Math.floor(dot.lat / STOP_DOT_BUCKET_DEGREES);
      const lngBucket = Math.floor(dot.lng / STOP_DOT_BUCKET_DEGREES);
      const key = `${latBucket}:${lngBucket}`;

      if (!bucketMap.has(key)) {
        bucketMap.set(key, []);
      }

      bucketMap.get(key).push(dot);
    });

    stopDotsByBucketRef.current = bucketMap;
  }, [allStopDots]);

  const updateHeatmap = useCallback(async () => {
    const requestId = activeRequestId.current + 1;
    activeRequestId.current = requestId;

    setConnectionStatus('LOADING');

    try {
      const result = await fetchDachBusStops();
      if (activeRequestId.current !== requestId) {
        return;
      }

      setHeatSummary(result.summary || { points: [], peakCount: 0, totalStops: 0, clusterCount: 0 });
      setDataSource(result.source);
      setSourceError(result.error || '');
      setConnectionStatus('READY');
    } catch (error) {
      if (activeRequestId.current !== requestId) {
        return;
      }

      setSourceError(error instanceof Error ? error.message : 'Loading failed.');
      setConnectionStatus('ERROR');
    }
  }, []);

  const loadAllStopDots = useCallback(async () => {
    try {
      const result = await fetchBusStopDots({
        south: -90,
        west: -180,
        north: 90,
        east: 180,
        maxPoints: 0,
      });

      setAllStopDots(result.points || []);
      allStopDotsLoadedRef.current = true;
    } catch (error) {
      console.warn('Failed to load all stop dots:', error);
      setAllStopDots([]);
      allStopDotsLoadedRef.current = true;
    }
  }, []);

  const updateStopDots = useCallback(() => {
    const map = mapInstance.current;

    if (!map || !stopDotsLayerRef.current) {
      return;
    }

    const fade = getStopDotsFade(map.getZoom());
    if (fade <= 0) {
      stopDotsLayerRef.current.clearLayers();
      setStopDotsMeta({ totalInView: 0, sampledCount: 0 });
      return;
    }

    if (!allStopDotsLoadedRef.current || allStopDots.length === 0) {
      stopDotsLayerRef.current.clearLayers();
      setStopDotsMeta({ totalInView: 0, sampledCount: 0 });
      return;
    }

    const bounds = map.getBounds();
    const south = bounds.getSouth();
    const north = bounds.getNorth();
    const west = bounds.getWest();
    const east = bounds.getEast();
    const maxPoints = getStopDotDisplayLimit(map.getZoom());
    const groupScale = getStopDotGroupScale(map.getZoom());

    const minLatBucket = Math.floor(south / STOP_DOT_BUCKET_DEGREES);
    const maxLatBucket = Math.floor(north / STOP_DOT_BUCKET_DEGREES);
    const minLngBucket = Math.floor(west / STOP_DOT_BUCKET_DEGREES);
    const maxLngBucket = Math.floor(east / STOP_DOT_BUCKET_DEGREES);

    const candidates = [];
    const bucketMap = stopDotsByBucketRef.current;

    for (let latBucket = minLatBucket; latBucket <= maxLatBucket; latBucket += 1) {
      for (let lngBucket = minLngBucket; lngBucket <= maxLngBucket; lngBucket += 1) {
        const bucketDots = bucketMap.get(`${latBucket}:${lngBucket}`);
        if (bucketDots?.length) {
          candidates.push(...bucketDots);
        }
      }
    }

    const visibleDots = candidates.filter(
      (dot) => dot.lat >= south && dot.lat <= north && dot.lng >= west && dot.lng <= east,
    );

    let groupedDots = visibleDots;

    if (groupScale > 1) {
      const groups = new Map();

      visibleDots.forEach((dot) => {
        const projected = projectToWebMercator(dot.lat, dot.lng);
        const xIndex = Math.floor(projected.x / SQUARE_SIZE_METERS);
        const yIndex = Math.floor(projected.y / SQUARE_SIZE_METERS);
        const groupX = Math.floor(xIndex / groupScale);
        const groupY = Math.floor(yIndex / groupScale);
        const key = `${groupX}:${groupY}`;

        if (!groups.has(key)) {
          groups.set(key, {
            key,
            count: 0,
            sumLat: 0,
            sumLng: 0,
            sumBusesPerDay: 0,
          });
        }

        const group = groups.get(key);
        group.count += 1;
        group.sumLat += dot.lat;
        group.sumLng += dot.lng;
        group.sumBusesPerDay += Number(dot.busesPerDay || 0);
      });

      groupedDots = Array.from(groups.values()).map((group) => ({
        id: `cluster-${group.key}`,
        lat: group.sumLat / group.count,
        lng: group.sumLng / group.count,
        busesPerDay: group.count > 0 ? group.sumBusesPerDay / group.count : 0,
        groupCount: group.count,
      }));
    }

    // Sample only when the viewport is still too large for a full render.
    const sampled = groupedDots.length > maxPoints
      ? (() => {
          const stride = Math.ceil(groupedDots.length / maxPoints);
          const result = [];
          for (let i = 0; i < groupedDots.length; i += stride) {
            result.push(groupedDots[i]);
          }
          return result;
        })()
      : groupedDots;

    stopDotsLayerRef.current.clearLayers();

    sampled.forEach((dot) => {
      const groupCount = Number(dot.groupCount || 1);
      const isGrouped = groupCount > 1;
      const name = isGrouped ? `${groupCount} grouped stops` : escapeHtml(dot.name || 'Bus Stop');
      const busesPerDay = Number(dot.busesPerDay || 0).toFixed(1);

      let marker;

      if (isGrouped) {
        const badgeSize = Math.max(18, Math.min(26, 16 + Math.log10(groupCount) * 6));
        marker = L.marker([dot.lat, dot.lng], {
          pane: 'stopDotsPane',
          interactive: true,
          opacity: 0.35 + fade * 0.65,
          icon: L.divIcon({
            className: 'stop-cluster-badge',
            html: `<div style="
              width:${badgeSize}px;
              height:${badgeSize}px;
              border-radius:9999px;
              background:rgba(37,99,235,${(0.35 + fade * 0.45).toFixed(3)});
              border:1px solid rgba(29,78,216,${(0.35 + fade * 0.6).toFixed(3)});
              color:white;
              font-size:10px;
              font-weight:700;
              line-height:${badgeSize - 2}px;
              text-align:center;
              box-shadow:0 1px 4px rgba(15,23,42,0.28);
            ">${groupCount}</div>`,
            iconSize: [badgeSize, badgeSize],
            iconAnchor: [badgeSize / 2, badgeSize / 2],
          }),
        });
      } else {
        marker = L.circleMarker([dot.lat, dot.lng], {
          pane: 'stopDotsPane',
          radius: 2,
          color: '#1d4ed8',
          fillColor: '#2563eb',
          fillOpacity: 0.2 + fade * 0.35,
          weight: 1,
          opacity: 0.2 + fade * 0.65,
        });
      }

      marker.bindPopup(
        isGrouped
          ? `<div><strong>${name}</strong><br/>Avg buses/day: <strong>${busesPerDay}</strong></div>`
          : `<div><strong>${name}</strong><br/>Buses per day: <strong>${busesPerDay}</strong></div>`,
      );
      stopDotsLayerRef.current.addLayer(marker);
    });

    setStopDotsMeta({
      totalInView: visibleDots.length,
      sampledCount: sampled.length,
    });
  }, [allStopDots]);

  const clipStopDotsToViewport = useCallback(() => {
    const map = mapInstance.current;
    const layerGroup = stopDotsLayerRef.current;

    if (!map || !layerGroup) {
      return;
    }

    const bounds = map.getBounds();

    layerGroup.eachLayer((layer) => {
      const latLng = layer.getLatLng?.();
      if (!latLng || !layer.setStyle) {
        return;
      }

      const inView = bounds.contains(latLng);
      layer.setStyle({
        opacity: inView ? 1 : 0,
        fillOpacity: inView ? 0.9 : 0,
      });
    });
  }, []);

  const handleTestDataApi = useCallback(async () => {
    setIsTestingKey(true);
    setKeyTestMessage('Testing data API...');

    const result = await testDataApiConnection();
    setKeyTestMessage(result.ok ? `Data API ok. Stops available: ${result.count}.` : `Data API failed: ${result.message}`);
    setIsTestingKey(false);
  }, []);

  useEffect(() => {
    if (mapContainer.current && !mapInstance.current) {
      mapInstance.current = L.map(mapContainer.current, {
        zoomControl: false,
        scrollWheelZoom: true,
      });

      L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png').addTo(mapInstance.current);
      L.control.zoom({ position: 'bottomright' }).addTo(mapInstance.current);
      mapInstance.current.fitBounds(CONFIG.DEFAULT_BOUNDS, { padding: [30, 30] });

      const stopDotsPane = mapInstance.current.createPane('stopDotsPane');
      stopDotsPane.style.zIndex = '640';
      stopDotsPane.style.transition = 'opacity 220ms ease';
      stopDotsPaneRef.current = stopDotsPane;

      stopDotsLayerRef.current = L.layerGroup().addTo(mapInstance.current);

      const canvas = L.DomUtil.create('canvas', 'leaflet-zoom-animated');
      canvas.style.position = 'absolute';
      canvas.style.pointerEvents = 'none';
      canvas.style.zIndex = '430';
      mapInstance.current.getPanes().overlayPane.appendChild(canvas);
      heatCanvas.current = canvas;
      resizeCanvas();

      const redraw = () => {
        scheduleDraw();
        updateStopDotsPaneOpacity();
      };

      const onHeatmapClick = (event) => {
        handleHeatmapSquareClick(event);
      };

      mapInstance.current.on('move zoom zoomanim moveend zoomend resize viewreset', redraw);
      mapInstance.current.on('click', onHeatmapClick);
      window.addEventListener('resize', redraw);

      return () => {
        const map = mapInstance.current;
        map?.off('move zoom zoomanim moveend zoomend resize viewreset', redraw);
        map?.off('click', onHeatmapClick);
        window.removeEventListener('resize', redraw);

        if (drawRafRef.current !== null) {
          cancelAnimationFrame(drawRafRef.current);
          drawRafRef.current = null;
        }

        if (stopDotsLayerRef.current) {
          stopDotsLayerRef.current.clearLayers();
          stopDotsLayerRef.current.remove();
          stopDotsLayerRef.current = null;
        }

        stopDotsPaneRef.current = null;

        if (heatCanvas.current) {
          heatCanvas.current.remove();
          heatCanvas.current = null;
        }

        map?.remove();
        mapInstance.current = null;
      };
    }

    return undefined;
  }, [resizeCanvas, scheduleDraw, handleHeatmapSquareClick, updateStopDotsPaneOpacity]);

  useEffect(() => {
    if (hasAutoLoaded.current) {
      return;
    }

    hasAutoLoaded.current = true;
    updateHeatmap();
    loadAllStopDots();
  }, [updateHeatmap, loadAllStopDots]);

  useEffect(() => {
    if (!mapInstance.current) {
      return;
    }

    scheduleDraw();
  }, [heatSummary, scheduleDraw, showHeatmap]);

  useEffect(() => {
    const map = mapInstance.current;

    if (!map || !stopDotsLayerRef.current) {
      return;
    }

    updateStopDots();
    updateStopDotsPaneOpacity();
    const refreshDots = () => {
      updateStopDots();
    };

    const fadeDots = () => {
      updateStopDotsPaneOpacity();
    };

    map.on('moveend zoomend', refreshDots);
    map.on('zoom zoomanim', fadeDots);

    return () => {
      map.off('moveend zoomend', refreshDots);
      map.off('zoom zoomanim', fadeDots);
    };
  }, [updateStopDots, allStopDots, updateStopDotsPaneOpacity]);

  const clearCache = () => {
    if (window.confirm('Clear the currently loaded heatmap data?')) {
      setHeatSummary({ points: [], peakCount: 0, totalStops: 0, clusterCount: 0 });
      if (heatCanvas.current) {
        const context = heatCanvas.current.getContext('2d');
        if (context) {
          context.clearRect(0, 0, heatCanvas.current.width, heatCanvas.current.height);
        }
      }
      if (stopDotsLayerRef.current) {
        stopDotsLayerRef.current.clearLayers();
      }
      setStopDotsMeta({ totalInView: 0, sampledCount: 0 });
      setConnectionStatus('IDLE');
    }
  };

  const peakLabel = heatSummary.peakCount > 0 ? `${heatSummary.peakCount} stops in one density cell` : 'No data yet';
  const heatmapVisible = showHeatmap;

  return (
    <div className="flex h-screen w-full bg-slate-900 font-sans overflow-hidden">
      <aside className="w-80 bg-white border-r border-slate-200 flex flex-col z-[1001] shadow-2xl">
        <div className="p-8 bg-slate-900 text-white shadow-lg relative">
          <BusFront className="absolute -right-4 -top-4 w-20 h-20 text-lime-400/10 rotate-12" />
          <div className="flex items-center gap-3 relative z-10">
            <div className="p-2 bg-lime-600 rounded-xl shadow-lg shadow-lime-500/30">
              <BusFront size={20} className={connectionStatus === 'LOADING' ? 'animate-pulse' : ''} />
            </div>
            <h1 className="text-xl font-black uppercase tracking-tighter leading-none">EuroBus Heatmap</h1>
          </div>
          <p className="text-[9px] font-black text-lime-400 mt-2 tracking-[0.3em] uppercase">Continuous DACH stop heat</p>
        </div>

        <div className="p-6 space-y-4 flex-1 overflow-y-auto">
          <div className="flex flex-col gap-2">
            <button
              onClick={updateHeatmap}
              className={`w-full py-4 rounded-2xl font-black text-xs uppercase shadow-xl transition-all flex items-center justify-center gap-2 ${
                connectionStatus === 'READY' ? 'bg-emerald-600 text-white shadow-emerald-500/20' : 'bg-lime-600 text-white shadow-lime-500/20'
              }`}
            >
              <RefreshCw size={14} className={connectionStatus === 'LOADING' ? 'animate-spin' : ''} />
              {connectionStatus === 'LOADING' ? 'Loading Heatmap...' : 'Refresh Heatmap'}
            </button>

            <button
              onClick={clearCache}
              className="w-full py-3 rounded-2xl font-bold text-[10px] uppercase border-2 border-slate-100 text-slate-400 hover:bg-red-50 hover:text-red-500 hover:border-red-100 transition-all flex items-center justify-center gap-2"
            >
              <Trash2 size={12} />
              Clear Heatmap
            </button>

            <button
              onClick={handleTestDataApi}
              disabled={isTestingKey}
              className="w-full py-3 rounded-2xl font-bold text-[10px] uppercase border-2 border-lime-100 text-lime-700 hover:bg-lime-50 hover:border-lime-200 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <Info size={12} />
              {isTestingKey ? 'Testing Data API...' : 'Test Data API'}
            </button>

            <button
              onClick={() => setShowHeatmap((previous) => !previous)}
              role="switch"
              aria-checked={heatmapVisible}
              className="w-full py-3 px-3 rounded-2xl font-bold text-[10px] uppercase border-2 border-slate-100 text-slate-600 hover:bg-slate-50 transition-all flex items-center justify-between"
            >
              <span className="flex items-center gap-2">
                <Activity size={12} />
                Heatmap
              </span>

              <span
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 ${
                  heatmapVisible ? 'bg-emerald-600' : 'bg-slate-300'
                }`}
              >
                <span
                  className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform duration-200 ${
                    heatmapVisible ? 'translate-x-5' : 'translate-x-1'
                  }`}
                />
              </span>
            </button>

            <p className="text-[10px] text-slate-500 px-1">
              Source: {dataSource === 'overpass-api-tiled' || dataSource === 'overpass-api-tiled-partial' ? 'Overpass OSM API (tiled DACH)' : dataSource === 'fallback-dataset' ? 'Fallback dataset' : dataSource}
            </p>
            {keyTestMessage && <p className="text-[10px] text-slate-600 px-1">{keyTestMessage}</p>}
            {sourceError && <p className="text-[10px] text-rose-600 px-1">Overpass info: {sourceError}</p>}
            {stopDotsMeta.sampledCount > 0 && (
              <p className="text-[10px] text-slate-500 px-1">
                Stop dots: showing {stopDotsMeta.sampledCount} of {stopDotsMeta.totalInView} in view
              </p>
            )}
            <p className="text-[10px] text-slate-500 px-1">
              Stops fade in from zoom {STOP_DOTS_FADE_START_ZOOM} and are fully visible at zoom {STOP_DOTS_FADE_FULL_ZOOM}.
            </p>
          </div>

          <div className="bg-slate-900 p-8 rounded-[2.5rem] text-center mt-2 border border-white/5 relative group shadow-2xl overflow-hidden">
            <Activity size={40} className="absolute -right-2 -bottom-2 text-white/5 group-hover:rotate-12 transition-transform" />
            <p className="text-[9px] font-black text-lime-400 uppercase tracking-widest mb-1">Loaded Stops</p>
            <p className="text-5xl font-black text-white tabular-nums leading-none">{heatSummary.totalStops}</p>
          </div>

          <div className="bg-white rounded-[2rem] border border-slate-100 p-5 shadow-sm space-y-3">
            <div className="flex items-center gap-2 text-[9px] font-black text-slate-400 uppercase tracking-widest pb-2 border-b border-slate-100">
              <Info size={12} /> Heat Legend
            </div>
            <div className="h-3 w-full rounded-full bg-gradient-to-r from-red-500 via-yellow-400 to-lime-500" />
            <div className="flex items-center justify-between text-[10px] font-bold text-slate-500 uppercase tracking-wide">
              <span>Low density</span>
              <span>High density</span>
            </div>
            <p className="text-[11px] text-slate-600 leading-5">
              The app draws 3km x 3km density squares. Color and opacity follow the number of stops inside each square.
            </p>
            <p className="text-[10px] text-slate-500">
              Peak density: {peakLabel}
            </p>
            <p className="text-[10px] text-slate-500">
              Density cells: {heatSummary.clusterCount}
            </p>
          </div>
        </div>
      </aside>

      <main className="flex-1 relative bg-slate-200">
        <div className="absolute top-6 left-1/2 -translate-x-1/2 z-[1002] w-full max-w-md px-4">
          <div className="bg-white/95 backdrop-blur-xl shadow-2xl rounded-2xl flex items-center p-4 border border-white/50">
            <Info className="ml-1 text-slate-400" size={18} />
            <div className="ml-3">
              <p className="text-sm font-black text-slate-700">Continuous heatmap overlay active</p>
              <p className="text-[11px] text-slate-500">3km x 3km square density grid, anchored to map movement and zoom.</p>
            </div>
          </div>
        </div>

        <div ref={mapContainer} className="h-full w-full absolute inset-0" style={{ zIndex: 1 }} />

        <div className="absolute bottom-10 left-10 z-[1000] bg-white/90 backdrop-blur-xl p-5 rounded-[2.5rem] shadow-2xl border border-white/50 flex flex-col gap-3 min-w-[220px]">
          <div className="flex items-center gap-2 text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1 pb-2 border-b border-slate-100">
            <Info size={12} /> Density Scale
          </div>
          <div className="h-3 w-full rounded-full bg-gradient-to-r from-red-500 via-yellow-400 to-lime-500" />
          <div className="flex items-center justify-between text-[10px] font-bold text-slate-500 uppercase tracking-tight">
            <span>Low density</span>
            <span>High density</span>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
