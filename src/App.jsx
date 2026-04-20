import React, { useCallback, useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { BusFront, Activity, Info, RefreshCw, Trash2 } from 'lucide-react';
import { fetchDachBusStops, testDataApiConnection } from './api/busStopsApi';

const CONFIG = {
  DEFAULT_BOUNDS: [[45.7, 5.8], [55.1, 15.3]],
};

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

const SQUARE_SIZE_METERS = 3000;
const BUCKET_DEGREES = 0.1;

const getSquareColor = (ratio) => {
  const clamped = clamp(ratio, 0, 1);
  const hue = 5 + clamped * 75;
  return `hsl(${hue} 88% 50%)`;
};

const App = () => {
  const [heatSummary, setHeatSummary] = useState({ points: [], peakCount: 0, totalStops: 0, clusterCount: 0 });
  const [connectionStatus, setConnectionStatus] = useState('IDLE');
  const [dataSource, setDataSource] = useState('local-fallback');
  const [sourceError, setSourceError] = useState('');
  const [keyTestMessage, setKeyTestMessage] = useState('');
  const [isTestingKey, setIsTestingKey] = useState(false);

  const mapContainer = useRef(null);
  const mapInstance = useRef(null);
  const heatCanvas = useRef(null);
  const hasAutoLoaded = useRef(false);
  const activeRequestId = useRef(0);
  const drawSquaresRef = useRef(() => {});
  const drawRafRef = useRef(null);
  const pointsByBucketRef = useRef(new Map());

  const resizeCanvas = useCallback(() => {
    const map = mapInstance.current;
    const canvas = heatCanvas.current;

    if (!map || !canvas) {
      return;
    }

    const size = map.getSize();
    const pixelRatio = window.devicePixelRatio || 1;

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

    if (!heatSummary.points.length) {
      return;
    }

    const bounds = map.getBounds();
    const south = bounds.getSouth();
    const north = bounds.getNorth();
    const west = bounds.getWest();
    const east = bounds.getEast();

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

    const peak = Math.max(heatSummary.peakCount || 1, 1);
    const origin = map.containerPointToLayerPoint([0, 0]);

    visibleCells.forEach((cell) => {
      if (cell.lat < south || cell.lat > north || cell.lng < west || cell.lng > east) {
        return;
      }

      const northWest = cell.northWestLat !== undefined && cell.northWestLng !== undefined
        ? map.latLngToLayerPoint([cell.northWestLat, cell.northWestLng])
        : map.latLngToLayerPoint([
          cell.lat + (SQUARE_SIZE_METERS / 2) / 111320,
          cell.lng - (SQUARE_SIZE_METERS / 2) / (111320 * Math.max(Math.cos((cell.lat * Math.PI) / 180), 0.12)),
        ]);
      const southEast = cell.southEastLat !== undefined && cell.southEastLng !== undefined
        ? map.latLngToLayerPoint([cell.southEastLat, cell.southEastLng])
        : map.latLngToLayerPoint([
          cell.lat - (SQUARE_SIZE_METERS / 2) / 111320,
          cell.lng + (SQUARE_SIZE_METERS / 2) / (111320 * Math.max(Math.cos((cell.lat * Math.PI) / 180), 0.12)),
        ]);

      const x = Math.min(northWest.x, southEast.x) - origin.x;
      const y = Math.min(northWest.y, southEast.y) - origin.y;
      const squareWidth = Math.max(1, Math.abs(southEast.x - northWest.x));
      const squareHeight = Math.max(1, Math.abs(southEast.y - northWest.y));

      const ratio = Math.log(cell.count + 1) / Math.log(peak + 1);
      context.fillStyle = getSquareColor(ratio);
      context.globalAlpha = 0.4 + ratio * 0.55;
      context.fillRect(x, y, squareWidth, squareHeight);
    });

    context.globalAlpha = 1;
  }, [heatSummary, resizeCanvas]);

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

  const updateHeatmap = useCallback(async () => {
    const requestId = activeRequestId.current + 1;
    activeRequestId.current = requestId;

    console.info('[App] Refresh requested. Loading Overpass summary from internal API.');
    setConnectionStatus('LOADING');

    try {
      const result = await fetchDachBusStops({ forceRefresh: true });
      if (activeRequestId.current !== requestId) {
        return;
      }

      setHeatSummary(result.summary || { points: [], peakCount: 0, totalStops: 0, clusterCount: 0 });
      setDataSource(result.source);
      setSourceError(result.error || '');
      setConnectionStatus('READY');

      console.info('[App] Heatmap loaded.', {
        source: result.source,
        totalStops: result.summary?.totalStops || 0,
        clusterCount: result.summary?.clusterCount || 0,
        peakCount: result.summary?.peakCount || 0
      });
    } catch (error) {
      if (activeRequestId.current !== requestId) {
        return;
      }

      console.error('[App] Heatmap loading failed.', error);
      setSourceError(error instanceof Error ? error.message : 'Loading failed. Check the Overpass connection.');
      setConnectionStatus('ERROR');
    }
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
        scrollWheelZoom: true
      });

      L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png').addTo(mapInstance.current);

      L.control.zoom({ position: 'bottomright' }).addTo(mapInstance.current);
      mapInstance.current.fitBounds(CONFIG.DEFAULT_BOUNDS, { padding: [30, 30] });

      const canvas = L.DomUtil.create('canvas', 'leaflet-zoom-animated');
      canvas.style.position = 'absolute';
      canvas.style.pointerEvents = 'none';
      canvas.style.zIndex = '450';
      mapInstance.current.getPanes().overlayPane.appendChild(canvas);
      heatCanvas.current = canvas;
      resizeCanvas();

      const redraw = () => {
        scheduleDraw();
      };

      mapInstance.current.on('move moveend zoom zoomanim zoomend resize viewreset', redraw);
      window.addEventListener('resize', redraw);

      return () => {
        const map = mapInstance.current;
        map?.off('move moveend zoom zoomanim zoomend resize viewreset', redraw);
        window.removeEventListener('resize', redraw);
        if (drawRafRef.current !== null) {
          cancelAnimationFrame(drawRafRef.current);
          drawRafRef.current = null;
        }
        if (heatCanvas.current) {
          heatCanvas.current.remove();
          heatCanvas.current = null;
        }
        // Important for React StrictMode: fully reset map instance so mount re-creates overlay canvas.
        map?.remove();
        mapInstance.current = null;
      };
    }
  }, [resizeCanvas, scheduleDraw]);

  useEffect(() => {
    if (hasAutoLoaded.current) {
      return;
    }

    hasAutoLoaded.current = true;
    updateHeatmap();
  }, [updateHeatmap]);

  useEffect(() => {
    if (!mapInstance.current) {
      return;
    }

    scheduleDraw();
  }, [heatSummary, scheduleDraw]);

  const clearCache = () => {
    if (window.confirm('Clear the currently loaded heatmap data?')) {
      setHeatSummary({ points: [], peakCount: 0, totalStops: 0, clusterCount: 0 });
      if (heatCanvas.current) {
        const context = heatCanvas.current.getContext('2d');
        if (context) {
          context.clearRect(0, 0, heatCanvas.current.width, heatCanvas.current.height);
        }
      }
      setConnectionStatus('IDLE');
    }
  };

  const peakLabel = heatSummary.peakCount > 0 ? `${heatSummary.peakCount} stops in one density cell` : 'No data yet';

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

            <p className="text-[10px] text-slate-500 px-1">
              Source: {dataSource === 'overpass-api-tiled' || dataSource === 'overpass-api-tiled-partial' ? 'Overpass OSM API (tiled DACH)' : dataSource === 'fallback-dataset' ? 'Fallback dataset' : dataSource}
            </p>
            {keyTestMessage && <p className="text-[10px] text-slate-600 px-1">{keyTestMessage}</p>}
            {sourceError && <p className="text-[10px] text-rose-600 px-1">Overpass info: {sourceError}</p>}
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
