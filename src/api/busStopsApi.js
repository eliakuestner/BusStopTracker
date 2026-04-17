const INTERNAL_API_URL = "/api/bus-stops";
const FALLBACK_URL = "/data/europe-bus-stops.json";
const GEOAPIFY_BASE_URL = "https://api.geoapify.com/v2/places";
const LOG_PREFIX = "[BusStopsAPI]";

const DACH_BOUNDS = {
  minLon: 5.8,
  minLat: 45.7,
  maxLon: 15.3,
  maxLat: 55.1
};

const GRID_COLUMNS = 3;
const GRID_ROWS = 3;
const PAGE_LIMIT = 500;
const MAX_CONCURRENT_TILES = 9;
const DACH_COUNTRY_CODES = new Set(["de", "at", "ch"]);
const DACH_COUNTRY_NAMES = new Set(["germany", "austria", "switzerland"]);

const maskKey = (apiKey = "") => {
  if (!apiKey) {
    return "<missing>";
  }
  if (apiKey.length <= 8) {
    return "***";
  }
  return `${apiKey.slice(0, 4)}...${apiKey.slice(-4)}`;
};

const logInfo = (...args) => {
  console.info(LOG_PREFIX, ...args);
};

const logWarn = (...args) => {
  console.warn(LOG_PREFIX, ...args);
};

const logError = (...args) => {
  console.error(LOG_PREFIX, ...args);
};

const createDachGrid = () => {
  const lonStep = (DACH_BOUNDS.maxLon - DACH_BOUNDS.minLon) / GRID_COLUMNS;
  const latStep = (DACH_BOUNDS.maxLat - DACH_BOUNDS.minLat) / GRID_ROWS;
  const boxes = [];

  for (let x = 0; x < GRID_COLUMNS; x += 1) {
    for (let y = 0; y < GRID_ROWS; y += 1) {
      const lon1 = Number((DACH_BOUNDS.minLon + x * lonStep).toFixed(6));
      const lon2 = Number((lon1 + lonStep).toFixed(6));
      const lat1 = Number((DACH_BOUNDS.minLat + y * latStep).toFixed(6));
      const lat2 = Number((lat1 + latStep).toFixed(6));
      boxes.push({ lon1, lat1, lon2, lat2 });
    }
  }

  return boxes;
};

const DACH_GRID = createDachGrid();

const isDachCountry = ({ country, countryCode }) => {
  if (countryCode && DACH_COUNTRY_CODES.has(String(countryCode).toLowerCase())) {
    return true;
  }

  if (country && DACH_COUNTRY_NAMES.has(String(country).toLowerCase())) {
    return true;
  }

  return false;
};

const normalizeStop = (stop) => ({
  id: String(stop.id),
  name: String(stop.name),
  city: String(stop.city),
  country: String(stop.country),
  lat: Number(stop.lat),
  lng: Number(stop.lng),
  type: String(stop.type),
  operator: String(stop.operator),
  lines: Array.isArray(stop.lines) ? stop.lines.map(String) : [],
  accessibility: String(stop.accessibility || "unknown")
});

const normalizeGeoapifyStop = (feature) => {
  const props = feature?.properties || {};
  const category = props.categories || [];
  const isBus = category.some((item) => item.includes("public_transport.bus"));
  const isDach = isDachCountry({ country: props.country, countryCode: props.country_code });

  if (!isBus || !isDach) {
    return null;
  }

  const coords = feature?.geometry?.coordinates || [];
  const [lon, lat] = coords;
  if (typeof lat !== "number" || typeof lon !== "number") {
    return null;
  }

  const hasIntercityHint = /terminal|coach|zob|autogara|otogar|station/i.test(String(props.name || ""));
  const type = hasIntercityHint ? "INTERCITY" : "URBAN";

  return normalizeStop({
    id: String(props.place_id || `${lat}:${lon}:${props.name || "bus-stop"}`),
    name: String(props.name || props.address_line1 || "Unnamed bus stop"),
    city: String(props.city || props.town || props.village || props.county || "Unknown"),
    country: String(props.country || "Unknown"),
    lat,
    lng: lon,
    type,
    operator: String(props.operator || "Unknown"),
    lines: props.datasource?.raw?.ref ? [String(props.datasource.raw.ref)] : [],
    accessibility: props.categories?.includes("wheelchair.yes") ? "wheelchair" : "unknown"
  });
};

const fetchStopsFromUrl = async (url) => {
  logInfo("Fetching local/internal source:", url);
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  const payload = await response.json();
  const stops = Array.isArray(payload) ? payload : payload.stops;
  if (!Array.isArray(stops)) {
    throw new Error("Invalid API response: expected an array of stops");
  }

  return stops.map(normalizeStop);
};

const filterDachStops = (stops) =>
  stops.filter((stop) => isDachCountry({ country: stop.country, countryCode: stop.country_code }));

const fetchGeoapifyTilePage = async ({ apiKey, bbox, offset }) => {
  const { lon1, lat1, lon2, lat2 } = bbox;
  const centerLon = Number(((lon1 + lon2) / 2).toFixed(6));
  const centerLat = Number(((lat1 + lat2) / 2).toFixed(6));
  const params = new URLSearchParams({
    categories: "public_transport.bus",
    filter: `rect:${lon1},${lat1},${lon2},${lat2}`,
    bias: `proximity:${centerLon},${centerLat}`,
    limit: String(PAGE_LIMIT),
    offset: String(offset),
    apiKey
  });

  const response = await fetch(`${GEOAPIFY_BASE_URL}?${params.toString()}`);
  if (!response.ok) {
    throw new Error(`Geoapify request failed with status ${response.status}`);
  }

  const payload = await response.json();
  const features = Array.isArray(payload?.features) ? payload.features : [];
  if (offset === 0) {
    logInfo("Geoapify tile result", bbox, "features:", features.length);
  }
  return features.map(normalizeGeoapifyStop).filter(Boolean);
};

