import React, { useState, useEffect, useRef, useCallback } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { BusFront, Route, MapPin, Activity, Info, Search, Trash2, RefreshCw } from 'lucide-react';
import { fetchDachBusStops, testGeoapifyApiKey } from './api/busStopsApi';

const CONFIG = {
  DEFAULT_CENTER: [47.35, 10.45],
  DEFAULT_ZOOM: 6,
  SEARCH_ZOOM: 12,
  CACHE_KEY: 'dach_bus_stops_v1'
};

const GEOAPIFY_API_KEY = import.meta.env.VITE_GEOAPIFY_API_KEY || '';

const DENSITY_THEMES = {
  CITY: { color: '#ef4444', label: 'City Clusters', icon: BusFront },
  SUBURBAN: { color: '#f59e0b', label: 'Suburban Zones', icon: MapPin },
  COUNTRYSIDE: { color: '#0ea5e9', label: 'Countryside Stops', icon: Route }
};

const createDefaultFilters = () =>
  Object.keys(DENSITY_THEMES).reduce((acc, key) => {
    acc[key] = true;
    return acc;
  }, {});

const DENSITY_CELL_SIZE = 0.03;

const getCellIndex = (value) => Math.floor(value / DENSITY_CELL_SIZE);

const getDensityCategory = (nearbyCount) => {
  if (nearbyCount >= 22) {
    return 'CITY';
  }
  if (nearbyCount >= 7) {
    return 'SUBURBAN';
  }
  return 'COUNTRYSIDE';
};

const addDensityCategory = (stops) => {
  const cellCounts = new Map();

  stops.forEach((stop) => {
    if (typeof stop.lat !== 'number' || typeof stop.lng !== 'number') {
      return;
    }

    const latCell = getCellIndex(stop.lat);
    const lngCell = getCellIndex(stop.lng);
    const cellKey = `${latCell}:${lngCell}`;
    cellCounts.set(cellKey, (cellCounts.get(cellKey) || 0) + 1);
  });

  return stops.map((stop) => {
    if (typeof stop.lat !== 'number' || typeof stop.lng !== 'number') {
      return { ...stop, densityCategory: 'COUNTRYSIDE', nearbyStops: 0 };
    }

    const latCell = getCellIndex(stop.lat);
    const lngCell = getCellIndex(stop.lng);
    let nearbyStops = -1;

    for (let latOffset = -1; latOffset <= 1; latOffset += 1) {
      for (let lngOffset = -1; lngOffset <= 1; lngOffset += 1) {
        const key = `${latCell + latOffset}:${lngCell + lngOffset}`;
        nearbyStops += cellCounts.get(key) || 0;
      }
    }

    const densityCategory = getDensityCategory(Math.max(nearbyStops, 0));
    return {
      ...stop,
      densityCategory,
      nearbyStops: Math.max(nearbyStops, 0)
    };
  });
};

const toStopMap = (stops) =>
  stops.reduce((acc, stop) => {
    acc[stop.id] = stop;
    return acc;
  }, {});

const getCachedStops = () => {
  return {};
};

