import React, { useCallback, useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { BusFront, Activity, Info } from 'lucide-react';
import {
  fetchBusStopDots,
  fetchDachBusStops,
  fetchRouteGeometry,
  testDataApiConnection,
} from './api/busStopsApi';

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

const getStopRingColor = (busesPerDay, maxBusesPerDay) => {
  const safeMax = Math.max(Number(maxBusesPerDay || 1), 1);
  const safeValue = Math.max(Number(busesPerDay || 0), 0);
  const ratio = clamp(Math.log(safeValue + 1) / Math.log(safeMax + 1), 0, 1);
  const hue = 5 + ratio * 75;
  return `hsl(${hue} 88% 45%)`;
};

const NUMBER_FORMAT = new Intl.NumberFormat('en-US');

const getHeatIntensityLabel = (ratio) => {
  if (ratio >= 0.8) {
    return 'Very high';
  }

  if (ratio >= 0.55) {
    return 'High';
  }

  if (ratio >= 0.3) {
    return 'Medium';
  }

  return 'Low';
};

const getHeatGroupKey = (lat, lng, zoom) => {
  const groupScale = getHeatmapGroupScale(zoom);
  const projected = projectToWebMercator(lat, lng);
  const xIndex = Math.floor(projected.x / SQUARE_SIZE_METERS);
  const yIndex = Math.floor(projected.y / SQUARE_SIZE_METERS);
  const groupX = Math.floor(xIndex / groupScale);
  const groupY = Math.floor(yIndex / groupScale);
  return `${groupX}:${groupY}`;
};

const buildHeatPopupHtml = ({ group, peakCount, showBusStops, showTrainStops }) => {
  const ratio = peakCount > 0 ? clamp(Math.log(group.averageCount + 1) / Math.log(peakCount + 1), 0, 1) : 0;
  const squareColor = getSquareColor(ratio);
  const squareKm2 = (group.cellCount * ((SQUARE_SIZE_METERS * SQUARE_SIZE_METERS) / 1_000_000)).toFixed(1);
  const visibleBusCount = showBusStops ? Number(group.busCount || 0) : 0;
  const visibleTrainCount = showTrainStops ? Number(group.trainCount || 0) : 0;
  const visibleStopCount = visibleBusCount + visibleTrainCount;
  const showBothCounts = showBusStops && showTrainStops;
  const singleVisibleLabel = showBusStops ? 'Bus stops' : 'Train stops';
  const singleVisibleCount = showBusStops ? visibleBusCount : visibleTrainCount;

  return `
    <div style="min-width:250px;max-width:340px">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:10px">
        <div style="font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#64748b;font-weight:700">Heatmap square</div>
        <div style="display:flex;align-items:center;gap:6px;font-size:12px;color:#0f172a;font-weight:700">
          <span style="display:inline-block;width:10px;height:10px;border-radius:9999px;background:${squareColor};border:1px solid rgba(15,23,42,0.25)"></span>
          <span>${getHeatIntensityLabel(ratio)}</span>
        </div>
      </div>
      ${showBothCounts ? `
        <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-bottom:8px">
          <div style="border:1px solid #e2e8f0;border-radius:14px;padding:10px;background:white">
            <div style="font-size:10px;text-transform:uppercase;letter-spacing:0.12em;color:#64748b">Bus stops</div>
            <div style="font-size:18px;font-weight:800;color:#0f172a">${NUMBER_FORMAT.format(visibleBusCount)}</div>
          </div>
          <div style="border:1px solid #e2e8f0;border-radius:14px;padding:10px;background:white">
            <div style="font-size:10px;text-transform:uppercase;letter-spacing:0.12em;color:#64748b">Train stops</div>
            <div style="font-size:18px;font-weight:800;color:#0f172a">${NUMBER_FORMAT.format(visibleTrainCount)}</div>
          </div>
        </div>
      ` : `
        <div style="border:1px solid #e2e8f0;border-radius:14px;padding:10px;background:white;margin-bottom:8px">
          <div style="font-size:10px;text-transform:uppercase;letter-spacing:0.12em;color:#64748b">${singleVisibleLabel}</div>
          <div style="font-size:18px;font-weight:800;color:#0f172a">${NUMBER_FORMAT.format(singleVisibleCount)}</div>
        </div>
      `}
      <div style="border:1px solid #e2e8f0;border-radius:14px;padding:12px;background:linear-gradient(180deg,#ffffff,#f8fafc)">
        <div style="display:flex;justify-content:space-between;gap:12px;margin-bottom:6px;font-size:12px;color:#334155">
          <span>Square size</span>
          <strong>${squareKm2} km²</strong>
        </div>
        <div style="display:flex;justify-content:space-between;gap:12px;margin-bottom:6px;font-size:12px;color:#334155">
          <span>Visible stops</span>
          <strong>${NUMBER_FORMAT.format(visibleStopCount)}</strong>
        </div>
        <div style="display:flex;justify-content:space-between;gap:12px;font-size:12px;color:#334155">
          <span>Average density / base square</span>
          <strong>${group.averageCount.toFixed(1)}</strong>
        </div>
      </div>
    </div>
  `;
};

const buildStopPopupHtml = ({ dot, groupCount, busesPerDay, selectedTypeLabel, isGrouped }) => {
  const railTripsPerDay = Number(dot.railTripsPerDay || 0).toFixed(1);
  const stationStopCount = Number(dot.stationStopCount || groupCount || 1);
  const avgServiceLabel = dot.isTrainStation
    ? `${railTripsPerDay} trains / day`
    : `${busesPerDay} buses / day`;
  const busRouteEntries = Array.isArray(dot.busRouteEntries) ? dot.busRouteEntries : [];
  const railRouteEntries = Array.isArray(dot.railRouteEntries) ? dot.railRouteEntries : [];
  let routeEntries = dot.isTrainStation ? railRouteEntries : busRouteEntries;

  // Grouped markers can contain mixed stop types; merge both route lists for better discoverability.
  if (isGrouped) {
    const routeById = new Map();
    [...busRouteEntries, ...railRouteEntries].forEach((routeEntry) => {
      const routeId = String(routeEntry?.id || '').trim();
      if (routeId && !routeById.has(routeId)) {
        routeById.set(routeId, routeEntry);
      }
    });
    routeEntries = Array.from(routeById.values());
  }

  // Fallback for mismatched type classification: show the other list if selected one is empty.
  if (!routeEntries.length) {
    routeEntries = dot.isTrainStation ? busRouteEntries : railRouteEntries;
  }

  const routeMarkup = routeEntries.length
    ? `<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px">${routeEntries.slice(0, 20).map((routeEntry) => {
      const routeId = escapeHtml(routeEntry.id || '');
      const routeName = escapeHtml(routeEntry.name || routeEntry.id || 'Route');
      const routeColor = escapeHtml(routeEntry.color || '#16a34a');
      return `<button type="button" class="route-popup-link" data-route-id="${routeId}" data-route-name="${routeName}" data-route-color="${routeColor}" style="display:inline-flex;align-items:center;gap:6px;padding:4px 8px;border-radius:9999px;background:#f1f5f9;border:1px solid #cbd5e1;font-size:11px;font-weight:700;color:#0f172a;cursor:pointer"><span style="display:inline-block;width:8px;height:8px;border-radius:9999px;background:${routeColor};border:1px solid rgba(15,23,42,0.2)"></span>${routeName}</button>`;
    }).join('')}</div>`
    : '<div style="margin-top:8px;font-size:12px;color:#64748b">No route list available for this stop.</div>';
  const title = escapeHtml(dot.name || (isGrouped ? `${NUMBER_FORMAT.format(groupCount)} grouped stops` : 'Stop'));
  return `
    <div style="min-width:260px;max-width:340px">
      <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:12px;margin-bottom:12px">
        <div>
          <div style="font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#64748b;font-weight:700">${selectedTypeLabel}</div>
          <div style="font-size:18px;font-weight:800;color:#0f172a;line-height:1.15">${title}</div>
        </div>
      </div>
      <div style="border:1px solid #e2e8f0;border-radius:14px;padding:12px;background:linear-gradient(180deg,#ffffff,#f8fafc)">
        <div style="display:flex;justify-content:space-between;gap:12px;margin-bottom:8px;font-size:12px;color:#334155">
          <span>Average service</span>
          <strong>${avgServiceLabel}</strong>
        </div>
        <div style="display:flex;justify-content:space-between;gap:12px;font-size:12px;color:#334155">
          <span>Station type</span>
          <strong>${selectedTypeLabel}</strong>
        </div>
        <div style="display:flex;justify-content:space-between;gap:12px;margin-top:8px;font-size:12px;color:#334155">
          <span>Platforms / sub-stops</span>
          <strong>${NUMBER_FORMAT.format(Math.max(1, stationStopCount))}</strong>
        </div>
      </div>
      <div style="margin-top:10px">
        <div style="font-size:10px;text-transform:uppercase;letter-spacing:0.12em;color:#64748b;font-weight:700">Routes through this station</div>
        ${routeMarkup}
      </div>
    </div>
  `;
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
  const [heatmapOpacity, setHeatmapOpacity] = useState(0.65);
  const [showBusStops, setShowBusStops] = useState(true);
  const [showTrainStops, setShowTrainStops] = useState(true);
  const [stopDotsMeta, setStopDotsMeta] = useState({ totalInView: 0, sampledCount: 0 });
  const [allStopDots, setAllStopDots] = useState([]);
  const [maxBusesPerDay, setMaxBusesPerDay] = useState(1);
  const [loadingState, setLoadingState] = useState({ active: false, progress: 0, message: '' });
  const [routeLoadingState, setRouteLoadingState] = useState({ active: false, message: '' });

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
  const selectedHeatGroupKeyRef = useRef('');
  const selectedStopIdRef = useRef('');
  const selectedStopMarkerRef = useRef(null);
  const lastStopMarkerClickAtRef = useRef(0);
  const loadingTaskCountRef = useRef(0);
  const loadingHideTimerRef = useRef(null);
  const activeRouteRequestIdRef = useRef(0);
  const prefetchedRouteIdsRef = useRef(new Set());
  const showBusStopsRef = useRef(true);
  const showTrainStopsRef = useRef(true);
  const heatSummaryRef = useRef(heatSummary);
  const activeRouteLineRef = useRef(null);

  const beginLoadingTask = useCallback((message, progress) => {
    loadingTaskCountRef.current += 1;

    if (loadingHideTimerRef.current) {
      clearTimeout(loadingHideTimerRef.current);
      loadingHideTimerRef.current = null;
    }

    setLoadingState((previous) => ({
      active: true,
      progress: Math.max(previous.progress, progress),
      message,
    }));
  }, []);

  const finishLoadingTask = useCallback((progress) => {
    loadingTaskCountRef.current = Math.max(0, loadingTaskCountRef.current - 1);

    setLoadingState((previous) => {
      const nextProgress = Math.max(previous.progress, progress);

      if (loadingTaskCountRef.current > 0) {
        return {
          active: true,
          progress: nextProgress,
          message: previous.message,
        };
      }

      return {
        active: true,
        progress: 100,
        message: 'Daten geladen',
      };
    });

    if (loadingTaskCountRef.current === 0) {
      loadingHideTimerRef.current = setTimeout(() => {
        setLoadingState({ active: false, progress: 0, message: '' });
      }, 450);
    }
  }, []);

  const drawRouteOnMap = useCallback(async ({ routeId, routeName, fallbackColor, preferredStopIds = [] }) => {
    const map = mapInstance.current;

    if (!map || !routeId) {
      return;
    }

    const requestId = activeRouteRequestIdRef.current + 1;
    activeRouteRequestIdRef.current = requestId;
    console.log(`[Map] Drawing route ${routeName} (ID: ${routeId})`);
    
    setRouteLoadingState({
      active: true,
      message: routeName ? `Route ${routeName} wird geladen...` : 'Route wird geladen...',
    });

    try {
      const startTime = performance.now();
      console.log(`[Map] Fetching geometry for route ${routeId}...`);
      const routeGeometry = await fetchRouteGeometry(routeId, {
        stopIds: preferredStopIds,
      });
      const fetchTime = performance.now() - startTime;
      console.log(`[Map] Geometry fetched in ${fetchTime.toFixed(0)}ms, source: ${routeGeometry.source}, points: ${routeGeometry.points?.length || 0}`);

      if (activeRouteRequestIdRef.current !== requestId) {
        console.log('[Map] Route request cancelled (newer request exists)');
        return;
      }

      const points = (Array.isArray(routeGeometry.points) ? routeGeometry.points : [])
        .filter((point) => Number.isFinite(Number(point?.lat)) && Number.isFinite(Number(point?.lng)))
        .map((point) => [Number(point.lat), Number(point.lng)]);

      console.log(`[Map] Filtered to ${points.length} valid points for rendering`);

      if (points.length < 2) {
        console.warn('[Map] Not enough points to draw route');
        return;
      }

      if (activeRouteLineRef.current) {
        activeRouteLineRef.current.remove();
        activeRouteLineRef.current = null;
      }

      const color = routeGeometry.color || fallbackColor || '#16a34a';
      const routeLine = L.polyline(points, {
        color,
        weight: 5,
        opacity: 0.9,
        lineJoin: 'round',
      }).addTo(map);

      activeRouteLineRef.current = routeLine;
      map.fitBounds(routeLine.getBounds(), { padding: [28, 28], maxZoom: 14 });
      console.log('[Map] Route rendered successfully');
    } catch (error) {
      console.error('[Map] Failed to draw route geometry:', error);
    } finally {
      if (activeRouteRequestIdRef.current === requestId) {
        setRouteLoadingState({ active: false, message: '' });
      }
    }
  }, []);

  const prefetchRouteGeometriesForStop = useCallback((dot) => {
    if (!dot) {
      return;
    }

    const preferredStopIds = Array.isArray(dot.memberStopIds) ? dot.memberStopIds.slice(0, 30) : [];
    const mergedEntries = [
      ...(Array.isArray(dot.busRouteEntries) ? dot.busRouteEntries : []),
      ...(Array.isArray(dot.railRouteEntries) ? dot.railRouteEntries : []),
    ];

    const routeIds = [];
    const seen = new Set();

    mergedEntries.forEach((entry) => {
      const routeId = String(entry?.id || '').trim();
      if (!routeId || seen.has(routeId)) {
        return;
      }

      seen.add(routeId);
      routeIds.push(routeId);
    });

    routeIds
      .slice(0, 8)
      .forEach((routeId) => {
        if (prefetchedRouteIdsRef.current.has(routeId)) {
          return;
        }

        prefetchedRouteIdsRef.current.add(routeId);
        fetchRouteGeometry(routeId, { stopIds: preferredStopIds })
          .catch(() => {
            // Allow retry on a later click if this prefetch failed.
            prefetchedRouteIdsRef.current.delete(routeId);
          });
      });
  }, []);

  useEffect(() => {
    heatSummaryRef.current = heatSummary;
  }, [heatSummary]);

  useEffect(() => {
    showBusStopsRef.current = showBusStops;
  }, [showBusStops]);

  useEffect(() => {
    showTrainStopsRef.current = showTrainStops;
  }, [showTrainStops]);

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

  const scheduleDraw = useCallback(() => {
    if (drawRafRef.current !== null) {
      cancelAnimationFrame(drawRafRef.current);
    }

    drawRafRef.current = requestAnimationFrame(() => {
      drawRafRef.current = null;
      drawSquaresRef.current();
    });
  }, []);

  const handleHeatmapSquareClick = useCallback((event) => {
    const map = mapInstance.current;
    const currentHeatSummary = heatSummaryRef.current;
    const currentShowBusStops = showBusStopsRef.current;
    const currentShowTrainStops = showTrainStopsRef.current;

    if (!map) {
      return;
    }

    if (Date.now() - lastStopMarkerClickAtRef.current < 250) {
      return;
    }

    const originalTarget = event?.originalEvent?.target;
    if (originalTarget instanceof Element) {
      const clickedStopMarker = originalTarget.closest('.stop-cluster-badge')
        || originalTarget.classList.contains('leaflet-interactive');
      if (clickedStopMarker) {
        return;
      }
    }

    const { lat, lng } = event.latlng;
    const cell = getHeatmapCellAt(lat, lng);

    if (!cell) {
      selectedHeatGroupKeyRef.current = '';
      selectedStopIdRef.current = '';
      map.closePopup();
      scheduleDraw();
      return;
    }

    const zoom = map.getZoom();
    const groupKey = getHeatGroupKey(lat, lng, zoom);
    selectedHeatGroupKeyRef.current = groupKey;
    selectedStopIdRef.current = '';
    scheduleDraw();

    const groupCells = currentHeatSummary.points.filter((point) => getHeatGroupKey(point.lat, point.lng, zoom) === groupKey);
    const groupCount = groupCells.length || 1;
    const averageCount = groupCells.length
      ? groupCells.reduce((sum, point) => sum + point.count, 0) / groupCells.length
      : cell.count;
    const busCount = groupCells.length
      ? groupCells.reduce((sum, point) => sum + Number(point.busCount || 0), 0)
      : Number(cell.busCount || 0);
    const trainCount = groupCells.length
      ? groupCells.reduce((sum, point) => sum + Number(point.trainCount || 0), 0)
      : Number(cell.trainCount || 0);

    L.popup({
      closeButton: true,
      autoPan: true,
      className: 'atlas-popup atlas-popup-heat',
      maxWidth: 380,
    })
      .setLatLng(event.latlng)
      .setContent(buildHeatPopupHtml({
        cell,
        group: {
          averageCount,
          cellCount: groupCount,
          busCount,
          trainCount,
        },
        peakCount: Math.max(currentHeatSummary.peakCount || 1, 1),
        showBusStops: currentShowBusStops,
        showTrainStops: currentShowTrainStops,
      }))
      .openOn(map);
  }, [getHeatmapCellAt, scheduleDraw]);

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
          key,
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
      const selected = selectedHeatGroupKeyRef.current === group.key;

      const ratio = Math.log(averageCount + 1) / Math.log(peak + 1);
      context.fillStyle = getSquareColor(ratio);
      const baseAlpha = selected ? 0.78 : 0.4 + ratio * 0.55;
      context.globalAlpha = clamp(baseAlpha * heatmapOpacity, 0, 1);
      context.fillRect(x, y, squareWidth, squareHeight);

      if (selected) {
        context.save();
        context.strokeStyle = 'rgba(255,255,255,0.95)';
        context.lineWidth = 2.5;
        context.shadowColor = 'rgba(15,23,42,0.45)';
        context.shadowBlur = 10;
        context.strokeRect(x + 1, y + 1, squareWidth - 2, squareHeight - 2);
        context.restore();
      }
    });

    context.globalAlpha = 1;
  }, [heatSummary, heatmapOpacity, resizeCanvas, showHeatmap]);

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
    scheduleDraw();
  }, [drawSquares, scheduleDraw]);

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

    beginLoadingTask('Heatmap wird geladen...', 18);
    setConnectionStatus('LOADING');
    console.info('[App] Heatmap load started', { requestId });

    try {
      const startTime = performance.now();
      const result = await fetchDachBusStops();
      if (activeRequestId.current !== requestId) {
        console.info('[App] Heatmap load ignored because a newer request exists', { requestId });
        finishLoadingTask(60);
        return;
      }

      console.info('[App] Heatmap load finished', {
        requestId,
        elapsedMs: Math.round(performance.now() - startTime),
        source: result.source,
        totalStops: result.summary?.totalStops || 0,
        peakCount: result.summary?.peakCount || 0,
        clusterCount: result.summary?.clusterCount || 0,
      });
      setHeatSummary(result.summary || { points: [], peakCount: 0, totalStops: 0, clusterCount: 0 });
      setDataSource(result.source);
      setSourceError(result.error || '');
      setConnectionStatus('READY');
      finishLoadingTask(65);
    } catch (error) {
      if (activeRequestId.current !== requestId) {
        finishLoadingTask(60);
        return;
      }

      setSourceError(error instanceof Error ? error.message : 'Loading failed.');
      setConnectionStatus('ERROR');
      finishLoadingTask(100);
    }
  }, [beginLoadingTask, finishLoadingTask]);

  const loadAllStopDots = useCallback(async () => {
    beginLoadingTask('Stop-Dots werden geladen...', 35);
    console.log('[App] Starting to load all stop dots...');

    try {
      const startTime = performance.now();
      console.log('[App] Fetching stop dots from API...');
      const result = await fetchBusStopDots({
        south: -90,
        west: -180,
        north: 90,
        east: 180,
        maxPoints: 0,
      });
      const fetchTime = performance.now() - startTime;
      console.log('[App] Stop dots fetched', {
        elapsedMs: Math.round(fetchTime),
        returnedPoints: result.points?.length || 0,
        totalInView: result.totalInView || 0,
        sampledCount: result.sampledCount || 0,
      });

      setAllStopDots(result.points || []);
      const maxBuses = (result.points || []).reduce(
        (maxValue, stop) => Math.max(maxValue, Number(stop.busesPerDay || 0)),
        0,
      );
      setMaxBusesPerDay(Math.max(1, maxBuses));
      allStopDotsLoadedRef.current = true;
      console.log('[App] Stop dots loaded successfully', {
        loadedPoints: result.points?.length || 0,
        maxBusesPerDay: Math.max(1, maxBuses),
      });
      finishLoadingTask(100);
    } catch (error) {
      console.error('[App] Failed to load all stop dots:', error);
      console.error('[App] Error details:', {
        message: error?.message,
        stack: error?.stack,
        type: error?.name,
      });
      setAllStopDots([]);
      setMaxBusesPerDay(1);
      allStopDotsLoadedRef.current = true;
      finishLoadingTask(100);
    }
  }, [beginLoadingTask, finishLoadingTask]);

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

    const visibleDots = candidates.filter((dot) => {
      if (!(dot.lat >= south && dot.lat <= north && dot.lng >= west && dot.lng <= east)) {
        return false;
      }

      const isTrain = Boolean(dot.isTrainStation);

      if (isTrain && !showTrainStops) {
        return false;
      }

      if (!isTrain && !showBusStops) {
        return false;
      }

      return true;
    });

    console.info('[App] Stop-dot viewport load', {
      zoom: map.getZoom(),
      totalLoaded: allStopDots.length,
      bucketCandidates: candidates.length,
      visibleDots: visibleDots.length,
      maxPoints,
      groupScale,
      fade: Number(fade.toFixed(2)),
    });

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
            sumRailTripsPerDay: 0,
            trainCount: 0,
            busRouteEntriesById: new Map(),
            railRouteEntriesById: new Map(),
            memberStopIds: new Set(),
          });
        }

        const group = groups.get(key);
        group.count += 1;
        group.sumLat += dot.lat;
        group.sumLng += dot.lng;
        group.sumBusesPerDay += Number(dot.busesPerDay || 0);
        group.sumRailTripsPerDay += Number(dot.railTripsPerDay || 0);
        if (dot.isTrainStation) {
          group.trainCount += 1;
        }

        (Array.isArray(dot.memberStopIds) ? dot.memberStopIds : []).forEach((memberStopId) => {
          const normalizedStopId = String(memberStopId || '').trim();
          if (normalizedStopId && group.memberStopIds.size < 100) {
            group.memberStopIds.add(normalizedStopId);
          }
        });

        (Array.isArray(dot.busRouteEntries) ? dot.busRouteEntries : []).forEach((routeEntry) => {
          const routeId = String(routeEntry?.id || '').trim();
          if (routeId && !group.busRouteEntriesById.has(routeId) && group.busRouteEntriesById.size < 60) {
            group.busRouteEntriesById.set(routeId, {
              id: routeId,
              name: String(routeEntry?.name || routeId),
              color: String(routeEntry?.color || '#2563eb'),
            });
          }
        });

        (Array.isArray(dot.railRouteEntries) ? dot.railRouteEntries : []).forEach((routeEntry) => {
          const routeId = String(routeEntry?.id || '').trim();
          if (routeId && !group.railRouteEntriesById.has(routeId) && group.railRouteEntriesById.size < 60) {
            group.railRouteEntriesById.set(routeId, {
              id: routeId,
              name: String(routeEntry?.name || routeId),
              color: String(routeEntry?.color || '#dc2626'),
            });
          }
        });
      });

      groupedDots = Array.from(groups.values()).map((group) => ({
        id: `cluster-${group.key}`,
        lat: group.sumLat / group.count,
        lng: group.sumLng / group.count,
        busesPerDay: group.count > 0 ? group.sumBusesPerDay / group.count : 0,
        railTripsPerDay: group.count > 0 ? group.sumRailTripsPerDay / group.count : 0,
        stationStopCount: Math.max(1, Math.round(group.count)),
        isTrainStation: group.trainCount > group.count / 2,
        groupCount: group.count,
        trainCount: group.trainCount,
        memberStopIds: Array.from(group.memberStopIds).slice(0, 60),
        busRouteEntries: Array.from(group.busRouteEntriesById.values())
          .sort((a, b) => a.name.localeCompare(b.name))
          .slice(0, 20),
        railRouteEntries: Array.from(group.railRouteEntriesById.values())
          .sort((a, b) => a.name.localeCompare(b.name))
          .slice(0, 20),
      }));

      console.info('[App] Stop-dot grouping applied', {
        groupedDots: groupedDots.length,
        originalVisibleDots: visibleDots.length,
        clusterGroups: groups.size,
      });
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

    console.info('[App] Stop-dot render sample', {
      groupedDots: groupedDots.length,
      sampledDots: sampled.length,
      maxPoints,
    });

    stopDotsLayerRef.current.clearLayers();
    selectedStopMarkerRef.current = null;

    sampled.forEach((dot) => {
      const groupCount = Number(dot.groupCount || 1);
      const isGrouped = groupCount > 1;
      const busesPerDay = Number(dot.busesPerDay || 0).toFixed(1);
      const typeLabel = dot.isTrainStation ? 'Train station' : 'Bus stop';
      const isSelected = selectedStopIdRef.current === dot.id;

      let marker;

      if (isGrouped) {
        const badgeSize = Math.max(18, Math.min(28, (isSelected ? 20 : 16) + Math.log10(groupCount) * (isSelected ? 7 : 6)));
        const groupedScale = isSelected ? 1.08 : 1;
        const groupedShadow = isSelected
          ? '0 0 0 4px rgba(74,222,128,0.12), 0 10px 22px rgba(15,23,42,0.35)'
          : '0 2px 8px rgba(15,23,42,0.3)';
        marker = L.marker([dot.lat, dot.lng], {
          pane: 'stopDotsPane',
          interactive: true,
          opacity: isSelected ? 1 : 0.35 + fade * 0.65,
          icon: L.divIcon({
            className: 'stop-cluster-badge',
            html: `<div style="
              width:${badgeSize}px;
              height:${badgeSize}px;
              border-radius:9999px;
              background:rgba(15,23,42,0.96);
              border:1.5px solid rgba(74,222,128,0.55);
              transform:scale(${groupedScale});
              color:#86efac;
              font-size:10px;
              font-weight:800;
              line-height:${badgeSize - 2}px;
              text-align:center;
              box-shadow:${groupedShadow};
            ">${groupCount}</div>`,
            iconSize: [badgeSize, badgeSize],
            iconAnchor: [badgeSize / 2, badgeSize / 2],
          }),
        });
      } else {
        const frequencyValue = dot.isTrainStation ? Number(dot.railTripsPerDay || 0) : Number(dot.busesPerDay || 0);
        const ringColor = dot.isTrainStation ? '#dc2626' : '#2563eb';
        const fillColor = getStopRingColor(frequencyValue, maxBusesPerDay);
        marker = L.circleMarker([dot.lat, dot.lng], {
          pane: 'stopDotsPane',
          radius: isSelected ? 9 : 6,
          color: ringColor,
          fillColor,
          fillOpacity: isSelected ? 0.92 : 0.2 + fade * 0.35,
          weight: isSelected ? 3.6 : 2.4,
          opacity: isSelected ? 1 : 0.2 + fade * 0.65,
        });
      }

      marker.on('click', (event) => {
        lastStopMarkerClickAtRef.current = Date.now();
        selectedStopIdRef.current = dot.id;
        selectedHeatGroupKeyRef.current = '';
        selectedStopMarkerRef.current = marker;

        if (event?.originalEvent) {
          L.DomEvent.stop(event.originalEvent);
        }

        const popupContent = buildStopPopupHtml({
          dot,
          groupCount,
          busesPerDay,
          selectedTypeLabel: typeLabel,
          isGrouped,
        });

        const popup = L.popup({
          closeButton: true,
          autoPan: true,
          className: 'atlas-popup atlas-popup-stop',
          maxWidth: 380,
        })
          .setLatLng([dot.lat, dot.lng])
          .setContent(popupContent)
          .openOn(map);

        prefetchRouteGeometriesForStop(dot);

        const popupElement = popup.getElement();
        if (popupElement) {
          const onRouteClick = (clickEvent) => {
            const routeButton = clickEvent.target instanceof Element
              ? clickEvent.target.closest('.route-popup-link')
              : null;

            if (!routeButton) {
              return;
            }

            clickEvent.preventDefault();
            clickEvent.stopPropagation();

            const routeId = routeButton.getAttribute('data-route-id') || '';
            const routeName = routeButton.getAttribute('data-route-name') || '';
            const routeColor = routeButton.getAttribute('data-route-color') || '#16a34a';
            const preferredStopIds = Array.isArray(dot.memberStopIds) ? dot.memberStopIds.slice(0, 30) : [];

            if (!routeId) {
              return;
            }

            drawRouteOnMap({
              routeId,
              routeName,
              fallbackColor: routeColor,
              preferredStopIds,
            });
          };

          popupElement.addEventListener('click', onRouteClick);
          popup.once('remove', () => {
            popupElement.removeEventListener('click', onRouteClick);
          });
        }

        updateStopDots();
      });

      stopDotsLayerRef.current.addLayer(marker);
    });

    setStopDotsMeta({
      totalInView: visibleDots.length,
      sampledCount: sampled.length,
    });
  }, [allStopDots, maxBusesPerDay, showBusStops, showTrainStops, drawRouteOnMap, prefetchRouteGeometriesForStop]);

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

        if (activeRouteLineRef.current) {
          activeRouteLineRef.current.remove();
          activeRouteLineRef.current = null;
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
  }, [resizeCanvas, scheduleDraw, updateStopDotsPaneOpacity]);

  useEffect(() => {
    if (hasAutoLoaded.current) {
      return;
    }

    hasAutoLoaded.current = true;
    updateHeatmap();
    loadAllStopDots();
  }, [updateHeatmap, loadAllStopDots]);

  useEffect(() => () => {
    if (loadingHideTimerRef.current) {
      clearTimeout(loadingHideTimerRef.current);
    }
  }, []);

  useEffect(() => {
    if (!mapInstance.current) {
      return;
    }

    scheduleDraw();
  }, [heatSummary, scheduleDraw]);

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

  return (
    <div className="h-screen w-full overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(34,197,94,0.16),_transparent_30%),linear-gradient(135deg,_#06101d,_#0b1728_50%,_#09111a)] text-slate-50">
      <div className="flex h-full w-full flex-col overflow-hidden lg:flex-row">
        <aside className="flex max-h-[45vh] w-full min-h-0 flex-col overflow-y-auto border-b border-white/10 bg-slate-950/95 backdrop-blur-2xl shadow-2xl shadow-black/25 lg:max-h-none lg:w-[25rem] lg:border-b-0 lg:border-r">
          <div className="border-b border-white/10 p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.35em] text-lime-300/80">Germany-wide transit atlas</p>
                <h1 className="mt-2 text-3xl font-black tracking-tight text-white">EuroBus Atlas</h1>
                <p className="mt-3 max-w-sm text-sm leading-6 text-slate-300">
                  A professional density tool for bus stops and train stations, optimized for fast zooming and detailed inspection.
                </p>
              </div>
              <div className="rounded-3xl border border-lime-400/20 bg-lime-400/10 p-3 text-lime-300">
                <BusFront size={24} className={connectionStatus === 'LOADING' ? 'animate-pulse' : ''} />
              </div>
            </div>

          </div>

          <div className="flex-1 space-y-4 overflow-y-auto p-6">
            <section className="rounded-[2rem] border border-white/10 bg-white/6 p-5 shadow-xl shadow-black/15">
              <div className="flex items-center gap-2 border-b border-white/10 pb-3 text-[10px] font-black uppercase tracking-[0.28em] text-slate-400">
                <Activity size={12} /> Visibility switches
              </div>

              <div className="mt-4 space-y-3 text-xs text-slate-300">
                <button
                  type="button"
                  onClick={() => setShowHeatmap((previous) => !previous)}
                  role="switch"
                  aria-checked={showHeatmap}
                  className={`flex w-full items-center justify-between rounded-2xl border px-3 py-2 text-left transition-colors ${showHeatmap ? 'border-emerald-400/40 bg-emerald-500/15' : 'border-white/10 bg-slate-900/60'}`}
                >
                  <span>
                    <span className="block text-[10px] uppercase tracking-[0.18em] text-slate-400">Heatmap</span>
                    <span className="block text-sm font-semibold text-white">{showHeatmap ? 'Visible' : 'Hidden'}</span>
                  </span>
                  <span className={`inline-flex h-7 w-12 items-center rounded-full border transition-colors ${showHeatmap ? 'border-emerald-300/40 bg-emerald-500' : 'border-white/10 bg-slate-700'}`}>
                    <span className={`inline-block h-6 w-6 transform rounded-full bg-white shadow transition-transform ${showHeatmap ? 'translate-x-5' : 'translate-x-1'}`} />
                  </span>
                </button>

                <div className={`rounded-2xl border px-3 py-2 ${showHeatmap ? 'border-emerald-400/30 bg-emerald-500/10' : 'border-white/10 bg-slate-900/60 opacity-70'}`}>
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-[10px] uppercase tracking-[0.18em] text-slate-400">Heatmap opacity</span>
                    <span className="text-xs font-semibold text-white">{Math.round(heatmapOpacity * 100)}%</span>
                  </div>
                  <input
                    type="range"
                    min="0.1"
                    max="1"
                    step="0.05"
                    value={heatmapOpacity}
                    disabled={!showHeatmap}
                    onChange={(event) => setHeatmapOpacity(clamp(Number(event.target.value), 0.1, 1))}
                    className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-slate-700 accent-emerald-400 disabled:cursor-not-allowed disabled:opacity-60"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => setShowBusStops((previous) => !previous)}
                  role="switch"
                  aria-checked={showBusStops}
                  className={`flex w-full items-center justify-between rounded-2xl border px-3 py-2 text-left transition-colors ${showBusStops ? 'border-sky-400/40 bg-sky-500/15' : 'border-white/10 bg-slate-900/60'}`}
                >
                  <span>
                    <span className="block text-[10px] uppercase tracking-[0.18em] text-slate-400">Busstops</span>
                    <span className="block text-sm font-semibold text-white">{showBusStops ? 'Visible' : 'Hidden'}</span>
                  </span>
                  <span className={`inline-flex h-7 w-12 items-center rounded-full border transition-colors ${showBusStops ? 'border-sky-300/40 bg-sky-500' : 'border-white/10 bg-slate-700'}`}>
                    <span className={`inline-block h-6 w-6 transform rounded-full bg-white shadow transition-transform ${showBusStops ? 'translate-x-5' : 'translate-x-1'}`} />
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowTrainStops((previous) => !previous)}
                  role="switch"
                  aria-checked={showTrainStops}
                  className={`flex w-full items-center justify-between rounded-2xl border px-3 py-2 text-left transition-colors ${showTrainStops ? 'border-rose-400/40 bg-rose-500/15' : 'border-white/10 bg-slate-900/60'}`}
                >
                  <span>
                    <span className="block text-[10px] uppercase tracking-[0.18em] text-slate-400">Trainstops</span>
                    <span className="block text-sm font-semibold text-white">{showTrainStops ? 'Visible' : 'Hidden'}</span>
                  </span>
                  <span className={`inline-flex h-7 w-12 items-center rounded-full border transition-colors ${showTrainStops ? 'border-rose-300/40 bg-rose-500' : 'border-white/10 bg-slate-700'}`}>
                    <span className={`inline-block h-6 w-6 transform rounded-full bg-white shadow transition-transform ${showTrainStops ? 'translate-x-5' : 'translate-x-1'}`} />
                  </span>
                </button>

                <p className="text-[11px] text-slate-400">
                  Visible markers in viewport: <strong className="text-white">{NUMBER_FORMAT.format(stopDotsMeta.sampledCount)}</strong>
                </p>
              </div>
            </section>

            <section className="grid grid-cols-2 gap-3">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-4 shadow-lg shadow-black/10">
                <p className="text-[10px] uppercase tracking-[0.24em] text-slate-400">Loaded stops</p>
                <p className="mt-2 text-3xl font-black text-white tabular-nums">{NUMBER_FORMAT.format(heatSummary.totalStops)}</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-4 shadow-lg shadow-black/10">
                <p className="text-[10px] uppercase tracking-[0.24em] text-slate-400">Markers in view</p>
                <p className="mt-2 text-3xl font-black text-white tabular-nums">{NUMBER_FORMAT.format(stopDotsMeta.sampledCount)}</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-4 shadow-lg shadow-black/10">
                <p className="text-[10px] uppercase tracking-[0.24em] text-slate-400">Peak density</p>
                <p className="mt-2 text-3xl font-black text-white tabular-nums">{NUMBER_FORMAT.format(heatSummary.peakCount)}</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-4 shadow-lg shadow-black/10">
                <p className="text-[10px] uppercase tracking-[0.24em] text-slate-400">Density cells</p>
                <p className="mt-2 text-3xl font-black text-white tabular-nums">{NUMBER_FORMAT.format(heatSummary.clusterCount)}</p>
              </div>
            </section>

            <section className="rounded-[2rem] border border-white/10 bg-white/6 p-5 shadow-xl shadow-black/15">
              <div className="flex items-center gap-2 border-b border-white/10 pb-3 text-[10px] font-black uppercase tracking-[0.28em] text-slate-400">
                <Activity size={12} /> Marker legend
              </div>
              <div className="mt-4 space-y-4 text-xs text-slate-300">
                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-900/60 p-3">
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full border-[2.4px] border-blue-500 bg-gradient-to-br from-red-500 via-yellow-400 to-lime-500 shadow-lg shadow-blue-500/20" />
                  <div>
                    <p className="font-semibold text-white">Bus stop</p>
                    <p>Blue ring, center color encodes stop frequency.</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-900/60 p-3">
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full border-[2.4px] border-red-500 bg-gradient-to-br from-red-500 via-yellow-400 to-lime-500 shadow-lg shadow-red-500/20" />
                  <div>
                    <p className="font-semibold text-white">Train station</p>
                    <p>Red ring, center color encodes stop frequency.</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-900/60 p-3">
                  <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-full border border-emerald-400/40 bg-emerald-500/15 px-2 text-[11px] font-black text-emerald-300">18</span>
                  <div>
                    <p className="font-semibold text-white">Cluster badge</p>
                    <p>A grouped marker when zoomed out.</p>
                  </div>
                </div>
                <p className="text-[11px] leading-5 text-slate-400">
                  Ring color shows stop type. Center color shifts from red to green by service frequency.
                </p>
              </div>
            </section>

            <section className="rounded-[2rem] border border-white/10 bg-white/6 p-5 shadow-xl shadow-black/15">
              <div className="flex items-center gap-2 border-b border-white/10 pb-3 text-[10px] font-black uppercase tracking-[0.28em] text-slate-400">
                <Info size={12} /> Data note
              </div>
              <div className="mt-4 space-y-2 text-xs leading-5 text-slate-300">
                <p>
                  Source: {dataSource === 'fallback-dataset' ? 'Fallback dataset' : 'Local GTFS dataset'}
                </p>
                <p>
                  Data is loaded locally from GTFS and rendered in the browser for smooth navigation and click interaction.
                </p>
              </div>
            </section>
          </div>
        </aside>

        <main className="relative flex-1 overflow-hidden bg-[#dfe7ef] lg:h-full">
          <div
            ref={mapContainer}
            className="absolute inset-0 h-full w-full"
          />
          {loadingState.active ? (
            <div className="pointer-events-none absolute inset-0 z-[940] flex items-center justify-center bg-white/10 backdrop-blur-sm px-4">
              <div className="w-full max-w-xl rounded-3xl border border-white/15 bg-slate-950/80 px-5 py-4 text-slate-50 shadow-2xl shadow-black/25 backdrop-blur-xl">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-[0.3em] text-lime-300/80">Loading data</p>
                    <p className="mt-1 text-sm font-semibold text-white">{loadingState.message || 'Daten werden geladen...'}</p>
                  </div>
                  <div className="rounded-full border border-lime-400/20 bg-lime-400/10 px-3 py-1 text-xs font-semibold text-lime-200">
                    {Math.round(loadingState.progress)}%
                  </div>
                </div>
                <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-lime-400 via-emerald-400 to-cyan-300 transition-[width] duration-300 ease-out"
                    style={{ width: `${clamp(loadingState.progress, 0, 100)}%` }}
                  />
                </div>
                <p className="mt-3 text-xs leading-5 text-slate-300">
                  Die Karte wird vorbereitet und die Punktdaten werden im Hintergrund aufgebaut.
                </p>
              </div>
            </div>
          ) : null}
          {!loadingState.active && routeLoadingState.active ? (
            <div className="pointer-events-none absolute inset-0 z-[938] flex items-center justify-center px-4">
              <div className="w-full max-w-md rounded-3xl border border-slate-300/70 bg-white/88 px-5 py-4 text-slate-900 shadow-xl backdrop-blur-md">
                <div className="flex items-center gap-3">
                  <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-slate-300 border-t-emerald-500" />
                  <p className="text-sm font-semibold">{routeLoadingState.message || 'Route wird geladen...'}</p>
                </div>
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-200">
                  <div className="h-full w-[45%] animate-pulse rounded-full bg-gradient-to-r from-emerald-400 via-lime-400 to-emerald-500" />
                </div>
              </div>
            </div>
          ) : null}
          <div className="pointer-events-none absolute left-4 top-4 z-[900] w-[18rem] rounded-2xl border border-slate-700/40 bg-slate-950/82 p-3 text-slate-100 shadow-2xl backdrop-blur-md">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-300">Map legend</p>
            <div className="mt-2">
              <div className="flex items-center justify-between text-[10px] uppercase tracking-wide text-slate-300">
                <span>Low density</span>
                <span>High density</span>
              </div>
              <div className="mt-1 h-2.5 rounded-full bg-gradient-to-r from-red-500 via-yellow-400 to-lime-500" />
              <p className="mt-1 text-[11px] text-slate-300">Base heat square: 9.0 km²</p>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2 text-[11px]">
              <div className="flex items-center gap-2 rounded-xl border border-slate-700/50 bg-slate-900/65 p-2">
                <span className="inline-flex h-4 w-4 rounded-full border-2 border-blue-500 bg-gradient-to-br from-red-500 via-yellow-400 to-lime-500" />
                <span>Bus stop</span>
              </div>
              <div className="flex items-center gap-2 rounded-xl border border-slate-700/50 bg-slate-900/65 p-2">
                <span className="inline-flex h-4 w-4 rounded-full border-2 border-red-500 bg-gradient-to-br from-red-500 via-yellow-400 to-lime-500" />
                <span>Train stop</span>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
