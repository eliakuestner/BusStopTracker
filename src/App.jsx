import React, { useState, useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Radar, Ship, Shield, Anchor, Activity, Info, Search, Trash2, RefreshCw } from 'lucide-react';

/**
 * MARITIME SHADOW TRACKER - SATELLITE VISIBILITY EDITION
 * Fokus: Großschiffe (>100m), Langstrecken-AIS & Cache-Management
 */

const CONFIG = {
  AIS_STREAM_KEY: "2137e76143355e7119e0f9249e1395a61eabd0fe",
  DEFAULT_CENTER: [54.0, 8.0],
  DEFAULT_ZOOM: 7,
  SEARCH_ZOOM: 5,
  BOUNDING_BOX: [[[-90, -180], [90, 180]]],
  CACHE_KEY: "shadow_tracker_v3_satellite"
};

const SHIP_THEMES = {
  CARGO: { color: '#3b82f6', label: 'Groß-Frachter (>100m)', icon: Anchor, minSize: 100 },
  MILITARY: { color: '#ef4444', label: 'Marine / Militär', icon: Shield, minSize: 0 },
  PASSENGER: { color: '#a855f7', label: 'Kreuzfahrtschiffe (>100m)', icon: Ship, minSize: 100 }
};

const getFlagUrl = (mmsi) => {
  const mid = String(mmsi).substring(0, 3);
  const midToISO = { 
    "211": "de", "218": "de", "232": "gb", "235": "gb", "244": "nl", "245": "nl",
    "227": "fr", "205": "be", "247": "it", "209": "cy", "219": "dk", "257": "no",
    "265": "se", "230": "fi", "224": "es", "263": "pt", "255": "pl", "273": "ru",
    "351": "pa", "311": "bs", "304": "ag", "338": "us", "412": "cn", "563": "sg",
    "636": "lr", "538": "mh"
  };
  const iso = midToISO[mid] || "un"; 
  return `https://flagcdn.com/w40/${iso}.png`;
};

