import { useCallback, useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { BusFront, Activity, Info } from 'lucide-react';
import {
  fetchBusStopDots,
  fetchDachBusStops,
  fetchActiveConnectionsHeatmap,
  fetchPopulationHeatmap,
  fetchRouteGeometry,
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
const ACTIVE_CONNECTION_WINDOW_MINUTES = 60;
const STOP_DOTS_MIN_ZOOM = 9;
const STOP_DOTS_FADE_START_ZOOM = 8;
const STOP_DOTS_FADE_FULL_ZOOM = 10;
const STOP_DOT_FETCH_PADDING_BY_ZOOM = {
  low: 0.18,
  medium: 0.12,
  high: 0.08,
};
const BUS_HEATMAP_CACHE_KEY = 'bus-stop-heatmap-summary:v2';
const WEEKDAY_OPTIONS = [
  { value: 0, label: 'Sonntag' },
  { value: 1, label: 'Montag' },
  { value: 2, label: 'Dienstag' },
  { value: 3, label: 'Mittwoch' },
  { value: 4, label: 'Donnerstag' },
  { value: 5, label: 'Freitag' },
  { value: 6, label: 'Samstag' },
];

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

const getStopDotFetchPadding = (zoom) => {
  if (zoom >= 11) {
    return STOP_DOT_FETCH_PADDING_BY_ZOOM.high;
  }

  if (zoom >= 9) {
    return STOP_DOT_FETCH_PADDING_BY_ZOOM.medium;
  }

  return STOP_DOT_FETCH_PADDING_BY_ZOOM.low;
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

const getHeatmapCellKey = (cell) => {
  const projected = projectToWebMercator(cell.lat, cell.lng);
  const xIndex = Math.round(projected.x / SQUARE_SIZE_METERS);
  const yIndex = Math.round(projected.y / SQUARE_SIZE_METERS);
  return `${xIndex}:${yIndex}`;
};

const getCombinedHeatColor = ({ busRatio, populationRatio }) => {
  const safeBusRatio = clamp(Number(busRatio || 0), 0, 1);
  const safePopulationRatio = clamp(Number(populationRatio || 0), 0, 1);
  const hue = 188 - (safeBusRatio * 132);
  const saturation = 90 - (safePopulationRatio * 12);
  const lightness = 20 + (safePopulationRatio * 56);
  return `hsl(${hue.toFixed(1)} ${saturation.toFixed(1)}% ${lightness.toFixed(1)}%)`;
};

const getActiveConnectionsHeatColor = (ratio) => {
  const safeRatio = clamp(Number(ratio || 0), 0, 1);
  const hue = 228 - (safeRatio * 170);
  const saturation = 88;
  const lightness = 18 + (safeRatio * 58);
  return `hsl(${hue.toFixed(1)} ${saturation}% ${lightness.toFixed(1)}%)`;
};

const readCachedBusHeatSummary = () => {
  if (typeof window === 'undefined' || !window.localStorage) {
    return null;
  }

  try {
    const raw = window.localStorage.getItem(BUS_HEATMAP_CACHE_KEY);
    if (!raw) {
      return null;
    }

    const parsed = JSON.parse(raw);
    const summary = parsed?.summary;
    if (!summary || !Array.isArray(summary.points)) {
      return null;
    }

    return {
      source: String(parsed.source || 'bus-heatmap-cache'),
      updatedAt: String(parsed.updatedAt || ''),
      summary: {
        points: summary.points,
        peakCount: Number(summary.peakCount || 0),
        totalStops: Number(summary.totalStops || 0),
        clusterCount: Number(summary.clusterCount || 0),
      },
    };
  } catch {
    return null;
  }
};

const writeCachedBusHeatSummary = (payload) => {
  if (typeof window === 'undefined' || !window.localStorage) {
    return;
  }

  try {
    const summary = payload?.summary;
    if (!summary || !Array.isArray(summary.points)) {
      return;
    }

    window.localStorage.setItem(BUS_HEATMAP_CACHE_KEY, JSON.stringify({
      source: String(payload.source || 'bus-heatmap-cache'),
      updatedAt: String(payload.updatedAt || new Date().toISOString()),
      summary: {
        points: summary.points,
        peakCount: Number(summary.peakCount || 0),
        totalStops: Number(summary.totalStops || 0),
        clusterCount: Number(summary.clusterCount || 0),
      },
    }));
  } catch {
    // Ignore quota / serialization failures.
  }
};

const buildCombinedHeatSummary = (busSummary, populationSummary) => {
  const busPeak = Math.max(Number(busSummary?.peakCount || 0), 1);
  const populationPeak = Math.max(Number(populationSummary?.peakCount || 0), 1);
  const cellsByKey = new Map();

  const upsertCell = (point, source) => {
    const key = getHeatmapCellKey(point);
    if (!cellsByKey.has(key)) {
      cellsByKey.set(key, {
        key,
        lat: Number(point.lat),
        lng: Number(point.lng),
        northWestLat: Number(point.northWestLat),
        northWestLng: Number(point.northWestLng),
        southEastLat: Number(point.southEastLat),
        southEastLng: Number(point.southEastLng),
        busCount: 0,
        populationCount: 0,
      });
    }

    const cell = cellsByKey.get(key);
    const pointCount = Number(point.count || 0);

    if (source === 'bus') {
      cell.busCount += pointCount;
    } else {
      cell.populationCount += pointCount;
    }
  };

  (Array.isArray(busSummary?.points) ? busSummary.points : []).forEach((point) => upsertCell(point, 'bus'));
  (Array.isArray(populationSummary?.points) ? populationSummary.points : []).forEach((point) => upsertCell(point, 'population'));

  const points = Array.from(cellsByKey.values()).map((cell) => {
    const busRatio = clamp(Math.log(cell.busCount + 1) / Math.log(busPeak + 1), 0, 1);
    const populationRatio = clamp(Math.log(cell.populationCount + 1) / Math.log(populationPeak + 1), 0, 1);
    const combinedIntensity = (busRatio + populationRatio) / 2;

    return {
      ...cell,
      busRatio,
      populationRatio,
      combinedIntensity,
      count: combinedIntensity,
    };
  });

  const peakCount = points.reduce((peak, point) => Math.max(peak, point.combinedIntensity), 0);
  const totalStops = Number(busSummary?.totalStops || 0) + Number(populationSummary?.totalStops || 0);
  const clusterCount = points.length;
  const overlapCount = points.filter((point) => point.busCount > 0 && point.populationCount > 0).length;

  return {
    points,
    peakCount,
    totalStops,
    clusterCount,
    overlapCount,
  };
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

const buildHeatPopupHtml = ({ group, peakCount, showBusStops, showTrainStops, activeLayer, activeConnectionsContext = {} }) => {
  const ratio = peakCount > 0 ? clamp(Math.log(group.averageCount + 1) / Math.log(peakCount + 1), 0, 1) : 0;
  const squareColor = getSquareColor(ratio);
  const squareKm2 = (group.cellCount * ((SQUARE_SIZE_METERS * SQUARE_SIZE_METERS) / 1_000_000)).toFixed(1);

  if (activeLayer === 'active-connections') {
    const timeEnabled = Boolean(activeConnectionsContext.enabled);
    const weekdayLabel = String(activeConnectionsContext.weekdayLabel || 'ausgewählter Tag');
    const timeLabel = String(activeConnectionsContext.timeLabel || 'ausgewählte Uhrzeit');
    const windowMinutes = Number(activeConnectionsContext.windowMinutes || ACTIVE_CONNECTION_WINDOW_MINUTES);
    const subtitle = timeEnabled
      ? `${weekdayLabel} um ${timeLabel}, nächste ${windowMinutes} Minuten`
      : 'Zeitfilter aus; alle Fahrplandaten werden angezeigt.';

    return `
      <div style="min-width:260px;max-width:360px">
        <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:12px;margin-bottom:10px">
          <div>
            <div style="font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#64748b;font-weight:700">Aktive Verbindungen</div>
            <div style="font-size:12px;color:#475569;margin-top:2px">${subtitle}</div>
          </div>
          <div style="display:flex;flex-direction:column;align-items:flex-end;gap:4px;font-size:12px;color:#0f172a;font-weight:700">
            <span style="display:inline-block;width:10px;height:10px;border-radius:9999px;background:${getActiveConnectionsHeatColor(ratio)};border:1px solid rgba(15,23,42,0.25)"></span>
            <span>${getHeatIntensityLabel(ratio)}</span>
          </div>
        </div>
        <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-bottom:8px">
          <div style="border:1px solid #e2e8f0;border-radius:14px;padding:10px;background:white">
            <div style="font-size:10px;text-transform:uppercase;letter-spacing:0.12em;color:#64748b">Verfügbare Verbindungen</div>
            <div style="font-size:18px;font-weight:800;color:#0f172a">${NUMBER_FORMAT.format(Number(group.sumCount || 0))}</div>
          </div>
          <div style="border:1px solid #e2e8f0;border-radius:14px;padding:10px;background:white">
            <div style="font-size:10px;text-transform:uppercase;letter-spacing:0.12em;color:#64748b">Durchschnitt pro Zelle</div>
            <div style="font-size:18px;font-weight:800;color:#0f172a">${Number(group.averageCount || 0).toFixed(1)}</div>
          </div>
        </div>
        <div style="border:1px solid #e2e8f0;border-radius:14px;padding:12px;background:linear-gradient(180deg,#ffffff,#f8fafc)">
          <div style="display:flex;justify-content:space-between;gap:12px;margin-bottom:6px;font-size:12px;color:#334155">
            <span>Feldgröße</span>
            <strong>${squareKm2} km²</strong>
          </div>
          <div style="display:flex;justify-content:space-between;gap:12px;margin-bottom:6px;font-size:12px;color:#334155">
            <span>Heatmap-Zellen in Gruppe</span>
            <strong>${NUMBER_FORMAT.format(group.cellCount)}</strong>
          </div>
          <div style="display:flex;justify-content:space-between;gap:12px;font-size:12px;color:#334155">
            <span>Maximale Verfügbarkeit</span>
            <strong>${NUMBER_FORMAT.format(peakCount)}</strong>
          </div>
        </div>
      </div>
    `;
  }

  if (activeLayer === 'combined') {
    const busIntensity = Number(group.busRatio || 0);
    const populationIntensity = Number(group.populationRatio || 0);
    const balanceIndex = 1 - Math.abs(busIntensity - populationIntensity);

    return `
      <div style="min-width:260px;max-width:360px">
        <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:12px;margin-bottom:10px">
          <div>
            <div style="font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#64748b;font-weight:700">Bivariate Heatmap-Zelle</div>
            <div style="font-size:12px;color:#475569;margin-top:2px">Farbton = Haltestellendichte, Helligkeit = Bevölkerungsdichte</div>
          </div>
          <div style="display:flex;flex-direction:column;align-items:flex-end;gap:4px;font-size:12px;color:#0f172a;font-weight:700">
            <span style="display:inline-block;width:10px;height:10px;border-radius:9999px;background:${getCombinedHeatColor({ busRatio: busIntensity, populationRatio: populationIntensity })};border:1px solid rgba(15,23,42,0.25)"></span>
            <span>${getHeatIntensityLabel(ratio)}</span>
          </div>
        </div>
        <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-bottom:8px">
          <div style="border:1px solid #e2e8f0;border-radius:14px;padding:10px;background:white">
            <div style="font-size:10px;text-transform:uppercase;letter-spacing:0.12em;color:#64748b">Haltestellendichte</div>
            <div style="font-size:18px;font-weight:800;color:#0f172a">${(busIntensity * 100).toFixed(0)}%</div>
          </div>
          <div style="border:1px solid #e2e8f0;border-radius:14px;padding:10px;background:white">
            <div style="font-size:10px;text-transform:uppercase;letter-spacing:0.12em;color:#64748b">Bevölkerungsdichte</div>
            <div style="font-size:18px;font-weight:800;color:#0f172a">${(populationIntensity * 100).toFixed(0)}%</div>
          </div>
        </div>
        <div style="border:1px solid #e2e8f0;border-radius:14px;padding:12px;background:linear-gradient(180deg,#ffffff,#f8fafc)">
          <div style="display:flex;justify-content:space-between;gap:12px;margin-bottom:6px;font-size:12px;color:#334155">
            <span>Composite balance</span>
            <strong>${(balanceIndex * 100).toFixed(0)}%</strong>
          </div>
          <div style="display:flex;justify-content:space-between;gap:12px;margin-bottom:6px;font-size:12px;color:#334155">
            <span>Shared cells</span>
            <strong>${group.busCount > 0 && group.populationCount > 0 ? 'Yes' : 'No'}</strong>
          </div>
          <div style="display:flex;justify-content:space-between;gap:12px;font-size:12px;color:#334155">
            <span>Cell size</span>
            <strong>${squareKm2} km²</strong>
          </div>
        </div>
      </div>
    `;
  }

  // Inhalte für die Bevölkerungsansicht
  if (activeLayer === 'population') {
    const populationDensity = group.averageCount || 0;
    const totalPopulation = Number(group.sumCount || 0).toFixed(0);
    const populationPerKm2 = (populationDensity / ((SQUARE_SIZE_METERS * SQUARE_SIZE_METERS) / 1_000_000)).toFixed(0);

    return `
      <div style="min-width:250px;max-width:340px">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:10px">
          <div style="font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#64748b;font-weight:700">Bevölkerungszelle</div>
          <div style="display:flex;align-items:center;gap:6px;font-size:12px;color:#0f172a;font-weight:700">
            <span style="display:inline-block;width:10px;height:10px;border-radius:9999px;background:${squareColor};border:1px solid rgba(15,23,42,0.25)"></span>
            <span>${getHeatIntensityLabel(ratio)}</span>
          </div>
        </div>
        <div style="border:1px solid #e2e8f0;border-radius:14px;padding:10px;background:white;margin-bottom:8px">
          <div style="font-size:10px;text-transform:uppercase;letter-spacing:0.12em;color:#64748b">Gesamtbevölkerung</div>
          <div style="font-size:18px;font-weight:800;color:#0f172a">${NUMBER_FORMAT.format(totalPopulation)}</div>
        </div>
        <div style="border:1px solid #e2e8f0;border-radius:14px;padding:12px;background:linear-gradient(180deg,#ffffff,#f8fafc)">
          <div style="display:flex;justify-content:space-between;gap:12px;margin-bottom:6px;font-size:12px;color:#334155">
            <span>Zellgröße</span>
            <strong>${squareKm2} km²</strong>
          </div>
          <div style="display:flex;justify-content:space-between;gap:12px;margin-bottom:6px;font-size:12px;color:#334155">
            <span>Bevölkerungsdichte</span>
            <strong>${populationPerKm2} Personen/km²</strong>
          </div>
          <div style="display:flex;justify-content:space-between;gap:12px;font-size:12px;color:#334155">
            <span>Durchschnitt pro Rasterzelle</span>
            <strong>${populationDensity.toFixed(1)}</strong>
          </div>
        </div>
      </div>
    `;
  }

  // Inhalte für die Haltestellenansicht
  const visibleBusCount = showBusStops ? Number(group.busCount || 0) : 0;
  const visibleTrainCount = showTrainStops ? Number(group.trainCount || 0) : 0;
  const visibleStopCount = visibleBusCount + visibleTrainCount;
  const showBothCounts = showBusStops && showTrainStops;
  const singleVisibleLabel = showBusStops ? 'Bushaltestellen' : 'Bahnhöfe';
  const singleVisibleCount = showBusStops ? visibleBusCount : visibleTrainCount;

  return `
    <div style="min-width:250px;max-width:340px">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:10px">
        <div style="font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#64748b;font-weight:700">Heatmap-Feld</div>
        <div style="display:flex;align-items:center;gap:6px;font-size:12px;color:#0f172a;font-weight:700">
          <span style="display:inline-block;width:10px;height:10px;border-radius:9999px;background:${squareColor};border:1px solid rgba(15,23,42,0.25)"></span>
          <span>${getHeatIntensityLabel(ratio)}</span>
        </div>
      </div>
      ${showBothCounts ? `
        <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-bottom:8px">
          <div style="border:1px solid #e2e8f0;border-radius:14px;padding:10px;background:white">
            <div style="font-size:10px;text-transform:uppercase;letter-spacing:0.12em;color:#64748b">Bushaltestellen</div>
            <div style="font-size:18px;font-weight:800;color:#0f172a">${NUMBER_FORMAT.format(visibleBusCount)}</div>
          </div>
          <div style="border:1px solid #e2e8f0;border-radius:14px;padding:10px;background:white">
            <div style="font-size:10px;text-transform:uppercase;letter-spacing:0.12em;color:#64748b">Bahnhöfe</div>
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
          <span>Feldgröße</span>
          <strong>${squareKm2} km²</strong>
        </div>
        <div style="display:flex;justify-content:space-between;gap:12px;margin-bottom:6px;font-size:12px;color:#334155">
          <span>Sichtbare Haltestellen</span>
          <strong>${NUMBER_FORMAT.format(visibleStopCount)}</strong>
        </div>
        <div style="display:flex;justify-content:space-between;gap:12px;font-size:12px;color:#334155">
          <span>Durchschnittsdichte / Basisfeld</span>
          <strong>${group.averageCount.toFixed(1)}</strong>
        </div>
      </div>
    </div>
  `;
};

const buildStopPopupHtml = ({ dot, groupCount, busesPerDay, selectedTypeLabel, isGrouped }) => {
  const railTripsPerDay = Number(dot.railTripsPerDay || 0).toFixed(1);
  const avgServiceLabel = dot.isTrainStation
    ? `${railTripsPerDay} Züge / Tag`
    : `${busesPerDay} Busse / Tag`;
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
      const routeName = escapeHtml(routeEntry.name || routeEntry.id || 'Linie');
      const routeColor = escapeHtml(routeEntry.color || '#16a34a');
      return `<button type="button" class="route-popup-link" data-route-id="${routeId}" data-route-name="${routeName}" data-route-color="${routeColor}" style="display:inline-flex;align-items:center;gap:6px;padding:4px 8px;border-radius:9999px;background:#f1f5f9;border:1px solid #cbd5e1;font-size:11px;font-weight:700;color:#0f172a;cursor:pointer"><span style="display:inline-block;width:8px;height:8px;border-radius:9999px;background:${routeColor};border:1px solid rgba(15,23,42,0.2)"></span>${routeName}</button>`;
    }).join('')}</div>`
    : '<div style="margin-top:8px;font-size:12px;color:#64748b">Für diesen Halt ist keine Linienliste verfügbar.</div>';
  const title = escapeHtml(dot.name || (isGrouped ? `${NUMBER_FORMAT.format(groupCount)} zusammengefasste Haltepunkte` : 'Halt'));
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
          <span>Durchschnittsangebot</span>
          <strong>${avgServiceLabel}</strong>
        </div>
        <div style="display:flex;justify-content:space-between;gap:12px;font-size:12px;color:#334155">
          <span>Haltestellentyp</span>
          <strong>${selectedTypeLabel}</strong>
        </div>
      </div>
      <div style="margin-top:10px">
        <div style="font-size:10px;text-transform:uppercase;letter-spacing:0.12em;color:#64748b;font-weight:700">Linien an diesem Halt</div>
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
  const [populationHeatSummary, setPopulationHeatSummary] = useState({ points: [], peakCount: 0, totalStops: 0, clusterCount: 0 });
  const [combinedHeatSummary, setCombinedHeatSummary] = useState({ points: [], peakCount: 0, totalStops: 0, clusterCount: 0, overlapCount: 0 });
  const [activeConnectionsHeatSummary, setActiveConnectionsHeatSummary] = useState({ points: [], peakCount: 0, totalStops: 0, clusterCount: 0 });
  const [activeHeatmapLayer, setActiveHeatmapLayer] = useState('bus-stops'); // 'bus-stops', 'population', 'combined', or 'active-connections'
  const [connectionStatus, setConnectionStatus] = useState('IDLE');
  const [showHeatmap, setShowHeatmap] = useState(true);
  const [heatmapOpacity, setHeatmapOpacity] = useState(0.65);
  const [timeFilterEnabled, setTimeFilterEnabled] = useState(true);
  const [activeConnectionsWeekday, setActiveConnectionsWeekday] = useState(new Date().getDay());
  const [activeConnectionsTime, setActiveConnectionsTime] = useState('08:00');
  const [showBusStops, setShowBusStops] = useState(true);
  const [showTrainStops, setShowTrainStops] = useState(true);
  const [allStopDots, setAllStopDots] = useState([]);
  const [maxBusesPerDay, setMaxBusesPerDay] = useState(1);
  const [loadingState, setLoadingState] = useState({ active: false, progress: 0, message: '' });
  const [routeLoadingState, setRouteLoadingState] = useState({ active: false, message: '' });
  const [timeDataLoading, setTimeDataLoading] = useState(false);

  const mapContainer = useRef(null);
  const mapInstance = useRef(null);
  const heatCanvas = useRef(null);
  const stopDotsLayerRef = useRef(null);
  const stopDotsPaneRef = useRef(null);
  const hasAutoLoaded = useRef(false);
  const activeRequestId = useRef(0);
  const activeConnectionsRequestId = useRef(0);
  const drawSquaresRef = useRef(() => {});
  const drawRafRef = useRef(null);
  const stopDotsCacheRef = useRef(new Map());
  const pointsByBucketRef = useRef(new Map());
  const stopDotsByBucketRef = useRef(new Map());
  const allStopDotsLoadedRef = useRef(false);
  const selectedHeatGroupKeyRef = useRef('');
  const selectedStopIdRef = useRef('');
  const selectedStopMarkerRef = useRef(null);
  const lastStopMarkerClickAtRef = useRef(0);
  const loadingTaskCountRef = useRef(0);
  const loadingHideTimerRef = useRef(null);
  const timeRefreshTimerRef = useRef(null);
  const activeRouteRequestIdRef = useRef(0);
  const prefetchedRouteIdsRef = useRef(new Set());
  const showBusStopsRef = useRef(true);
  const showTrainStopsRef = useRef(true);
  const showHeatmapRef = useRef(showHeatmap);
  const timeFilterEnabledRef = useRef(timeFilterEnabled);
  const activeHeatmapLayerRef = useRef(activeHeatmapLayer);
  const heatSummaryRef = useRef(heatSummary);
  const populationHeatSummaryRef = useRef(populationHeatSummary);
  const combinedHeatSummaryRef = useRef(combinedHeatSummary);
  const activeConnectionsHeatSummaryRef = useRef(activeConnectionsHeatSummary);
  const activeConnectionsWeekdayRef = useRef(activeConnectionsWeekday);
  const activeConnectionsTimeRef = useRef(activeConnectionsTime);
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
    populationHeatSummaryRef.current = populationHeatSummary;
  }, [populationHeatSummary]);

  useEffect(() => {
    combinedHeatSummaryRef.current = combinedHeatSummary;
  }, [combinedHeatSummary]);

  useEffect(() => {
    activeConnectionsHeatSummaryRef.current = activeConnectionsHeatSummary;
  }, [activeConnectionsHeatSummary]);

  useEffect(() => {
    activeConnectionsWeekdayRef.current = activeConnectionsWeekday;
    activeConnectionsTimeRef.current = activeConnectionsTime;
  }, [activeConnectionsWeekday, activeConnectionsTime]);

  useEffect(() => {
    setCombinedHeatSummary(buildCombinedHeatSummary(heatSummary, populationHeatSummary));
  }, [heatSummary, populationHeatSummary]);

  useEffect(() => {
    activeHeatmapLayerRef.current = activeHeatmapLayer;
  }, [activeHeatmapLayer]);

  useEffect(() => {
    showHeatmapRef.current = showHeatmap;
  }, [showHeatmap]);

  useEffect(() => {
    timeFilterEnabledRef.current = timeFilterEnabled;
  }, [timeFilterEnabled]);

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
    const currentHeatSummary = activeHeatmapLayerRef.current === 'population'
      ? populationHeatSummaryRef.current
      : activeHeatmapLayerRef.current === 'combined'
        ? combinedHeatSummaryRef.current
        : activeHeatmapLayerRef.current === 'active-connections'
          ? activeConnectionsHeatSummaryRef.current
          : heatSummaryRef.current;
    const currentShowBusStops = showBusStopsRef.current;
    const currentShowTrainStops = showTrainStopsRef.current;
    const currentShowHeatmap = showHeatmapRef.current;
    const currentActiveLayer = activeHeatmapLayerRef.current;

    if (!map) {
      return;
    }

    if (!currentShowHeatmap) {
      map.closePopup();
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
    const sumCount = groupCells.length
      ? groupCells.reduce((sum, point) => sum + Number(point.count || 0), 0)
      : Number(cell.count || 0);
    const averageCount = groupCells.length
      ? sumCount / groupCells.length
      : cell.count;
    const busCount = groupCells.length
      ? groupCells.reduce((sum, point) => sum + Number(point.busCount || 0), 0)
      : Number(cell.busCount || 0);
    const trainCount = groupCells.length
      ? groupCells.reduce((sum, point) => sum + Number(point.trainCount || 0), 0)
      : Number(cell.trainCount || 0);
    const populationCount = groupCells.length
      ? groupCells.reduce((sum, point) => sum + Number(point.populationCount || 0), 0)
      : Number(cell.populationCount || 0);
    const busRatio = groupCells.length
      ? groupCells.reduce((sum, point) => sum + Number(point.busRatio || 0), 0) / groupCells.length
      : Number(cell.busRatio || 0);
    const populationRatio = groupCells.length
      ? groupCells.reduce((sum, point) => sum + Number(point.populationRatio || 0), 0) / groupCells.length
      : Number(cell.populationRatio || 0);
    const connectionCount = groupCells.length
      ? groupCells.reduce((sum, point) => sum + Number(point.count || 0), 0)
      : Number(cell.count || 0);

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
          populationCount,
          busRatio,
          populationRatio,
          sumCount: currentActiveLayer === 'active-connections' ? connectionCount : sumCount,
        },
        peakCount: Math.max(currentHeatSummary.peakCount || 1, 1),
        showBusStops: currentShowBusStops,
        showTrainStops: currentShowTrainStops,
        activeLayer: currentActiveLayer,
        activeConnectionsContext: {
          enabled: timeFilterEnabledRef.current,
          weekdayLabel: WEEKDAY_OPTIONS.find((option) => option.value === activeConnectionsWeekdayRef.current)?.label || 'Selected day',
          timeLabel: activeConnectionsTimeRef.current,
          windowMinutes: ACTIVE_CONNECTION_WINDOW_MINUTES,
        },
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

    const currentHeatmap = activeHeatmapLayer === 'population'
      ? populationHeatSummary
      : activeHeatmapLayer === 'combined'
        ? combinedHeatSummary
        : activeHeatmapLayer === 'active-connections'
          ? activeConnectionsHeatSummary
          : heatSummary;
    
    if (!currentHeatmap.points.length) {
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
    const peak = Math.max(currentHeatmap.peakCount || 1, 1);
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

      group.sumCount += Number(cell.count || 0);
      group.cellCount += 1;
      group.busRatioSum = (group.busRatioSum || 0) + Number(cell.busRatio || 0);
      group.populationRatioSum = (group.populationRatioSum || 0) + Number(cell.populationRatio || 0);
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
      let fillStyle = getSquareColor(ratio);

      if (activeHeatmapLayer === 'combined') {
        const busRatio = group.cellCount > 0 ? group.busRatioSum / group.cellCount : 0;
        const populationRatio = group.cellCount > 0 ? group.populationRatioSum / group.cellCount : 0;
        fillStyle = getCombinedHeatColor({ busRatio, populationRatio });
      } else if (activeHeatmapLayer === 'active-connections') {
        fillStyle = getActiveConnectionsHeatColor(ratio);
      }

      context.fillStyle = fillStyle;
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
  }, [heatSummary, populationHeatSummary, combinedHeatSummary, activeConnectionsHeatSummary, activeHeatmapLayer, heatmapOpacity, resizeCanvas, showHeatmap]);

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

    const currentHeatmap = activeHeatmapLayer === 'population'
      ? populationHeatSummary
      : activeHeatmapLayer === 'combined'
        ? combinedHeatSummary
        : activeHeatmapLayer === 'active-connections'
          ? activeConnectionsHeatSummary
          : heatSummary;
    
    currentHeatmap.points.forEach((cell) => {
      const latBucket = Math.floor(cell.lat / BUCKET_DEGREES);
      const lngBucket = Math.floor(cell.lng / BUCKET_DEGREES);
      const key = `${latBucket}:${lngBucket}`;

      if (!bucketMap.has(key)) {
        bucketMap.set(key, []);
      }

      bucketMap.get(key).push(cell);
    });

    pointsByBucketRef.current = bucketMap;
  }, [heatSummary, populationHeatSummary, combinedHeatSummary, activeConnectionsHeatSummary, activeHeatmapLayer]);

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

    beginLoadingTask('Loading bus-stop and population heatmaps...', 18);
    setConnectionStatus('LOADING');
    console.info('[App] Heatmap load started', { requestId });

    try {
      const startTime = performance.now();
      const cachedBusHeatSummary = readCachedBusHeatSummary();

      if (cachedBusHeatSummary?.summary) {
        console.info('[App] Using cached bus-stops heatmap summary', {
          clusterCount: cachedBusHeatSummary.summary.clusterCount,
          peakCount: cachedBusHeatSummary.summary.peakCount,
          totalStops: cachedBusHeatSummary.summary.totalStops,
        });
        setLoadingState((previous) => ({
          ...previous,
          message: 'Bus-stop heatmap ready, loading population density...',
        }));
        setHeatSummary(cachedBusHeatSummary.summary);
      }

      const populationPromise = fetchPopulationHeatmap();
      const busStopsPromise = cachedBusHeatSummary
        ? null
        : fetchDachBusStops();

      if (cachedBusHeatSummary) {
        fetchDachBusStops({ forceRefresh: false })
          .then((result) => {
            if (activeRequestId.current !== requestId || !result?.summary) {
              return;
            }

            console.info('[App] Bus-stops heatmap refreshed in background', {
              requestId,
              source: result.source,
              totalStops: result.summary?.totalStops || 0,
              peakCount: result.summary?.peakCount || 0,
              clusterCount: result.summary?.clusterCount || 0,
            });
            setHeatSummary(result.summary || { points: [], peakCount: 0, totalStops: 0, clusterCount: 0 });
            writeCachedBusHeatSummary(result);
          })
          .catch((error) => {
            console.warn('[App] Background bus-stops heatmap refresh failed:', error);
          });
      }

      const [populationResult, busStopsResult] = await Promise.allSettled(
        busStopsPromise ? [populationPromise, busStopsPromise] : [populationPromise]
      ).then((results) => (
        busStopsPromise
          ? [
              results[0].status === 'fulfilled' ? results[0].value : null,
              results[1].status === 'fulfilled' ? results[1].value : null,
            ]
          : [
              results[0].status === 'fulfilled' ? results[0].value : null,
              null,
            ]
      ));

      if (activeRequestId.current !== requestId) {
        console.info('[App] Heatmap load ignored because a newer request exists', { requestId });
        finishLoadingTask(60);
        return;
      }

      // Set bus-stops heatmap when no cache existed.
      if (busStopsResult) {
        console.info('[App] Bus-stops heatmap loaded', {
          requestId,
          elapsedMs: Math.round(performance.now() - startTime),
          source: busStopsResult.source,
          totalStops: busStopsResult.summary?.totalStops || 0,
          peakCount: busStopsResult.summary?.peakCount || 0,
          clusterCount: busStopsResult.summary?.clusterCount || 0,
        });
        setLoadingState((previous) => ({
          ...previous,
          message: 'Bus-stop heatmap loaded, finalizing population data...',
        }));
        setHeatSummary(busStopsResult.summary || { points: [], peakCount: 0, totalStops: 0, clusterCount: 0 });
        writeCachedBusHeatSummary(busStopsResult);
      }

      // Set population heatmap
      if (populationResult) {
        console.info('[App] Population heatmap loaded', {
          requestId,
          elapsedMs: Math.round(performance.now() - startTime),
          source: populationResult.source,
          totalPopulation: populationResult.summary?.totalStops || 0,
          peakDensity: populationResult.summary?.peakCount || 0,
          clusterCount: populationResult.summary?.clusterCount || 0,
        });
        setLoadingState((previous) => ({
          ...previous,
          message: 'Population heatmap loaded, finishing map setup...',
        }));
        setPopulationHeatSummary(populationResult.summary || { points: [], peakCount: 0, totalStops: 0, clusterCount: 0 });
      }

      setConnectionStatus('READY');
      finishLoadingTask(65);
    } catch {
      if (activeRequestId.current !== requestId) {
        finishLoadingTask(60);
        return;
      }

      setConnectionStatus('ERROR');
      finishLoadingTask(100);
    }
  }, [beginLoadingTask, finishLoadingTask]);

  const updateActiveConnectionsHeatmap = useCallback(async ({ weekday, time, timeEnabled, showLoading = true } = {}) => {
    const requestId = activeConnectionsRequestId.current + 1;
    activeConnectionsRequestId.current = requestId;

    const selectedWeekday = Number.isFinite(Number(weekday)) ? Number(weekday) : activeConnectionsWeekdayRef.current;
    const selectedTime = String(time || activeConnectionsTimeRef.current || '08:00');
    const selectedTimeEnabled = typeof timeEnabled === 'boolean' ? timeEnabled : timeFilterEnabledRef.current;

    if (showLoading) {
      setTimeDataLoading(true);
    }

    try {
      const result = await fetchActiveConnectionsHeatmap({
        weekday: selectedWeekday,
        time: selectedTime,
        windowMinutes: ACTIVE_CONNECTION_WINDOW_MINUTES,
        timeEnabled: selectedTimeEnabled,
        forceRefresh: false,
      });

      if (activeConnectionsRequestId.current !== requestId) {
        return;
      }

      setActiveConnectionsHeatSummary(result.summary || { points: [], peakCount: 0, totalStops: 0, clusterCount: 0 });
    } catch (error) {
      if (activeConnectionsRequestId.current !== requestId) {
        return;
      }

      console.error('[App] Failed to load active connections heatmap:', error);
      setActiveConnectionsHeatSummary({ points: [], peakCount: 0, totalStops: 0, clusterCount: 0 });
    } finally {
      if (activeConnectionsRequestId.current === requestId && showLoading) {
        setTimeDataLoading(false);
      }
    }
  }, []);

  const loadAllStopDots = useCallback(async ({ forceRefresh = false } = {}) => {
    const map = mapInstance.current;
    const zoom = map?.getZoom() || 0;

    if (!map || zoom < STOP_DOTS_MIN_ZOOM) {
      stopDotsCacheRef.current.delete('viewport');
      setAllStopDots([]);
      setMaxBusesPerDay(1);
      allStopDotsLoadedRef.current = false;
      return;
    }

    const bounds = map.getBounds();
    const zoomBucket = Math.round(zoom);
    const expandedBounds = bounds.pad(getStopDotFetchPadding(zoom));
    const cacheKey = [
      'viewport',
      zoomBucket,
      expandedBounds.getSouth().toFixed(2),
      expandedBounds.getWest().toFixed(2),
      expandedBounds.getNorth().toFixed(2),
      expandedBounds.getEast().toFixed(2),
    ].join(':');

    let cachedEntry = null;
    if (!forceRefresh) {
      for (const [cachedKey, entry] of stopDotsCacheRef.current.entries()) {
        if (
          entry?.zoomBucket === zoomBucket
          && entry?.bounds
          && entry.bounds.south <= bounds.getSouth()
          && entry.bounds.west <= bounds.getWest()
          && entry.bounds.north >= bounds.getNorth()
          && entry.bounds.east >= bounds.getEast()
        ) {
          cachedEntry = entry;
          console.info('[App] Using cached stop-dot dataset', { cacheKey: cachedKey, points: entry.points?.length || 0 });
          break;
        }
      }
    }

    if (cachedEntry?.points?.length) {
      setAllStopDots(cachedEntry.points);
      setMaxBusesPerDay(cachedEntry.maxBusesPerDay);
      allStopDotsLoadedRef.current = true;
      return;
    }

    console.log('[App] Starting to load all stop dots...');

    try {
      const startTime = performance.now();
      console.log('[App] Fetching stop dots from API...');
      const maxPoints = getStopDotDisplayLimit(zoom);
      const requestedMaxPoints = Number.isFinite(maxPoints)
        ? Math.max(800, Math.min(20000, Math.round(maxPoints * 2)))
        : 20000;
      const result = await fetchBusStopDots({
        south: expandedBounds.getSouth(),
        west: expandedBounds.getWest(),
        north: expandedBounds.getNorth(),
        east: expandedBounds.getEast(),
        maxPoints: requestedMaxPoints,
        timeEnabled: false,
        forceRefresh,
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
      stopDotsCacheRef.current.set(cacheKey, {
        zoomBucket,
        bounds: {
          south: expandedBounds.getSouth(),
          west: expandedBounds.getWest(),
          north: expandedBounds.getNorth(),
          east: expandedBounds.getEast(),
        },
        points: result.points || [],
        maxBusesPerDay: Math.max(1, maxBuses),
      });

      while (stopDotsCacheRef.current.size > 8) {
        const oldestKey = stopDotsCacheRef.current.keys().next().value;
        if (!oldestKey) {
          break;
        }

        stopDotsCacheRef.current.delete(oldestKey);
      }
      console.log('[App] Stop dots loaded successfully', {
        loadedPoints: result.points?.length || 0,
        maxBusesPerDay: Math.max(1, maxBuses),
        cacheKey,
      });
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
    }
  }, []);

  const refreshTimeDependentData = useCallback(async () => {
    setTimeDataLoading(true);
    try {
      await updateActiveConnectionsHeatmap({
        weekday: activeConnectionsWeekdayRef.current,
        time: activeConnectionsTimeRef.current,
        timeEnabled: timeFilterEnabledRef.current,
        showLoading: false,
      });
    } finally {
      setTimeDataLoading(false);
    }
  }, [updateActiveConnectionsHeatmap]);

  const updateStopDots = useCallback(() => {
    const map = mapInstance.current;

    if (!map || !stopDotsLayerRef.current) {
      return;
    }

    const fade = getStopDotsFade(map.getZoom());
    if (fade <= 0) {
      stopDotsLayerRef.current.clearLayers();
      return;
    }

    if (!allStopDotsLoadedRef.current || allStopDots.length === 0) {
      stopDotsLayerRef.current.clearLayers();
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
      const typeLabel = dot.isTrainStation ? 'Bahnhof' : 'Bushaltestelle';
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

  }, [allStopDots, maxBusesPerDay, showBusStops, showTrainStops, drawRouteOnMap, prefetchRouteGeometriesForStop]);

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

      const refreshStopDots = () => {
        loadAllStopDots();
      };

      const onHeatmapClick = (event) => {
        handleHeatmapSquareClick(event);
      };

      mapInstance.current.on('move zoom zoomanim moveend zoomend resize viewreset', redraw);
      mapInstance.current.on('moveend zoomend', refreshStopDots);
      mapInstance.current.on('click', onHeatmapClick);
      window.addEventListener('resize', redraw);

      return () => {
        const map = mapInstance.current;
        map?.off('move zoom zoomanim moveend zoomend resize viewreset', redraw);
        map?.off('moveend zoomend', refreshStopDots);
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
  }, [handleHeatmapSquareClick, loadAllStopDots, resizeCanvas, scheduleDraw, updateStopDotsPaneOpacity]);

  useEffect(() => {
    if (hasAutoLoaded.current) {
      return;
    }

    hasAutoLoaded.current = true;
    updateHeatmap();
    loadAllStopDots();
    refreshTimeDependentData({ showLoading: true });
  }, [updateHeatmap, loadAllStopDots, refreshTimeDependentData]);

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
  }, [heatSummary, populationHeatSummary, combinedHeatSummary, activeConnectionsHeatSummary, scheduleDraw]);

  useEffect(() => {
    if (!hasAutoLoaded.current || !timeFilterEnabled) {
      return undefined;
    }

    if (timeRefreshTimerRef.current) {
      clearTimeout(timeRefreshTimerRef.current);
      timeRefreshTimerRef.current = null;
    }

    timeRefreshTimerRef.current = setTimeout(() => {
      refreshTimeDependentData({ showLoading: false });
    }, 280);

    return () => {
      if (timeRefreshTimerRef.current) {
        clearTimeout(timeRefreshTimerRef.current);
        timeRefreshTimerRef.current = null;
      }
    };
  }, [activeConnectionsWeekday, activeConnectionsTime, timeFilterEnabled, refreshTimeDependentData]);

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

  const currentHeatmap = activeHeatmapLayer === 'population'
    ? populationHeatSummary
    : activeHeatmapLayer === 'combined'
      ? combinedHeatSummary
      : activeHeatmapLayer === 'active-connections'
        ? activeConnectionsHeatSummary
      : heatSummary;

  const activeModeMeta = activeHeatmapLayer === 'population'
    ? {
        title: 'Bevölkerungsdichte',
        subtitle: 'Die Helligkeit kodiert die Bevölkerungsdichte.',
        primaryLabel: 'Gesamtbevölkerung',
        peakLabel: 'Bevölkerungsmaximum',
        cellLabel: 'Bevölkerungszellen',
        filterLabel: 'Verkehrsfilter ausgeblendet',
      }
    : activeHeatmapLayer === 'combined'
      ? {
          title: 'Bivariate Dichte',
          subtitle: 'Der Farbton kodiert die Haltestellendichte; die Helligkeit kodiert die Bevölkerungsdichte.',
          primaryLabel: 'Gemeinsame Hotspots',
          peakLabel: 'Kombiniertes Maximum',
          cellLabel: 'Kombinierte Zellen',
          filterLabel: 'Verkehrsfilter aktiv',
        }
      : activeHeatmapLayer === 'active-connections'
        ? {
            title: 'Aktive Verbindungen',
            subtitle: timeFilterEnabled
              ? `Verfügbare Abfahrten am ${WEEKDAY_OPTIONS.find((option) => option.value === activeConnectionsWeekday)?.label || 'ausgewählten Tag'} um ${activeConnectionsTime}.`
              : 'Zeitfilter aus; alle Fahrplandaten werden angezeigt.',
            primaryLabel: 'Verfügbare Verbindungen',
            peakLabel: 'Verbindungsmaximum',
            cellLabel: 'Verbindungszellen',
            filterLabel: timeFilterEnabled ? 'Tages-/Zeitfilter aktiv' : 'Modus: alle Zeiten',
          }
      : {
          title: 'Haltestellendichte',
          subtitle: 'Der Farbton folgt der Verkehrsintensität von Cyan bis Gelb.',
          primaryLabel: 'Bushaltestellen gesamt',
          peakLabel: 'Maximum Haltestellendichte',
          cellLabel: 'Haltestellenzellen',
          filterLabel: 'Verkehrsfilter aktiv',
        };

  return (
    <div className="h-screen w-full overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(34,197,94,0.16),_transparent_30%),linear-gradient(135deg,_#06101d,_#0b1728_50%,_#09111a)] text-slate-50">
      <div className="flex h-full w-full flex-col overflow-hidden lg:flex-row">
        <aside className="flex max-h-[45vh] w-full min-h-0 flex-col overflow-y-auto border-b border-white/10 bg-slate-950/95 backdrop-blur-2xl shadow-2xl shadow-black/25 lg:max-h-none lg:w-[25rem] lg:border-b-0 lg:border-r">
          <div className="border-b border-white/10 p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.35em] text-lime-300/80">Deutschlandweites ÖPNV-Atlas</p>
                <h1 className="mt-2 text-3xl font-black tracking-tight text-white">EuroBus Atlas</h1>
                <p className="mt-3 max-w-sm text-sm leading-6 text-slate-300">
                  Ein professionelles Dichtewerkzeug für Bushaltestellen und Bahnhöfe, optimiert für schnelles Zoomen und detaillierte Analyse.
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
                <Activity size={12} /> Globale Zeitsteuerung
              </div>

              <div className="mt-4 space-y-3 text-xs text-slate-300">
                <button
                  type="button"
                  onClick={() => setTimeFilterEnabled((previous) => !previous)}
                  role="switch"
                  aria-checked={timeFilterEnabled}
                  className={`flex w-full items-center justify-between rounded-2xl border px-3 py-2 text-left transition-colors ${timeFilterEnabled ? 'border-sky-400/40 bg-sky-500/15' : 'border-white/10 bg-slate-900/60'}`}
                >
                  <span>
                    <span className="block text-[10px] uppercase tracking-[0.18em] text-slate-400">Zeitfilter</span>
                    <span className="block text-sm font-semibold text-white">{timeFilterEnabled ? 'Aktiv' : 'Alle Zeiten'}</span>
                  </span>
                  <span className={`inline-flex h-7 w-12 items-center rounded-full border transition-colors ${timeFilterEnabled ? 'border-sky-300/40 bg-sky-500' : 'border-white/10 bg-slate-700'}`}>
                    <span className={`inline-block h-6 w-6 transform rounded-full bg-white shadow transition-transform ${timeFilterEnabled ? 'translate-x-5' : 'translate-x-1'}`} />
                  </span>
                </button>

                <div className={`grid grid-cols-1 gap-3 sm:grid-cols-2 ${timeFilterEnabled ? '' : 'opacity-55'}`}>
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.18em] text-slate-400">Wochentag</span>
                    <select
                      value={activeConnectionsWeekday}
                      disabled={!timeFilterEnabled}
                      onChange={(event) => setActiveConnectionsWeekday(Number(event.target.value))}
                      className="mt-2 w-full rounded-xl border border-white/10 bg-slate-950/70 px-3 py-2 text-sm text-white outline-none disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {WEEKDAY_OPTIONS.map((option) => (
                        <option key={option.value} value={option.value}>{option.label}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.18em] text-slate-400">Uhrzeit</span>
                    <input
                      type="time"
                      value={activeConnectionsTime}
                      disabled={!timeFilterEnabled}
                      onChange={(event) => setActiveConnectionsTime(event.target.value)}
                      className="mt-2 w-full rounded-xl border border-white/10 bg-slate-950/70 px-3 py-2 text-sm text-white outline-none disabled:cursor-not-allowed disabled:opacity-60"
                    />
                  </div>
                  <p className="sm:col-span-2 text-[11px] leading-5 text-slate-400">
                    {timeFilterEnabled
                      ? `Abfahrten für ${WEEKDAY_OPTIONS.find((option) => option.value === activeConnectionsWeekday)?.label || 'ausgewählten Tag'} um ${activeConnectionsTime} werden angezeigt.`
                      : 'Zeitfilter ist aus. Alle Fahrplandaten werden angezeigt.'}
                  </p>
                  {timeDataLoading ? (
                    <div className="sm:col-span-2 flex items-center gap-2 rounded-2xl border border-sky-400/20 bg-sky-500/10 px-3 py-2 text-sky-100">
                      <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-sky-200 border-t-transparent" />
                      <span className="text-[11px] font-semibold uppercase tracking-[0.18em]">Zeit-Heatmap wird aktualisiert</span>
                    </div>
                  ) : null}
                </div>
              </div>
            </section>

            <section className="rounded-[2rem] border border-white/10 bg-white/6 p-5 shadow-xl shadow-black/15">
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-3">
                <div>
                  <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.28em] text-slate-400">
                    <Activity size={12} /> Heatmap-Modus
                  </div>
                  <h2 className="mt-3 text-lg font-black tracking-tight text-white">Wissenschaftlicher Dichte-Arbeitsbereich</h2>
                  <p className="mt-1 text-xs leading-5 text-slate-400">{activeModeMeta.subtitle}</p>
                </div>
              </div>

              <div className="mt-4 grid gap-2">
                <button
                  type="button"
                  onClick={() => setActiveHeatmapLayer('bus-stops')}
                  aria-pressed={activeHeatmapLayer === 'bus-stops'}
                  className={`rounded-2xl border px-4 py-3 text-left transition-colors ${activeHeatmapLayer === 'bus-stops' ? 'border-cyan-300/50 bg-cyan-500/15 text-white' : 'border-white/10 bg-slate-900/60 text-slate-300 hover:border-white/20 hover:bg-slate-900/80'}`}
                >
                  <span className="block text-[10px] uppercase tracking-[0.18em] text-slate-400">Mode 01</span>
                  <span className="mt-1 block text-sm font-semibold">Bus-stop density</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveHeatmapLayer('population')}
                  aria-pressed={activeHeatmapLayer === 'population'}
                  className={`rounded-2xl border px-4 py-3 text-left transition-colors ${activeHeatmapLayer === 'population' ? 'border-amber-300/50 bg-amber-500/15 text-white' : 'border-white/10 bg-slate-900/60 text-slate-300 hover:border-white/20 hover:bg-slate-900/80'}`}
                >
                  <span className="block text-[10px] uppercase tracking-[0.18em] text-slate-400">Mode 02</span>
                  <span className="mt-1 block text-sm font-semibold">Population density</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveHeatmapLayer('combined')}
                  aria-pressed={activeHeatmapLayer === 'combined'}
                  className={`rounded-2xl border px-4 py-3 text-left transition-colors ${activeHeatmapLayer === 'combined' ? 'border-violet-300/50 bg-violet-500/15 text-white' : 'border-white/10 bg-slate-900/60 text-slate-300 hover:border-white/20 hover:bg-slate-900/80'}`}
                >
                  <span className="block text-[10px] uppercase tracking-[0.18em] text-slate-400">Mode 03</span>
                  <span className="mt-1 block text-sm font-semibold">Combined accessibility index</span>
                </button>

                <div className={`rounded-2xl border px-4 py-3 transition-colors ${activeHeatmapLayer === 'active-connections' ? 'border-sky-300/50 bg-sky-500/15 text-white' : 'border-white/10 bg-slate-900/60 text-slate-300 hover:border-white/20 hover:bg-slate-900/80'}`}>
                  <button
                    type="button"
                    onClick={() => setActiveHeatmapLayer('active-connections')}
                    aria-pressed={activeHeatmapLayer === 'active-connections'}
                    className="flex w-full items-center justify-between text-left"
                  >
                    <span>
                      <span className="block text-[10px] uppercase tracking-[0.18em] text-slate-400">Mode 04</span>
                      <span className="mt-1 block text-sm font-semibold">Active connections</span>
                    </span>
                    <span className={`rounded-full border px-2 py-1 text-[10px] font-bold uppercase tracking-[0.18em] ${activeHeatmapLayer === 'active-connections' ? 'border-sky-300/40 bg-sky-500/20 text-sky-50' : 'border-white/10 bg-slate-950/50 text-slate-400'}`}>
                      {activeHeatmapLayer === 'active-connections' ? 'Selected' : 'Enable'}
                    </span>
                  </button>

                </div>
              </div>
            </section>

            <section className="rounded-[2rem] border border-white/10 bg-white/6 p-5 shadow-xl shadow-black/15">
              <div className="flex items-center gap-2 border-b border-white/10 pb-3 text-[10px] font-black uppercase tracking-[0.28em] text-slate-400">
                <Activity size={12} /> Filters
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
                    <span className="text-[10px] uppercase tracking-[0.18em] text-slate-400">Opacity</span>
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

                {activeHeatmapLayer === 'bus-stops' || activeHeatmapLayer === 'combined' || activeHeatmapLayer === 'active-connections' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => setShowBusStops((previous) => !previous)}
                      role="switch"
                      aria-checked={showBusStops}
                      className={`flex w-full items-center justify-between rounded-2xl border px-3 py-2 text-left transition-colors ${showBusStops ? 'border-cyan-400/40 bg-cyan-500/15' : 'border-white/10 bg-slate-900/60'}`}
                    >
                      <span>
                        <span className="block text-[10px] uppercase tracking-[0.18em] text-slate-400">Bus stops</span>
                        <span className="block text-sm font-semibold text-white">{showBusStops ? 'Included' : 'Excluded'}</span>
                      </span>
                      <span className={`inline-flex h-7 w-12 items-center rounded-full border transition-colors ${showBusStops ? 'border-cyan-300/40 bg-cyan-500' : 'border-white/10 bg-slate-700'}`}>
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
                        <span className="block text-[10px] uppercase tracking-[0.18em] text-slate-400">Train stops</span>
                        <span className="block text-sm font-semibold text-white">{showTrainStops ? 'Included' : 'Excluded'}</span>
                      </span>
                      <span className={`inline-flex h-7 w-12 items-center rounded-full border transition-colors ${showTrainStops ? 'border-rose-300/40 bg-rose-500' : 'border-white/10 bg-slate-700'}`}>
                        <span className={`inline-block h-6 w-6 transform rounded-full bg-white shadow transition-transform ${showTrainStops ? 'translate-x-5' : 'translate-x-1'}`} />
                      </span>
                    </button>

                    {activeHeatmapLayer === 'active-connections' ? (
                      <p className="rounded-2xl border border-sky-400/20 bg-sky-500/10 px-3 py-2 text-[11px] leading-5 text-slate-300">
                        Transit filters stay available in active mode and affect the stop-overlay view on top of the connection heatmap.
                      </p>
                    ) : null}
                  </>
                ) : (
                  <p className="rounded-2xl border border-white/10 bg-slate-900/50 px-3 py-2 text-[11px] leading-5 text-slate-400">
                    Transit filters are disabled for this heatmap mode.
                  </p>
                )}
              </div>
            </section>

            <section className="grid grid-cols-3 gap-3">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-4 shadow-lg shadow-black/10">
                <p className="text-[10px] uppercase tracking-[0.24em] text-slate-400">{activeModeMeta.primaryLabel}</p>
                <p className="mt-2 text-2xl font-black text-white tabular-nums">
                  {activeHeatmapLayer === 'combined'
                    ? NUMBER_FORMAT.format(combinedHeatSummary.overlapCount || 0)
                    : NUMBER_FORMAT.format(currentHeatmap.totalStops)}
                </p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-4 shadow-lg shadow-black/10">
                <p className="text-[10px] uppercase tracking-[0.24em] text-slate-400">{activeModeMeta.peakLabel}</p>
                <p className="mt-2 text-2xl font-black text-white tabular-nums">
                  {activeHeatmapLayer === 'combined'
                    ? `${Math.round((currentHeatmap.peakCount || 0) * 100)}%`
                    : NUMBER_FORMAT.format(currentHeatmap.peakCount)}
                </p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-4 shadow-lg shadow-black/10">
                <p className="text-[10px] uppercase tracking-[0.24em] text-slate-400">{activeModeMeta.cellLabel}</p>
                <p className="mt-2 text-2xl font-black text-white tabular-nums">
                  {NUMBER_FORMAT.format(currentHeatmap.clusterCount)}
                </p>
              </div>
            </section>

            <section className="rounded-[2rem] border border-white/10 bg-white/6 p-5 shadow-xl shadow-black/15">
              <div className="flex items-center gap-2 border-b border-white/10 pb-3 text-[10px] font-black uppercase tracking-[0.28em] text-slate-400">
                <Info size={12} /> Encoding
              </div>
              {activeHeatmapLayer === 'combined' ? (
                <div className="mt-4 space-y-3 text-xs text-slate-300">
                  <div className="grid grid-cols-2 gap-2">
                    <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-3">
                      <p className="text-[10px] uppercase tracking-[0.18em] text-slate-400">Low bus density</p>
                      <div className="mt-2 h-8 rounded-xl bg-gradient-to-br from-cyan-300 via-cyan-500 to-cyan-950" />
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-3">
                      <p className="text-[10px] uppercase tracking-[0.18em] text-slate-400">High bus density</p>
                      <div className="mt-2 h-8 rounded-xl bg-gradient-to-br from-yellow-100 via-yellow-400 to-amber-500" />
                    </div>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-3">
                    <p className="text-[10px] uppercase tracking-[0.18em] text-slate-400">Population brightness</p>
                    <div className="mt-2 h-8 rounded-xl bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.98),rgba(34,197,94,0.25)_45%,rgba(15,23,42,0.98)_100%)]" />
                    <p className="mt-2 text-[11px] leading-5 text-slate-400">Bright cyan = many people, few bus stops. Light yellow = many bus stops, few people.</p>
                  </div>
                </div>
              ) : activeHeatmapLayer === 'population' ? (
                <div className="mt-4 space-y-3 text-xs text-slate-300">
                  <div className="h-4 rounded-full bg-gradient-to-r from-slate-950 via-cyan-100 to-white" />
                  <p className="text-[11px] leading-5 text-slate-400">Contrast follows population density, from dark low-density cells to bright high-density cells.</p>
                </div>
              ) : activeHeatmapLayer === 'active-connections' ? (
                <div className="mt-4 space-y-3 text-xs text-slate-300">
                  <div className="h-4 rounded-full bg-gradient-to-r from-slate-950 via-blue-500 to-yellow-300" />
                  <p className="text-[11px] leading-5 text-slate-400">Dark blue means few available departures. Bright yellow means many connections at the selected weekday and time.</p>
                </div>
              ) : (
                <div className="mt-4 space-y-3 text-xs text-slate-300">
                  <div className="h-4 rounded-full bg-gradient-to-r from-cyan-300 via-yellow-300 to-yellow-500" />
                  <p className="text-[11px] leading-5 text-slate-400">Bus-stop density runs from cyan to yellow, with brighter cells indicating higher population intensity.</p>
                </div>
              )}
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
            {activeHeatmapLayer === 'combined' ? (
              <div className="mt-2 space-y-2">
                <div className="h-3 rounded-full bg-gradient-to-r from-cyan-300 via-cyan-500 to-yellow-400" />
                <div className="grid grid-cols-2 gap-2 text-[10px] uppercase tracking-wide text-slate-300">
                  <span>Low bus density</span>
                  <span className="text-right">High bus density</span>
                </div>
                <p className="text-[11px] text-slate-300">Brightness increases with population density. Bright cyan = many people, few bus stops. Light yellow = many bus stops, few people.</p>
              </div>
            ) : activeHeatmapLayer === 'population' ? (
              <div className="mt-2 space-y-2">
                <div className="h-3 rounded-full bg-gradient-to-r from-slate-950 via-cyan-200 to-white" />
                <div className="grid grid-cols-2 gap-2 text-[10px] uppercase tracking-wide text-slate-300">
                  <span>Low density</span>
                  <span className="text-right">High density</span>
                </div>
                <p className="text-[11px] text-slate-300">Population density uses contrast only; bright cells indicate more people.</p>
              </div>
            ) : activeHeatmapLayer === 'active-connections' ? (
              <div className="mt-2 space-y-2">
                <div className="h-3 rounded-full bg-gradient-to-r from-slate-950 via-blue-500 to-yellow-300" />
                <div className="grid grid-cols-2 gap-2 text-[10px] uppercase tracking-wide text-slate-300">
                  <span>Few connections</span>
                  <span className="text-right">Many connections</span>
                </div>
                <p className="text-[11px] text-slate-300">Active departures in the selected weekday/time window, shown from dark blue to bright yellow.</p>
              </div>
            ) : (
              <div className="mt-2 space-y-2">
                <div className="h-3 rounded-full bg-gradient-to-r from-cyan-300 via-yellow-300 to-yellow-500" />
                <div className="grid grid-cols-2 gap-2 text-[10px] uppercase tracking-wide text-slate-300">
                  <span>Low bus density</span>
                  <span className="text-right">High bus density</span>
                </div>
                <p className="text-[11px] text-slate-300">Bus-stop density runs from cyan to yellow.</p>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