const App = () => {
  const [busStops, setBusStops] = useState(getCachedStops);
  const [connectionStatus, setConnectionStatus] = useState('IDLE');
  const [dataSource, setDataSource] = useState('local-fallback');
  const [sourceError, setSourceError] = useState('');
  const [keyTestMessage, setKeyTestMessage] = useState('');
  const [isTestingKey, setIsTestingKey] = useState(false);
  const [filters, setFilters] = useState(createDefaultFilters);
  const [searchQuery, setSearchQuery] = useState('');
  const [showResults, setShowResults] = useState(false);

  const mapContainer = useRef(null);
  const mapInstance = useRef(null);
  const markersLayer = useRef(null);
  const markerRefs = useRef({});
  const hasAutoLoaded = useRef(false);
  const activeRequestId = useRef(0);
  const bufferedStopsRef = useRef([]);
  const lastUiFlushRef = useRef(0);
  const flushTimerRef = useRef(null);

  const flushBufferedStops = useCallback((requestId) => {
    if (activeRequestId.current !== requestId) {
      return;
    }

    if (bufferedStopsRef.current.length === 0) {
      return;
    }

    setBusStops(toStopMap(addDensityCategory(bufferedStopsRef.current)));
    lastUiFlushRef.current = Date.now();
  }, []);

  const updateBusStops = useCallback(async () => {
    const requestId = activeRequestId.current + 1;
    activeRequestId.current = requestId;

    console.info('[App] Refresh requested. Key present:', Boolean(GEOAPIFY_API_KEY));
    setConnectionStatus('LOADING');
    try {
      const result = await fetchDachBusStops({
        apiKey: GEOAPIFY_API_KEY,
        onProgress: (progress) => {
          if (activeRequestId.current !== requestId) {
            return;
          }

          setDataSource('geoapify');
          bufferedStopsRef.current = progress.stops;

          const now = Date.now();
          const shouldFlush = now - lastUiFlushRef.current > 750 || progress.count >= 1500;

          if (shouldFlush) {
            if (flushTimerRef.current) {
              clearTimeout(flushTimerRef.current);
              flushTimerRef.current = null;
            }

            flushBufferedStops(requestId);
            return;
          }

          if (!flushTimerRef.current) {
            flushTimerRef.current = window.setTimeout(() => {
              flushTimerRef.current = null;
              flushBufferedStops(requestId);
            }, 750);
          }

          console.info('[App] Progressive load update.', {
            currentCount: progress.count,
            tile: progress.bbox,
            page: progress.page
          });
        }
      });

      if (activeRequestId.current !== requestId) {
        return;
      }

      bufferedStopsRef.current = result.stops;
      if (flushTimerRef.current) {
        clearTimeout(flushTimerRef.current);
        flushTimerRef.current = null;
      }

      flushBufferedStops(requestId);
      setDataSource(result.source);
      setSourceError(result.error || '');
      setConnectionStatus('READY');
      console.info('[App] Data loaded.', { source: result.source, count: result.stops.length, geoapifyError: result.error || '' });
    } catch {
      if (activeRequestId.current !== requestId) {
        return;
      }

      setSourceError('Loading failed. Please verify your API key and Geoapify key restrictions.');
      setConnectionStatus('ERROR');
      console.error('[App] Loading failed completely.');
    }
  }, []);

  useEffect(() => () => {
    if (flushTimerRef.current) {
      clearTimeout(flushTimerRef.current);
    }
  }, []);

  const handleTestApiKey = useCallback(async () => {
    setIsTestingKey(true);
    setKeyTestMessage('Testing API key...');

    const result = await testGeoapifyApiKey(GEOAPIFY_API_KEY);
    const message = result.ok
      ? `API test ok. Sample results: ${result.count}.`
      : `API test failed: ${result.message}`;

    setKeyTestMessage(message);
    setIsTestingKey(false);
  }, []);

  useEffect(() => {
    // Keep filters compatible across HMR/code changes where old state keys may persist.
    setFilters((prev) => {
      const next = createDefaultFilters();
      Object.keys(next).forEach((key) => {
        if (typeof prev[key] === 'boolean') {
          next[key] = prev[key];
        }
      });
      return next;
    });
  }, []);

  useEffect(() => {
    if (mapContainer.current && !mapInstance.current) {
      mapInstance.current = L.map(mapContainer.current, {
        center: CONFIG.DEFAULT_CENTER,
        zoom: CONFIG.DEFAULT_ZOOM,
        zoomControl: false
      });
      L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png').addTo(mapInstance.current);
      markersLayer.current = L.layerGroup().addTo(mapInstance.current);
      L.control.zoom({ position: 'bottomright' }).addTo(mapInstance.current);
    }
  }, []);

  useEffect(() => {
    if (hasAutoLoaded.current) {
      return;
    }

    hasAutoLoaded.current = true;
    updateBusStops();
  }, [updateBusStops]);

  useEffect(() => {
    if (!markersLayer.current) {
      return;
    }

    Object.values(busStops).forEach((stop) => {
      const density = stop.densityCategory || 'COUNTRYSIDE';
      const isVisible = filters[density] ?? true;
      const theme = DENSITY_THEMES[density];

      if (isVisible && theme) {
        if (markerRefs.current[stop.id]) {
          markerRefs.current[stop.id].setLatLng([stop.lat, stop.lng]);
        } else {
          const lines = stop.lines.join(', ');
          const newMarker = L.circleMarker([stop.lat, stop.lng], {
            radius: density === 'CITY' ? 8 : density === 'SUBURBAN' ? 7 : 6,
            fillColor: theme.color,
            color: '#ffffff',
            weight: 2,
            fillOpacity: 0.92
          }).bindPopup(`
            <div style="font-family: sans-serif; min-width: 240px; padding: 5px;">
              <div style="display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 10px; border-bottom: 1px solid #e2e8f0; padding-bottom: 8px;">
                <b style="font-size: 13px; color: #0f172a; line-height: 1.3;">${stop.name}</b>
                <span style="font-size: 10px; color: #334155; background: #e2e8f0; border-radius: 999px; padding: 3px 8px;">${theme.label}</span>
              </div>
              <div style="background: #f8fafc; padding: 10px; border-radius: 10px; font-size: 11px; line-height: 1.55;">
                <div><span style="color: #64748b;">City:</span> <b>${stop.city}</b></div>
                <div><span style="color: #64748b;">Country:</span> <b>${stop.country}</b></div>
                <div><span style="color: #64748b;">Operator:</span> <b>${stop.operator}</b></div>
                <div><span style="color: #64748b;">Lines:</span> <b>${lines || 'N/A'}</b></div>
                <div><span style="color: #64748b;">Nearby stops:</span> <b>${stop.nearbyStops || 0}</b></div>
                <div style="margin-top: 6px; padding-top: 6px; border-top: 1px solid #e2e8f0;"><span style="color: #64748b;">Accessibility:</span> <b>${stop.accessibility}</b></div>
              </div>
            </div>
          `);

          markerRefs.current[stop.id] = newMarker;
          newMarker.addTo(markersLayer.current);
        }
      } else if (markerRefs.current[stop.id]) {
        markersLayer.current.removeLayer(markerRefs.current[stop.id]);
        delete markerRefs.current[stop.id];
      }
    });
  }, [busStops, filters]);

  const clearCache = () => {
    if (window.confirm('Delete all locally cached bus-stop data?')) {
      setBusStops({});
      if (markersLayer.current) {
        markersLayer.current.clearLayers();
      }
      markerRefs.current = {};
      setConnectionStatus('IDLE');
    }
  };

  const handleSearchSelect = (stop) => {
    setSearchQuery('');
    setShowResults(false);
    const targetMarker = markerRefs.current[stop.id];

    if (mapInstance.current && targetMarker) {
      mapInstance.current.flyTo([stop.lat, stop.lng], CONFIG.SEARCH_ZOOM, {
        animate: true,
        duration: 1.1
      });
      mapInstance.current.once('moveend', () => {
        targetMarker.openPopup();
      });
    }
  };

  const allStops = Object.values(busStops);
  const searchRes =
    searchQuery.length > 1
      ? allStops
          .filter((stop) => {
            const q = searchQuery.toLowerCase();
            return (
              stop.name.toLowerCase().includes(q) ||
              stop.city.toLowerCase().includes(q) ||
              stop.country.toLowerCase().includes(q) ||
              stop.id.toLowerCase().includes(q)
            );
          })
          .slice(0, 8)
      : [];

  return (
    <div className="flex h-screen w-full bg-slate-900 font-sans overflow-hidden">
      <aside className="w-80 bg-white border-r border-slate-200 flex flex-col z-[1001] shadow-2xl">
        <div className="p-8 bg-slate-900 text-white shadow-lg relative">
          <BusFront className="absolute -right-4 -top-4 w-20 h-20 text-cyan-500/10 rotate-12" />
          <div className="flex items-center gap-3 relative z-10">
            <div className="p-2 bg-cyan-600 rounded-xl shadow-lg shadow-cyan-500/30">
              <BusFront size={20} className={connectionStatus === 'LOADING' ? 'animate-pulse' : ''} />
            </div>
            <h1 className="text-xl font-black uppercase tracking-tighter leading-none">EuroBus Tracker</h1>
          </div>
          <p className="text-[9px] font-black text-cyan-400 mt-2 tracking-[0.3em] uppercase">DACH Bus Stops</p>
        </div>

        <div className="p-6 space-y-4 flex-1 overflow-y-auto">
          <div className="flex flex-col gap-2">
            <button
              onClick={updateBusStops}
              className={`w-full py-4 rounded-2xl font-black text-xs uppercase shadow-xl transition-all flex items-center justify-center gap-2 ${
                connectionStatus === 'READY' ? 'bg-emerald-600 text-white shadow-emerald-500/20' : 'bg-cyan-600 text-white shadow-cyan-500/20'
              }`}
            >
              <RefreshCw size={14} className={connectionStatus === 'LOADING' ? 'animate-spin' : ''} />
              {connectionStatus === 'LOADING' ? 'Loading Data...' : 'Refresh Bus Stops'}
            </button>

            <button
              onClick={clearCache}
              className="w-full py-3 rounded-2xl font-bold text-[10px] uppercase border-2 border-slate-100 text-slate-400 hover:bg-red-50 hover:text-red-500 hover:border-red-100 transition-all flex items-center justify-center gap-2"
            >
              <Trash2 size={12} />
              Clear Cache
            </button>
            <button
              onClick={handleTestApiKey}
              disabled={isTestingKey}
              className="w-full py-3 rounded-2xl font-bold text-[10px] uppercase border-2 border-cyan-100 text-cyan-700 hover:bg-cyan-50 hover:border-cyan-200 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <Info size={12} />
              {isTestingKey ? 'Testing Key...' : 'Test API Key'}
            </button>
            <p className="text-[10px] text-slate-500 px-1">
              Source: {dataSource === 'geoapify' ? 'Geoapify Places API' : dataSource === 'internal-api' ? 'Internal API dataset' : 'Local fallback dataset'}
            </p>
            {keyTestMessage && (
              <p className="text-[10px] text-slate-600 px-1">
                {keyTestMessage}
              </p>
            )}
            {!GEOAPIFY_API_KEY && (
              <p className="text-[10px] text-amber-600 px-1">
                Add VITE_GEOAPIFY_API_KEY in .env.local to enable live Europe data.
              </p>
            )}
            {sourceError && (
              <p className="text-[10px] text-rose-600 px-1">
                Geoapify info: {sourceError}
              </p>
            )}
          </div>

          <section className="space-y-4 pt-4">
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Density Categories</h3>
            <div className="space-y-2">
              {Object.entries(DENSITY_THEMES).map(([key, theme]) => (
                <div
                  key={key}
                  onClick={() => setFilters((prev) => ({ ...prev, [key]: !prev[key] }))}
                  className={`flex items-center justify-between p-4 rounded-2xl cursor-pointer border-2 transition-all ${
                    filters[key] ? 'bg-slate-50 border-slate-200 shadow-sm' : 'bg-white border-transparent opacity-30 grayscale'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg" style={{ backgroundColor: `${theme.color}15`, color: theme.color }}>
                      <theme.icon size={18} />
                    </div>
                    <span className="text-xs font-bold text-slate-700">{theme.label}</span>
                  </div>
                  <div
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      filters[key] ? 'bg-cyan-600 border-cyan-600' : 'bg-white border-slate-200'
                    }`}
                  >
                    {filters[key] && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <div className="bg-slate-900 p-8 rounded-[2.5rem] text-center mt-auto border border-white/5 relative group shadow-2xl overflow-hidden">
            <Activity size={40} className="absolute -right-2 -bottom-2 text-white/5 group-hover:rotate-12 transition-transform" />
            <p className="text-[9px] font-black text-cyan-400 uppercase tracking-widest mb-1">Visible Stops</p>
            <p className="text-5xl font-black text-white tabular-nums leading-none">{allStops.filter((stop) => (filters[stop.densityCategory || 'COUNTRYSIDE'] ?? true)).length}</p>
          </div>
        </div>
      </aside>

      <main className="flex-1 relative bg-slate-200">
        <div className="absolute top-6 left-1/2 -translate-x-1/2 z-[1002] w-full max-w-md px-4">
          <div className="bg-white/95 backdrop-blur-xl shadow-2xl rounded-2xl flex items-center p-2 border border-white/50 transition-all focus-within:ring-4 focus-within:ring-cyan-600/20">
            <Search className="ml-3 text-slate-400" size={18} />
            <input
              type="text"
              placeholder="Search by stop, city, country or ID..."
              className="w-full bg-transparent border-none outline-none p-3 text-sm font-bold text-slate-700"
              value={searchQuery}
              onChange={(event) => {
                setSearchQuery(event.target.value);
                setShowResults(true);
              }}
              onFocus={() => setShowResults(true)}
            />
          </div>
          {showResults && searchRes.length > 0 && (
            <div className="absolute top-full mt-2 w-full bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-slate-100 overflow-hidden">
              {searchRes.map((stop) => (
                <div
                  key={stop.id}
                  onClick={() => handleSearchSelect(stop)}
                  className="p-4 hover:bg-cyan-50 cursor-pointer flex items-start gap-3 border-b border-slate-50 last:border-none"
                >
                  <div
                    className="mt-0.5 w-3 h-3 rounded-full shadow-lg"
                    style={{
                      backgroundColor: DENSITY_THEMES[stop.densityCategory || 'COUNTRYSIDE']?.color || '#94a3b8',
                      boxShadow: `0 0 10px ${(DENSITY_THEMES[stop.densityCategory || 'COUNTRYSIDE']?.color || '#94a3b8')}66`
                    }}
                  />
                  <div>
                    <p className="text-xs font-black uppercase text-slate-800 leading-none mb-1">{stop.name}</p>
                    <p className="text-[10px] font-bold text-slate-500">
                      {stop.city}, {stop.country}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        <div ref={mapContainer} className="h-full w-full absolute inset-0" style={{ zIndex: 1 }} />
        <div className="absolute bottom-10 left-10 z-[1000] bg-white/90 backdrop-blur-xl p-5 rounded-[2.5rem] shadow-2xl border border-white/50 flex flex-col gap-3 min-w-[200px]">
          <div className="flex items-center gap-2 text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1 pb-2 border-b border-slate-100">
            <Info size={12} /> Color Legend
          </div>
          {Object.entries(DENSITY_THEMES).map(([key, theme]) => (
            <div key={key} className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full shadow-lg" style={{ backgroundColor: theme.color, boxShadow: `0 0 10px ${theme.color}60` }} />
              <span className="text-[11px] font-bold text-slate-600 uppercase tracking-tight">{theme.label}</span>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default App;