const App = () => {
  const [aisShips, setAisShips] = useState(() => {
    const saved = localStorage.getItem(CONFIG.CACHE_KEY);
    return saved ? JSON.parse(saved) : {};
  });

  const [connectionStatus, setConnectionStatus] = useState('OFFLINE');
  const [filters, setFilters] = useState({ CARGO: true, MILITARY: true, PASSENGER: true });
  const [searchQuery, setSearchQuery] = useState("");
  const [showResults, setShowResults] = useState(false);

  const mapContainer = useRef(null);
  const mapInstance = useRef(null);
  const markersLayer = useRef(null);
  const markerRefs = useRef({});
  const ws = useRef(null);

  useEffect(() => {
    if (mapContainer.current && !mapInstance.current) {
      mapInstance.current = L.map(mapContainer.current, { center: CONFIG.DEFAULT_CENTER, zoom: CONFIG.DEFAULT_ZOOM, zoomControl: false });
      L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png').addTo(mapInstance.current);
      markersLayer.current = L.layerGroup().addTo(mapInstance.current);
      L.control.zoom({ position: 'bottomright' }).addTo(mapInstance.current);
    }
    return () => { if (ws.current) { ws.current.onclose = null; ws.current.close(); } };
  }, []);

  useEffect(() => {
    localStorage.setItem(CONFIG.CACHE_KEY, JSON.stringify(aisShips));
  }, [aisShips]);

  useEffect(() => {
    if (!markersLayer.current) return;

    Object.values(aisShips).forEach(ship => {
      const isVisible = filters[ship.type];
      
      if (isVisible && ship.lat !== 0) {
        if (markerRefs.current[ship.id]) {
          markerRefs.current[ship.id].setLatLng([ship.lat, ship.lng]);
        } else {
          const theme = SHIP_THEMES[ship.type];
          const vfUrl = `https://www.vesselfinder.com/vessels/details/${ship.id}`;
          
          const newMarker = L.circleMarker([ship.lat, ship.lng], {
            radius: ship.type === 'MILITARY' ? 10 : 8,
            fillColor: theme.color, color: '#ffffff', weight: 2, fillOpacity: 0.9
          }).bindPopup(`
            <div style="font-family: sans-serif; min-width: 220px; padding: 5px;">
              <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 12px; border-bottom: 2px solid #f1f5f9; padding-bottom: 8px;">
                <img src="${getFlagUrl(ship.id)}" style="width: 24px; height: 24px; border-radius: 50%; object-fit: cover; border: 1px solid #ddd;" />
                <b style="font-size: 14px; text-transform: uppercase; color: #0f172a;">${ship.name}</b>
              </div>
              <div style="background: #f8fafc; padding: 12px; border-radius: 12px; font-size: 11px;">
                <a href="${vfUrl}" target="_blank" rel="noopener noreferrer" style="color: #059669; font-weight: 900; text-decoration: none; display: block; margin-bottom: 5px;">
                  VesselFinder Details ↗
                </a>
                <div style="margin-top: 10px; border-top: 1px solid #e2e8f0; padding-top: 8px; display: flex; justify-content: space-between;">
                  <span style="color: #64748b;">MMSI:</span>
                  <span style="font-weight: 800;">${ship.id}</span>
                </div>
              </div>
            </div>
          `);
          markerRefs.current[ship.id] = newMarker;
          newMarker.addTo(markersLayer.current);
        }
      } else if (markerRefs.current[ship.id]) {
        markersLayer.current.removeLayer(markerRefs.current[ship.id]);
        delete markerRefs.current[ship.id];
      }
    });
  }, [aisShips, filters]);

  // FUNKTION: Cache löschen
  const clearCache = () => {
    if (window.confirm("Möchtest du alle gespeicherten Schiffe aus dem Cache löschen?")) {
      localStorage.removeItem(CONFIG.CACHE_KEY);
      // Alle Marker von der Karte entfernen
      if (markersLayer.current) {
        markersLayer.current.clearLayers();
      }
      markerRefs.current = {};
      setAisShips({});
    }
  };

  const handleSearchSelect = (ship) => {
    setSearchQuery("");
    setShowResults(false);
    const targetMarker = markerRefs.current[ship.id];
    if (mapInstance.current && targetMarker) {
      mapInstance.current.flyTo([ship.lat, ship.lng], CONFIG.SEARCH_ZOOM, { animate: true, duration: 1.2 });
      mapInstance.current.once('moveend', () => { targetMarker.openPopup(); });
    }
  };

  const connectToAIS = () => {
    if (ws.current) ws.current.close();
    setConnectionStatus('CONNECTING');
    ws.current = new WebSocket("wss://stream.aisstream.io/v0/stream");

    ws.current.onopen = () => {
      setConnectionStatus('LIVE');
      ws.current.send(JSON.stringify({
        APIKey: CONFIG.AIS_STREAM_KEY,
        BoundingBoxes: CONFIG.BOUNDING_BOX,
        FilterMessageTypes: ["PositionReport", "ShipStaticData", "LongRangeAisBroadcastMessage", "ExtendedClassBPositionReport"]
      }));
    };

    ws.current.onmessage = async (event) => {
      try {
        const data = await (event.data instanceof Blob ? event.data.text() : event.data);
        const msg = JSON.parse(data);
        const mmsi = msg.MetaData?.MMSI;
        if (!mmsi) return;

        setAisShips(prev => {
          const current = prev[mmsi] || { id: mmsi, lat: 0, lng: 0, name: String(mmsi), type: 'CARGO', length: 0 };
          
          if (msg.MessageType === "ShipStaticData") {
            const sd = msg.Message.ShipStaticData;
            const len = (sd.Dimension?.A || 0) + (sd.Dimension?.B || 0);
            let category = (sd.Type >= 70 && sd.Type <= 79) ? 'CARGO' : (sd.Type === 35) ? 'MILITARY' : (sd.Type >= 60 && sd.Type <= 69) ? 'PASSENGER' : null;

            if (category && (len >= SHIP_THEMES[category].minSize)) {
              return { ...prev, [mmsi]: { ...current, type: category, length: len, name: sd.Name?.trim() || String(mmsi) } };
            }
            const clean = { ...prev }; delete clean[mmsi]; return clean;
          }

          if ((msg.MessageType === "PositionReport" || msg.MessageType === "LongRangeAisBroadcastMessage") && prev[mmsi]) {
            const pos = msg.Message[msg.MessageType];
            return { ...prev, [mmsi]: { ...current, lat: pos.Latitude, lng: pos.Longitude } };
          }
          return prev;
        });
      } catch (e) {}
    };
    ws.current.onclose = () => setConnectionStatus('OFFLINE');
  };

  const searchRes = searchQuery.length > 1 ? Object.values(aisShips).filter(s => s.name.toLowerCase().includes(searchQuery.toLowerCase()) || s.id.toString().includes(searchQuery)).slice(0, 6) : [];

  return (
    <div className="flex h-screen w-full bg-slate-900 font-sans overflow-hidden">
      <aside className="w-80 bg-white border-r border-slate-200 flex flex-col z-[1001] shadow-2xl">
        <div className="p-8 bg-slate-900 text-white shadow-lg relative">
          <Radar className="absolute -right-4 -top-4 w-20 h-20 text-blue-500/10 rotate-12" />
          <div className="flex items-center gap-3 relative z-10">
            <div className="p-2 bg-blue-600 rounded-xl shadow-lg shadow-blue-500/30"><Radar size={20} className="animate-pulse" /></div>
            <h1 className="text-xl font-black uppercase tracking-tighter leading-none">ShadowTracker</h1>
          </div>
          <p className="text-[9px] font-black text-blue-400 mt-2 tracking-[0.3em] uppercase">Satellite Monitoring</p>
        </div>

        <div className="p-6 space-y-4 flex-1 overflow-y-auto">
          {/* Buttons für API und Cache */}
          <div className="flex flex-col gap-2">
            <button onClick={connectToAIS} className={`w-full py-4 rounded-2xl font-black text-xs uppercase shadow-xl transition-all flex items-center justify-center gap-2 ${connectionStatus === 'LIVE' ? 'bg-emerald-600 text-white shadow-emerald-500/20' : 'bg-blue-600 text-white shadow-blue-500/20'}`}>
              <RefreshCw size={14} className={connectionStatus === 'LIVE' ? 'animate-spin' : ''} />
              {connectionStatus === 'LIVE' ? 'LIVE MONITORING...' : 'Positionen aktualisieren'}
            </button>
            
            <button onClick={clearCache} className="w-full py-3 rounded-2xl font-bold text-[10px] uppercase border-2 border-slate-100 text-slate-400 hover:bg-red-50 hover:text-red-500 hover:border-red-100 transition-all flex items-center justify-center gap-2">
              <Trash2 size={12} />
              Cache löschen
            </button>
          </div>

          <section className="space-y-4 pt-4">
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Kategorie-Filter (&gt;100m)</h3>
            <div className="space-y-2">
              {Object.entries(SHIP_THEMES).map(([key, theme]) => (
                <div key={key} onClick={() => setFilters(p => ({ ...p, [key]: !p[key] }))} className={`flex items-center justify-between p-4 rounded-2xl cursor-pointer border-2 transition-all ${filters[key] ? 'bg-slate-50 border-slate-200 shadow-sm' : 'bg-white border-transparent opacity-30 grayscale'}`}>
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg" style={{ backgroundColor: theme.color + '15', color: theme.color }}><theme.icon size={18} /></div>
                    <span className="text-xs font-bold text-slate-700">{theme.label}</span>
                  </div>
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${filters[key] ? 'bg-blue-600 border-blue-600' : 'bg-white border-slate-200'}`}>
                    {filters[key] && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <div className="bg-slate-900 p-8 rounded-[2.5rem] text-center mt-auto border border-white/5 relative group shadow-2xl overflow-hidden">
             <Activity size={40} className="absolute -right-2 -bottom-2 text-white/5 group-hover:rotate-12 transition-transform" />
             <p className="text-[9px] font-black text-blue-400 uppercase tracking-widest mb-1">Objekte im Monitor</p>
             <p className="text-5xl font-black text-white tabular-nums leading-none">{Object.values(aisShips).filter(s => filters[s.type]).length}</p>
          </div>
        </div>
      </aside>

      <main className="flex-1 relative bg-slate-200">
        <div className="absolute top-6 left-1/2 -translate-x-1/2 z-[1002] w-full max-w-md px-4">
          <div className="bg-white/95 backdrop-blur-xl shadow-2xl rounded-2xl flex items-center p-2 border border-white/50 transition-all focus-within:ring-4 focus-within:ring-blue-600/20">
            <Search className="ml-3 text-slate-400" size={18} />
            <input type="text" placeholder="Name oder MMSI suchen..." className="w-full bg-transparent border-none outline-none p-3 text-sm font-bold text-slate-700" value={searchQuery} onChange={(e) => {setSearchQuery(e.target.value); setShowResults(true);}} onFocus={() => setShowResults(true)} />
          </div>
          {showResults && searchRes.length > 0 && (
            <div className="absolute top-full mt-2 w-full bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-slate-100 overflow-hidden">
              {searchRes.map(ship => (
                <div key={ship.id} onClick={() => handleSearchSelect(ship)} className="p-4 hover:bg-blue-50 cursor-pointer flex items-center gap-3 border-b border-slate-50 last:border-none">
                  <img src={getFlagUrl(ship.id)} style={{ width: 24, height: 24, borderRadius: '50%', border: '1px solid #eee' }} />
                  <div><p className="text-xs font-black uppercase text-slate-800 leading-none mb-1">{ship.name}</p><p className="text-[9px] font-bold text-slate-400">MMSI: {ship.id}</p></div>
                </div>
              ))}
            </div>
          )}
        </div>
        <div ref={mapContainer} className="h-full w-full absolute inset-0" style={{ zIndex: 1 }} />
        <div className="absolute bottom-10 left-10 z-[1000] bg-white/90 backdrop-blur-xl p-5 rounded-[2.5rem] shadow-2xl border border-white/50 flex flex-col gap-3 min-w-[200px]">
          <div className="flex items-center gap-2 text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1 pb-2 border-b border-slate-100"><Info size={12} /> Farb-Legende</div>
          {Object.entries(SHIP_THEMES).map(([key, theme]) => (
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