const fetchGeoapifyTile = async ({ apiKey, bbox, onProgress }) => {
  const stopsById = new Map();
  let page = 0;

  while (true) {
    const offset = page * PAGE_LIMIT;
    const stops = await fetchGeoapifyTilePage({ apiKey, bbox, offset });

    stops.forEach((stop) => {
      stopsById.set(stop.id, stop);
    });

    if (typeof onProgress === 'function') {
      onProgress({
        count: stopsById.size,
        stops: Array.from(stopsById.values()),
        bbox,
        page,
        offset
      });
    }

    if (stops.length < PAGE_LIMIT) {
      break;
    }

    page += 1;
  }

  return Array.from(stopsById.values());
};

const runWithConcurrency = async (items, limit, worker) => {
  const queue = [...items];

  const runners = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (queue.length > 0) {
      const item = queue.shift();
      if (!item) {
        return;
      }
      await worker(item);
    }
  });

  await Promise.all(runners);
};

const fetchGeoapifyStops = async (apiKey, onProgress) => {
  const stopsById = new Map();
  logInfo("Starting DACH bus-stop crawl with key", maskKey(apiKey));
  logInfo("Grid tiles:", DACH_GRID.length, "limit:", PAGE_LIMIT, "concurrency:", MAX_CONCURRENT_TILES);

  await runWithConcurrency(DACH_GRID, MAX_CONCURRENT_TILES, async (bbox) => {
    const stops = await fetchGeoapifyTile({
      apiKey,
      bbox,
      onProgress: typeof onProgress === 'function' ? (progress) => {
        if (typeof onProgress === 'function') {
          onProgress({
            ...progress,
            // Keep the UI informed without forcing it to re-process after every single page.
            tileCount: stopsById.size
          });
        }
      } : undefined
    });

    stops.forEach((stop) => {
      stopsById.set(stop.id, stop);
    });

    if (typeof onProgress === "function" && stopsById.size > 0) {
      onProgress({
        count: stopsById.size,
        stops: Array.from(stopsById.values()),
        bbox,
        page: 0,
        offset: 0
      });
    }
  });

  logInfo("Geoapify DACH crawl finished. Unique stops:", stopsById.size);
  return Array.from(stopsById.values());
};

export const testGeoapifyApiKey = async (apiKey) => {
  if (!apiKey) {
    return { ok: false, count: 0, message: "Missing API key." };
  }

  const params = new URLSearchParams({
    categories: "public_transport.bus",
    bias: "proximity:13.405,52.52",
    limit: "20",
    apiKey
  });

  const testUrl = `${GEOAPIFY_BASE_URL}?${params.toString()}`;
  logInfo("Testing Geoapify key", maskKey(apiKey));

  try {
    const response = await fetch(testUrl);
    const payload = await response.json().catch(() => ({}));

    if (!response.ok) {
      const msg = payload?.message || `HTTP ${response.status}`;
      logWarn("Geoapify key test failed:", msg);
      return { ok: false, count: 0, status: response.status, message: msg };
    }

    const count = Array.isArray(payload?.features) ? payload.features.length : 0;
    logInfo("Geoapify key test success. Sample result count:", count);
    return {
      ok: true,
      count,
      status: response.status,
      message: count > 0 ? "API key works and returns data." : "API key works, but this query returned 0 results."
    };
  } catch (error) {
    const msg = error instanceof Error ? error.message : "Network error during key test.";
    logError("Geoapify key test error:", msg);
    return { ok: false, count: 0, message: msg };
  }
};

export const fetchDachBusStops = async ({ apiKey, onProgress } = {}) => {
  let geoapifyError = "";

  logInfo("fetchDachBusStops called. Key present:", Boolean(apiKey));

  if (apiKey) {
    try {
      const geoapifyStops = await fetchGeoapifyStops(apiKey, onProgress);
      if (geoapifyStops.length > 0) {
        logInfo("Using Geoapify source.");
        return { stops: geoapifyStops, source: "geoapify", error: "" };
      }
      geoapifyError = "Geoapify returned no DACH bus stops for the configured search tiles.";
      logWarn(geoapifyError);
    } catch (error) {
      geoapifyError = error instanceof Error ? error.message : "Geoapify request failed.";
      logWarn("Geoapify failed, switching to fallback sources:", geoapifyError);
      // Fall back to local sources if Geoapify is unavailable or quota-limited.
    }
  } else {
    logWarn("No Geoapify API key found. Falling back to local/internal datasets.");
  }

  try {
    const internalStops = filterDachStops(await fetchStopsFromUrl(INTERNAL_API_URL));
    logInfo("Using internal API fallback source (DACH filtered). Count:", internalStops.length);
    return { stops: internalStops, source: "internal-api", error: geoapifyError };
  } catch {
    const fallbackStops = filterDachStops(await fetchStopsFromUrl(FALLBACK_URL));
    logInfo("Using static fallback source (DACH filtered). Count:", fallbackStops.length);
    return { stops: fallbackStops, source: "local-fallback", error: geoapifyError };
  }
};

export const fetchEuropeBusStops = fetchDachBusStops;
