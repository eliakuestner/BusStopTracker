// vite.config.js
import { defineConfig } from "file:///C:/Dokumente/DHBW/Semester_6/Data_Science/BusStopTracker/node_modules/vite/dist/node/index.js";
import react from "file:///C:/Dokumente/DHBW/Semester_6/Data_Science/BusStopTracker/node_modules/@vitejs/plugin-react/dist/index.js";
import tailwindcss from "file:///C:/Dokumente/DHBW/Semester_6/Data_Science/BusStopTracker/node_modules/@tailwindcss/vite/dist/index.mjs";

// src/data/europeBusStops.js
var europeBusStops = [
  {
    id: "DE-BER-ZOB-001",
    name: "Berlin Zentraler Omnibusbahnhof",
    city: "Berlin",
    country: "Germany",
    lat: 52.5096,
    lng: 13.2812,
    type: "INTERCITY",
    operator: "BVG",
    lines: ["M49", "X34", "A05"],
    accessibility: "wheelchair"
  },
  {
    id: "DE-HAM-HBF-001",
    name: "Hamburg Hauptbahnhof/ZOB",
    city: "Hamburg",
    country: "Germany",
    lat: 53.5526,
    lng: 10.0067,
    type: "INTERCITY",
    operator: "HVV",
    lines: ["6", "17", "120"],
    accessibility: "wheelchair"
  },
  {
    id: "FR-PAR-BER-001",
    name: "Paris Bercy Seine",
    city: "Paris",
    country: "France",
    lat: 48.8389,
    lng: 2.3823,
    type: "INTERCITY",
    operator: "RATP",
    lines: ["24", "87", "N32"],
    accessibility: "wheelchair"
  },
  {
    id: "FR-LYO-PER-001",
    name: "Lyon Perrache Bus Station",
    city: "Lyon",
    country: "France",
    lat: 45.7485,
    lng: 4.8256,
    type: "INTERCITY",
    operator: "TCL",
    lines: ["C21", "S1", "31"],
    accessibility: "wheelchair"
  },
  {
    id: "NL-AMS-SLO-001",
    name: "Amsterdam Sloterdijk",
    city: "Amsterdam",
    country: "Netherlands",
    lat: 52.3891,
    lng: 4.8383,
    type: "URBAN",
    operator: "GVB",
    lines: ["15", "22", "369"],
    accessibility: "wheelchair"
  },
  {
    id: "BE-BRU-NOO-001",
    name: "Brussels North Station",
    city: "Brussels",
    country: "Belgium",
    lat: 50.8607,
    lng: 4.3617,
    type: "URBAN",
    operator: "STIB",
    lines: ["14", "57", "88"],
    accessibility: "wheelchair"
  },
  {
    id: "GB-LON-VIC-001",
    name: "London Victoria Coach Station",
    city: "London",
    country: "United Kingdom",
    lat: 51.4932,
    lng: -0.1482,
    type: "INTERCITY",
    operator: "TfL",
    lines: ["11", "24", "C1"],
    accessibility: "wheelchair"
  },
  {
    id: "IE-DUB-BUS-001",
    name: "Dublin Busaras",
    city: "Dublin",
    country: "Ireland",
    lat: 53.3507,
    lng: -6.2517,
    type: "INTERCITY",
    operator: "Dublin Bus",
    lines: ["1", "16", "41"],
    accessibility: "limited"
  },
  {
    id: "ES-MAD-AVE-001",
    name: "Madrid Avenida de America",
    city: "Madrid",
    country: "Spain",
    lat: 40.4386,
    lng: -3.6764,
    type: "URBAN",
    operator: "EMT Madrid",
    lines: ["200", "114", "122"],
    accessibility: "wheelchair"
  },
  {
    id: "ES-BCN-NOR-001",
    name: "Barcelona Nord",
    city: "Barcelona",
    country: "Spain",
    lat: 41.3915,
    lng: 2.1802,
    type: "INTERCITY",
    operator: "TMB",
    lines: ["54", "6", "N7"],
    accessibility: "wheelchair"
  },
  {
    id: "PT-LIS-ORI-001",
    name: "Lisbon Oriente Bus Terminal",
    city: "Lisbon",
    country: "Portugal",
    lat: 38.7677,
    lng: -9.0992,
    type: "INTERCITY",
    operator: "Carris",
    lines: ["705", "708", "744"],
    accessibility: "wheelchair"
  },
  {
    id: "IT-ROM-TIB-001",
    name: "Rome Tiburtina Bus Terminal",
    city: "Rome",
    country: "Italy",
    lat: 41.9106,
    lng: 12.5307,
    type: "INTERCITY",
    operator: "ATAC",
    lines: ["62", "492", "71"],
    accessibility: "wheelchair"
  },
  {
    id: "IT-MIL-LAM-001",
    name: "Milan Lampugnano",
    city: "Milan",
    country: "Italy",
    lat: 45.5052,
    lng: 9.1347,
    type: "INTERCITY",
    operator: "ATM Milano",
    lines: ["68", "90", "91"],
    accessibility: "wheelchair"
  },
  {
    id: "CH-ZRH-CEN-001",
    name: "Zurich Central Bus Station",
    city: "Zurich",
    country: "Switzerland",
    lat: 47.3782,
    lng: 8.5402,
    type: "REGIONAL",
    operator: "VBZ",
    lines: ["31", "46", "N1"],
    accessibility: "wheelchair"
  },
  {
    id: "AT-VIE-EAR-001",
    name: "Vienna Erdberg",
    city: "Vienna",
    country: "Austria",
    lat: 48.1865,
    lng: 16.4204,
    type: "INTERCITY",
    operator: "Wiener Linien",
    lines: ["74A", "77A", "N75"],
    accessibility: "wheelchair"
  },
  {
    id: "CZ-PRA-FLO-001",
    name: "Prague Florenc",
    city: "Prague",
    country: "Czech Republic",
    lat: 50.0907,
    lng: 14.438,
    type: "INTERCITY",
    operator: "PID",
    lines: ["133", "175", "207"],
    accessibility: "wheelchair"
  },
  {
    id: "PL-WAW-ZAC-001",
    name: "Warsaw Zachodnia",
    city: "Warsaw",
    country: "Poland",
    lat: 52.2199,
    lng: 20.9664,
    type: "INTERCITY",
    operator: "ZTM Warszawa",
    lines: ["127", "158", "517"],
    accessibility: "wheelchair"
  },
  {
    id: "HU-BUD-NEP-001",
    name: "Budapest Nepliget",
    city: "Budapest",
    country: "Hungary",
    lat: 47.4757,
    lng: 19.0981,
    type: "INTERCITY",
    operator: "BKK",
    lines: ["103", "200E", "901"],
    accessibility: "limited"
  },
  {
    id: "RO-BUC-FIL-001",
    name: "Bucharest Filaret",
    city: "Bucharest",
    country: "Romania",
    lat: 44.4178,
    lng: 26.0958,
    type: "REGIONAL",
    operator: "STB",
    lines: ["116", "117", "385"],
    accessibility: "limited"
  },
  {
    id: "BG-SOF-CEN-001",
    name: "Sofia Central Bus Station",
    city: "Sofia",
    country: "Bulgaria",
    lat: 42.7107,
    lng: 23.3238,
    type: "INTERCITY",
    operator: "CGM Sofia",
    lines: ["79", "85", "N4"],
    accessibility: "wheelchair"
  },
  {
    id: "GR-ATH-KIF-001",
    name: "Athens Kifisos",
    city: "Athens",
    country: "Greece",
    lat: 37.9957,
    lng: 23.7088,
    type: "INTERCITY",
    operator: "OASA",
    lines: ["049", "051", "A16"],
    accessibility: "limited"
  },
  {
    id: "HR-ZAG-CEN-001",
    name: "Zagreb Central Bus Terminal",
    city: "Zagreb",
    country: "Croatia",
    lat: 45.8052,
    lng: 15.9919,
    type: "INTERCITY",
    operator: "ZET",
    lines: ["218", "234", "268"],
    accessibility: "wheelchair"
  },
  {
    id: "SI-LJU-AUT-001",
    name: "Ljubljana Bus Station",
    city: "Ljubljana",
    country: "Slovenia",
    lat: 46.0582,
    lng: 14.5107,
    type: "REGIONAL",
    operator: "LPP",
    lines: ["2", "9", "27"],
    accessibility: "wheelchair"
  },
  {
    id: "SK-BTS-MNY-001",
    name: "Bratislava Mlynske Nivy",
    city: "Bratislava",
    country: "Slovakia",
    lat: 48.1455,
    lng: 17.1337,
    type: "INTERCITY",
    operator: "DPB",
    lines: ["21", "70", "N72"],
    accessibility: "wheelchair"
  },
  {
    id: "SE-STO-CIT-001",
    name: "Stockholm Cityterminalen",
    city: "Stockholm",
    country: "Sweden",
    lat: 59.3303,
    lng: 18.0568,
    type: "INTERCITY",
    operator: "SL",
    lines: ["1", "3", "4"],
    accessibility: "wheelchair"
  },
  {
    id: "NO-OSL-BUS-001",
    name: "Oslo Bussterminal",
    city: "Oslo",
    country: "Norway",
    lat: 59.9112,
    lng: 10.7602,
    type: "INTERCITY",
    operator: "Ruter",
    lines: ["20", "37", "N54"],
    accessibility: "wheelchair"
  },
  {
    id: "FI-HEL-KAM-001",
    name: "Helsinki Kamppi",
    city: "Helsinki",
    country: "Finland",
    lat: 60.1695,
    lng: 24.9316,
    type: "INTERCITY",
    operator: "HSL",
    lines: ["20", "30", "N2"],
    accessibility: "wheelchair"
  },
  {
    id: "DK-CPH-INE-001",
    name: "Copenhagen Ingerslevsgade",
    city: "Copenhagen",
    country: "Denmark",
    lat: 55.6662,
    lng: 12.5625,
    type: "INTERCITY",
    operator: "Movia",
    lines: ["1A", "7A", "5C"],
    accessibility: "wheelchair"
  },
  {
    id: "EE-TLL-BAL-001",
    name: "Tallinn Bus Station",
    city: "Tallinn",
    country: "Estonia",
    lat: 59.4306,
    lng: 24.7729,
    type: "REGIONAL",
    operator: "TLT",
    lines: ["2", "15", "67"],
    accessibility: "wheelchair"
  },
  {
    id: "LV-RIX-AUT-001",
    name: "Riga International Bus Station",
    city: "Riga",
    country: "Latvia",
    lat: 56.9467,
    lng: 24.112,
    type: "INTERCITY",
    operator: "Rigas Satiksme",
    lines: ["3", "7", "22"],
    accessibility: "limited"
  },
  {
    id: "LT-VNO-CEN-001",
    name: "Vilnius Bus Station",
    city: "Vilnius",
    country: "Lithuania",
    lat: 54.6702,
    lng: 25.2847,
    type: "REGIONAL",
    operator: "Vilniaus Viesasis Transportas",
    lines: ["1", "2G", "88"],
    accessibility: "wheelchair"
  },
  {
    id: "RS-BEG-BAS-001",
    name: "Belgrade Main Bus Station",
    city: "Belgrade",
    country: "Serbia",
    lat: 44.806,
    lng: 20.4568,
    type: "INTERCITY",
    operator: "GSP Beograd",
    lines: ["27", "31", "95"],
    accessibility: "limited"
  },
  {
    id: "TR-IST-ESA-001",
    name: "Istanbul Esenler Otogari",
    city: "Istanbul",
    country: "Turkey",
    lat: 41.0455,
    lng: 28.896,
    type: "INTERCITY",
    operator: "IETT",
    lines: ["33B", "83O", "MK1"],
    accessibility: "limited"
  }
];

// vite.config.js
import fs from "fs";
import path from "path";
import readline from "readline";
import { Pool } from "file:///C:/Dokumente/DHBW/Semester_6/Data_Science/BusStopTracker/node_modules/pg/esm/index.mjs";
import proj4 from "file:///C:/Dokumente/DHBW/Semester_6/Data_Science/BusStopTracker/node_modules/proj4/dist/proj4-src.js";
proj4.defs("EPSG:3035", "+proj=laea +lat_0=52 +lon_0=10 +x_0=4321000 +y_0=3210000 +ellps=GRS80 +units=m +no_defs");
var cachedDachStops = [];
var cacheFilePath = path.join(process.cwd(), "src/data/dachBusStops.json");
try {
  const fileContent = fs.readFileSync(cacheFilePath, "utf-8");
  cachedDachStops = JSON.parse(fileContent);
  console.log(`[Cache] Loaded ${cachedDachStops.length} stops from dachBusStops.json`);
} catch (err) {
  console.log("[Cache] No cached data available; using local GTFS-only fallback");
}
if (USE_DB) {
  cachedDachStops = [];
  console.log("[Cache] DB configured - ignoring local cached dachBusStops.json");
  try {
    if (fs.existsSync(cacheFilePath)) {
      fs.unlinkSync(cacheFilePath);
      console.log("[Cache] Deleted local cache file dachBusStops.json");
    }
  } catch (err) {
    console.warn("[Cache] Could not delete cache file:", err);
  }
}
var germanyBoundaryGeometries = [];
var germanyBoundaryPath = path.join(process.cwd(), "src/data/germanyBoundary.geojson");
try {
  const fileContent = fs.readFileSync(germanyBoundaryPath, "utf-8");
  const parsed = JSON.parse(fileContent);
  if (parsed?.type === "FeatureCollection" && parsed.features?.length > 0) {
    germanyBoundaryGeometries = parsed.features.map((feature) => feature?.geometry).filter((geometry) => geometry?.type === "Polygon" || geometry?.type === "MultiPolygon");
  } else if (parsed?.type === "Feature") {
    if (parsed.geometry?.type === "Polygon" || parsed.geometry?.type === "MultiPolygon") {
      germanyBoundaryGeometries = [parsed.geometry];
    }
  } else if (parsed?.type === "Polygon" || parsed?.type === "MultiPolygon") {
    germanyBoundaryGeometries = [parsed];
  }
  if (germanyBoundaryGeometries.length > 0) {
    console.log(`[Boundary] Loaded Germany boundary geometry (${germanyBoundaryGeometries.length} parts)`);
  } else {
    console.warn("[Boundary] No usable geometry in germanyBoundary.geojson; falling back to bounding box clipping");
  }
} catch (err) {
  console.warn("[Boundary] Could not load germanyBoundary.geojson; falling back to bounding box clipping");
}
var GERMANY_GRID_BOUNDS = {
  minLon: 5.5,
  minLat: 47,
  maxLon: 15.6,
  maxLat: 55.2
};
var pointInRing = (lng, lat, ring) => {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i, i += 1) {
    const xi = ring[i][0];
    const yi = ring[i][1];
    const xj = ring[j][0];
    const yj = ring[j][1];
    const intersects = yi > lat !== yj > lat && lng < (xj - xi) * (lat - yi) / (yj - yi || 1e-12) + xi;
    if (intersects) {
      inside = !inside;
    }
  }
  return inside;
};
var pointInPolygon = (lng, lat, polygonCoordinates) => {
  if (!polygonCoordinates?.length) {
    return false;
  }
  const [outerRing, ...holes] = polygonCoordinates;
  if (!pointInRing(lng, lat, outerRing)) {
    return false;
  }
  for (const hole of holes) {
    if (pointInRing(lng, lat, hole)) {
      return false;
    }
  }
  return true;
};
var isInsideGermanyBorder = (lat, lng) => {
  if (lat < GERMANY_GRID_BOUNDS.minLat || lat > GERMANY_GRID_BOUNDS.maxLat || lng < GERMANY_GRID_BOUNDS.minLon || lng > GERMANY_GRID_BOUNDS.maxLon) {
    return false;
  }
  if (!germanyBoundaryGeometries.length) {
    return true;
  }
  return germanyBoundaryGeometries.some((geometry) => {
    if (geometry.type === "Polygon") {
      return pointInPolygon(lng, lat, geometry.coordinates);
    }
    if (geometry.type === "MultiPolygon") {
      return geometry.coordinates.some(
        (polygonCoordinates) => pointInPolygon(lng, lat, polygonCoordinates)
      );
    }
    return false;
  });
};
var CACHE_TTL_MS = 1e3 * 60 * 30;
var DENSITY_CELL_SIZE_METERS = 3e3;
var MAX_STOP_POINTS_RESPONSE = 12e3;
var MAX_ROUTE_SHAPE_POINTS = 80;
var OSRM_ROUTE_ENDPOINT = "https://router.project-osrm.org/route/v1/driving/";
var RAIL_OVERPASS_TIMEOUT_MS = 7e3;
var RAIL_STOP_SNAP_MAX_DISTANCE_METERS = 1800;
var RAIL_TRACKS_QUERY_PADDING_DEGREES = 0.08;
var RAILWAY_TYPES_PATTERN = "rail|light_rail|subway|tram|narrow_gauge|monorail";
var OVERPASS_ENDPOINTS = [
  "https://overpass.kumi.systems/api/interpreter",
  "https://overpass.private.coffee/api/interpreter"
];
var GTFS_DATASET_CANDIDATES = [
  path.join(process.cwd(), "src/assets/BusStopDataset"),
  path.join(process.cwd(), "src/BusStopDataset")
];
var GTFS_DATASET_DIR = GTFS_DATASET_CANDIDATES.find((candidatePath) => fs.existsSync(candidatePath)) || GTFS_DATASET_CANDIDATES[0];
var BUS_ROUTE_TYPES = /* @__PURE__ */ new Set([3, 11, 700, 701, 702, 704, 715, 716]);
var RAIL_ROUTE_TYPES = /* @__PURE__ */ new Set([0, 1, 2, 5, 6, 7, 12, 100, 101, 102, 106, 109]);
if (!fs.existsSync(GTFS_DATASET_DIR)) {
  console.warn(`[GTFS] Dataset directory not found at ${GTFS_DATASET_DIR}`);
}
var DB_HOST = process.env.DB_HOST || "10.50.15.84";
var DB_PORT = Number(process.env.DB_PORT || 5432);
var DB_USER = process.env.DB_USER || "on23d2g4";
var DB_NAME = process.env.DB_NAME || "on23d2g4";
var DB_PASSWORD = process.env.DB_PASSWORD || process.env.PG_PASSWORD || "on23d2g4password";
var USE_DB = Boolean(DB_HOST && DB_USER && DB_NAME && DB_PASSWORD);
var dbPool = null;
var getDbPool = () => {
  if (!dbPool) {
    dbPool = new Pool({ host: DB_HOST, port: DB_PORT, user: DB_USER, database: DB_NAME, password: DB_PASSWORD, max: 10 });
    dbPool.on("error", (err) => console.error("[DB] Unexpected error on idle client", err));
    console.log("[DB] PostgreSQL pool created", USE_DB ? "(enabled)" : "(disabled - missing password)");
  }
  return dbPool;
};
var dbQuery = async (text, params = []) => {
  const pool = getDbPool();
  const client = await pool.connect();
  try {
    const res = await client.query(text, params);
    return res.rows;
  } finally {
    client.release();
  }
};
var parseGtfsNumber = (value, fallback = 0) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
};
var toRouteDisplayName = ({ id = "", shortName = "", longName = "" }) => {
  const short = String(shortName || "").trim();
  const long = String(longName || "").trim();
  if (short && long) {
    return `${short} - ${long}`;
  }
  if (short) {
    return short;
  }
  if (long) {
    return long;
  }
  return String(id || "").trim();
};
var isBusRouteType = (routeType) => {
  const numericType = parseGtfsNumber(routeType, NaN);
  if (Number.isNaN(numericType)) {
    return true;
  }
  if (BUS_ROUTE_TYPES.has(numericType)) {
    return true;
  }
  return numericType >= 700 && numericType < 800;
};
var isRailRouteType = (routeType) => {
  const numericType = parseGtfsNumber(routeType, NaN);
  if (Number.isNaN(numericType)) {
    return false;
  }
  if (RAIL_ROUTE_TYPES.has(numericType)) {
    return true;
  }
  return numericType >= 100 && numericType < 200;
};
var ensureDbIndexes = async () => {
  if (!USE_DB) return;
  try {
    console.log("[DB] Creating indexes...");
    const indexes = [
      "CREATE INDEX IF NOT EXISTS idx_stops_coords ON stops (stop_lat, stop_lon)",
      "CREATE INDEX IF NOT EXISTS idx_stops_id ON stops (stop_id)",
      "CREATE INDEX IF NOT EXISTS idx_routes_id ON routes (route_id)",
      "CREATE INDEX IF NOT EXISTS idx_routes_type ON routes (route_type)",
      "CREATE INDEX IF NOT EXISTS idx_trips_route ON trips (route_id)",
      "CREATE INDEX IF NOT EXISTS idx_trips_service ON trips (service_id)",
      "CREATE INDEX IF NOT EXISTS idx_stop_times_trip ON stop_times (trip_id)",
      "CREATE INDEX IF NOT EXISTS idx_stop_times_stop ON stop_times (stop_id)",
      "CREATE INDEX IF NOT EXISTS idx_calendar_service ON calendar (service_id)",
      "CREATE INDEX IF NOT EXISTS idx_calendar_dates_service ON calendar_dates (service_id)",
      "CREATE INDEX IF NOT EXISTS idx_population_grid_coords ON population_grid (lat, lng)"
    ];
    for (const sql of indexes) {
      await dbQuery(sql);
    }
    console.log("[DB] Indexes created/verified");
  } catch (err) {
    console.warn("[DB] Could not create indexes (they may already exist):", err.message);
  }
};
var laea2wgs84 = (x, y) => {
  const [lng, lat] = proj4("EPSG:3035", "WGS84", [Number(x), Number(y)]);
  return { lat: Number(lat.toFixed(6)), lng: Number(lng.toFixed(6)) };
};
var initializePopulationData = async () => {
  if (!USE_DB) {
    console.log("[Population] DB not configured, skipping population data initialization");
    return;
  }
  try {
    console.log("[Population] Checking population_grid table...");
    await dbQuery(`
      CREATE TABLE IF NOT EXISTS population_grid (
        id SERIAL PRIMARY KEY,
        grid_id VARCHAR(50) UNIQUE NOT NULL,
        x_epsg3035 BIGINT,
        y_epsg3035 BIGINT,
        lat DECIMAL(10, 6),
        lng DECIMAL(10, 6),
        population_count INTEGER,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    const checkRows = await dbQuery("SELECT COUNT(*) as cnt FROM population_grid");
    const rowCount = checkRows[0]?.cnt || 0;
    if (rowCount > 0) {
      console.log(`[Population] Table already populated with ${rowCount} rows`);
      return;
    }
    console.log("[Population] Table is empty, preparing to import CSV data...");
    const populationCsvPath = "c:\\Dokumente\\DHBW\\Semester_6\\Data_Science\\Datensatz Bev\xF6lkerung\\Zensus2022_Bevoelkerungszahl\\Zensus2022_Bevoelkerungszahl_1km-Gitter.csv";
    if (!fs.existsSync(populationCsvPath)) {
      console.warn(`[Population] CSV file not found at ${populationCsvPath}`);
      return;
    }
    const startTime = performance.now();
    let importedCount = 0;
    let headerParsed = false;
    let gridIdIdx = -1, xIdx = -1, yIdx = -1, populationIdx = -1;
    const readPopulation = readline.createInterface({
      input: fs.createReadStream(populationCsvPath, { encoding: "utf-8" }),
      crlfDelay: Infinity
    });
    for await (const line of readPopulation) {
      if (!line.trim()) continue;
      const fields = line.split(";");
      if (!headerParsed) {
        gridIdIdx = fields.indexOf("GITTER_ID_1km");
        xIdx = fields.indexOf("x_mp_1km");
        yIdx = fields.indexOf("y_mp_1km");
        populationIdx = fields.indexOf("Einwohner");
        headerParsed = true;
        console.log(`[Population] CSV headers parsed: gridId=${gridIdIdx}, x=${xIdx}, y=${yIdx}, pop=${populationIdx}`);
        continue;
      }
      const gridId = fields[gridIdIdx]?.trim();
      const x = parseInt(fields[xIdx], 10);
      const y = parseInt(fields[yIdx], 10);
      const population = parseInt(fields[populationIdx], 10);
      if (!gridId || !Number.isFinite(x) || !Number.isFinite(y) || !Number.isFinite(population)) {
        continue;
      }
      const { lat, lng } = laea2wgs84(x, y);
      try {
        await dbQuery(`
          INSERT INTO population_grid (grid_id, x_epsg3035, y_epsg3035, lat, lng, population_count)
          VALUES ($1, $2, $3, $4, $5, $6)
          ON CONFLICT (grid_id) DO UPDATE SET population_count = $6
        `, [gridId, x, y, lat, lng, population]);
        importedCount++;
        if (importedCount % 1e4 === 0) {
          console.log(`[Population] Imported ${importedCount} records...`);
        }
      } catch (err) {
        console.warn(`[Population] Failed to import row for grid ${gridId}:`, err.message);
      }
    }
    const duration = performance.now() - startTime;
    console.log(`[Population] Import complete: ${importedCount} rows imported in ${duration.toFixed(0)}ms`);
  } catch (err) {
    console.error("[Population] Failed to initialize population data:", err);
  }
};
var getDeterministicRouteColor = (routeId, routeColor = "") => {
  const normalizedColor = String(routeColor || "").trim();
  if (/^[0-9a-fA-F]{6}$/.test(normalizedColor)) {
    return `#${normalizedColor}`;
  }
  const key = String(routeId || "route");
  let hash = 0;
  for (let index = 0; index < key.length; index += 1) {
    hash = (hash << 5) - hash + key.charCodeAt(index);
    hash |= 0;
  }
  const hue = Math.abs(hash) % 360;
  return `hsl(${hue} 84% 52%)`;
};
var sampleRouteStops = (stops) => {
  if (stops.length <= MAX_ROUTE_SHAPE_POINTS) {
    return stops;
  }
  const stride = Math.ceil(stops.length / MAX_ROUTE_SHAPE_POINTS);
  const sampled = [];
  for (let index = 0; index < stops.length; index += stride) {
    sampled.push(stops[index]);
  }
  const last = stops[stops.length - 1];
  if (sampled[sampled.length - 1] !== last) {
    sampled.push(last);
  }
  return sampled;
};
var removeConsecutiveDuplicateCoords = (points) => {
  const deduped = [];
  points.forEach((point) => {
    const previous = deduped[deduped.length - 1];
    if (!previous || previous.lat !== point.lat || previous.lng !== point.lng) {
      deduped.push(point);
    }
  });
  return deduped;
};
var toDisplayRouteName = (route) => {
  const shortName = String(route.shortName || "").trim();
  const longName = String(route.longName || "").trim();
  if (shortName && longName) {
    return `${shortName} - ${longName}`;
  }
  if (shortName) {
    return shortName;
  }
  if (longName) {
    return longName;
  }
  return route.id;
};
var routeGeometryCache = /* @__PURE__ */ new Map();
var distanceMeters = (pointA, pointB) => {
  const dLat = (pointA.lat - pointB.lat) * 111320;
  const avgLatRad = (pointA.lat + pointB.lat) / 2 * (Math.PI / 180);
  const metersPerLon = 111320 * Math.cos(avgLatRad);
  const dLng = (pointA.lng - pointB.lng) * metersPerLon;
  return Math.sqrt(dLat * dLat + dLng * dLng);
};
var buildRailwayRouteQuery = ({ south, west, north, east }) => `
[out:json][timeout:25];
(
  way["railway"~"${RAILWAY_TYPES_PATTERN}"](${south},${west},${north},${east});
);
out geom;
`;
var fetchOverpassRailwayPayload = async (query) => {
  let lastError = null;
  for (const endpoint of OVERPASS_ENDPOINTS) {
    const abortController = new AbortController();
    const timeoutId = setTimeout(() => {
      abortController.abort();
    }, RAIL_OVERPASS_TIMEOUT_MS);
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Accept": "application/json",
          "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
          "User-Agent": "BusStopTracker/1.0"
        },
        body: `data=${encodeURIComponent(query)}`,
        signal: abortController.signal
      });
      if (!response.ok) {
        throw new Error(`Overpass ${endpoint} failed: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      lastError = error;
    } finally {
      clearTimeout(timeoutId);
    }
  }
  throw lastError || new Error("All Overpass railway endpoints failed.");
};
var toRailGraphNodeKey = (lat, lng) => `${lat.toFixed(6)}:${lng.toFixed(6)}`;
var buildRailGraphFromWays = (elements = []) => {
  const nodesByKey = /* @__PURE__ */ new Map();
  const adjacency = /* @__PURE__ */ new Map();
  const ensureNode = (lat, lng) => {
    const key = toRailGraphNodeKey(lat, lng);
    if (!nodesByKey.has(key)) {
      nodesByKey.set(key, { lat, lng });
      adjacency.set(key, []);
    }
    return key;
  };
  const linkNodes = (keyA, keyB) => {
    if (!keyA || !keyB || keyA === keyB) {
      return;
    }
    const pointA = nodesByKey.get(keyA);
    const pointB = nodesByKey.get(keyB);
    if (!pointA || !pointB) {
      return;
    }
    const weight = distanceMeters(pointA, pointB);
    adjacency.get(keyA).push({ key: keyB, weight });
    adjacency.get(keyB).push({ key: keyA, weight });
  };
  elements.forEach((element) => {
    if (element?.type !== "way" || !Array.isArray(element.geometry) || element.geometry.length < 2) {
      return;
    }
    let previousKey = "";
    element.geometry.forEach((coord) => {
      const lat = Number(coord?.lat);
      const lng = Number(coord?.lon);
      if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
        return;
      }
      const currentKey = ensureNode(lat, lng);
      if (previousKey) {
        linkNodes(previousKey, currentKey);
      }
      previousKey = currentKey;
    });
  });
  return {
    nodesByKey,
    adjacency
  };
};
var findNearestRailGraphNode = (nodesByKey, point, maxDistanceMeters = RAIL_STOP_SNAP_MAX_DISTANCE_METERS) => {
  let nearestKey = "";
  let nearestDistance = Number.POSITIVE_INFINITY;
  nodesByKey.forEach((candidate, key) => {
    const distance = distanceMeters(candidate, point);
    if (distance < nearestDistance) {
      nearestDistance = distance;
      nearestKey = key;
    }
  });
  if (!nearestKey || nearestDistance > maxDistanceMeters) {
    return "";
  }
  return nearestKey;
};
var findShortestPathOnRailGraph = (adjacency, startKey, endKey) => {
  if (!adjacency.has(startKey) || !adjacency.has(endKey)) {
    return [];
  }
  const distances = /* @__PURE__ */ new Map();
  const previous = /* @__PURE__ */ new Map();
  const queue = /* @__PURE__ */ new Set();
  adjacency.forEach((_, key) => {
    distances.set(key, Number.POSITIVE_INFINITY);
    queue.add(key);
  });
  distances.set(startKey, 0);
  while (queue.size > 0) {
    let currentKey = "";
    let currentDistance = Number.POSITIVE_INFINITY;
    queue.forEach((key) => {
      const distance = distances.get(key) || Number.POSITIVE_INFINITY;
      if (distance < currentDistance) {
        currentDistance = distance;
        currentKey = key;
      }
    });
    if (!currentKey || currentDistance === Number.POSITIVE_INFINITY) {
      break;
    }
    queue.delete(currentKey);
    if (currentKey === endKey) {
      break;
    }
    const neighbors = adjacency.get(currentKey) || [];
    neighbors.forEach((neighbor) => {
      if (!queue.has(neighbor.key)) {
        return;
      }
      const altDistance = currentDistance + neighbor.weight;
      if (altDistance < (distances.get(neighbor.key) || Number.POSITIVE_INFINITY)) {
        distances.set(neighbor.key, altDistance);
        previous.set(neighbor.key, currentKey);
      }
    });
  }
  if ((distances.get(endKey) || Number.POSITIVE_INFINITY) === Number.POSITIVE_INFINITY) {
    return [];
  }
  const path2 = [];
  let current = endKey;
  while (current) {
    path2.push(current);
    if (current === startKey) {
      break;
    }
    current = previous.get(current);
  }
  if (path2[path2.length - 1] !== startKey) {
    return [];
  }
  return path2.reverse();
};
var buildRoutePolylineOnRail = async (stopPoints) => {
  const points = sampleRouteStops(removeConsecutiveDuplicateCoords(stopPoints));
  if (points.length < 2) {
    return {
      source: "fallback-stop-line",
      points
    };
  }
  const bounds = points.reduce((acc, point) => ({
    south: Math.min(acc.south, point.lat),
    west: Math.min(acc.west, point.lng),
    north: Math.max(acc.north, point.lat),
    east: Math.max(acc.east, point.lng)
  }), {
    south: Number.POSITIVE_INFINITY,
    west: Number.POSITIVE_INFINITY,
    north: Number.NEGATIVE_INFINITY,
    east: Number.NEGATIVE_INFINITY
  });
  const paddedBounds = {
    south: bounds.south - RAIL_TRACKS_QUERY_PADDING_DEGREES,
    west: bounds.west - RAIL_TRACKS_QUERY_PADDING_DEGREES,
    north: bounds.north + RAIL_TRACKS_QUERY_PADDING_DEGREES,
    east: bounds.east + RAIL_TRACKS_QUERY_PADDING_DEGREES
  };
  try {
    const overpassPayload = await fetchOverpassRailwayPayload(buildRailwayRouteQuery(paddedBounds));
    const { nodesByKey, adjacency } = buildRailGraphFromWays(overpassPayload?.elements || []);
    if (nodesByKey.size < 2) {
      throw new Error("No usable rail network in queried bounds");
    }
    const snappedNodeKeys = points.map((point) => findNearestRailGraphNode(nodesByKey, point)).filter(Boolean);
    if (snappedNodeKeys.length < 2) {
      throw new Error("Could not snap stops to rail network");
    }
    const railPolyline = [];
    for (let index = 0; index < snappedNodeKeys.length - 1; index += 1) {
      const startKey = snappedNodeKeys[index];
      const endKey = snappedNodeKeys[index + 1];
      if (!startKey || !endKey) {
        continue;
      }
      if (startKey === endKey) {
        const point = nodesByKey.get(startKey);
        if (point) {
          railPolyline.push(point);
        }
        continue;
      }
      const segmentKeys = findShortestPathOnRailGraph(adjacency, startKey, endKey);
      if (segmentKeys.length < 2) {
        const startPoint = nodesByKey.get(startKey);
        const endPoint = nodesByKey.get(endKey);
        if (startPoint) {
          railPolyline.push(startPoint);
        }
        if (endPoint) {
          railPolyline.push(endPoint);
        }
        continue;
      }
      segmentKeys.forEach((segmentKey) => {
        const point = nodesByKey.get(segmentKey);
        if (point) {
          railPolyline.push(point);
        }
      });
    }
    const dedupedPolyline = sampleRouteStops(removeConsecutiveDuplicateCoords(railPolyline));
    if (dedupedPolyline.length < 2) {
      throw new Error("Rail polyline generation returned less than two points");
    }
    return {
      source: "overpass-rail-geometry",
      points: dedupedPolyline
    };
  } catch {
    return {
      source: "fallback-stop-line",
      points
    };
  }
};
var buildRoutePolylineOnRoad = async (stopPoints) => {
  const points = sampleRouteStops(removeConsecutiveDuplicateCoords(stopPoints));
  console.log(`[Route] Building road route with ${points.length} stops`);
  if (points.length < 2) {
    console.log("[Route] Returning fallback - less than 2 points");
    return {
      source: "fallback-stop-line",
      points
    };
  }
  const fullPolyline = [];
  let segmentsRouted = 0;
  let segmentsFailed = 0;
  try {
    for (let i = 0; i < points.length - 1; i += 1) {
      const start = points[i];
      const end = points[i + 1];
      if (start.lat === end.lat && start.lng === end.lng) {
        fullPolyline.push(start);
        continue;
      }
      const coordinates = `${start.lng},${start.lat};${end.lng},${end.lat}`;
      const url = `${OSRM_ROUTE_ENDPOINT}${coordinates}?overview=full&geometries=geojson`;
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 2e3);
        const response = await fetch(url, { signal: controller.signal });
        clearTimeout(timeoutId);
        if (!response.ok) {
          console.warn(`[Route] OSRM failed for segment ${i}: ${response.status}`);
          segmentsFailed++;
          if (fullPolyline.length === 0 || fullPolyline[fullPolyline.length - 1].lat !== start.lat || fullPolyline[fullPolyline.length - 1].lng !== start.lng) {
            fullPolyline.push(start);
          }
          fullPolyline.push(end);
          continue;
        }
        const payload = await response.json();
        const geometryCoords = payload?.routes?.[0]?.geometry?.coordinates;
        if (Array.isArray(geometryCoords) && geometryCoords.length >= 2) {
          const segmentPoints = geometryCoords.filter((coord) => Array.isArray(coord) && coord.length >= 2).map((coord) => ({ lat: Number(coord[1]), lng: Number(coord[0]) })).filter((coord) => Number.isFinite(coord.lat) && Number.isFinite(coord.lng));
          for (let j = 0; j < segmentPoints.length; j += 1) {
            const point = segmentPoints[j];
            if (fullPolyline.length === 0 || fullPolyline[fullPolyline.length - 1].lat !== point.lat || fullPolyline[fullPolyline.length - 1].lng !== point.lng) {
              fullPolyline.push(point);
            }
          }
          segmentsRouted++;
        } else {
          console.warn(`[Route] No geometry returned for segment ${i}`);
          segmentsFailed++;
          if (fullPolyline.length === 0 || fullPolyline[fullPolyline.length - 1].lat !== start.lat || fullPolyline[fullPolyline.length - 1].lng !== start.lng) {
            fullPolyline.push(start);
          }
          fullPolyline.push(end);
        }
      } catch (segmentError) {
        console.warn(`[Route] Error routing segment ${i}:`, segmentError.message);
        segmentsFailed++;
        if (fullPolyline.length === 0 || fullPolyline[fullPolyline.length - 1].lat !== start.lat || fullPolyline[fullPolyline.length - 1].lng !== start.lng) {
          fullPolyline.push(start);
        }
        fullPolyline.push(end);
      }
    }
    console.log(`[Route] Routing complete: ${segmentsRouted} successful, ${segmentsFailed} failed, ${fullPolyline.length} total points`);
    if (fullPolyline.length < 2) {
      console.log("[Route] Fallback: routing failed completely");
      return {
        source: "fallback-stop-line",
        points
      };
    }
    return {
      source: "osrm-road-geometry",
      points: fullPolyline
    };
  } catch (error) {
    console.error("[Route] Unexpected error in buildRoutePolylineOnRoad:", error);
    return {
      source: "fallback-stop-line",
      points
    };
  }
};
var getRouteGeometry = async (routeId, options = {}) => {
  const normalizedRouteId = String(routeId || "").trim();
  console.log(`[RouteGeometry] Getting geometry for route ${normalizedRouteId}`);
  if (!normalizedRouteId) {
    throw new Error("routeId is required");
  }
  const routeCacheKey = normalizedRouteId;
  if (routeGeometryCache.has(routeCacheKey)) {
    console.log(`[RouteGeometry] Returning cached geometry for route ${normalizedRouteId}`);
    return routeGeometryCache.get(routeCacheKey);
  }
  console.log(`[RouteGeometry] Loading route metadata and stop points from DB...`);
  const metadataRows = await dbQuery(
    "SELECT route_id, route_type, route_short_name, route_long_name, route_color FROM routes WHERE route_id = $1 LIMIT 1",
    [normalizedRouteId]
  );
  const routeRow = metadataRows[0];
  if (!routeRow) {
    throw new Error(`Route ${normalizedRouteId} not found in database`);
  }
  const routeType = parseInt(routeRow.route_type, 10) || 3;
  const route = {
    id: normalizedRouteId,
    shortName: String(routeRow.route_short_name || "").trim(),
    longName: String(routeRow.route_long_name || "").trim(),
    color: getDeterministicRouteColor(normalizedRouteId, routeRow.route_color || ""),
    routeType
  };
  route.displayName = toDisplayRouteName(route);
  const representativeTripRows = await dbQuery(
    `SELECT t.trip_id, COUNT(*) AS stop_count
     FROM trips t
     JOIN stop_times st ON st.trip_id = t.trip_id
     WHERE t.route_id = $1
     GROUP BY t.trip_id
     ORDER BY stop_count DESC, t.trip_id ASC
     LIMIT 1`,
    [normalizedRouteId]
  );
  const representativeTripId = representativeTripRows[0]?.trip_id;
  if (!representativeTripId) {
    throw new Error("Route not found or missing route geometry");
  }
  const stopRows = await dbQuery(
    `SELECT st.stop_sequence, st.stop_id, s.stop_lat, s.stop_lon
     FROM stop_times st
     JOIN stops s ON s.stop_id = st.stop_id
     WHERE st.trip_id = $1
     ORDER BY st.stop_sequence ASC`,
    [representativeTripId]
  );
  const targetStopPoints = removeConsecutiveDuplicateCoords(
    stopRows.map((row) => ({ lat: Number(row.stop_lat), lng: Number(row.stop_lon) })).filter((point) => Number.isFinite(point.lat) && Number.isFinite(point.lng))
  );
  console.log(`[RouteGeometry] Route has ${targetStopPoints.length} stops`);
  if (targetStopPoints.length < 2) {
    throw new Error("Route not found or missing route geometry");
  }
  const isRailRoute = isRailRouteType(routeType);
  console.log(`[RouteGeometry] Route type: ${isRailRoute ? "RAIL" : "BUS"}`);
  const geometryStartTime = performance.now();
  const geometry = isRailRoute ? await buildRoutePolylineOnRail(targetStopPoints) : await buildRoutePolylineOnRoad(targetStopPoints);
  console.log(`[RouteGeometry] Geometry built in ${(performance.now() - geometryStartTime).toFixed(0)}ms, source: ${geometry.source}, points: ${geometry.points?.length || 0}`);
  const payload = {
    routeId: route.id || normalizedRouteId,
    displayName: route.displayName || normalizedRouteId,
    color: route.color || getDeterministicRouteColor(normalizedRouteId),
    source: geometry.source,
    points: geometry.points
  };
  routeGeometryCache.set(routeCacheKey, payload);
  console.log(`[RouteGeometry] Geometry cached for future requests`);
  return payload;
};
var samplePoints = (points, maxPoints) => {
  if (points.length <= maxPoints) {
    return points;
  }
  const stride = Math.ceil(points.length / maxPoints);
  const sampled = [];
  for (let index = 0; index < points.length; index += stride) {
    sampled.push(points[index]);
  }
  return sampled;
};
var getStopPointsInBounds = async ({ south, west, north, east, maxPoints = MAX_STOP_POINTS_RESPONSE }) => {
  if (USE_DB) {
    try {
      const startTime = performance.now();
      const limit = maxPoints > 0 ? Math.max(maxPoints * 2, 2e3) : null;
      console.log(`[DB] getStopPointsInBounds start bounds=[${south}, ${west}, ${north}, ${east}] maxPoints=${maxPoints} limit=${limit === null ? "none" : limit}`);
      const stopsRows = await dbQuery(
        limit === null ? `SELECT DISTINCT s.stop_id, s.stop_lat, s.stop_lon, s.stop_name 
             FROM stops s 
             WHERE s.stop_lat >= $1 AND s.stop_lat <= $2 
               AND s.stop_lon >= $3 AND s.stop_lon <= $4` : `SELECT DISTINCT s.stop_id, s.stop_lat, s.stop_lon, s.stop_name 
             FROM stops s 
             WHERE s.stop_lat >= $1 AND s.stop_lat <= $2 
               AND s.stop_lon >= $3 AND s.stop_lon <= $4 
             LIMIT $5`,
        limit === null ? [south, north, west, east] : [south, north, west, east, limit]
      );
      console.log(`[DB] getStopPointsInBounds stop rows: ${stopsRows.length}`);
      if (stopsRows.length === 0) {
        console.log("[DB] getStopPointsInBounds no stops found in bounds");
        return { points: [], totalInView: 0, sampledCount: 0 };
      }
      const stopIds = stopsRows.map((r) => String(r.stop_id));
      const routesByStopRows = await dbQuery(`
        SELECT DISTINCT
          st.stop_id,
          t.route_id,
          r.route_type,
          r.route_short_name,
          r.route_long_name,
          r.route_color,
          COUNT(DISTINCT t.trip_id) as trip_count
        FROM stop_times st
        JOIN trips t ON st.trip_id = t.trip_id
        JOIN routes r ON t.route_id = r.route_id
        WHERE st.stop_id = ANY($1)
        GROUP BY st.stop_id, t.route_id, r.route_type, r.route_short_name, r.route_long_name, r.route_color
      `, [stopIds]);
      console.log(`[DB] getStopPointsInBounds route rows: ${routesByStopRows.length}`);
      const stopRoutesMap = /* @__PURE__ */ new Map();
      const routeMetaMap = /* @__PURE__ */ new Map();
      const routeTripCountMap = /* @__PURE__ */ new Map();
      for (const row of routesByStopRows) {
        const stopId = String(row.stop_id);
        const routeId = String(row.route_id);
        const routeType = parseGtfsNumber(row.route_type, 3);
        const tripCount = Number(row.trip_count || 1);
        if (!routeMetaMap.has(routeId)) {
          routeMetaMap.set(routeId, {
            id: routeId,
            routeType,
            shortName: String(row.route_short_name || "").trim(),
            longName: String(row.route_long_name || "").trim(),
            color: getDeterministicRouteColor(routeId, row.route_color || ""),
            displayName: ""
          });
        }
        const tripKey = `${stopId}:${routeId}`;
        routeTripCountMap.set(tripKey, tripCount);
        if (!stopRoutesMap.has(stopId)) {
          stopRoutesMap.set(stopId, { busRouteIds: /* @__PURE__ */ new Set(), railRouteIds: /* @__PURE__ */ new Set() });
        }
        const routeSet = stopRoutesMap.get(stopId);
        if (isBusRouteType(routeType)) {
          routeSet.busRouteIds.add(routeId);
        }
        if (isRailRouteType(routeType)) {
          routeSet.railRouteIds.add(routeId);
        }
      }
      for (const meta of routeMetaMap.values()) {
        meta.displayName = toRouteDisplayName(meta);
      }
      const candidates = stopsRows.map((r) => {
        const stopId = String(r.stop_id);
        const routes = stopRoutesMap.get(stopId) || { busRouteIds: /* @__PURE__ */ new Set(), railRouteIds: /* @__PURE__ */ new Set() };
        let busTripCount = 0;
        for (const routeId of routes.busRouteIds) {
          const tripKey = `${stopId}:${routeId}`;
          busTripCount += routeTripCountMap.get(tripKey) || 1;
        }
        let railTripCount = 0;
        for (const routeId of routes.railRouteIds) {
          const tripKey = `${stopId}:${routeId}`;
          railTripCount += routeTripCountMap.get(tripKey) || 1;
        }
        const busesPerDay = Number((busTripCount * 0.7).toFixed(1));
        const railTripsPerDay = Number((railTripCount * 0.5).toFixed(1));
        const isTrainStation = railTripsPerDay > busesPerDay * 1.05 && railTripsPerDay >= 5;
        const busRouteEntries = Array.from(routes.busRouteIds).map((routeId) => {
          const routeMeta = routeMetaMap.get(routeId);
          return {
            id: routeId,
            name: routeMeta?.displayName || routeId,
            color: routeMeta?.color || getDeterministicRouteColor(routeId)
          };
        }).sort((a, b) => a.name.localeCompare(b.name)).slice(0, 20);
        const railRouteEntries = Array.from(routes.railRouteIds).map((routeId) => {
          const routeMeta = routeMetaMap.get(routeId);
          return {
            id: routeId,
            name: routeMeta?.displayName || routeId,
            color: routeMeta?.color || getDeterministicRouteColor(routeId)
          };
        }).sort((a, b) => a.name.localeCompare(b.name)).slice(0, 20);
        return {
          id: stopId,
          lat: Number(r.stop_lat),
          lng: Number(r.stop_lon),
          name: String(r.stop_name || "").trim(),
          busesPerDay,
          railTripsPerDay,
          isTrainStation,
          busRouteEntries,
          railRouteEntries
        };
      });
      const inBounds = candidates.filter((point) => point.lat >= south && point.lat <= north && point.lng >= west && point.lng <= east);
      const sampled = maxPoints <= 0 ? inBounds : samplePoints(inBounds, maxPoints);
      console.log(`[DB] getStopPointsInBounds finished in ${(performance.now() - startTime).toFixed(0)}ms: inBounds=${inBounds.length}, sampled=${sampled.length}, routes=${routeMetaMap.size}`);
      return {
        points: sampled,
        totalInView: inBounds.length,
        sampledCount: sampled.length
      };
    } catch (err) {
      console.error("[DB] getStopPointsInBounds failed:", err);
      return {
        points: [],
        totalInView: 0,
        sampledCount: 0
      };
    }
  }
  return {
    points: [],
    totalInView: 0,
    sampledCount: 0
  };
};
var EARTH_RADIUS_METERS = 6378137;
var projectToWebMercator = (lat, lng) => {
  const x = EARTH_RADIUS_METERS * (lng * Math.PI / 180);
  const y = EARTH_RADIUS_METERS * Math.log(Math.tan(Math.PI / 4 + lat * Math.PI / 360));
  return { x, y };
};
var unprojectFromWebMercator = (x, y) => {
  const lng = x / EARTH_RADIUS_METERS * (180 / Math.PI);
  const lat = (2 * Math.atan(Math.exp(y / EARTH_RADIUS_METERS)) - Math.PI / 2) * (180 / Math.PI);
  return { lat, lng };
};
var summarizeStops = (stops) => {
  const gridSouthWest = projectToWebMercator(GERMANY_GRID_BOUNDS.minLat, GERMANY_GRID_BOUNDS.minLon);
  const gridNorthEast = projectToWebMercator(GERMANY_GRID_BOUNDS.maxLat, GERMANY_GRID_BOUNDS.maxLon);
  const minX = Math.min(gridSouthWest.x, gridNorthEast.x);
  const maxX = Math.max(gridSouthWest.x, gridNorthEast.x);
  const minY = Math.min(gridSouthWest.y, gridNorthEast.y);
  const maxY = Math.max(gridSouthWest.y, gridNorthEast.y);
  const minXIndex = Math.floor(minX / DENSITY_CELL_SIZE_METERS);
  const maxXIndex = Math.floor((maxX - 1e-9) / DENSITY_CELL_SIZE_METERS);
  const minYIndex = Math.floor(minY / DENSITY_CELL_SIZE_METERS);
  const maxYIndex = Math.floor((maxY - 1e-9) / DENSITY_CELL_SIZE_METERS);
  const densityCounts = /* @__PURE__ */ new Map();
  stops.forEach((stop) => {
    if (!isInsideGermanyBorder(stop.lat, stop.lng)) {
      return;
    }
    const projected = projectToWebMercator(stop.lat, stop.lng);
    const xIndex = Math.floor(projected.x / DENSITY_CELL_SIZE_METERS);
    const yIndex = Math.floor(projected.y / DENSITY_CELL_SIZE_METERS);
    if (xIndex < minXIndex || xIndex > maxXIndex || yIndex < minYIndex || yIndex > maxYIndex) {
      return;
    }
    const key = `${xIndex}:${yIndex}`;
    if (!densityCounts.has(key)) {
      densityCounts.set(key, {
        count: 0,
        busCount: 0,
        trainCount: 0
      });
    }
    const counts = densityCounts.get(key);
    counts.count += 1;
    if (stop.isTrainStation) {
      counts.trainCount += 1;
    } else {
      counts.busCount += 1;
    }
  });
  const points = [];
  for (let yIndex = minYIndex; yIndex <= maxYIndex; yIndex += 1) {
    for (let xIndex = minXIndex; xIndex <= maxXIndex; xIndex += 1) {
      const key = `${xIndex}:${yIndex}`;
      const counts = densityCounts.get(key) || { count: 0, busCount: 0, trainCount: 0 };
      const x0 = xIndex * DENSITY_CELL_SIZE_METERS;
      const x1 = (xIndex + 1) * DENSITY_CELL_SIZE_METERS;
      const y0 = yIndex * DENSITY_CELL_SIZE_METERS;
      const y1 = (yIndex + 1) * DENSITY_CELL_SIZE_METERS;
      const center = unprojectFromWebMercator(
        (x0 + x1) / 2,
        (y0 + y1) / 2
      );
      if (!isInsideGermanyBorder(center.lat, center.lng)) {
        continue;
      }
      const northWest = unprojectFromWebMercator(x0, y1);
      const southEast = unprojectFromWebMercator(x1, y0);
      points.push({
        lat: center.lat,
        lng: center.lng,
        count: counts.count,
        busCount: counts.busCount,
        trainCount: counts.trainCount,
        northWestLat: northWest.lat,
        northWestLng: northWest.lng,
        southEastLat: southEast.lat,
        southEastLng: southEast.lng
      });
    }
  }
  const peakCount = points.reduce((peak, point) => Math.max(peak, point.count), 0);
  const totalStopsInGrid = Array.from(densityCounts.values()).reduce((sum, value) => sum + value.count, 0);
  return {
    points,
    peakCount,
    totalStops: totalStopsInGrid,
    clusterCount: points.length
  };
};
var summaryCache = {
  payload: null,
  expiresAt: 0,
  loading: null
};
var getBusStopSummary = async (forceRefresh = false) => {
  const now = Date.now();
  if (!forceRefresh && summaryCache.payload && summaryCache.expiresAt > now) {
    console.log(`[DB] Returning cached heatmap summary from ${summaryCache.payload.source || "unknown"} (ttl=${Math.max(0, summaryCache.expiresAt - now)}ms)`);
    return summaryCache.payload;
  }
  if (USE_DB) {
    try {
      const startTime = performance.now();
      console.log(`[DB] Loading all stops for heatmap summary... forceRefresh=${forceRefresh}`);
      const stopsRows = await dbQuery(
        "SELECT stop_id, stop_lat, stop_lon FROM stops"
      );
      console.log(`[DB] Heatmap summary stops rows: ${stopsRows.length}`);
      const stopIds = stopsRows.map((r) => String(r.stop_id));
      const busTypes = Array.from(BUS_ROUTE_TYPES).join(",");
      const railTypes = Array.from(RAIL_ROUTE_TYPES).join(",");
      const allTypes = Array.from(/* @__PURE__ */ new Set([...BUS_ROUTE_TYPES, ...RAIL_ROUTE_TYPES])).join(",");
      const metricsRows = await dbQuery(`
        SELECT 
          st.stop_id,
          SUM(CASE WHEN r.route_type IN (${allTypes}) THEN 1 ELSE 0 END) as route_count,
          SUM(CASE WHEN r.route_type IN (${busTypes}) THEN 1 ELSE 0 END) as bus_route_count,
          SUM(CASE WHEN r.route_type IN (${railTypes}) THEN 1 ELSE 0 END) as rail_route_count
        FROM stop_times st
        JOIN trips t ON st.trip_id = t.trip_id
        JOIN routes r ON t.route_id = r.route_id
        WHERE st.stop_id = ANY($1)
        GROUP BY st.stop_id
      `, [stopIds]);
      console.log(`[DB] Heatmap summary metric rows: ${metricsRows.length}`);
      const metricsById = /* @__PURE__ */ new Map();
      for (const row of metricsRows) {
        metricsById.set(String(row.stop_id), {
          busRouteCount: Number(row.bus_route_count || 0),
          railRouteCount: Number(row.rail_route_count || 0)
        });
      }
      const stopsWithMetrics = stopsRows.map((r) => {
        const stopId = String(r.stop_id);
        const metrics = metricsById.get(stopId) || { busRouteCount: 0, railRouteCount: 0 };
        const isTrainStation = metrics.railRouteCount > metrics.busRouteCount * 1.05 && metrics.railRouteCount >= 5;
        return {
          lat: Number(r.stop_lat),
          lng: Number(r.stop_lon),
          isTrainStation
        };
      });
      const summary2 = summarizeStops(stopsWithMetrics);
      const dbResult = {
        source: "database",
        updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
        error: "",
        summary: summary2
      };
      console.log(`[DB] Heatmap summary ready in ${(performance.now() - startTime).toFixed(0)}ms: totalStops=${summary2.totalStops}, peakCount=${summary2.peakCount}, clusterCount=${summary2.clusterCount}`);
      summaryCache.payload = dbResult;
      summaryCache.expiresAt = Date.now() + CACHE_TTL_MS;
      return dbResult;
    } catch (err) {
      console.error("[DB] Failed to load summary from DB:", err);
    }
  }
  const sourceStops = cachedDachStops && cachedDachStops.length > 0 ? cachedDachStops : europeBusStops;
  const summary = summarizeStops(sourceStops);
  const localResult = {
    source: cachedDachStops.length > 0 ? "local-dataset-cache" : "local-dataset-fallback",
    updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
    error: "",
    summary
  };
  console.log(`[DB] Heatmap summary fallback used: source=${localResult.source}, totalStops=${summary.totalStops}, peakCount=${summary.peakCount}, clusterCount=${summary.clusterCount}`);
  summaryCache.payload = localResult;
  summaryCache.expiresAt = Date.now() + CACHE_TTL_MS;
  return localResult;
};
var POPULATION_SUMMARY_VERSION = 3;
var populationSummaryCache = {
  payload: null,
  expiresAt: 0,
  version: POPULATION_SUMMARY_VERSION
};
var getPopulationSummary = async (forceRefresh = false) => {
  const now = Date.now();
  if (!forceRefresh && populationSummaryCache.payload && populationSummaryCache.expiresAt > now && populationSummaryCache.version === POPULATION_SUMMARY_VERSION) {
    console.log(`[Population] Returning cached population heatmap summary (ttl=${Math.max(0, populationSummaryCache.expiresAt - now)}ms)`);
    return populationSummaryCache.payload;
  }
  if (USE_DB) {
    try {
      const startTime = performance.now();
      console.log(`[Population] Loading population grid for heatmap summary... forceRefresh=${forceRefresh}`);
      const gridRows = await dbQuery("SELECT x_epsg3035, y_epsg3035, population_count FROM population_grid WHERE population_count > 0");
      console.log(`[Population] Population grid rows: ${gridRows.length}`);
      const populationPoints = gridRows.map((r) => ({
        ...laea2wgs84(Number(r.x_epsg3035), Number(r.y_epsg3035)),
        isTrainStation: false,
        // Not applicable for population
        count: Number(r.population_count || 0)
      }));
      const summary = summarizePopulation(populationPoints);
      const dbResult = {
        summaryVersion: POPULATION_SUMMARY_VERSION,
        source: "population-database",
        updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
        error: "",
        summary
      };
      console.log(`[Population] Heatmap summary ready in ${(performance.now() - startTime).toFixed(0)}ms: totalPopulation=${summary.totalStops}, peakDensity=${summary.peakCount}, clusterCount=${summary.clusterCount}`);
      populationSummaryCache.payload = dbResult;
      populationSummaryCache.expiresAt = Date.now() + CACHE_TTL_MS;
      populationSummaryCache.version = POPULATION_SUMMARY_VERSION;
      return dbResult;
    } catch (err) {
      console.error("[Population] Failed to load summary from DB:", err);
    }
  }
  const fallbackResult = {
    summaryVersion: POPULATION_SUMMARY_VERSION,
    source: "population-fallback",
    updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
    error: "Population data not available",
    summary: {
      points: [],
      peakCount: 0,
      totalStops: 0,
      clusterCount: 0
    }
  };
  console.log("[Population] Heatmap summary fallback used");
  populationSummaryCache.payload = fallbackResult;
  populationSummaryCache.expiresAt = Date.now() + CACHE_TTL_MS;
  populationSummaryCache.version = POPULATION_SUMMARY_VERSION;
  return fallbackResult;
};
var summarizePopulation = (populationCells) => {
  const gridSouthWest = projectToWebMercator(GERMANY_GRID_BOUNDS.minLat, GERMANY_GRID_BOUNDS.minLon);
  const gridNorthEast = projectToWebMercator(GERMANY_GRID_BOUNDS.maxLat, GERMANY_GRID_BOUNDS.maxLon);
  const minX = Math.min(gridSouthWest.x, gridNorthEast.x);
  const maxX = Math.max(gridSouthWest.x, gridNorthEast.x);
  const minY = Math.min(gridSouthWest.y, gridNorthEast.y);
  const maxY = Math.max(gridSouthWest.y, gridNorthEast.y);
  const minXIndex = Math.floor(minX / DENSITY_CELL_SIZE_METERS);
  const maxXIndex = Math.floor((maxX - 1e-9) / DENSITY_CELL_SIZE_METERS);
  const minYIndex = Math.floor(minY / DENSITY_CELL_SIZE_METERS);
  const maxYIndex = Math.floor((maxY - 1e-9) / DENSITY_CELL_SIZE_METERS);
  const densityCounts = /* @__PURE__ */ new Map();
  populationCells.forEach((cell) => {
    if (!isInsideGermanyBorder(cell.lat, cell.lng)) {
      return;
    }
    const projected = projectToWebMercator(cell.lat, cell.lng);
    const xIndex = Math.floor(projected.x / DENSITY_CELL_SIZE_METERS);
    const yIndex = Math.floor(projected.y / DENSITY_CELL_SIZE_METERS);
    if (xIndex < minXIndex || xIndex > maxXIndex || yIndex < minYIndex || yIndex > maxYIndex) {
      return;
    }
    const key = `${xIndex}:${yIndex}`;
    if (!densityCounts.has(key)) {
      densityCounts.set(key, { count: 0 });
    }
    const counts = densityCounts.get(key);
    counts.count += cell.count;
  });
  const points = [];
  for (let yIndex = minYIndex; yIndex <= maxYIndex; yIndex += 1) {
    for (let xIndex = minXIndex; xIndex <= maxXIndex; xIndex += 1) {
      const key = `${xIndex}:${yIndex}`;
      const counts = densityCounts.get(key) || { count: 0 };
      const x0 = xIndex * DENSITY_CELL_SIZE_METERS;
      const x1 = (xIndex + 1) * DENSITY_CELL_SIZE_METERS;
      const y0 = yIndex * DENSITY_CELL_SIZE_METERS;
      const y1 = (yIndex + 1) * DENSITY_CELL_SIZE_METERS;
      const center = unprojectFromWebMercator(
        (x0 + x1) / 2,
        (y0 + y1) / 2
      );
      if (!isInsideGermanyBorder(center.lat, center.lng)) {
        continue;
      }
      const northWest = unprojectFromWebMercator(x0, y1);
      const southEast = unprojectFromWebMercator(x1, y0);
      points.push({
        lat: center.lat,
        lng: center.lng,
        count: counts.count,
        busCount: 0,
        // Not applicable
        trainCount: 0,
        // Not applicable
        northWestLat: northWest.lat,
        northWestLng: northWest.lng,
        southEastLat: southEast.lat,
        southEastLng: southEast.lng
      });
    }
  }
  const peakCount = points.reduce((peak, point) => Math.max(peak, point.count), 0);
  const totalPopulation = Array.from(densityCounts.values()).reduce((sum, value) => sum + value.count, 0);
  return {
    points,
    peakCount,
    totalStops: totalPopulation,
    clusterCount: points.length
  };
};
var createBusStopsApiMiddleware = () => async (req, res, next) => {
  if (!req.url?.startsWith("/api/bus-stops")) {
    next();
    return;
  }
  if (req.method !== "GET") {
    res.statusCode = 405;
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify({ error: "Method not allowed" }));
    return;
  }
  const url = new URL(req.url, "http://localhost");
  if (url.pathname === "/api/bus-stops/points") {
    const startTime = performance.now();
    console.log("[API] /api/bus-stops/points request received");
    try {
      const south = Number(url.searchParams.get("south"));
      const west = Number(url.searchParams.get("west"));
      const north = Number(url.searchParams.get("north"));
      const east = Number(url.searchParams.get("east"));
      const maxPointsParam = url.searchParams.get("maxPoints");
      const maxPointsRaw = maxPointsParam === null ? MAX_STOP_POINTS_RESPONSE : Number(maxPointsParam);
      const maxPoints = Number.isFinite(maxPointsRaw) ? Math.max(0, Math.floor(maxPointsRaw)) : MAX_STOP_POINTS_RESPONSE;
      console.log(`[API] Query params - bounds: [${south}, ${west}, ${north}, ${east}], maxPoints: ${maxPoints}`);
      if (!Number.isFinite(south) || !Number.isFinite(west) || !Number.isFinite(north) || !Number.isFinite(east) || south >= north || west >= east) {
        console.warn("[API] Invalid bounds parameters");
        res.statusCode = 400;
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify({ error: "Invalid bounds for stop points query." }));
        return;
      }
      console.log("[API] Starting getStopPointsInBounds...");
      const indexStartTime = performance.now();
      const payload2 = await getStopPointsInBounds({
        south,
        west,
        north,
        east,
        maxPoints
      });
      const indexTime = performance.now() - indexStartTime;
      console.log(`[API] getStopPointsInBounds completed in ${indexTime.toFixed(0)}ms, found ${payload2.points.length}/${payload2.totalInView} points`);
      res.statusCode = 200;
      res.setHeader("Content-Type", "application/json");
      res.end(JSON.stringify(payload2));
      const totalTime = performance.now() - startTime;
      console.log(`[API] Request completed in ${totalTime.toFixed(0)}ms`);
    } catch (error) {
      console.error("[API] Error in /api/bus-stops/points:", error);
      res.statusCode = 500;
      res.setHeader("Content-Type", "application/json");
      res.end(JSON.stringify({ error: "Internal server error" }));
    }
    return;
  }
  if (url.pathname === "/api/bus-stops/route-geometry") {
    const routeId = String(url.searchParams.get("routeId") || "").trim();
    const stopIds = url.searchParams.getAll("stopId").map((value) => String(value || "").trim()).filter(Boolean);
    const startTime = performance.now();
    console.log(`[API] /api/bus-stops/route-geometry request: routeId=${routeId}, stopIds=[${stopIds.join(",")}]`);
    if (!routeId) {
      console.warn("[API] Missing routeId parameter");
      res.statusCode = 400;
      res.setHeader("Content-Type", "application/json");
      res.end(JSON.stringify({ error: "routeId is required." }));
      return;
    }
    try {
      console.log("[API] Calling getRouteGeometry...");
      const payload2 = await getRouteGeometry(routeId, {
        preferredStopIds: stopIds
      });
      const duration = performance.now() - startTime;
      console.log(`[API] getRouteGeometry completed in ${duration.toFixed(0)}ms, source: ${payload2.source}`);
      res.statusCode = 200;
      res.setHeader("Content-Type", "application/json");
      res.end(JSON.stringify(payload2));
    } catch (error) {
      const duration = performance.now() - startTime;
      console.error(`[API] Error in getRouteGeometry (${duration.toFixed(0)}ms):`, error);
      res.statusCode = 404;
      res.setHeader("Content-Type", "application/json");
      res.end(JSON.stringify({
        error: error instanceof Error ? error.message : "Route geometry not available."
      }));
    }
    return;
  }
  const forceRefresh = url.searchParams.get("refresh") === "1";
  const payload = await getBusStopSummary(forceRefresh);
  console.log(`[API] /api/bus-stops response source=${payload.source}, totalStops=${payload.summary?.totalStops || 0}, peakCount=${payload.summary?.peakCount || 0}, clusterCount=${payload.summary?.clusterCount || 0}`);
  res.statusCode = 200;
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify(payload));
};
var createPopulationHeatmapMiddleware = () => async (req, res, next) => {
  if (!req.url?.startsWith("/api/population-heatmap")) {
    next();
    return;
  }
  if (req.method !== "GET") {
    res.statusCode = 405;
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify({ error: "Method not allowed" }));
    return;
  }
  const url = new URL(req.url, "http://localhost");
  const forceRefresh = url.searchParams.get("refresh") === "1";
  try {
    const payload = await getPopulationSummary(forceRefresh);
    console.log(`[API] /api/population-heatmap response source=${payload.source}, totalPopulation=${payload.summary?.totalStops || 0}, peakDensity=${payload.summary?.peakCount || 0}, clusterCount=${payload.summary?.clusterCount || 0}`);
    res.statusCode = 200;
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify(payload));
  } catch (error) {
    console.error("[API] /api/population-heatmap error:", error);
    res.statusCode = 500;
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify({
      error: error instanceof Error ? error.message : "Failed to load population heatmap"
    }));
  }
};
var busStopsApiPlugin = () => ({
  name: "bus-stops-api",
  configureServer(server) {
    server.middlewares.use(createBusStopsApiMiddleware());
    server.middlewares.use(createPopulationHeatmapMiddleware());
    setTimeout(async () => {
      try {
        await ensureDbIndexes();
        await initializePopulationData();
      } catch (err) {
        console.warn("[BusStopsAPI] Failed to ensure DB indexes or initialize population data:", err);
      }
      console.log("[BusStopsAPI] Ready (metrics loaded on-demand)");
    }, 1e3);
  },
  configurePreviewServer(server) {
    server.middlewares.use(createBusStopsApiMiddleware());
    server.middlewares.use(createPopulationHeatmapMiddleware());
  }
});
var vite_config_default = defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    busStopsApiPlugin()
  ]
});
export {
  vite_config_default as default
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsidml0ZS5jb25maWcuanMiLCAic3JjL2RhdGEvZXVyb3BlQnVzU3RvcHMuanMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCJDOlxcXFxEb2t1bWVudGVcXFxcREhCV1xcXFxTZW1lc3Rlcl82XFxcXERhdGFfU2NpZW5jZVxcXFxCdXNTdG9wVHJhY2tlclwiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9maWxlbmFtZSA9IFwiQzpcXFxcRG9rdW1lbnRlXFxcXERIQldcXFxcU2VtZXN0ZXJfNlxcXFxEYXRhX1NjaWVuY2VcXFxcQnVzU3RvcFRyYWNrZXJcXFxcdml0ZS5jb25maWcuanNcIjtjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfaW1wb3J0X21ldGFfdXJsID0gXCJmaWxlOi8vL0M6L0Rva3VtZW50ZS9ESEJXL1NlbWVzdGVyXzYvRGF0YV9TY2llbmNlL0J1c1N0b3BUcmFja2VyL3ZpdGUuY29uZmlnLmpzXCI7aW1wb3J0IHsgZGVmaW5lQ29uZmlnIH0gZnJvbSAndml0ZSdcbmltcG9ydCByZWFjdCBmcm9tICdAdml0ZWpzL3BsdWdpbi1yZWFjdCdcbmltcG9ydCB0YWlsd2luZGNzcyBmcm9tICdAdGFpbHdpbmRjc3Mvdml0ZSdcbmltcG9ydCB7IGV1cm9wZUJ1c1N0b3BzIH0gZnJvbSAnLi9zcmMvZGF0YS9ldXJvcGVCdXNTdG9wcydcbmltcG9ydCBmcyBmcm9tICdmcydcbmltcG9ydCBwYXRoIGZyb20gJ3BhdGgnXG5pbXBvcnQgcmVhZGxpbmUgZnJvbSAncmVhZGxpbmUnXG5pbXBvcnQgeyBQb29sIH0gZnJvbSAncGcnXG5pbXBvcnQgcHJvajQgZnJvbSAncHJvajQnXG5cbnByb2o0LmRlZnMoJ0VQU0c6MzAzNScsICcrcHJvaj1sYWVhICtsYXRfMD01MiArbG9uXzA9MTAgK3hfMD00MzIxMDAwICt5XzA9MzIxMDAwMCArZWxscHM9R1JTODAgK3VuaXRzPW0gK25vX2RlZnMnKVxuXG4vLyBMb2FkIGNhY2hlZCBEQUNIIGRhdGEgb24gc3RhcnR1cFxubGV0IGNhY2hlZERhY2hTdG9wcyA9IFtdXG5jb25zdCBjYWNoZUZpbGVQYXRoID0gcGF0aC5qb2luKHByb2Nlc3MuY3dkKCksICdzcmMvZGF0YS9kYWNoQnVzU3RvcHMuanNvbicpXG50cnkge1xuICBjb25zdCBmaWxlQ29udGVudCA9IGZzLnJlYWRGaWxlU3luYyhjYWNoZUZpbGVQYXRoLCAndXRmLTgnKVxuICBjYWNoZWREYWNoU3RvcHMgPSBKU09OLnBhcnNlKGZpbGVDb250ZW50KVxuICBjb25zb2xlLmxvZyhgW0NhY2hlXSBMb2FkZWQgJHtjYWNoZWREYWNoU3RvcHMubGVuZ3RofSBzdG9wcyBmcm9tIGRhY2hCdXNTdG9wcy5qc29uYClcbn0gY2F0Y2ggKGVycikge1xuICBjb25zb2xlLmxvZygnW0NhY2hlXSBObyBjYWNoZWQgZGF0YSBhdmFpbGFibGU7IHVzaW5nIGxvY2FsIEdURlMtb25seSBmYWxsYmFjaycpXG59XG5cbi8vIElmIERCIGlzIGNvbmZpZ3VyZWQsIGlnbm9yZSBsb2NhbCBjYWNoZWQgZmlsZSBhbmQgcHJlZmVyIERCIGFzIHNpbmdsZSBzb3VyY2Ugb2YgdHJ1dGhcbmlmIChVU0VfREIpIHtcbiAgY2FjaGVkRGFjaFN0b3BzID0gW11cbiAgY29uc29sZS5sb2coJ1tDYWNoZV0gREIgY29uZmlndXJlZCAtIGlnbm9yaW5nIGxvY2FsIGNhY2hlZCBkYWNoQnVzU3RvcHMuanNvbicpXG4gIHRyeSB7XG4gICAgaWYgKGZzLmV4aXN0c1N5bmMoY2FjaGVGaWxlUGF0aCkpIHtcbiAgICAgIGZzLnVubGlua1N5bmMoY2FjaGVGaWxlUGF0aClcbiAgICAgIGNvbnNvbGUubG9nKCdbQ2FjaGVdIERlbGV0ZWQgbG9jYWwgY2FjaGUgZmlsZSBkYWNoQnVzU3RvcHMuanNvbicpXG4gICAgfVxuICB9IGNhdGNoIChlcnIpIHtcbiAgICBjb25zb2xlLndhcm4oJ1tDYWNoZV0gQ291bGQgbm90IGRlbGV0ZSBjYWNoZSBmaWxlOicsIGVycilcbiAgfVxufVxuXG5sZXQgZ2VybWFueUJvdW5kYXJ5R2VvbWV0cmllcyA9IFtdXG5jb25zdCBnZXJtYW55Qm91bmRhcnlQYXRoID0gcGF0aC5qb2luKHByb2Nlc3MuY3dkKCksICdzcmMvZGF0YS9nZXJtYW55Qm91bmRhcnkuZ2VvanNvbicpXG50cnkge1xuICBjb25zdCBmaWxlQ29udGVudCA9IGZzLnJlYWRGaWxlU3luYyhnZXJtYW55Qm91bmRhcnlQYXRoLCAndXRmLTgnKVxuICBjb25zdCBwYXJzZWQgPSBKU09OLnBhcnNlKGZpbGVDb250ZW50KVxuXG4gIGlmIChwYXJzZWQ/LnR5cGUgPT09ICdGZWF0dXJlQ29sbGVjdGlvbicgJiYgcGFyc2VkLmZlYXR1cmVzPy5sZW5ndGggPiAwKSB7XG4gICAgZ2VybWFueUJvdW5kYXJ5R2VvbWV0cmllcyA9IHBhcnNlZC5mZWF0dXJlc1xuICAgICAgLm1hcCgoZmVhdHVyZSkgPT4gZmVhdHVyZT8uZ2VvbWV0cnkpXG4gICAgICAuZmlsdGVyKChnZW9tZXRyeSkgPT4gZ2VvbWV0cnk/LnR5cGUgPT09ICdQb2x5Z29uJyB8fCBnZW9tZXRyeT8udHlwZSA9PT0gJ011bHRpUG9seWdvbicpXG4gIH0gZWxzZSBpZiAocGFyc2VkPy50eXBlID09PSAnRmVhdHVyZScpIHtcbiAgICBpZiAocGFyc2VkLmdlb21ldHJ5Py50eXBlID09PSAnUG9seWdvbicgfHwgcGFyc2VkLmdlb21ldHJ5Py50eXBlID09PSAnTXVsdGlQb2x5Z29uJykge1xuICAgICAgZ2VybWFueUJvdW5kYXJ5R2VvbWV0cmllcyA9IFtwYXJzZWQuZ2VvbWV0cnldXG4gICAgfVxuICB9IGVsc2UgaWYgKHBhcnNlZD8udHlwZSA9PT0gJ1BvbHlnb24nIHx8IHBhcnNlZD8udHlwZSA9PT0gJ011bHRpUG9seWdvbicpIHtcbiAgICBnZXJtYW55Qm91bmRhcnlHZW9tZXRyaWVzID0gW3BhcnNlZF1cbiAgfVxuXG4gIGlmIChnZXJtYW55Qm91bmRhcnlHZW9tZXRyaWVzLmxlbmd0aCA+IDApIHtcbiAgICBjb25zb2xlLmxvZyhgW0JvdW5kYXJ5XSBMb2FkZWQgR2VybWFueSBib3VuZGFyeSBnZW9tZXRyeSAoJHtnZXJtYW55Qm91bmRhcnlHZW9tZXRyaWVzLmxlbmd0aH0gcGFydHMpYClcbiAgfSBlbHNlIHtcbiAgICBjb25zb2xlLndhcm4oJ1tCb3VuZGFyeV0gTm8gdXNhYmxlIGdlb21ldHJ5IGluIGdlcm1hbnlCb3VuZGFyeS5nZW9qc29uOyBmYWxsaW5nIGJhY2sgdG8gYm91bmRpbmcgYm94IGNsaXBwaW5nJylcbiAgfVxufSBjYXRjaCAoZXJyKSB7XG4gIGNvbnNvbGUud2FybignW0JvdW5kYXJ5XSBDb3VsZCBub3QgbG9hZCBnZXJtYW55Qm91bmRhcnkuZ2VvanNvbjsgZmFsbGluZyBiYWNrIHRvIGJvdW5kaW5nIGJveCBjbGlwcGluZycpXG59XG5cbmNvbnN0IERBQ0hfQk9VTkRTID0ge1xuICBtaW5Mb246IDUuOCxcbiAgbWluTGF0OiA0NS43LFxuICBtYXhMb246IDE1LjMsXG4gIG1heExhdDogNTUuMSxcbn1cblxuY29uc3QgR0VSTUFOWV9HUklEX0JPVU5EUyA9IHtcbiAgbWluTG9uOiA1LjUsXG4gIG1pbkxhdDogNDcuMCxcbiAgbWF4TG9uOiAxNS42LFxuICBtYXhMYXQ6IDU1LjIsXG59XG5cbmNvbnN0IHBvaW50SW5SaW5nID0gKGxuZywgbGF0LCByaW5nKSA9PiB7XG4gIGxldCBpbnNpZGUgPSBmYWxzZVxuXG4gIGZvciAobGV0IGkgPSAwLCBqID0gcmluZy5sZW5ndGggLSAxOyBpIDwgcmluZy5sZW5ndGg7IGogPSBpLCBpICs9IDEpIHtcbiAgICBjb25zdCB4aSA9IHJpbmdbaV1bMF1cbiAgICBjb25zdCB5aSA9IHJpbmdbaV1bMV1cbiAgICBjb25zdCB4aiA9IHJpbmdbal1bMF1cbiAgICBjb25zdCB5aiA9IHJpbmdbal1bMV1cblxuICAgIGNvbnN0IGludGVyc2VjdHMgPSAoKHlpID4gbGF0KSAhPT0gKHlqID4gbGF0KSlcbiAgICAgICYmIChsbmcgPCAoKHhqIC0geGkpICogKGxhdCAtIHlpKSkgLyAoKHlqIC0geWkpIHx8IDFlLTEyKSArIHhpKVxuXG4gICAgaWYgKGludGVyc2VjdHMpIHtcbiAgICAgIGluc2lkZSA9ICFpbnNpZGVcbiAgICB9XG4gIH1cblxuICByZXR1cm4gaW5zaWRlXG59XG5cbmNvbnN0IHBvaW50SW5Qb2x5Z29uID0gKGxuZywgbGF0LCBwb2x5Z29uQ29vcmRpbmF0ZXMpID0+IHtcbiAgaWYgKCFwb2x5Z29uQ29vcmRpbmF0ZXM/Lmxlbmd0aCkge1xuICAgIHJldHVybiBmYWxzZVxuICB9XG5cbiAgY29uc3QgW291dGVyUmluZywgLi4uaG9sZXNdID0gcG9seWdvbkNvb3JkaW5hdGVzXG5cbiAgaWYgKCFwb2ludEluUmluZyhsbmcsIGxhdCwgb3V0ZXJSaW5nKSkge1xuICAgIHJldHVybiBmYWxzZVxuICB9XG5cbiAgZm9yIChjb25zdCBob2xlIG9mIGhvbGVzKSB7XG4gICAgaWYgKHBvaW50SW5SaW5nKGxuZywgbGF0LCBob2xlKSkge1xuICAgICAgcmV0dXJuIGZhbHNlXG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIHRydWVcbn1cblxuY29uc3QgaXNJbnNpZGVHZXJtYW55Qm9yZGVyID0gKGxhdCwgbG5nKSA9PiB7XG4gIGlmIChcbiAgICBsYXQgPCBHRVJNQU5ZX0dSSURfQk9VTkRTLm1pbkxhdFxuICAgIHx8IGxhdCA+IEdFUk1BTllfR1JJRF9CT1VORFMubWF4TGF0XG4gICAgfHwgbG5nIDwgR0VSTUFOWV9HUklEX0JPVU5EUy5taW5Mb25cbiAgICB8fCBsbmcgPiBHRVJNQU5ZX0dSSURfQk9VTkRTLm1heExvblxuICApIHtcbiAgICByZXR1cm4gZmFsc2VcbiAgfVxuXG4gIGlmICghZ2VybWFueUJvdW5kYXJ5R2VvbWV0cmllcy5sZW5ndGgpIHtcbiAgICByZXR1cm4gdHJ1ZVxuICB9XG5cbiAgcmV0dXJuIGdlcm1hbnlCb3VuZGFyeUdlb21ldHJpZXMuc29tZSgoZ2VvbWV0cnkpID0+IHtcbiAgICBpZiAoZ2VvbWV0cnkudHlwZSA9PT0gJ1BvbHlnb24nKSB7XG4gICAgICByZXR1cm4gcG9pbnRJblBvbHlnb24obG5nLCBsYXQsIGdlb21ldHJ5LmNvb3JkaW5hdGVzKVxuICAgIH1cblxuICAgIGlmIChnZW9tZXRyeS50eXBlID09PSAnTXVsdGlQb2x5Z29uJykge1xuICAgICAgcmV0dXJuIGdlb21ldHJ5LmNvb3JkaW5hdGVzLnNvbWUoKHBvbHlnb25Db29yZGluYXRlcykgPT5cbiAgICAgICAgcG9pbnRJblBvbHlnb24obG5nLCBsYXQsIHBvbHlnb25Db29yZGluYXRlcylcbiAgICAgIClcbiAgICB9XG5cbiAgICByZXR1cm4gZmFsc2VcbiAgfSlcbn1cblxuY29uc3QgQ0FDSEVfVFRMX01TID0gMTAwMCAqIDYwICogMzBcbmNvbnN0IFRJTEVfQ09MVU1OUyA9IDRcbmNvbnN0IFRJTEVfUk9XUyA9IDRcbmNvbnN0IE1BWF9DT05DVVJSRU5UX1RJTEVTID0gMVxuY29uc3QgREVOU0lUWV9DRUxMX1NJWkVfTUVURVJTID0gMzAwMFxuY29uc3QgT1ZFUlBBU1NfUkVRVUVTVF9USU1FT1VUX01TID0gNjAwMDBcbmNvbnN0IFNUT1BfUE9JTlRfQlVDS0VUX0RFR1JFRVMgPSAwLjFcbmNvbnN0IE1BWF9TVE9QX1BPSU5UU19SRVNQT05TRSA9IDEyMDAwXG5jb25zdCBDRU5UUkFMX1NUQVRJT05fTUlOX01FTUJFUlMgPSA0XG5jb25zdCBNQVhfUk9VVEVfU0hBUEVfUE9JTlRTID0gODBcbmNvbnN0IFJPVVRFX1NFQVJDSF9ERUZBVUxUX0xJTUlUID0gMjBcbmNvbnN0IE9TUk1fUk9VVEVfRU5EUE9JTlQgPSAnaHR0cHM6Ly9yb3V0ZXIucHJvamVjdC1vc3JtLm9yZy9yb3V0ZS92MS9kcml2aW5nLydcbmNvbnN0IFJBSUxfT1ZFUlBBU1NfVElNRU9VVF9NUyA9IDcwMDBcbmNvbnN0IFJBSUxfU1RPUF9TTkFQX01BWF9ESVNUQU5DRV9NRVRFUlMgPSAxODAwXG5jb25zdCBSQUlMX1RSQUNLU19RVUVSWV9QQURESU5HX0RFR1JFRVMgPSAwLjA4XG5jb25zdCBSQUlMV0FZX1RZUEVTX1BBVFRFUk4gPSAncmFpbHxsaWdodF9yYWlsfHN1YndheXx0cmFtfG5hcnJvd19nYXVnZXxtb25vcmFpbCdcbmNvbnN0IE9WRVJQQVNTX0VORFBPSU5UUyA9IFtcbiAgJ2h0dHBzOi8vb3ZlcnBhc3Mua3VtaS5zeXN0ZW1zL2FwaS9pbnRlcnByZXRlcicsXG4gICdodHRwczovL292ZXJwYXNzLnByaXZhdGUuY29mZmVlL2FwaS9pbnRlcnByZXRlcicsXG5dXG5cbmNvbnN0IGJ1aWxkVGlsZXMgPSAoYm91bmRzKSA9PiB7XG4gIGNvbnN0IGxuZ1NwYW4gPSAoYm91bmRzLm1heExvbiAtIGJvdW5kcy5taW5Mb24pIC8gVElMRV9DT0xVTU5TXG4gIGNvbnN0IGxhdFNwYW4gPSAoYm91bmRzLm1heExhdCAtIGJvdW5kcy5taW5MYXQpIC8gVElMRV9ST1dTXG5cbiAgY29uc3QgdGlsZXMgPSBbXVxuXG4gIGZvciAobGV0IHJvdyA9IDA7IHJvdyA8IFRJTEVfUk9XUzsgcm93ICs9IDEpIHtcbiAgICBmb3IgKGxldCBjb2x1bW4gPSAwOyBjb2x1bW4gPCBUSUxFX0NPTFVNTlM7IGNvbHVtbiArPSAxKSB7XG4gICAgICBjb25zdCBtaW5Mb24gPSBib3VuZHMubWluTG9uICsgY29sdW1uICogbG5nU3BhblxuICAgICAgY29uc3QgbWF4TG9uID0gY29sdW1uID09PSBUSUxFX0NPTFVNTlMgLSAxID8gYm91bmRzLm1heExvbiA6IG1pbkxvbiArIGxuZ1NwYW5cbiAgICAgIGNvbnN0IG1pbkxhdCA9IGJvdW5kcy5taW5MYXQgKyByb3cgKiBsYXRTcGFuXG4gICAgICBjb25zdCBtYXhMYXQgPSByb3cgPT09IFRJTEVfUk9XUyAtIDEgPyBib3VuZHMubWF4TGF0IDogbWluTGF0ICsgbGF0U3BhblxuXG4gICAgICB0aWxlcy5wdXNoKHsgbWluTGF0LCBtaW5Mb24sIG1heExhdCwgbWF4TG9uIH0pXG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIHRpbGVzXG59XG5cbmNvbnN0IGNyZWF0ZU92ZXJwYXNzVGlsZVF1ZXJ5ID0gKHRpbGUpID0+IGBcbltvdXQ6anNvbl1bdGltZW91dDoxODBdO1xuKFxuICBub2RlW1wiaGlnaHdheVwiPVwiYnVzX3N0b3BcIl0oJHt0aWxlLm1pbkxhdH0sJHt0aWxlLm1pbkxvbn0sJHt0aWxlLm1heExhdH0sJHt0aWxlLm1heExvbn0pO1xuICBub2RlW1wicHVibGljX3RyYW5zcG9ydFwiPVwicGxhdGZvcm1cIl1bXCJidXNcIj1cInllc1wiXSgke3RpbGUubWluTGF0fSwke3RpbGUubWluTG9ufSwke3RpbGUubWF4TGF0fSwke3RpbGUubWF4TG9ufSk7XG4gIG5vZGVbXCJwdWJsaWNfdHJhbnNwb3J0XCI9XCJzdG9wX3Bvc2l0aW9uXCJdW1wiYnVzXCI9XCJ5ZXNcIl0oJHt0aWxlLm1pbkxhdH0sJHt0aWxlLm1pbkxvbn0sJHt0aWxlLm1heExhdH0sJHt0aWxlLm1heExvbn0pO1xuICBub2RlW1wiYW1lbml0eVwiPVwiYnVzX3N0YXRpb25cIl0oJHt0aWxlLm1pbkxhdH0sJHt0aWxlLm1pbkxvbn0sJHt0aWxlLm1heExhdH0sJHt0aWxlLm1heExvbn0pO1xuICB3YXlbXCJoaWdod2F5XCI9XCJidXNfc3RvcFwiXSgke3RpbGUubWluTGF0fSwke3RpbGUubWluTG9ufSwke3RpbGUubWF4TGF0fSwke3RpbGUubWF4TG9ufSk7XG4gIHdheVtcInB1YmxpY190cmFuc3BvcnRcIj1cInBsYXRmb3JtXCJdW1wiYnVzXCI9XCJ5ZXNcIl0oJHt0aWxlLm1pbkxhdH0sJHt0aWxlLm1pbkxvbn0sJHt0aWxlLm1heExhdH0sJHt0aWxlLm1heExvbn0pO1xuICB3YXlbXCJwdWJsaWNfdHJhbnNwb3J0XCI9XCJzdG9wX3Bvc2l0aW9uXCJdW1wiYnVzXCI9XCJ5ZXNcIl0oJHt0aWxlLm1pbkxhdH0sJHt0aWxlLm1pbkxvbn0sJHt0aWxlLm1heExhdH0sJHt0aWxlLm1heExvbn0pO1xuICB3YXlbXCJhbWVuaXR5XCI9XCJidXNfc3RhdGlvblwiXSgke3RpbGUubWluTGF0fSwke3RpbGUubWluTG9ufSwke3RpbGUubWF4TGF0fSwke3RpbGUubWF4TG9ufSk7XG4pO1xub3V0IGNlbnRlciBxdDtcbmBcblxuY29uc3QgbWFwT3ZlcnBhc3NFbGVtZW50cyA9IChlbGVtZW50cyA9IFtdKSA9PiB7XG4gIGNvbnN0IG1hcHBlZCA9IFtdXG5cbiAgZWxlbWVudHMuZm9yRWFjaCgoZWxlbWVudCkgPT4ge1xuICAgIGNvbnN0IGxhdCA9IGVsZW1lbnQudHlwZSA9PT0gJ25vZGUnID8gZWxlbWVudC5sYXQgOiBlbGVtZW50LmNlbnRlcj8ubGF0XG4gICAgY29uc3QgbG5nID0gZWxlbWVudC50eXBlID09PSAnbm9kZScgPyBlbGVtZW50LmxvbiA6IGVsZW1lbnQuY2VudGVyPy5sb25cblxuICAgIGlmICh0eXBlb2YgbGF0ICE9PSAnbnVtYmVyJyB8fCB0eXBlb2YgbG5nICE9PSAnbnVtYmVyJykge1xuICAgICAgcmV0dXJuXG4gICAgfVxuXG4gICAgbWFwcGVkLnB1c2goe1xuICAgICAgaWQ6IGAke2VsZW1lbnQudHlwZX06JHtlbGVtZW50LmlkfWAsXG4gICAgICBsYXQsXG4gICAgICBsbmcsXG4gICAgfSlcbiAgfSlcblxuICByZXR1cm4gbWFwcGVkXG59XG5cbmNvbnN0IG1hcEZhbGxiYWNrU3RvcHMgPSAoc3RvcHMpID0+XG4gIHN0b3BzLm1hcCgoc3RvcCwgaW5kZXgpID0+ICh7XG4gICAgaWQ6IHN0b3AuaWQgfHwgYGZhbGxiYWNrLSR7aW5kZXh9YCxcbiAgICBsYXQ6IE51bWJlcihzdG9wLmxhdCksXG4gICAgbG5nOiBOdW1iZXIoc3RvcC5sbmcpLFxuICB9KSlcblxuY29uc3QgZ2V0TG9jYWxTdG9wcyA9ICgpID0+IHtcbiAgLy8gUHJlZmVyIERCIGlmIGNvbmZpZ3VyZWQ7IG90aGVyd2lzZSBwcmVmZXIgY2FjaGVkIERBQ0ggZGF0YSwgdGhlbiBldXJvcGVCdXNTdG9wc1xuICBpZiAoVVNFX0RCKSB7XG4gICAgcmV0dXJuIChhc3luYyAoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zb2xlLmxvZygnW0RCXSBGZXRjaGluZyBhbGwgc3RvcHMgZnJvbSBEQicpXG4gICAgICAgIGNvbnN0IHJvd3MgPSBhd2FpdCBkYlF1ZXJ5KCdTRUxFQ1Qgc3RvcF9pZCBhcyBpZCwgc3RvcF9sYXQgYXMgbGF0LCBzdG9wX2xvbiBhcyBsbmcgRlJPTSBzdG9wcycpXG4gICAgICAgIHJldHVybiByb3dzLm1hcCgocikgPT4gKHsgaWQ6IFN0cmluZyhyLmlkKSwgbGF0OiBOdW1iZXIoci5sYXQpLCBsbmc6IE51bWJlcihyLmxuZykgfSkpXG4gICAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgICAgY29uc29sZS5lcnJvcignW0RCXSBGYWlsZWQgdG8gZmV0Y2ggc3RvcHMsIGZhbGxpbmcgYmFjayB0byBsb2NhbCBjYWNoZScsIGVycilcbiAgICAgICAgcmV0dXJuIGNhY2hlZERhY2hTdG9wcyAmJiBjYWNoZWREYWNoU3RvcHMubGVuZ3RoID4gMCA/IGNhY2hlZERhY2hTdG9wcyA6IGV1cm9wZUJ1c1N0b3BzXG4gICAgICB9XG4gICAgfSkoKVxuICB9XG5cbiAgaWYgKGNhY2hlZERhY2hTdG9wcyAmJiBjYWNoZWREYWNoU3RvcHMubGVuZ3RoID4gMCkge1xuICAgIHJldHVybiBjYWNoZWREYWNoU3RvcHNcbiAgfVxuXG4gIHJldHVybiBldXJvcGVCdXNTdG9wc1xufVxuXG5jb25zdCBwYXJzZUNzdkxpbmUgPSAobGluZSkgPT4ge1xuICBjb25zdCBmaWVsZHMgPSBbXVxuICBsZXQgY3VycmVudCA9ICcnXG4gIGxldCBpblF1b3RlcyA9IGZhbHNlXG5cbiAgZm9yIChsZXQgaW5kZXggPSAwOyBpbmRleCA8IGxpbmUubGVuZ3RoOyBpbmRleCArPSAxKSB7XG4gICAgY29uc3QgY2hhciA9IGxpbmVbaW5kZXhdXG4gICAgY29uc3QgbmV4dCA9IGxpbmVbaW5kZXggKyAxXVxuXG4gICAgaWYgKGNoYXIgPT09ICdcIicpIHtcbiAgICAgIGlmIChpblF1b3RlcyAmJiBuZXh0ID09PSAnXCInKSB7XG4gICAgICAgIGN1cnJlbnQgKz0gJ1wiJ1xuICAgICAgICBpbmRleCArPSAxXG4gICAgICB9IGVsc2Uge1xuICAgICAgICBpblF1b3RlcyA9ICFpblF1b3Rlc1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAoY2hhciA9PT0gJywnICYmICFpblF1b3Rlcykge1xuICAgICAgZmllbGRzLnB1c2goY3VycmVudClcbiAgICAgIGN1cnJlbnQgPSAnJ1xuICAgIH0gZWxzZSB7XG4gICAgICBjdXJyZW50ICs9IGNoYXJcbiAgICB9XG4gIH1cblxuICBmaWVsZHMucHVzaChjdXJyZW50KVxuICByZXR1cm4gZmllbGRzXG59XG5cbmNvbnN0IEdURlNfREFUQVNFVF9DQU5ESURBVEVTID0gW1xuICBwYXRoLmpvaW4ocHJvY2Vzcy5jd2QoKSwgJ3NyYy9hc3NldHMvQnVzU3RvcERhdGFzZXQnKSxcbiAgcGF0aC5qb2luKHByb2Nlc3MuY3dkKCksICdzcmMvQnVzU3RvcERhdGFzZXQnKSxcbl1cbmNvbnN0IEdURlNfREFUQVNFVF9ESVIgPSBHVEZTX0RBVEFTRVRfQ0FORElEQVRFUy5maW5kKChjYW5kaWRhdGVQYXRoKSA9PiBmcy5leGlzdHNTeW5jKGNhbmRpZGF0ZVBhdGgpKVxuICB8fCBHVEZTX0RBVEFTRVRfQ0FORElEQVRFU1swXVxuY29uc3QgQlVTX1JPVVRFX1RZUEVTID0gbmV3IFNldChbMywgMTEsIDcwMCwgNzAxLCA3MDIsIDcwNCwgNzE1LCA3MTZdKVxuY29uc3QgUkFJTF9ST1VURV9UWVBFUyA9IG5ldyBTZXQoWzAsIDEsIDIsIDUsIDYsIDcsIDEyLCAxMDAsIDEwMSwgMTAyLCAxMDYsIDEwOV0pXG5cbmlmICghZnMuZXhpc3RzU3luYyhHVEZTX0RBVEFTRVRfRElSKSkge1xuICBjb25zb2xlLndhcm4oYFtHVEZTXSBEYXRhc2V0IGRpcmVjdG9yeSBub3QgZm91bmQgYXQgJHtHVEZTX0RBVEFTRVRfRElSfWApXG59XG5cbi8vIERhdGFiYXNlIGNvbmZpZ3VyYXRpb24gKFBvc3RncmVTUUwpLiBQcmVmZXIgZW52aXJvbm1lbnQgdmFyaWFibGVzOyBmYWxsIGJhY2sgdG8gcHJvdmlkZWQgZGVmYXVsdHMuXG5jb25zdCBEQl9IT1NUID0gcHJvY2Vzcy5lbnYuREJfSE9TVCB8fCAnMTAuNTAuMTUuODQnXG5jb25zdCBEQl9QT1JUID0gTnVtYmVyKHByb2Nlc3MuZW52LkRCX1BPUlQgfHwgNTQzMilcbmNvbnN0IERCX1VTRVIgPSBwcm9jZXNzLmVudi5EQl9VU0VSIHx8ICdvbjIzZDJnNCdcbmNvbnN0IERCX05BTUUgPSBwcm9jZXNzLmVudi5EQl9OQU1FIHx8ICdvbjIzZDJnNCdcbmNvbnN0IERCX1BBU1NXT1JEID0gcHJvY2Vzcy5lbnYuREJfUEFTU1dPUkQgfHwgcHJvY2Vzcy5lbnYuUEdfUEFTU1dPUkQgfHwgJ29uMjNkMmc0cGFzc3dvcmQnXG5cbmNvbnN0IFVTRV9EQiA9IEJvb2xlYW4oREJfSE9TVCAmJiBEQl9VU0VSICYmIERCX05BTUUgJiYgREJfUEFTU1dPUkQpXG5cbmxldCBkYlBvb2wgPSBudWxsXG5jb25zdCBnZXREYlBvb2wgPSAoKSA9PiB7XG4gIGlmICghZGJQb29sKSB7XG4gICAgZGJQb29sID0gbmV3IFBvb2woeyBob3N0OiBEQl9IT1NULCBwb3J0OiBEQl9QT1JULCB1c2VyOiBEQl9VU0VSLCBkYXRhYmFzZTogREJfTkFNRSwgcGFzc3dvcmQ6IERCX1BBU1NXT1JELCBtYXg6IDEwIH0pXG4gICAgZGJQb29sLm9uKCdlcnJvcicsIChlcnIpID0+IGNvbnNvbGUuZXJyb3IoJ1tEQl0gVW5leHBlY3RlZCBlcnJvciBvbiBpZGxlIGNsaWVudCcsIGVycikpXG4gICAgY29uc29sZS5sb2coJ1tEQl0gUG9zdGdyZVNRTCBwb29sIGNyZWF0ZWQnLCBVU0VfREIgPyAnKGVuYWJsZWQpJyA6ICcoZGlzYWJsZWQgLSBtaXNzaW5nIHBhc3N3b3JkKScpXG4gIH1cbiAgcmV0dXJuIGRiUG9vbFxufVxuXG5jb25zdCBkYlF1ZXJ5ID0gYXN5bmMgKHRleHQsIHBhcmFtcyA9IFtdKSA9PiB7XG4gIGNvbnN0IHBvb2wgPSBnZXREYlBvb2woKVxuICBjb25zdCBjbGllbnQgPSBhd2FpdCBwb29sLmNvbm5lY3QoKVxuICB0cnkge1xuICAgIGNvbnN0IHJlcyA9IGF3YWl0IGNsaWVudC5xdWVyeSh0ZXh0LCBwYXJhbXMpXG4gICAgcmV0dXJuIHJlcy5yb3dzXG4gIH0gZmluYWxseSB7XG4gICAgY2xpZW50LnJlbGVhc2UoKVxuICB9XG59XG5cbmNvbnN0IHBhcnNlR3Rmc051bWJlciA9ICh2YWx1ZSwgZmFsbGJhY2sgPSAwKSA9PiB7XG4gIGNvbnN0IHBhcnNlZCA9IE51bWJlcih2YWx1ZSlcbiAgcmV0dXJuIE51bWJlci5pc0Zpbml0ZShwYXJzZWQpID8gcGFyc2VkIDogZmFsbGJhY2tcbn1cblxuY29uc3QgdG9Sb3V0ZURpc3BsYXlOYW1lID0gKHsgaWQgPSAnJywgc2hvcnROYW1lID0gJycsIGxvbmdOYW1lID0gJycgfSkgPT4ge1xuICBjb25zdCBzaG9ydCA9IFN0cmluZyhzaG9ydE5hbWUgfHwgJycpLnRyaW0oKVxuICBjb25zdCBsb25nID0gU3RyaW5nKGxvbmdOYW1lIHx8ICcnKS50cmltKClcblxuICBpZiAoc2hvcnQgJiYgbG9uZykge1xuICAgIHJldHVybiBgJHtzaG9ydH0gLSAke2xvbmd9YFxuICB9XG5cbiAgaWYgKHNob3J0KSB7XG4gICAgcmV0dXJuIHNob3J0XG4gIH1cblxuICBpZiAobG9uZykge1xuICAgIHJldHVybiBsb25nXG4gIH1cblxuICByZXR1cm4gU3RyaW5nKGlkIHx8ICcnKS50cmltKClcbn1cblxuY29uc3QgdG9HdGZzRGF0ZU51bWJlciA9IChkYXRlKSA9PiB7XG4gIGNvbnN0IHllYXIgPSBkYXRlLmdldFVUQ0Z1bGxZZWFyKClcbiAgY29uc3QgbW9udGggPSBTdHJpbmcoZGF0ZS5nZXRVVENNb250aCgpICsgMSkucGFkU3RhcnQoMiwgJzAnKVxuICBjb25zdCBkYXkgPSBTdHJpbmcoZGF0ZS5nZXRVVENEYXRlKCkpLnBhZFN0YXJ0KDIsICcwJylcbiAgcmV0dXJuIE51bWJlcihgJHt5ZWFyfSR7bW9udGh9JHtkYXl9YClcbn1cblxuY29uc3QgaXNCdXNSb3V0ZVR5cGUgPSAocm91dGVUeXBlKSA9PiB7XG4gIGNvbnN0IG51bWVyaWNUeXBlID0gcGFyc2VHdGZzTnVtYmVyKHJvdXRlVHlwZSwgTmFOKVxuXG4gIGlmIChOdW1iZXIuaXNOYU4obnVtZXJpY1R5cGUpKSB7XG4gICAgcmV0dXJuIHRydWVcbiAgfVxuXG4gIGlmIChCVVNfUk9VVEVfVFlQRVMuaGFzKG51bWVyaWNUeXBlKSkge1xuICAgIHJldHVybiB0cnVlXG4gIH1cblxuICByZXR1cm4gbnVtZXJpY1R5cGUgPj0gNzAwICYmIG51bWVyaWNUeXBlIDwgODAwXG59XG5cbmNvbnN0IGlzUmFpbFJvdXRlVHlwZSA9IChyb3V0ZVR5cGUpID0+IHtcbiAgY29uc3QgbnVtZXJpY1R5cGUgPSBwYXJzZUd0ZnNOdW1iZXIocm91dGVUeXBlLCBOYU4pXG4gIGlmIChOdW1iZXIuaXNOYU4obnVtZXJpY1R5cGUpKSB7XG4gICAgcmV0dXJuIGZhbHNlXG4gIH1cblxuICBpZiAoUkFJTF9ST1VURV9UWVBFUy5oYXMobnVtZXJpY1R5cGUpKSB7XG4gICAgcmV0dXJuIHRydWVcbiAgfVxuXG4gIHJldHVybiBudW1lcmljVHlwZSA+PSAxMDAgJiYgbnVtZXJpY1R5cGUgPCAyMDBcbn1cblxubGV0IGd0ZnNTdG9wTWV0cmljc1Byb21pc2UgPSBudWxsXG5sZXQgZ3Rmc1N0b3BNZXRyaWNzQ2FjaGUgPSBudWxsICAvLyBDYWNoZSBmb3IgbG9hZGVkIG1ldHJpY3NcblxuY29uc3QgZW5zdXJlRGJJbmRleGVzID0gYXN5bmMgKCkgPT4ge1xuICBpZiAoIVVTRV9EQikgcmV0dXJuXG4gIHRyeSB7XG4gICAgY29uc29sZS5sb2coJ1tEQl0gQ3JlYXRpbmcgaW5kZXhlcy4uLicpXG4gICAgY29uc3QgaW5kZXhlcyA9IFtcbiAgICAgICdDUkVBVEUgSU5ERVggSUYgTk9UIEVYSVNUUyBpZHhfc3RvcHNfY29vcmRzIE9OIHN0b3BzIChzdG9wX2xhdCwgc3RvcF9sb24pJyxcbiAgICAgICdDUkVBVEUgSU5ERVggSUYgTk9UIEVYSVNUUyBpZHhfc3RvcHNfaWQgT04gc3RvcHMgKHN0b3BfaWQpJyxcbiAgICAgICdDUkVBVEUgSU5ERVggSUYgTk9UIEVYSVNUUyBpZHhfcm91dGVzX2lkIE9OIHJvdXRlcyAocm91dGVfaWQpJyxcbiAgICAgICdDUkVBVEUgSU5ERVggSUYgTk9UIEVYSVNUUyBpZHhfcm91dGVzX3R5cGUgT04gcm91dGVzIChyb3V0ZV90eXBlKScsXG4gICAgICAnQ1JFQVRFIElOREVYIElGIE5PVCBFWElTVFMgaWR4X3RyaXBzX3JvdXRlIE9OIHRyaXBzIChyb3V0ZV9pZCknLFxuICAgICAgJ0NSRUFURSBJTkRFWCBJRiBOT1QgRVhJU1RTIGlkeF90cmlwc19zZXJ2aWNlIE9OIHRyaXBzIChzZXJ2aWNlX2lkKScsXG4gICAgICAnQ1JFQVRFIElOREVYIElGIE5PVCBFWElTVFMgaWR4X3N0b3BfdGltZXNfdHJpcCBPTiBzdG9wX3RpbWVzICh0cmlwX2lkKScsXG4gICAgICAnQ1JFQVRFIElOREVYIElGIE5PVCBFWElTVFMgaWR4X3N0b3BfdGltZXNfc3RvcCBPTiBzdG9wX3RpbWVzIChzdG9wX2lkKScsXG4gICAgICAnQ1JFQVRFIElOREVYIElGIE5PVCBFWElTVFMgaWR4X2NhbGVuZGFyX3NlcnZpY2UgT04gY2FsZW5kYXIgKHNlcnZpY2VfaWQpJyxcbiAgICAgICdDUkVBVEUgSU5ERVggSUYgTk9UIEVYSVNUUyBpZHhfY2FsZW5kYXJfZGF0ZXNfc2VydmljZSBPTiBjYWxlbmRhcl9kYXRlcyAoc2VydmljZV9pZCknLFxuICAgICAgJ0NSRUFURSBJTkRFWCBJRiBOT1QgRVhJU1RTIGlkeF9wb3B1bGF0aW9uX2dyaWRfY29vcmRzIE9OIHBvcHVsYXRpb25fZ3JpZCAobGF0LCBsbmcpJyxcbiAgICBdXG4gICAgZm9yIChjb25zdCBzcWwgb2YgaW5kZXhlcykge1xuICAgICAgYXdhaXQgZGJRdWVyeShzcWwpXG4gICAgfVxuICAgIGNvbnNvbGUubG9nKCdbREJdIEluZGV4ZXMgY3JlYXRlZC92ZXJpZmllZCcpXG4gIH0gY2F0Y2ggKGVycikge1xuICAgIGNvbnNvbGUud2FybignW0RCXSBDb3VsZCBub3QgY3JlYXRlIGluZGV4ZXMgKHRoZXkgbWF5IGFscmVhZHkgZXhpc3QpOicsIGVyci5tZXNzYWdlKVxuICB9XG59XG5cbi8vIEVQU0c6MzAzNSAoRVRSUzg5LUxBRUEpIHRvIFdHUzg0IGNvbnZlcnNpb25cbmNvbnN0IGxhZWEyd2dzODQgPSAoeCwgeSkgPT4ge1xuICBjb25zdCBbbG5nLCBsYXRdID0gcHJvajQoJ0VQU0c6MzAzNScsICdXR1M4NCcsIFtOdW1iZXIoeCksIE51bWJlcih5KV0pXG4gIHJldHVybiB7IGxhdDogTnVtYmVyKGxhdC50b0ZpeGVkKDYpKSwgbG5nOiBOdW1iZXIobG5nLnRvRml4ZWQoNikpIH1cbn1cblxuLy8gSW5pdGlhbGl6ZSBwb3B1bGF0aW9uIHRhYmxlIGFuZCBpbXBvcnQgZGF0YVxuY29uc3QgaW5pdGlhbGl6ZVBvcHVsYXRpb25EYXRhID0gYXN5bmMgKCkgPT4ge1xuICBpZiAoIVVTRV9EQikge1xuICAgIGNvbnNvbGUubG9nKCdbUG9wdWxhdGlvbl0gREIgbm90IGNvbmZpZ3VyZWQsIHNraXBwaW5nIHBvcHVsYXRpb24gZGF0YSBpbml0aWFsaXphdGlvbicpXG4gICAgcmV0dXJuXG4gIH1cbiAgXG4gIHRyeSB7XG4gICAgY29uc29sZS5sb2coJ1tQb3B1bGF0aW9uXSBDaGVja2luZyBwb3B1bGF0aW9uX2dyaWQgdGFibGUuLi4nKVxuICAgIFxuICAgIC8vIENyZWF0ZSB0YWJsZSBpZiBpdCBkb2Vzbid0IGV4aXN0XG4gICAgYXdhaXQgZGJRdWVyeShgXG4gICAgICBDUkVBVEUgVEFCTEUgSUYgTk9UIEVYSVNUUyBwb3B1bGF0aW9uX2dyaWQgKFxuICAgICAgICBpZCBTRVJJQUwgUFJJTUFSWSBLRVksXG4gICAgICAgIGdyaWRfaWQgVkFSQ0hBUig1MCkgVU5JUVVFIE5PVCBOVUxMLFxuICAgICAgICB4X2Vwc2czMDM1IEJJR0lOVCxcbiAgICAgICAgeV9lcHNnMzAzNSBCSUdJTlQsXG4gICAgICAgIGxhdCBERUNJTUFMKDEwLCA2KSxcbiAgICAgICAgbG5nIERFQ0lNQUwoMTAsIDYpLFxuICAgICAgICBwb3B1bGF0aW9uX2NvdW50IElOVEVHRVIsXG4gICAgICAgIGNyZWF0ZWRfYXQgVElNRVNUQU1QIERFRkFVTFQgQ1VSUkVOVF9USU1FU1RBTVBcbiAgICAgIClcbiAgICBgKVxuICAgIFxuICAgIC8vIENoZWNrIGlmIHRhYmxlIGlzIHBvcHVsYXRlZFxuICAgIGNvbnN0IGNoZWNrUm93cyA9IGF3YWl0IGRiUXVlcnkoJ1NFTEVDVCBDT1VOVCgqKSBhcyBjbnQgRlJPTSBwb3B1bGF0aW9uX2dyaWQnKVxuICAgIGNvbnN0IHJvd0NvdW50ID0gY2hlY2tSb3dzWzBdPy5jbnQgfHwgMFxuICAgIFxuICAgIGlmIChyb3dDb3VudCA+IDApIHtcbiAgICAgIGNvbnNvbGUubG9nKGBbUG9wdWxhdGlvbl0gVGFibGUgYWxyZWFkeSBwb3B1bGF0ZWQgd2l0aCAke3Jvd0NvdW50fSByb3dzYClcbiAgICAgIHJldHVyblxuICAgIH1cbiAgICBcbiAgICBjb25zb2xlLmxvZygnW1BvcHVsYXRpb25dIFRhYmxlIGlzIGVtcHR5LCBwcmVwYXJpbmcgdG8gaW1wb3J0IENTViBkYXRhLi4uJylcbiAgICBcbiAgICAvLyBMb2FkIDFrbSBwb3B1bGF0aW9uIENTVlxuICAgIGNvbnN0IHBvcHVsYXRpb25Dc3ZQYXRoID0gJ2M6XFxcXERva3VtZW50ZVxcXFxESEJXXFxcXFNlbWVzdGVyXzZcXFxcRGF0YV9TY2llbmNlXFxcXERhdGVuc2F0eiBCZXZcdTAwRjZsa2VydW5nXFxcXFplbnN1czIwMjJfQmV2b2Vsa2VydW5nc3phaGxcXFxcWmVuc3VzMjAyMl9CZXZvZWxrZXJ1bmdzemFobF8xa20tR2l0dGVyLmNzdidcbiAgICBcbiAgICBpZiAoIWZzLmV4aXN0c1N5bmMocG9wdWxhdGlvbkNzdlBhdGgpKSB7XG4gICAgICBjb25zb2xlLndhcm4oYFtQb3B1bGF0aW9uXSBDU1YgZmlsZSBub3QgZm91bmQgYXQgJHtwb3B1bGF0aW9uQ3N2UGF0aH1gKVxuICAgICAgcmV0dXJuXG4gICAgfVxuICAgIFxuICAgIGNvbnN0IHN0YXJ0VGltZSA9IHBlcmZvcm1hbmNlLm5vdygpXG4gICAgbGV0IGltcG9ydGVkQ291bnQgPSAwXG4gICAgbGV0IGhlYWRlclBhcnNlZCA9IGZhbHNlXG4gICAgbGV0IGdyaWRJZElkeCA9IC0xLCB4SWR4ID0gLTEsIHlJZHggPSAtMSwgcG9wdWxhdGlvbklkeCA9IC0xXG4gICAgXG4gICAgY29uc3QgcmVhZFBvcHVsYXRpb24gPSByZWFkbGluZS5jcmVhdGVJbnRlcmZhY2Uoe1xuICAgICAgaW5wdXQ6IGZzLmNyZWF0ZVJlYWRTdHJlYW0ocG9wdWxhdGlvbkNzdlBhdGgsIHsgZW5jb2Rpbmc6ICd1dGYtOCcgfSksXG4gICAgICBjcmxmRGVsYXk6IEluZmluaXR5LFxuICAgIH0pXG4gICAgXG4gICAgZm9yIGF3YWl0IChjb25zdCBsaW5lIG9mIHJlYWRQb3B1bGF0aW9uKSB7XG4gICAgICBpZiAoIWxpbmUudHJpbSgpKSBjb250aW51ZVxuICAgICAgXG4gICAgICAvLyBQYXJzZSBzZW1pY29sb24tc2VwYXJhdGVkIHZhbHVlc1xuICAgICAgY29uc3QgZmllbGRzID0gbGluZS5zcGxpdCgnOycpXG4gICAgICBcbiAgICAgIGlmICghaGVhZGVyUGFyc2VkKSB7XG4gICAgICAgIGdyaWRJZElkeCA9IGZpZWxkcy5pbmRleE9mKCdHSVRURVJfSURfMWttJylcbiAgICAgICAgeElkeCA9IGZpZWxkcy5pbmRleE9mKCd4X21wXzFrbScpXG4gICAgICAgIHlJZHggPSBmaWVsZHMuaW5kZXhPZigneV9tcF8xa20nKVxuICAgICAgICBwb3B1bGF0aW9uSWR4ID0gZmllbGRzLmluZGV4T2YoJ0VpbndvaG5lcicpXG4gICAgICAgIGhlYWRlclBhcnNlZCA9IHRydWVcbiAgICAgICAgY29uc29sZS5sb2coYFtQb3B1bGF0aW9uXSBDU1YgaGVhZGVycyBwYXJzZWQ6IGdyaWRJZD0ke2dyaWRJZElkeH0sIHg9JHt4SWR4fSwgeT0ke3lJZHh9LCBwb3A9JHtwb3B1bGF0aW9uSWR4fWApXG4gICAgICAgIGNvbnRpbnVlXG4gICAgICB9XG4gICAgICBcbiAgICAgIGNvbnN0IGdyaWRJZCA9IGZpZWxkc1tncmlkSWRJZHhdPy50cmltKClcbiAgICAgIGNvbnN0IHggPSBwYXJzZUludChmaWVsZHNbeElkeF0sIDEwKVxuICAgICAgY29uc3QgeSA9IHBhcnNlSW50KGZpZWxkc1t5SWR4XSwgMTApXG4gICAgICBjb25zdCBwb3B1bGF0aW9uID0gcGFyc2VJbnQoZmllbGRzW3BvcHVsYXRpb25JZHhdLCAxMClcbiAgICAgIFxuICAgICAgaWYgKCFncmlkSWQgfHwgIU51bWJlci5pc0Zpbml0ZSh4KSB8fCAhTnVtYmVyLmlzRmluaXRlKHkpIHx8ICFOdW1iZXIuaXNGaW5pdGUocG9wdWxhdGlvbikpIHtcbiAgICAgICAgY29udGludWVcbiAgICAgIH1cbiAgICAgIFxuICAgICAgLy8gQ29udmVydCBFUFNHOjMwMzUgdG8gV0dTODRcbiAgICAgIGNvbnN0IHsgbGF0LCBsbmcgfSA9IGxhZWEyd2dzODQoeCwgeSlcbiAgICAgIFxuICAgICAgLy8gSW5zZXJ0IG9yIHVwZGF0ZVxuICAgICAgdHJ5IHtcbiAgICAgICAgYXdhaXQgZGJRdWVyeShgXG4gICAgICAgICAgSU5TRVJUIElOVE8gcG9wdWxhdGlvbl9ncmlkIChncmlkX2lkLCB4X2Vwc2czMDM1LCB5X2Vwc2czMDM1LCBsYXQsIGxuZywgcG9wdWxhdGlvbl9jb3VudClcbiAgICAgICAgICBWQUxVRVMgKCQxLCAkMiwgJDMsICQ0LCAkNSwgJDYpXG4gICAgICAgICAgT04gQ09ORkxJQ1QgKGdyaWRfaWQpIERPIFVQREFURSBTRVQgcG9wdWxhdGlvbl9jb3VudCA9ICQ2XG4gICAgICAgIGAsIFtncmlkSWQsIHgsIHksIGxhdCwgbG5nLCBwb3B1bGF0aW9uXSlcbiAgICAgICAgXG4gICAgICAgIGltcG9ydGVkQ291bnQrK1xuICAgICAgICBcbiAgICAgICAgaWYgKGltcG9ydGVkQ291bnQgJSAxMDAwMCA9PT0gMCkge1xuICAgICAgICAgIGNvbnNvbGUubG9nKGBbUG9wdWxhdGlvbl0gSW1wb3J0ZWQgJHtpbXBvcnRlZENvdW50fSByZWNvcmRzLi4uYClcbiAgICAgICAgfVxuICAgICAgfSBjYXRjaCAoZXJyKSB7XG4gICAgICAgIGNvbnNvbGUud2FybihgW1BvcHVsYXRpb25dIEZhaWxlZCB0byBpbXBvcnQgcm93IGZvciBncmlkICR7Z3JpZElkfTpgLCBlcnIubWVzc2FnZSlcbiAgICAgIH1cbiAgICB9XG4gICAgXG4gICAgY29uc3QgZHVyYXRpb24gPSBwZXJmb3JtYW5jZS5ub3coKSAtIHN0YXJ0VGltZVxuICAgIGNvbnNvbGUubG9nKGBbUG9wdWxhdGlvbl0gSW1wb3J0IGNvbXBsZXRlOiAke2ltcG9ydGVkQ291bnR9IHJvd3MgaW1wb3J0ZWQgaW4gJHtkdXJhdGlvbi50b0ZpeGVkKDApfW1zYClcbiAgfSBjYXRjaCAoZXJyKSB7XG4gICAgY29uc29sZS5lcnJvcignW1BvcHVsYXRpb25dIEZhaWxlZCB0byBpbml0aWFsaXplIHBvcHVsYXRpb24gZGF0YTonLCBlcnIpXG4gIH1cbn1cblxuY29uc3QgbG9hZEd0ZnNTdG9wTWV0cmljcyA9IGFzeW5jICgpID0+IHtcbiAgaWYgKGd0ZnNTdG9wTWV0cmljc1Byb21pc2UpIHtcbiAgICByZXR1cm4gZ3Rmc1N0b3BNZXRyaWNzUHJvbWlzZVxuICB9XG5cbiAgZ3Rmc1N0b3BNZXRyaWNzUHJvbWlzZSA9IChhc3luYyAoKSA9PiB7XG4gICAgLy8gSWYgREIgaXMgYXZhaWxhYmxlLCBsb2FkIG1ldHJpY3MgZnJvbSBEQlxuICAgIGlmIChVU0VfREIpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnNvbGUubG9nKCdbREJdIExvYWRpbmcgc3RvcCBtZXRyaWNzIGZyb20gREInKVxuICAgICAgICBjb25zdCBzdGFydFRpbWUgPSBwZXJmb3JtYW5jZS5ub3coKVxuXG4gICAgICAgIC8vIExvYWQgc3RvcCBtZXRhZGF0YVxuICAgICAgICBjb25zdCBzdG9wUm93cyA9IGF3YWl0IGRiUXVlcnkoYFxuICAgICAgICAgIFNFTEVDVCBzdG9wX2lkLCBzdG9wX25hbWUsIGxvY2F0aW9uX3R5cGUsIHBhcmVudF9zdGF0aW9uXG4gICAgICAgICAgRlJPTSBzdG9wc1xuICAgICAgICBgKVxuICAgICAgICBjb25zdCBzdG9wTWV0YUJ5SWQgPSBuZXcgTWFwKClcbiAgICAgICAgZm9yIChjb25zdCByb3cgb2Ygc3RvcFJvd3MpIHtcbiAgICAgICAgICBzdG9wTWV0YUJ5SWQuc2V0KFN0cmluZyhyb3cuc3RvcF9pZCksIHtcbiAgICAgICAgICAgIGlkOiBTdHJpbmcocm93LnN0b3BfaWQpLFxuICAgICAgICAgICAgbmFtZTogU3RyaW5nKHJvdy5zdG9wX25hbWUgfHwgJycpLnRyaW0oKSxcbiAgICAgICAgICAgIHBhcmVudFN0YXRpb25JZDogU3RyaW5nKHJvdy5wYXJlbnRfc3RhdGlvbiB8fCAnJykudHJpbSgpLFxuICAgICAgICAgICAgbG9jYXRpb25UeXBlOiBwYXJzZUd0ZnNOdW1iZXIocm93LmxvY2F0aW9uX3R5cGUsIDApLFxuICAgICAgICAgIH0pXG4gICAgICAgIH1cblxuICAgICAgICAvLyBMb2FkIHJvdXRlIG1ldGFkYXRhXG4gICAgICAgIGNvbnN0IHJvdXRlUm93cyA9IGF3YWl0IGRiUXVlcnkoYFxuICAgICAgICAgIFNFTEVDVCByb3V0ZV9pZCwgcm91dGVfdHlwZSwgcm91dGVfc2hvcnRfbmFtZSwgcm91dGVfbG9uZ19uYW1lLCByb3V0ZV9jb2xvclxuICAgICAgICAgIEZST00gcm91dGVzXG4gICAgICAgIGApXG4gICAgICAgIGNvbnN0IHJvdXRlTWV0YUJ5SWQgPSBuZXcgTWFwKClcbiAgICAgICAgZm9yIChjb25zdCByb3cgb2Ygcm91dGVSb3dzKSB7XG4gICAgICAgICAgY29uc3Qgcm91dGVUeXBlID0gcGFyc2VHdGZzTnVtYmVyKHJvdy5yb3V0ZV90eXBlLCAzKVxuICAgICAgICAgIHJvdXRlTWV0YUJ5SWQuc2V0KFN0cmluZyhyb3cucm91dGVfaWQpLCB7XG4gICAgICAgICAgICBpZDogU3RyaW5nKHJvdy5yb3V0ZV9pZCksXG4gICAgICAgICAgICByb3V0ZVR5cGUsXG4gICAgICAgICAgICBzaG9ydE5hbWU6IFN0cmluZyhyb3cucm91dGVfc2hvcnRfbmFtZSB8fCAnJykudHJpbSgpLFxuICAgICAgICAgICAgbG9uZ05hbWU6IFN0cmluZyhyb3cucm91dGVfbG9uZ19uYW1lIHx8ICcnKS50cmltKCksXG4gICAgICAgICAgICBjb2xvcjogZ2V0RGV0ZXJtaW5pc3RpY1JvdXRlQ29sb3IoU3RyaW5nKHJvdy5yb3V0ZV9pZCksIHJvdy5yb3V0ZV9jb2xvciB8fCAnJyksXG4gICAgICAgICAgICBkaXNwbGF5TmFtZTogJycsXG4gICAgICAgICAgfSlcbiAgICAgICAgfVxuICAgICAgICAvLyBTZXQgZGlzcGxheU5hbWVzXG4gICAgICAgIGZvciAoY29uc3QgbWV0YSBvZiByb3V0ZU1ldGFCeUlkLnZhbHVlcygpKSB7XG4gICAgICAgICAgbWV0YS5kaXNwbGF5TmFtZSA9IHRvUm91dGVEaXNwbGF5TmFtZShtZXRhKVxuICAgICAgICB9XG5cbiAgICAgICAgLy8gTG9hZCBzZXJ2aWNlIGZhY3RvcnMgZnJvbSBjYWxlbmRhciBhbmQgY2FsZW5kYXJfZGF0ZXNcbiAgICAgICAgY29uc3Qgc2VydmljZUZhY3RvckJ5SWQgPSBuZXcgTWFwKClcbiAgICAgICAgY29uc3Qgd2Vla2RheUtleXMgPSBbJ21vbmRheScsICd0dWVzZGF5JywgJ3dlZG5lc2RheScsICd0aHVyc2RheScsICdmcmlkYXknLCAnc2F0dXJkYXknLCAnc3VuZGF5J11cbiAgICAgICAgY29uc3QgdG9kYXkgPSBuZXcgRGF0ZSgpXG4gICAgICAgIGNvbnN0IHRvZGF5TnVtYmVyID0gdG9HdGZzRGF0ZU51bWJlcih0b2RheSlcbiAgICAgICAgY29uc3Qgd2luZG93RGF5cyA9IDI4XG4gICAgICAgIGNvbnN0IHdpbmRvd0VuZCA9IG5ldyBEYXRlKHRvZGF5KVxuICAgICAgICB3aW5kb3dFbmQuc2V0VVRDRGF0ZSh3aW5kb3dFbmQuZ2V0VVRDRGF0ZSgpICsgKHdpbmRvd0RheXMgLSAxKSlcbiAgICAgICAgY29uc3Qgd2luZG93RW5kTnVtYmVyID0gdG9HdGZzRGF0ZU51bWJlcih3aW5kb3dFbmQpXG5cbiAgICAgICAgLy8gTG9hZCBjYWxlbmRhci50eHQgZGF0YVxuICAgICAgICB0cnkge1xuICAgICAgICAgIGNvbnN0IGNhbGVuZGFyUm93cyA9IGF3YWl0IGRiUXVlcnkoYFxuICAgICAgICAgICAgU0VMRUNUIHNlcnZpY2VfaWQsIHN0YXJ0X2RhdGUsIGVuZF9kYXRlLCBtb25kYXksIHR1ZXNkYXksIHdlZG5lc2RheSwgdGh1cnNkYXksIGZyaWRheSwgc2F0dXJkYXksIHN1bmRheVxuICAgICAgICAgICAgRlJPTSBjYWxlbmRhclxuICAgICAgICAgIGApXG4gICAgICAgICAgZm9yIChjb25zdCByb3cgb2YgY2FsZW5kYXJSb3dzKSB7XG4gICAgICAgICAgICBjb25zdCBzZXJ2aWNlSWQgPSBTdHJpbmcocm93LnNlcnZpY2VfaWQpXG4gICAgICAgICAgICBjb25zdCBzdGFydERhdGUgPSBwYXJzZUd0ZnNOdW1iZXIocm93LnN0YXJ0X2RhdGUsIDApXG4gICAgICAgICAgICBjb25zdCBlbmREYXRlID0gcGFyc2VHdGZzTnVtYmVyKHJvdy5lbmRfZGF0ZSwgOTk5OTEyMzEpXG4gICAgICAgICAgICBjb25zdCBpc0N1cnJlbnRTZXJ2aWNlID0gdG9kYXlOdW1iZXIgPj0gc3RhcnREYXRlICYmIHRvZGF5TnVtYmVyIDw9IGVuZERhdGVcblxuICAgICAgICAgICAgY29uc3QgYWN0aXZlV2Vla2RheXMgPSB3ZWVrZGF5S2V5cy5yZWR1Y2UoKHN1bSwga2V5KSA9PiB7XG4gICAgICAgICAgICAgIHJldHVybiBzdW0gKyAocGFyc2VHdGZzTnVtYmVyKHJvd1trZXldLCAwKSA/IDEgOiAwKVxuICAgICAgICAgICAgfSwgMClcblxuICAgICAgICAgICAgY29uc3QgYmFzZVJhdGlvID0gaXNDdXJyZW50U2VydmljZSA/IGFjdGl2ZVdlZWtkYXlzIC8gNyA6IDBcbiAgICAgICAgICAgIHNlcnZpY2VGYWN0b3JCeUlkLnNldChzZXJ2aWNlSWQsIGJhc2VSYXRpbylcbiAgICAgICAgICB9XG4gICAgICAgIH0gY2F0Y2ggKGVycikge1xuICAgICAgICAgIGNvbnNvbGUud2FybignW0RCXSBDb3VsZCBub3QgbG9hZCBjYWxlbmRhciBkYXRhOicsIGVyci5tZXNzYWdlKVxuICAgICAgICB9XG5cbiAgICAgICAgLy8gTG9hZCBjYWxlbmRhcl9kYXRlcy50eHQgZXhjZXB0aW9uc1xuICAgICAgICB0cnkge1xuICAgICAgICAgIGNvbnN0IGV4Y2VwdGlvblJvd3MgPSBhd2FpdCBkYlF1ZXJ5KGBcbiAgICAgICAgICAgIFNFTEVDVCBzZXJ2aWNlX2lkLCBkYXRlLCBleGNlcHRpb25fdHlwZVxuICAgICAgICAgICAgRlJPTSBjYWxlbmRhcl9kYXRlc1xuICAgICAgICAgICAgV0hFUkUgZGF0ZSA+PSAkMSBBTkQgZGF0ZSA8PSAkMlxuICAgICAgICAgIGAsIFt0b2RheU51bWJlci50b1N0cmluZygpLCB3aW5kb3dFbmROdW1iZXIudG9TdHJpbmcoKV0pXG4gICAgICAgICAgZm9yIChjb25zdCByb3cgb2YgZXhjZXB0aW9uUm93cykge1xuICAgICAgICAgICAgY29uc3Qgc2VydmljZUlkID0gU3RyaW5nKHJvdy5zZXJ2aWNlX2lkKVxuICAgICAgICAgICAgY29uc3QgZXhjZXB0aW9uRGF0ZSA9IHBhcnNlR3Rmc051bWJlcihyb3cuZGF0ZSwgMClcbiAgICAgICAgICAgIGNvbnN0IGV4Y2VwdGlvblR5cGUgPSBwYXJzZUd0ZnNOdW1iZXIocm93LmV4Y2VwdGlvbl90eXBlLCAwKVxuICAgICAgICAgICAgY29uc3QgYmFzZSA9IHNlcnZpY2VGYWN0b3JCeUlkLmdldChzZXJ2aWNlSWQpIHx8IDBcbiAgICAgICAgICAgIGNvbnN0IGRlbHRhID0gZXhjZXB0aW9uVHlwZSA9PT0gMSA/ICgxIC8gd2luZG93RGF5cykgOiBleGNlcHRpb25UeXBlID09PSAyID8gKC0xIC8gd2luZG93RGF5cykgOiAwXG4gICAgICAgICAgICBzZXJ2aWNlRmFjdG9yQnlJZC5zZXQoc2VydmljZUlkLCBNYXRoLm1heCgwLCBNYXRoLm1pbigxLCBiYXNlICsgZGVsdGEpKSlcbiAgICAgICAgICB9XG4gICAgICAgIH0gY2F0Y2ggKGVycikge1xuICAgICAgICAgIGNvbnNvbGUud2FybignW0RCXSBDb3VsZCBub3QgbG9hZCBjYWxlbmRhcl9kYXRlcyBkYXRhOicsIGVyci5tZXNzYWdlKVxuICAgICAgICB9XG5cbiAgICAgICAgLy8gTG9hZCB0cmlwIG1ldGFkYXRhXG4gICAgICAgIGNvbnN0IHRyaXBNZXRhQnlJZCA9IG5ldyBNYXAoKVxuICAgICAgICBjb25zdCB0cmlwUm93cyA9IGF3YWl0IGRiUXVlcnkoYFxuICAgICAgICAgIFNFTEVDVCB0cmlwX2lkLCByb3V0ZV9pZCwgc2VydmljZV9pZFxuICAgICAgICAgIEZST00gdHJpcHNcbiAgICAgICAgYClcbiAgICAgICAgZm9yIChjb25zdCByb3cgb2YgdHJpcFJvd3MpIHtcbiAgICAgICAgICBjb25zdCB0cmlwSWQgPSBTdHJpbmcocm93LnRyaXBfaWQpXG4gICAgICAgICAgY29uc3Qgcm91dGVJZCA9IFN0cmluZyhyb3cucm91dGVfaWQpXG4gICAgICAgICAgY29uc3Qgc2VydmljZUlkID0gU3RyaW5nKHJvdy5zZXJ2aWNlX2lkKVxuICAgICAgICAgIGNvbnN0IHJvdXRlTWV0YSA9IHJvdXRlTWV0YUJ5SWQuZ2V0KHJvdXRlSWQpIHx8IHsgcm91dGVUeXBlOiAzIH1cbiAgICAgICAgICBjb25zdCBzZXJ2aWNlRmFjdG9yID0gc2VydmljZUZhY3RvckJ5SWQuaGFzKHNlcnZpY2VJZCkgPyBzZXJ2aWNlRmFjdG9yQnlJZC5nZXQoc2VydmljZUlkKSA6IDFcblxuICAgICAgICAgIHRyaXBNZXRhQnlJZC5zZXQodHJpcElkLCB7XG4gICAgICAgICAgICByb3V0ZVR5cGU6IHJvdXRlTWV0YS5yb3V0ZVR5cGUsXG4gICAgICAgICAgICByb3V0ZUlkLFxuICAgICAgICAgICAgc2VydmljZUZhY3RvcixcbiAgICAgICAgICB9KVxuICAgICAgICB9XG5cbiAgICAgICAgLy8gTG9hZCBzdG9wIG1ldHJpY3MgZGlyZWN0bHkgYWdncmVnYXRlZCBieSBkYXRhYmFzZSAtIG11Y2ggbW9yZSBtZW1vcnkgZWZmaWNpZW50XG4gICAgICAgIGNvbnNvbGUubG9nKCdbREJdIEJ1aWxkaW5nIHN0b3AgbWV0cmljcyB3aXRoIERCIGFnZ3JlZ2F0aW9uLi4uJylcbiAgICAgICAgY29uc3Qgc3RvcE1ldHJpY3NCeUlkID0gbmV3IE1hcCgpXG4gICAgICAgIFxuICAgICAgICAvLyBGaXJzdCwgZ2V0IGFsbCBkaXN0aW5jdCAoc3RvcF9pZCwgcm91dGVfaWQsIHJvdXRlX3R5cGUpIGNvbWJpbmF0aW9uc1xuICAgICAgICBjb25zdCBzdG9wUm91dGVUeXBlc1Jvd3MgPSBhd2FpdCBkYlF1ZXJ5KGBcbiAgICAgICAgICBTRUxFQ1QgRElTVElOQ1Qgc3Quc3RvcF9pZCwgdC5yb3V0ZV9pZCwgci5yb3V0ZV90eXBlLCB0LnNlcnZpY2VfaWRcbiAgICAgICAgICBGUk9NIHN0b3BfdGltZXMgc3RcbiAgICAgICAgICBKT0lOIHRyaXBzIHQgT04gc3QudHJpcF9pZCA9IHQudHJpcF9pZFxuICAgICAgICAgIEpPSU4gcm91dGVzIHIgT04gdC5yb3V0ZV9pZCA9IHIucm91dGVfaWRcbiAgICAgICAgICBPUkRFUiBCWSBzdC5zdG9wX2lkXG4gICAgICAgIGApXG4gICAgICAgIFxuICAgICAgICAvLyBCdWlsZCBtZXRyaWNzIGJ5IGdyb3VwaW5nIGFuZCBzdW1taW5nIHNlcnZpY2UgZmFjdG9yc1xuICAgICAgICBmb3IgKGNvbnN0IHJvdyBvZiBzdG9wUm91dGVUeXBlc1Jvd3MpIHtcbiAgICAgICAgICBjb25zdCBzdG9wSWQgPSBTdHJpbmcocm93LnN0b3BfaWQpXG4gICAgICAgICAgY29uc3Qgcm91dGVJZCA9IFN0cmluZyhyb3cucm91dGVfaWQpXG4gICAgICAgICAgY29uc3Qgcm91dGVUeXBlID0gcGFyc2VHdGZzTnVtYmVyKHJvdy5yb3V0ZV90eXBlLCAzKVxuICAgICAgICAgIGNvbnN0IHNlcnZpY2VJZCA9IFN0cmluZyhyb3cuc2VydmljZV9pZClcbiAgICAgICAgICBjb25zdCBzZXJ2aWNlRmFjdG9yID0gc2VydmljZUZhY3RvckJ5SWQuaGFzKHNlcnZpY2VJZCkgPyBzZXJ2aWNlRmFjdG9yQnlJZC5nZXQoc2VydmljZUlkKSA6IDFcblxuICAgICAgICAgIGlmICghc3RvcE1ldHJpY3NCeUlkLmhhcyhzdG9wSWQpKSB7XG4gICAgICAgICAgICBzdG9wTWV0cmljc0J5SWQuc2V0KHN0b3BJZCwgeyBcbiAgICAgICAgICAgICAgYnVzVHJpcHNQZXJEYXk6IDAsIFxuICAgICAgICAgICAgICByYWlsVHJpcHNQZXJEYXk6IDAsXG4gICAgICAgICAgICAgIGJ1c1JvdXRlSWRzOiBuZXcgU2V0KCksXG4gICAgICAgICAgICAgIHJhaWxSb3V0ZUlkczogbmV3IFNldCgpLFxuICAgICAgICAgICAgfSlcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBjb25zdCBtZXRyaWNzID0gc3RvcE1ldHJpY3NCeUlkLmdldChzdG9wSWQpXG4gICAgICAgICAgXG4gICAgICAgICAgaWYgKGlzQnVzUm91dGVUeXBlKHJvdXRlVHlwZSkpIHtcbiAgICAgICAgICAgIG1ldHJpY3MuYnVzVHJpcHNQZXJEYXkgKz0gc2VydmljZUZhY3RvclxuICAgICAgICAgICAgbWV0cmljcy5idXNSb3V0ZUlkcy5hZGQocm91dGVJZClcbiAgICAgICAgICB9XG4gICAgICAgICAgaWYgKGlzUmFpbFJvdXRlVHlwZShyb3V0ZVR5cGUpKSB7XG4gICAgICAgICAgICBtZXRyaWNzLnJhaWxUcmlwc1BlckRheSArPSBzZXJ2aWNlRmFjdG9yXG4gICAgICAgICAgICBtZXRyaWNzLnJhaWxSb3V0ZUlkcy5hZGQocm91dGVJZClcbiAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICBjb25zdCBkdXJhdGlvbiA9IHBlcmZvcm1hbmNlLm5vdygpIC0gc3RhcnRUaW1lXG4gICAgICAgIGNvbnNvbGUubG9nKGBbREJdIFN0b3AgbWV0cmljcyBsb2FkZWQgZnJvbSBEQiBpbiAke2R1cmF0aW9uLnRvRml4ZWQoMCl9bXM6ICR7c3RvcE1ldGFCeUlkLnNpemV9IHN0b3BzLCAke3JvdXRlTWV0YUJ5SWQuc2l6ZX0gcm91dGVzLCAke3N0b3BNZXRyaWNzQnlJZC5zaXplfSBtZXRyaWNzYClcblxuICAgICAgICByZXR1cm4ge1xuICAgICAgICAgIHN0b3BNZXRhQnlJZCxcbiAgICAgICAgICBzdG9wTWV0cmljc0J5SWQsXG4gICAgICAgICAgcm91dGVNZXRhQnlJZCxcbiAgICAgICAgfVxuICAgICAgfSBjYXRjaCAoZXJyKSB7XG4gICAgICAgIGNvbnNvbGUuZXJyb3IoJ1tEQl0gRmFpbGVkIHRvIGxvYWQgc3RvcCBtZXRyaWNzIGZyb20gREIsIGZhbGxpbmcgYmFjayB0byBDU1YgcGFyc2luZycsIGVycilcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBGYWxsYmFjayB0byBDU1YgcGFyc2luZyBpZiBEQiBpcyBub3QgYXZhaWxhYmxlXG4gICAgY29uc3Qgc3RvcHNQYXRoID0gcGF0aC5qb2luKEdURlNfREFUQVNFVF9ESVIsICdzdG9wcy50eHQnKVxuICAgIGNvbnN0IHJvdXRlc1BhdGggPSBwYXRoLmpvaW4oR1RGU19EQVRBU0VUX0RJUiwgJ3JvdXRlcy50eHQnKVxuICAgIGNvbnN0IHRyaXBzUGF0aCA9IHBhdGguam9pbihHVEZTX0RBVEFTRVRfRElSLCAndHJpcHMudHh0JylcbiAgICBjb25zdCBjYWxlbmRhclBhdGggPSBwYXRoLmpvaW4oR1RGU19EQVRBU0VUX0RJUiwgJ2NhbGVuZGFyLnR4dCcpXG4gICAgY29uc3QgY2FsZW5kYXJEYXRlc1BhdGggPSBwYXRoLmpvaW4oR1RGU19EQVRBU0VUX0RJUiwgJ2NhbGVuZGFyX2RhdGVzLnR4dCcpXG4gICAgY29uc3Qgc3RvcFRpbWVzUGF0aCA9IHBhdGguam9pbihHVEZTX0RBVEFTRVRfRElSLCAnc3RvcF90aW1lcy50eHQnKVxuXG4gICAgaWYgKCFmcy5leGlzdHNTeW5jKHN0b3BUaW1lc1BhdGgpIHx8ICFmcy5leGlzdHNTeW5jKHRyaXBzUGF0aCkgfHwgIWZzLmV4aXN0c1N5bmMocm91dGVzUGF0aCkpIHtcbiAgICAgIHJldHVybiB7XG4gICAgICAgIHN0b3BNZXRhQnlJZDogbmV3IE1hcCgpLFxuICAgICAgICBzdG9wTWV0cmljc0J5SWQ6IG5ldyBNYXAoKSxcbiAgICAgICAgcm91dGVNZXRhQnlJZDogbmV3IE1hcCgpLFxuICAgICAgfVxuICAgIH1cblxuICAgIGNvbnN0IHN0b3BNZXRhQnlJZCA9IG5ldyBNYXAoKVxuICAgIGlmIChmcy5leGlzdHNTeW5jKHN0b3BzUGF0aCkpIHtcbiAgICAgIGxldCBzdG9wSWRJbmRleCA9IC0xXG4gICAgICBsZXQgc3RvcE5hbWVJbmRleCA9IC0xXG4gICAgICBsZXQgcGFyZW50U3RhdGlvbkluZGV4ID0gLTFcbiAgICAgIGxldCBsb2NhdGlvblR5cGVJbmRleCA9IC0xXG4gICAgICBsZXQgaGVhZGVyUGFyc2VkID0gZmFsc2VcblxuICAgICAgY29uc3QgcmVhZFN0b3BzID0gcmVhZGxpbmUuY3JlYXRlSW50ZXJmYWNlKHtcbiAgICAgICAgaW5wdXQ6IGZzLmNyZWF0ZVJlYWRTdHJlYW0oc3RvcHNQYXRoLCB7IGVuY29kaW5nOiAndXRmLTgnIH0pLFxuICAgICAgICBjcmxmRGVsYXk6IEluZmluaXR5LFxuICAgICAgfSlcblxuICAgICAgZm9yIGF3YWl0IChjb25zdCBsaW5lIG9mIHJlYWRTdG9wcykge1xuICAgICAgICBpZiAoIWxpbmUpIHtcbiAgICAgICAgICBjb250aW51ZVxuICAgICAgICB9XG5cbiAgICAgICAgaWYgKCFoZWFkZXJQYXJzZWQpIHtcbiAgICAgICAgICBjb25zdCBoZWFkZXJzID0gcGFyc2VDc3ZMaW5lKGxpbmUpXG4gICAgICAgICAgc3RvcElkSW5kZXggPSBoZWFkZXJzLmluZGV4T2YoJ3N0b3BfaWQnKVxuICAgICAgICAgIHN0b3BOYW1lSW5kZXggPSBoZWFkZXJzLmluZGV4T2YoJ3N0b3BfbmFtZScpXG4gICAgICAgICAgcGFyZW50U3RhdGlvbkluZGV4ID0gaGVhZGVycy5pbmRleE9mKCdwYXJlbnRfc3RhdGlvbicpXG4gICAgICAgICAgbG9jYXRpb25UeXBlSW5kZXggPSBoZWFkZXJzLmluZGV4T2YoJ2xvY2F0aW9uX3R5cGUnKVxuICAgICAgICAgIGhlYWRlclBhcnNlZCA9IHRydWVcbiAgICAgICAgICBjb250aW51ZVxuICAgICAgICB9XG5cbiAgICAgICAgY29uc3QgZmllbGRzID0gcGFyc2VDc3ZMaW5lKGxpbmUpXG4gICAgICAgIGNvbnN0IHN0b3BJZCA9IHN0b3BJZEluZGV4ID49IDAgPyBTdHJpbmcoZmllbGRzW3N0b3BJZEluZGV4XSB8fCAnJykudHJpbSgpIDogJydcblxuICAgICAgICBpZiAoIXN0b3BJZCkge1xuICAgICAgICAgIGNvbnRpbnVlXG4gICAgICAgIH1cblxuICAgICAgICBzdG9wTWV0YUJ5SWQuc2V0KHN0b3BJZCwge1xuICAgICAgICAgIGlkOiBzdG9wSWQsXG4gICAgICAgICAgbmFtZTogc3RvcE5hbWVJbmRleCA+PSAwID8gU3RyaW5nKGZpZWxkc1tzdG9wTmFtZUluZGV4XSB8fCAnJykudHJpbSgpIDogJycsXG4gICAgICAgICAgcGFyZW50U3RhdGlvbklkOiBwYXJlbnRTdGF0aW9uSW5kZXggPj0gMCA/IFN0cmluZyhmaWVsZHNbcGFyZW50U3RhdGlvbkluZGV4XSB8fCAnJykudHJpbSgpIDogJycsXG4gICAgICAgICAgbG9jYXRpb25UeXBlOiBsb2NhdGlvblR5cGVJbmRleCA+PSAwID8gcGFyc2VHdGZzTnVtYmVyKGZpZWxkc1tsb2NhdGlvblR5cGVJbmRleF0sIDApIDogMCxcbiAgICAgICAgfSlcbiAgICAgIH1cbiAgICB9XG5cbiAgICBjb25zdCByb3V0ZU1ldGFCeUlkID0gbmV3IE1hcCgpXG4gICAge1xuICAgICAgbGV0IHJvdXRlSWRJbmRleCA9IC0xXG4gICAgICBsZXQgcm91dGVUeXBlSW5kZXggPSAtMVxuICAgICAgbGV0IHJvdXRlU2hvcnROYW1lSW5kZXggPSAtMVxuICAgICAgbGV0IHJvdXRlTG9uZ05hbWVJbmRleCA9IC0xXG4gICAgICBsZXQgcm91dGVDb2xvckluZGV4ID0gLTFcbiAgICAgIGxldCBoZWFkZXJQYXJzZWQgPSBmYWxzZVxuXG4gICAgICBjb25zdCByZWFkUm91dGVzID0gcmVhZGxpbmUuY3JlYXRlSW50ZXJmYWNlKHtcbiAgICAgICAgaW5wdXQ6IGZzLmNyZWF0ZVJlYWRTdHJlYW0ocm91dGVzUGF0aCwgeyBlbmNvZGluZzogJ3V0Zi04JyB9KSxcbiAgICAgICAgY3JsZkRlbGF5OiBJbmZpbml0eSxcbiAgICAgIH0pXG5cbiAgICAgIGZvciBhd2FpdCAoY29uc3QgbGluZSBvZiByZWFkUm91dGVzKSB7XG4gICAgICAgIGlmICghbGluZSkge1xuICAgICAgICAgIGNvbnRpbnVlXG4gICAgICAgIH1cblxuICAgICAgICBpZiAoIWhlYWRlclBhcnNlZCkge1xuICAgICAgICAgIGNvbnN0IGhlYWRlcnMgPSBwYXJzZUNzdkxpbmUobGluZSlcbiAgICAgICAgICByb3V0ZUlkSW5kZXggPSBoZWFkZXJzLmluZGV4T2YoJ3JvdXRlX2lkJylcbiAgICAgICAgICByb3V0ZVR5cGVJbmRleCA9IGhlYWRlcnMuaW5kZXhPZigncm91dGVfdHlwZScpXG4gICAgICAgICAgcm91dGVTaG9ydE5hbWVJbmRleCA9IGhlYWRlcnMuaW5kZXhPZigncm91dGVfc2hvcnRfbmFtZScpXG4gICAgICAgICAgcm91dGVMb25nTmFtZUluZGV4ID0gaGVhZGVycy5pbmRleE9mKCdyb3V0ZV9sb25nX25hbWUnKVxuICAgICAgICAgIHJvdXRlQ29sb3JJbmRleCA9IGhlYWRlcnMuaW5kZXhPZigncm91dGVfY29sb3InKVxuICAgICAgICAgIGhlYWRlclBhcnNlZCA9IHRydWVcbiAgICAgICAgICBjb250aW51ZVxuICAgICAgICB9XG5cbiAgICAgICAgY29uc3QgZmllbGRzID0gcGFyc2VDc3ZMaW5lKGxpbmUpXG4gICAgICAgIGNvbnN0IHJvdXRlSWQgPSByb3V0ZUlkSW5kZXggPj0gMCA/IFN0cmluZyhmaWVsZHNbcm91dGVJZEluZGV4XSB8fCAnJykudHJpbSgpIDogJydcbiAgICAgICAgaWYgKCFyb3V0ZUlkKSB7XG4gICAgICAgICAgY29udGludWVcbiAgICAgICAgfVxuXG4gICAgICAgIGNvbnN0IHJvdXRlVHlwZSA9IHJvdXRlVHlwZUluZGV4ID49IDAgPyBwYXJzZUd0ZnNOdW1iZXIoZmllbGRzW3JvdXRlVHlwZUluZGV4XSwgMykgOiAzXG4gICAgICAgIGNvbnN0IHJvdXRlTWV0YSA9IHtcbiAgICAgICAgICBpZDogcm91dGVJZCxcbiAgICAgICAgICByb3V0ZVR5cGUsXG4gICAgICAgICAgc2hvcnROYW1lOiByb3V0ZVNob3J0TmFtZUluZGV4ID49IDAgPyBTdHJpbmcoZmllbGRzW3JvdXRlU2hvcnROYW1lSW5kZXhdIHx8ICcnKS50cmltKCkgOiAnJyxcbiAgICAgICAgICBsb25nTmFtZTogcm91dGVMb25nTmFtZUluZGV4ID49IDAgPyBTdHJpbmcoZmllbGRzW3JvdXRlTG9uZ05hbWVJbmRleF0gfHwgJycpLnRyaW0oKSA6ICcnLFxuICAgICAgICAgIGNvbG9yOiBnZXREZXRlcm1pbmlzdGljUm91dGVDb2xvcihyb3V0ZUlkLCByb3V0ZUNvbG9ySW5kZXggPj0gMCA/IGZpZWxkc1tyb3V0ZUNvbG9ySW5kZXhdIDogJycpLFxuICAgICAgICB9XG5cbiAgICAgICAgcm91dGVNZXRhQnlJZC5zZXQocm91dGVJZCwge1xuICAgICAgICAgIC4uLnJvdXRlTWV0YSxcbiAgICAgICAgICBkaXNwbGF5TmFtZTogdG9Sb3V0ZURpc3BsYXlOYW1lKHJvdXRlTWV0YSksXG4gICAgICAgIH0pXG4gICAgICB9XG4gICAgfVxuXG4gICAgY29uc3Qgc2VydmljZUZhY3RvckJ5SWQgPSBuZXcgTWFwKClcbiAgICBjb25zdCB3ZWVrZGF5S2V5cyA9IFsnbW9uZGF5JywgJ3R1ZXNkYXknLCAnd2VkbmVzZGF5JywgJ3RodXJzZGF5JywgJ2ZyaWRheScsICdzYXR1cmRheScsICdzdW5kYXknXVxuICAgIGNvbnN0IHRvZGF5ID0gbmV3IERhdGUoKVxuICAgIGNvbnN0IHRvZGF5TnVtYmVyID0gdG9HdGZzRGF0ZU51bWJlcih0b2RheSlcbiAgICBjb25zdCB3aW5kb3dEYXlzID0gMjhcbiAgICBjb25zdCB3aW5kb3dFbmQgPSBuZXcgRGF0ZSh0b2RheSlcbiAgICB3aW5kb3dFbmQuc2V0VVRDRGF0ZSh3aW5kb3dFbmQuZ2V0VVRDRGF0ZSgpICsgKHdpbmRvd0RheXMgLSAxKSlcbiAgICBjb25zdCB3aW5kb3dFbmROdW1iZXIgPSB0b0d0ZnNEYXRlTnVtYmVyKHdpbmRvd0VuZClcblxuICAgIGlmIChmcy5leGlzdHNTeW5jKGNhbGVuZGFyUGF0aCkpIHtcbiAgICAgIGxldCBoZWFkZXJQYXJzZWQgPSBmYWxzZVxuICAgICAgbGV0IHNlcnZpY2VJZEluZGV4ID0gLTFcbiAgICAgIGxldCBzdGFydERhdGVJbmRleCA9IC0xXG4gICAgICBsZXQgZW5kRGF0ZUluZGV4ID0gLTFcbiAgICAgIGNvbnN0IHdlZWtkYXlJbmRleGVzID0ge31cblxuICAgICAgY29uc3QgcmVhZENhbGVuZGFyID0gcmVhZGxpbmUuY3JlYXRlSW50ZXJmYWNlKHtcbiAgICAgICAgaW5wdXQ6IGZzLmNyZWF0ZVJlYWRTdHJlYW0oY2FsZW5kYXJQYXRoLCB7IGVuY29kaW5nOiAndXRmLTgnIH0pLFxuICAgICAgICBjcmxmRGVsYXk6IEluZmluaXR5LFxuICAgICAgfSlcblxuICAgICAgZm9yIGF3YWl0IChjb25zdCBsaW5lIG9mIHJlYWRDYWxlbmRhcikge1xuICAgICAgICBpZiAoIWxpbmUpIHtcbiAgICAgICAgICBjb250aW51ZVxuICAgICAgICB9XG5cbiAgICAgICAgaWYgKCFoZWFkZXJQYXJzZWQpIHtcbiAgICAgICAgICBjb25zdCBoZWFkZXJzID0gcGFyc2VDc3ZMaW5lKGxpbmUpXG4gICAgICAgICAgc2VydmljZUlkSW5kZXggPSBoZWFkZXJzLmluZGV4T2YoJ3NlcnZpY2VfaWQnKVxuICAgICAgICAgIHN0YXJ0RGF0ZUluZGV4ID0gaGVhZGVycy5pbmRleE9mKCdzdGFydF9kYXRlJylcbiAgICAgICAgICBlbmREYXRlSW5kZXggPSBoZWFkZXJzLmluZGV4T2YoJ2VuZF9kYXRlJylcbiAgICAgICAgICB3ZWVrZGF5S2V5cy5mb3JFYWNoKChrZXkpID0+IHtcbiAgICAgICAgICAgIHdlZWtkYXlJbmRleGVzW2tleV0gPSBoZWFkZXJzLmluZGV4T2Yoa2V5KVxuICAgICAgICAgIH0pXG4gICAgICAgICAgaGVhZGVyUGFyc2VkID0gdHJ1ZVxuICAgICAgICAgIGNvbnRpbnVlXG4gICAgICAgIH1cblxuICAgICAgICBjb25zdCBmaWVsZHMgPSBwYXJzZUNzdkxpbmUobGluZSlcbiAgICAgICAgY29uc3Qgc2VydmljZUlkID0gc2VydmljZUlkSW5kZXggPj0gMCA/IFN0cmluZyhmaWVsZHNbc2VydmljZUlkSW5kZXhdIHx8ICcnKS50cmltKCkgOiAnJ1xuICAgICAgICBpZiAoIXNlcnZpY2VJZCkge1xuICAgICAgICAgIGNvbnRpbnVlXG4gICAgICAgIH1cblxuICAgICAgICBjb25zdCBzdGFydERhdGUgPSBzdGFydERhdGVJbmRleCA+PSAwID8gcGFyc2VHdGZzTnVtYmVyKGZpZWxkc1tzdGFydERhdGVJbmRleF0sIDApIDogMFxuICAgICAgICBjb25zdCBlbmREYXRlID0gZW5kRGF0ZUluZGV4ID49IDAgPyBwYXJzZUd0ZnNOdW1iZXIoZmllbGRzW2VuZERhdGVJbmRleF0sIDk5OTkxMjMxKVxuICAgICAgICAgIDogOTk5OTEyMzFcbiAgICAgICAgY29uc3QgaXNDdXJyZW50U2VydmljZSA9IHRvZGF5TnVtYmVyID49IHN0YXJ0RGF0ZSAmJiB0b2RheU51bWJlciA8PSBlbmREYXRlXG5cbiAgICAgICAgY29uc3QgYWN0aXZlV2Vla2RheXMgPSB3ZWVrZGF5S2V5cy5yZWR1Y2UoKHN1bSwga2V5KSA9PiB7XG4gICAgICAgICAgY29uc3QgaW5kZXggPSB3ZWVrZGF5SW5kZXhlc1trZXldXG4gICAgICAgICAgaWYgKGluZGV4IDwgMCkge1xuICAgICAgICAgICAgcmV0dXJuIHN1bVxuICAgICAgICAgIH1cbiAgICAgICAgICByZXR1cm4gc3VtICsgKHBhcnNlR3Rmc051bWJlcihmaWVsZHNbaW5kZXhdLCAwKSA/IDEgOiAwKVxuICAgICAgICB9LCAwKVxuXG4gICAgICAgIGNvbnN0IGJhc2VSYXRpbyA9IGlzQ3VycmVudFNlcnZpY2UgPyBhY3RpdmVXZWVrZGF5cyAvIDcgOiAwXG4gICAgICAgIHNlcnZpY2VGYWN0b3JCeUlkLnNldChzZXJ2aWNlSWQsIGJhc2VSYXRpbylcbiAgICAgIH1cbiAgICB9XG5cbiAgICBpZiAoZnMuZXhpc3RzU3luYyhjYWxlbmRhckRhdGVzUGF0aCkpIHtcbiAgICAgIGxldCBoZWFkZXJQYXJzZWQgPSBmYWxzZVxuICAgICAgbGV0IHNlcnZpY2VJZEluZGV4ID0gLTFcbiAgICAgIGxldCBkYXRlSW5kZXggPSAtMVxuICAgICAgbGV0IGV4Y2VwdGlvblR5cGVJbmRleCA9IC0xXG5cbiAgICAgIGNvbnN0IHJlYWRDYWxlbmRhckRhdGVzID0gcmVhZGxpbmUuY3JlYXRlSW50ZXJmYWNlKHtcbiAgICAgICAgaW5wdXQ6IGZzLmNyZWF0ZVJlYWRTdHJlYW0oY2FsZW5kYXJEYXRlc1BhdGgsIHsgZW5jb2Rpbmc6ICd1dGYtOCcgfSksXG4gICAgICAgIGNybGZEZWxheTogSW5maW5pdHksXG4gICAgICB9KVxuXG4gICAgICBmb3IgYXdhaXQgKGNvbnN0IGxpbmUgb2YgcmVhZENhbGVuZGFyRGF0ZXMpIHtcbiAgICAgICAgaWYgKCFsaW5lKSB7XG4gICAgICAgICAgY29udGludWVcbiAgICAgICAgfVxuXG4gICAgICAgIGlmICghaGVhZGVyUGFyc2VkKSB7XG4gICAgICAgICAgY29uc3QgaGVhZGVycyA9IHBhcnNlQ3N2TGluZShsaW5lKVxuICAgICAgICAgIHNlcnZpY2VJZEluZGV4ID0gaGVhZGVycy5pbmRleE9mKCdzZXJ2aWNlX2lkJylcbiAgICAgICAgICBkYXRlSW5kZXggPSBoZWFkZXJzLmluZGV4T2YoJ2RhdGUnKVxuICAgICAgICAgIGV4Y2VwdGlvblR5cGVJbmRleCA9IGhlYWRlcnMuaW5kZXhPZignZXhjZXB0aW9uX3R5cGUnKVxuICAgICAgICAgIGhlYWRlclBhcnNlZCA9IHRydWVcbiAgICAgICAgICBjb250aW51ZVxuICAgICAgICB9XG5cbiAgICAgICAgY29uc3QgZmllbGRzID0gcGFyc2VDc3ZMaW5lKGxpbmUpXG4gICAgICAgIGNvbnN0IHNlcnZpY2VJZCA9IHNlcnZpY2VJZEluZGV4ID49IDAgPyBTdHJpbmcoZmllbGRzW3NlcnZpY2VJZEluZGV4XSB8fCAnJykudHJpbSgpIDogJydcbiAgICAgICAgaWYgKCFzZXJ2aWNlSWQpIHtcbiAgICAgICAgICBjb250aW51ZVxuICAgICAgICB9XG5cbiAgICAgICAgY29uc3QgZXhjZXB0aW9uRGF0ZSA9IGRhdGVJbmRleCA+PSAwID8gcGFyc2VHdGZzTnVtYmVyKGZpZWxkc1tkYXRlSW5kZXhdLCAwKSA6IDBcbiAgICAgICAgaWYgKGV4Y2VwdGlvbkRhdGUgPCB0b2RheU51bWJlciB8fCBleGNlcHRpb25EYXRlID4gd2luZG93RW5kTnVtYmVyKSB7XG4gICAgICAgICAgY29udGludWVcbiAgICAgICAgfVxuXG4gICAgICAgIGNvbnN0IGV4Y2VwdGlvblR5cGUgPSBleGNlcHRpb25UeXBlSW5kZXggPj0gMCA/IHBhcnNlR3Rmc051bWJlcihmaWVsZHNbZXhjZXB0aW9uVHlwZUluZGV4XSwgMCkgOiAwXG4gICAgICAgIGNvbnN0IGJhc2UgPSBzZXJ2aWNlRmFjdG9yQnlJZC5nZXQoc2VydmljZUlkKSB8fCAwXG4gICAgICAgIGNvbnN0IGRlbHRhID0gZXhjZXB0aW9uVHlwZSA9PT0gMSA/ICgxIC8gd2luZG93RGF5cykgOiBleGNlcHRpb25UeXBlID09PSAyID8gKC0xIC8gd2luZG93RGF5cykgOiAwXG4gICAgICAgIHNlcnZpY2VGYWN0b3JCeUlkLnNldChzZXJ2aWNlSWQsIE1hdGgubWF4KDAsIE1hdGgubWluKDEsIGJhc2UgKyBkZWx0YSkpKVxuICAgICAgfVxuICAgIH1cblxuICAgIGNvbnN0IHRyaXBNZXRhQnlJZCA9IG5ldyBNYXAoKVxuICAgIHtcbiAgICAgIGxldCBoZWFkZXJQYXJzZWQgPSBmYWxzZVxuICAgICAgbGV0IHRyaXBJZEluZGV4ID0gLTFcbiAgICAgIGxldCByb3V0ZUlkSW5kZXggPSAtMVxuICAgICAgbGV0IHNlcnZpY2VJZEluZGV4ID0gLTFcblxuICAgICAgY29uc3QgcmVhZFRyaXBzID0gcmVhZGxpbmUuY3JlYXRlSW50ZXJmYWNlKHtcbiAgICAgICAgaW5wdXQ6IGZzLmNyZWF0ZVJlYWRTdHJlYW0odHJpcHNQYXRoLCB7IGVuY29kaW5nOiAndXRmLTgnIH0pLFxuICAgICAgICBjcmxmRGVsYXk6IEluZmluaXR5LFxuICAgICAgfSlcblxuICAgICAgZm9yIGF3YWl0IChjb25zdCBsaW5lIG9mIHJlYWRUcmlwcykge1xuICAgICAgICBpZiAoIWxpbmUpIHtcbiAgICAgICAgICBjb250aW51ZVxuICAgICAgICB9XG5cbiAgICAgICAgaWYgKCFoZWFkZXJQYXJzZWQpIHtcbiAgICAgICAgICBjb25zdCBoZWFkZXJzID0gcGFyc2VDc3ZMaW5lKGxpbmUpXG4gICAgICAgICAgdHJpcElkSW5kZXggPSBoZWFkZXJzLmluZGV4T2YoJ3RyaXBfaWQnKVxuICAgICAgICAgIHJvdXRlSWRJbmRleCA9IGhlYWRlcnMuaW5kZXhPZigncm91dGVfaWQnKVxuICAgICAgICAgIHNlcnZpY2VJZEluZGV4ID0gaGVhZGVycy5pbmRleE9mKCdzZXJ2aWNlX2lkJylcbiAgICAgICAgICBoZWFkZXJQYXJzZWQgPSB0cnVlXG4gICAgICAgICAgY29udGludWVcbiAgICAgICAgfVxuXG4gICAgICAgIGNvbnN0IGZpZWxkcyA9IHBhcnNlQ3N2TGluZShsaW5lKVxuICAgICAgICBjb25zdCB0cmlwSWQgPSB0cmlwSWRJbmRleCA+PSAwID8gU3RyaW5nKGZpZWxkc1t0cmlwSWRJbmRleF0gfHwgJycpLnRyaW0oKSA6ICcnXG4gICAgICAgIGlmICghdHJpcElkKSB7XG4gICAgICAgICAgY29udGludWVcbiAgICAgICAgfVxuXG4gICAgICAgIGNvbnN0IHJvdXRlSWQgPSByb3V0ZUlkSW5kZXggPj0gMCA/IFN0cmluZyhmaWVsZHNbcm91dGVJZEluZGV4XSB8fCAnJykudHJpbSgpIDogJydcbiAgICAgICAgY29uc3Qgc2VydmljZUlkID0gc2VydmljZUlkSW5kZXggPj0gMCA/IFN0cmluZyhmaWVsZHNbc2VydmljZUlkSW5kZXhdIHx8ICcnKS50cmltKCkgOiAnJ1xuICAgICAgICBjb25zdCByb3V0ZU1ldGEgPSByb3V0ZU1ldGFCeUlkLmdldChyb3V0ZUlkKSB8fCB7IHJvdXRlVHlwZTogMyB9XG4gICAgICAgIGNvbnN0IHNlcnZpY2VGYWN0b3IgPSBzZXJ2aWNlRmFjdG9yQnlJZC5oYXMoc2VydmljZUlkKSA/IHNlcnZpY2VGYWN0b3JCeUlkLmdldChzZXJ2aWNlSWQpIDogMVxuXG4gICAgICAgIHRyaXBNZXRhQnlJZC5zZXQodHJpcElkLCB7XG4gICAgICAgICAgcm91dGVUeXBlOiByb3V0ZU1ldGEucm91dGVUeXBlLFxuICAgICAgICAgIHJvdXRlSWQsXG4gICAgICAgICAgc2VydmljZUZhY3RvcixcbiAgICAgICAgfSlcbiAgICAgIH1cbiAgICB9XG5cbiAgICBjb25zdCBzdG9wTWV0cmljc0J5SWQgPSBuZXcgTWFwKClcbiAgICB7XG4gICAgICBsZXQgaGVhZGVyUGFyc2VkID0gZmFsc2VcbiAgICAgIGxldCB0cmlwSWRJbmRleCA9IC0xXG4gICAgICBsZXQgc3RvcElkSW5kZXggPSAtMVxuXG4gICAgICBjb25zdCByZWFkU3RvcFRpbWVzID0gcmVhZGxpbmUuY3JlYXRlSW50ZXJmYWNlKHtcbiAgICAgICAgaW5wdXQ6IGZzLmNyZWF0ZVJlYWRTdHJlYW0oc3RvcFRpbWVzUGF0aCwgeyBlbmNvZGluZzogJ3V0Zi04JyB9KSxcbiAgICAgICAgY3JsZkRlbGF5OiBJbmZpbml0eSxcbiAgICAgIH0pXG5cbiAgICAgIGZvciBhd2FpdCAoY29uc3QgbGluZSBvZiByZWFkU3RvcFRpbWVzKSB7XG4gICAgICAgIGlmICghbGluZSkge1xuICAgICAgICAgIGNvbnRpbnVlXG4gICAgICAgIH1cblxuICAgICAgICBpZiAoIWhlYWRlclBhcnNlZCkge1xuICAgICAgICAgIGNvbnN0IGhlYWRlcnMgPSBwYXJzZUNzdkxpbmUobGluZSlcbiAgICAgICAgICB0cmlwSWRJbmRleCA9IGhlYWRlcnMuaW5kZXhPZigndHJpcF9pZCcpXG4gICAgICAgICAgc3RvcElkSW5kZXggPSBoZWFkZXJzLmluZGV4T2YoJ3N0b3BfaWQnKVxuICAgICAgICAgIGhlYWRlclBhcnNlZCA9IHRydWVcbiAgICAgICAgICBjb250aW51ZVxuICAgICAgICB9XG5cbiAgICAgICAgY29uc3QgZmllbGRzID0gcGFyc2VDc3ZMaW5lKGxpbmUpXG4gICAgICAgIGNvbnN0IHRyaXBJZCA9IHRyaXBJZEluZGV4ID49IDAgPyBTdHJpbmcoZmllbGRzW3RyaXBJZEluZGV4XSB8fCAnJykudHJpbSgpIDogJydcbiAgICAgICAgY29uc3Qgc3RvcElkID0gc3RvcElkSW5kZXggPj0gMCA/IFN0cmluZyhmaWVsZHNbc3RvcElkSW5kZXhdIHx8ICcnKS50cmltKCkgOiAnJ1xuXG4gICAgICAgIGlmICghdHJpcElkIHx8ICFzdG9wSWQpIHtcbiAgICAgICAgICBjb250aW51ZVxuICAgICAgICB9XG5cbiAgICAgICAgY29uc3QgdHJpcE1ldGEgPSB0cmlwTWV0YUJ5SWQuZ2V0KHRyaXBJZClcbiAgICAgICAgaWYgKCF0cmlwTWV0YSkge1xuICAgICAgICAgIGNvbnRpbnVlXG4gICAgICAgIH1cblxuICAgICAgICBpZiAoIXN0b3BNZXRyaWNzQnlJZC5oYXMoc3RvcElkKSkge1xuICAgICAgICAgIHN0b3BNZXRyaWNzQnlJZC5zZXQoc3RvcElkLCB7XG4gICAgICAgICAgICBidXNUcmlwc1BlckRheTogMCxcbiAgICAgICAgICAgIHJhaWxUcmlwc1BlckRheTogMCxcbiAgICAgICAgICAgIGJ1c1JvdXRlSWRzOiBuZXcgU2V0KCksXG4gICAgICAgICAgICByYWlsUm91dGVJZHM6IG5ldyBTZXQoKSxcbiAgICAgICAgICB9KVxuICAgICAgICB9XG5cbiAgICAgICAgY29uc3QgbWV0cmljcyA9IHN0b3BNZXRyaWNzQnlJZC5nZXQoc3RvcElkKVxuICAgICAgICBjb25zdCB3ZWlnaHQgPSBNYXRoLm1heCgwLCB0cmlwTWV0YS5zZXJ2aWNlRmFjdG9yKVxuXG4gICAgICAgIGlmIChpc1JhaWxSb3V0ZVR5cGUodHJpcE1ldGEucm91dGVUeXBlKSkge1xuICAgICAgICAgIG1ldHJpY3MucmFpbFRyaXBzUGVyRGF5ICs9IHdlaWdodFxuICAgICAgICAgIGlmICh0cmlwTWV0YS5yb3V0ZUlkKSB7XG4gICAgICAgICAgICBtZXRyaWNzLnJhaWxSb3V0ZUlkcy5hZGQodHJpcE1ldGEucm91dGVJZClcbiAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoaXNCdXNSb3V0ZVR5cGUodHJpcE1ldGEucm91dGVUeXBlKSkge1xuICAgICAgICAgIG1ldHJpY3MuYnVzVHJpcHNQZXJEYXkgKz0gd2VpZ2h0XG4gICAgICAgICAgaWYgKHRyaXBNZXRhLnJvdXRlSWQpIHtcbiAgICAgICAgICAgIG1ldHJpY3MuYnVzUm91dGVJZHMuYWRkKHRyaXBNZXRhLnJvdXRlSWQpXG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgY29uc29sZS5sb2coYFtHVEZTXSBMb2FkZWQgc3RvcCBtZXRyaWNzIGZvciAke3N0b3BNZXRyaWNzQnlJZC5zaXplfSBzdG9wc2ApXG5cbiAgICByZXR1cm4ge1xuICAgICAgc3RvcE1ldGFCeUlkLFxuICAgICAgc3RvcE1ldHJpY3NCeUlkLFxuICAgICAgcm91dGVNZXRhQnlJZCxcbiAgICB9XG4gIH0pKClcblxuICByZXR1cm4gZ3Rmc1N0b3BNZXRyaWNzUHJvbWlzZVxufVxuXG5jb25zdCBnZXREZXRlcm1pbmlzdGljUm91dGVDb2xvciA9IChyb3V0ZUlkLCByb3V0ZUNvbG9yID0gJycpID0+IHtcbiAgY29uc3Qgbm9ybWFsaXplZENvbG9yID0gU3RyaW5nKHJvdXRlQ29sb3IgfHwgJycpLnRyaW0oKVxuICBpZiAoL15bMC05YS1mQS1GXXs2fSQvLnRlc3Qobm9ybWFsaXplZENvbG9yKSkge1xuICAgIHJldHVybiBgIyR7bm9ybWFsaXplZENvbG9yfWBcbiAgfVxuXG4gIGNvbnN0IGtleSA9IFN0cmluZyhyb3V0ZUlkIHx8ICdyb3V0ZScpXG4gIGxldCBoYXNoID0gMFxuXG4gIGZvciAobGV0IGluZGV4ID0gMDsgaW5kZXggPCBrZXkubGVuZ3RoOyBpbmRleCArPSAxKSB7XG4gICAgaGFzaCA9ICgoaGFzaCA8PCA1KSAtIGhhc2gpICsga2V5LmNoYXJDb2RlQXQoaW5kZXgpXG4gICAgaGFzaCB8PSAwXG4gIH1cblxuICBjb25zdCBodWUgPSBNYXRoLmFicyhoYXNoKSAlIDM2MFxuICByZXR1cm4gYGhzbCgke2h1ZX0gODQlIDUyJSlgXG59XG5cbmNvbnN0IHNhbXBsZVJvdXRlU3RvcHMgPSAoc3RvcHMpID0+IHtcbiAgaWYgKHN0b3BzLmxlbmd0aCA8PSBNQVhfUk9VVEVfU0hBUEVfUE9JTlRTKSB7XG4gICAgcmV0dXJuIHN0b3BzXG4gIH1cblxuICBjb25zdCBzdHJpZGUgPSBNYXRoLmNlaWwoc3RvcHMubGVuZ3RoIC8gTUFYX1JPVVRFX1NIQVBFX1BPSU5UUylcbiAgY29uc3Qgc2FtcGxlZCA9IFtdXG5cbiAgZm9yIChsZXQgaW5kZXggPSAwOyBpbmRleCA8IHN0b3BzLmxlbmd0aDsgaW5kZXggKz0gc3RyaWRlKSB7XG4gICAgc2FtcGxlZC5wdXNoKHN0b3BzW2luZGV4XSlcbiAgfVxuXG4gIGNvbnN0IGxhc3QgPSBzdG9wc1tzdG9wcy5sZW5ndGggLSAxXVxuICBpZiAoc2FtcGxlZFtzYW1wbGVkLmxlbmd0aCAtIDFdICE9PSBsYXN0KSB7XG4gICAgc2FtcGxlZC5wdXNoKGxhc3QpXG4gIH1cblxuICByZXR1cm4gc2FtcGxlZFxufVxuXG5jb25zdCByZW1vdmVDb25zZWN1dGl2ZUR1cGxpY2F0ZUNvb3JkcyA9IChwb2ludHMpID0+IHtcbiAgY29uc3QgZGVkdXBlZCA9IFtdXG5cbiAgcG9pbnRzLmZvckVhY2goKHBvaW50KSA9PiB7XG4gICAgY29uc3QgcHJldmlvdXMgPSBkZWR1cGVkW2RlZHVwZWQubGVuZ3RoIC0gMV1cbiAgICBpZiAoIXByZXZpb3VzIHx8IHByZXZpb3VzLmxhdCAhPT0gcG9pbnQubGF0IHx8IHByZXZpb3VzLmxuZyAhPT0gcG9pbnQubG5nKSB7XG4gICAgICBkZWR1cGVkLnB1c2gocG9pbnQpXG4gICAgfVxuICB9KVxuXG4gIHJldHVybiBkZWR1cGVkXG59XG5cbmNvbnN0IHRvRGlzcGxheVJvdXRlTmFtZSA9IChyb3V0ZSkgPT4ge1xuICBjb25zdCBzaG9ydE5hbWUgPSBTdHJpbmcocm91dGUuc2hvcnROYW1lIHx8ICcnKS50cmltKClcbiAgY29uc3QgbG9uZ05hbWUgPSBTdHJpbmcocm91dGUubG9uZ05hbWUgfHwgJycpLnRyaW0oKVxuXG4gIGlmIChzaG9ydE5hbWUgJiYgbG9uZ05hbWUpIHtcbiAgICByZXR1cm4gYCR7c2hvcnROYW1lfSAtICR7bG9uZ05hbWV9YFxuICB9XG5cbiAgaWYgKHNob3J0TmFtZSkge1xuICAgIHJldHVybiBzaG9ydE5hbWVcbiAgfVxuXG4gIGlmIChsb25nTmFtZSkge1xuICAgIHJldHVybiBsb25nTmFtZVxuICB9XG5cbiAgcmV0dXJuIHJvdXRlLmlkXG59XG5cbmxldCBndGZzU3RvcENvb3Jkc1Byb21pc2UgPSBudWxsXG5cbmNvbnN0IGxvYWRHdGZzU3RvcENvb3JkcyA9IGFzeW5jICgpID0+IHtcbiAgaWYgKGd0ZnNTdG9wQ29vcmRzUHJvbWlzZSkge1xuICAgIHJldHVybiBndGZzU3RvcENvb3Jkc1Byb21pc2VcbiAgfVxuXG4gIGd0ZnNTdG9wQ29vcmRzUHJvbWlzZSA9IChhc3luYyAoKSA9PiB7XG4gICAgY29uc3Qgc3RvcENvb3Jkc0J5SWQgPSBuZXcgTWFwKClcblxuICAgIGlmIChVU0VfREIpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHJvd3MgPSBhd2FpdCBkYlF1ZXJ5KCdTRUxFQ1Qgc3RvcF9pZCBhcyBzdG9wX2lkLCBzdG9wX2xhdCBhcyBsYXQsIHN0b3BfbG9uIGFzIGxuZyBGUk9NIHN0b3BzJylcbiAgICAgICAgcm93cy5mb3JFYWNoKChyKSA9PiB7XG4gICAgICAgICAgaWYgKHIuc3RvcF9pZCAmJiBOdW1iZXIuaXNGaW5pdGUoTnVtYmVyKHIubGF0KSkgJiYgTnVtYmVyLmlzRmluaXRlKE51bWJlcihyLmxuZykpKSB7XG4gICAgICAgICAgICBzdG9wQ29vcmRzQnlJZC5zZXQoU3RyaW5nKHIuc3RvcF9pZCksIHsgbGF0OiBOdW1iZXIoci5sYXQpLCBsbmc6IE51bWJlcihyLmxuZykgfSlcbiAgICAgICAgICB9XG4gICAgICAgIH0pXG4gICAgICAgIHJldHVybiBzdG9wQ29vcmRzQnlJZFxuICAgICAgfSBjYXRjaCAoZXJyKSB7XG4gICAgICAgIGNvbnNvbGUuZXJyb3IoJ1tEQl0gbG9hZEd0ZnNTdG9wQ29vcmRzIGZhaWxlZCwgZmFsbGluZyBiYWNrIHRvIENTViBwYXJzaW5nJywgZXJyKVxuICAgICAgfVxuICAgIH1cblxuICAgIGNvbnN0IHN0b3BzUGF0aCA9IHBhdGguam9pbihHVEZTX0RBVEFTRVRfRElSLCAnc3RvcHMudHh0JylcbiAgICBpZiAoIWZzLmV4aXN0c1N5bmMoc3RvcHNQYXRoKSkge1xuICAgICAgcmV0dXJuIHN0b3BDb29yZHNCeUlkXG4gICAgfVxuXG4gICAgbGV0IGhlYWRlclBhcnNlZCA9IGZhbHNlXG4gICAgbGV0IHN0b3BJZEluZGV4ID0gLTFcbiAgICBsZXQgc3RvcExhdEluZGV4ID0gLTFcbiAgICBsZXQgc3RvcExvbkluZGV4ID0gLTFcblxuICAgIGNvbnN0IHJlYWRTdG9wcyA9IHJlYWRsaW5lLmNyZWF0ZUludGVyZmFjZSh7XG4gICAgICBpbnB1dDogZnMuY3JlYXRlUmVhZFN0cmVhbShzdG9wc1BhdGgsIHsgZW5jb2Rpbmc6ICd1dGYtOCcgfSksXG4gICAgICBjcmxmRGVsYXk6IEluZmluaXR5LFxuICAgIH0pXG5cbiAgICBmb3IgYXdhaXQgKGNvbnN0IGxpbmUgb2YgcmVhZFN0b3BzKSB7XG4gICAgICBpZiAoIWxpbmUpIHtcbiAgICAgICAgY29udGludWVcbiAgICAgIH1cblxuICAgICAgaWYgKCFoZWFkZXJQYXJzZWQpIHtcbiAgICAgICAgY29uc3QgaGVhZGVycyA9IHBhcnNlQ3N2TGluZShsaW5lKVxuICAgICAgICBzdG9wSWRJbmRleCA9IGhlYWRlcnMuaW5kZXhPZignc3RvcF9pZCcpXG4gICAgICAgIHN0b3BMYXRJbmRleCA9IGhlYWRlcnMuaW5kZXhPZignc3RvcF9sYXQnKVxuICAgICAgICBzdG9wTG9uSW5kZXggPSBoZWFkZXJzLmluZGV4T2YoJ3N0b3BfbG9uJylcbiAgICAgICAgaGVhZGVyUGFyc2VkID0gdHJ1ZVxuICAgICAgICBjb250aW51ZVxuICAgICAgfVxuXG4gICAgICBjb25zdCBmaWVsZHMgPSBwYXJzZUNzdkxpbmUobGluZSlcbiAgICAgIGNvbnN0IHN0b3BJZCA9IHN0b3BJZEluZGV4ID49IDAgPyBTdHJpbmcoZmllbGRzW3N0b3BJZEluZGV4XSB8fCAnJykudHJpbSgpIDogJydcbiAgICAgIGNvbnN0IGxhdCA9IHBhcnNlR3Rmc051bWJlcihmaWVsZHNbc3RvcExhdEluZGV4XSwgTmFOKVxuICAgICAgY29uc3QgbG5nID0gcGFyc2VHdGZzTnVtYmVyKGZpZWxkc1tzdG9wTG9uSW5kZXhdLCBOYU4pXG5cbiAgICAgIGlmICghc3RvcElkIHx8ICFOdW1iZXIuaXNGaW5pdGUobGF0KSB8fCAhTnVtYmVyLmlzRmluaXRlKGxuZykpIHtcbiAgICAgICAgY29udGludWVcbiAgICAgIH1cblxuICAgICAgc3RvcENvb3Jkc0J5SWQuc2V0KHN0b3BJZCwgeyBsYXQsIGxuZyB9KVxuICAgIH1cblxuICAgIHJldHVybiBzdG9wQ29vcmRzQnlJZFxuICB9KSgpXG5cbiAgcmV0dXJuIGd0ZnNTdG9wQ29vcmRzUHJvbWlzZVxufVxuXG5sZXQgZ3Rmc1JvdXRlU2VhcmNoSW5kZXhQcm9taXNlID0gbnVsbFxuY29uc3Qgcm91dGVHZW9tZXRyeUNhY2hlID0gbmV3IE1hcCgpXG5cbmNvbnN0IGxvYWRHdGZzUm91dGVTZWFyY2hJbmRleCA9IGFzeW5jICgpID0+IHtcbiAgaWYgKGd0ZnNSb3V0ZVNlYXJjaEluZGV4UHJvbWlzZSkge1xuICAgIHJldHVybiBndGZzUm91dGVTZWFyY2hJbmRleFByb21pc2VcbiAgfVxuXG4gIGd0ZnNSb3V0ZVNlYXJjaEluZGV4UHJvbWlzZSA9IChhc3luYyAoKSA9PiB7XG4gICAgY29uc3Qgc3RhcnRUaW1lID0gcGVyZm9ybWFuY2Uubm93KClcbiAgICAvLyBJZiBEQiBpcyBhdmFpbGFibGUsIGJ1aWxkIGluZGV4IGZyb20gREIgdGFibGVzIGluc3RlYWQgb2YgQ1NWIGZpbGVzXG4gICAgaWYgKFVTRV9EQikge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc29sZS5sb2coJ1tEQl0gTG9hZGluZyByb3V0ZSBzZWFyY2ggaW5kZXggZnJvbSBEQicpXG4gICAgICAgIGNvbnN0IHJvdXRlc0J5SWQgPSBuZXcgTWFwKClcbiAgICAgICAgY29uc3QgYnVzVHlwZXMgPSBBcnJheS5mcm9tKEJVU19ST1VURV9UWVBFUykuam9pbignLCcpXG4gICAgICAgIGNvbnN0IHJhaWxUeXBlcyA9IEFycmF5LmZyb20oUkFJTF9ST1VURV9UWVBFUykuam9pbignLCcpXG4gICAgICAgIGNvbnN0IGFsbFR5cGVzID0gQXJyYXkuZnJvbShuZXcgU2V0KFsuLi5CVVNfUk9VVEVfVFlQRVMsIC4uLlJBSUxfUk9VVEVfVFlQRVNdKSkuam9pbignLCcpXG4gICAgICAgIGNvbnN0IHJvd3MgPSBhd2FpdCBkYlF1ZXJ5KGBcbiAgICAgICAgICBTRUxFQ1RcbiAgICAgICAgICAgIHIucm91dGVfaWQsXG4gICAgICAgICAgICByLnJvdXRlX3R5cGUsXG4gICAgICAgICAgICByLnJvdXRlX3Nob3J0X25hbWUsXG4gICAgICAgICAgICByLnJvdXRlX2xvbmdfbmFtZSxcbiAgICAgICAgICAgIHIucm91dGVfY29sb3IsXG4gICAgICAgICAgICBDT1VOVChESVNUSU5DVCBzdC5zdG9wX2lkKSBBUyBzdG9wX2NvdW50XG4gICAgICAgICAgRlJPTSByb3V0ZXMgclxuICAgICAgICAgIEpPSU4gdHJpcHMgdCBPTiB0LnJvdXRlX2lkID0gci5yb3V0ZV9pZFxuICAgICAgICAgIEpPSU4gc3RvcF90aW1lcyBzdCBPTiBzdC50cmlwX2lkID0gdC50cmlwX2lkXG4gICAgICAgICAgV0hFUkUgci5yb3V0ZV90eXBlIElOICgke2FsbFR5cGVzfSlcbiAgICAgICAgICBHUk9VUCBCWSByLnJvdXRlX2lkLCByLnJvdXRlX3R5cGUsIHIucm91dGVfc2hvcnRfbmFtZSwgci5yb3V0ZV9sb25nX25hbWUsIHIucm91dGVfY29sb3JcbiAgICAgICAgICBPUkRFUiBCWSBDT0FMRVNDRShOVUxMSUYoci5yb3V0ZV9zaG9ydF9uYW1lLCAnJyksIHIucm91dGVfbG9uZ19uYW1lLCByLnJvdXRlX2lkKVxuICAgICAgICBgKVxuXG4gICAgICAgIGNvbnNvbGUubG9nKGBbREJdIFJvdXRlIHNlYXJjaCBzb3VyY2Ugcm93czogJHtyb3dzLmxlbmd0aH1gKVxuXG4gICAgICAgIGNvbnN0IHJvdXRlcyA9IFtdXG5cbiAgICAgICAgZm9yIChjb25zdCByb3cgb2Ygcm93cykge1xuICAgICAgICAgIGNvbnN0IHJvdXRlSWQgPSBTdHJpbmcocm93LnJvdXRlX2lkKVxuICAgICAgICAgIGNvbnN0IHJvdXRlVHlwZSA9IHBhcnNlSW50KHJvdy5yb3V0ZV90eXBlLCAxMCkgfHwgM1xuXG4gICAgICAgICAgaWYgKCFpc0J1c1JvdXRlVHlwZShyb3V0ZVR5cGUpICYmICFpc1JhaWxSb3V0ZVR5cGUocm91dGVUeXBlKSkge1xuICAgICAgICAgICAgY29udGludWVcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBjb25zdCByb3V0ZSA9IHtcbiAgICAgICAgICAgIGlkOiByb3V0ZUlkLFxuICAgICAgICAgICAgc2hvcnROYW1lOiBTdHJpbmcocm93LnJvdXRlX3Nob3J0X25hbWUgfHwgJycpLnRyaW0oKSxcbiAgICAgICAgICAgIGxvbmdOYW1lOiBTdHJpbmcocm93LnJvdXRlX2xvbmdfbmFtZSB8fCAnJykudHJpbSgpLFxuICAgICAgICAgICAgY29sb3I6IGdldERldGVybWluaXN0aWNSb3V0ZUNvbG9yKHJvdXRlSWQsIHJvdy5yb3V0ZV9jb2xvciB8fCAnJyksXG4gICAgICAgICAgICByb3V0ZVR5cGUsXG4gICAgICAgICAgICBzdG9wUG9pbnRzOiBbXSxcbiAgICAgICAgICAgIHN0b3BDb3VudDogTnVtYmVyKHJvdy5zdG9wX2NvdW50IHx8IDApLFxuICAgICAgICAgIH1cblxuICAgICAgICAgIHJvdXRlLmRpc3BsYXlOYW1lID0gdG9EaXNwbGF5Um91dGVOYW1lKHJvdXRlKVxuICAgICAgICAgIHJvdXRlcy5wdXNoKHJvdXRlKVxuICAgICAgICAgIHJvdXRlc0J5SWQuc2V0KHJvdXRlSWQsIHJvdXRlKVxuICAgICAgICB9XG5cbiAgICAgICAgY29uc29sZS5sb2coYFtEQl0gTG9hZGVkICR7cm91dGVzLmxlbmd0aH0gc2VhcmNoYWJsZSBidXMvcmFpbCByb3V0ZXMgZnJvbSBEQiBpbiAkeyhwZXJmb3JtYW5jZS5ub3coKSAtIHN0YXJ0VGltZSkudG9GaXhlZCgwKX1tc2ApXG4gICAgICAgIHJldHVybiB7IHJvdXRlcywgcm91dGVzQnlJZCB9XG4gICAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgICAgY29uc29sZS5lcnJvcignW0RCXSBGYWlsZWQgdG8gYnVpbGQgcm91dGUgc2VhcmNoIGluZGV4IGZyb20gREI6JywgZXJyKVxuICAgICAgfVxuICAgIH1cblxuICAgIC8vIEZhbGxiYWNrOiBvcmlnaW5hbCBDU1YtYmFzZWQgbG9hZGVyICh1bmNoYW5nZWQpXG4gICAgY29uc3Qgc3RvcHNQYXRoID0gcGF0aC5qb2luKEdURlNfREFUQVNFVF9ESVIsICdzdG9wcy50eHQnKVxuICAgIGNvbnN0IHJvdXRlc1BhdGggPSBwYXRoLmpvaW4oR1RGU19EQVRBU0VUX0RJUiwgJ3JvdXRlcy50eHQnKVxuICAgIGNvbnN0IHRyaXBzUGF0aCA9IHBhdGguam9pbihHVEZTX0RBVEFTRVRfRElSLCAndHJpcHMudHh0JylcbiAgICBjb25zdCBzdG9wVGltZXNQYXRoID0gcGF0aC5qb2luKEdURlNfREFUQVNFVF9ESVIsICdzdG9wX3RpbWVzLnR4dCcpXG5cbiAgICBpZiAoIWZzLmV4aXN0c1N5bmMoc3RvcHNQYXRoKSB8fCAhZnMuZXhpc3RzU3luYyhyb3V0ZXNQYXRoKSB8fCAhZnMuZXhpc3RzU3luYyh0cmlwc1BhdGgpIHx8ICFmcy5leGlzdHNTeW5jKHN0b3BUaW1lc1BhdGgpKSB7XG4gICAgICByZXR1cm4ge1xuICAgICAgICByb3V0ZXM6IFtdLFxuICAgICAgICByb3V0ZXNCeUlkOiBuZXcgTWFwKCksXG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gLS0tIG9yaWdpbmFsIENTViBwYXJzaW5nIGxvZ2ljIGZvbGxvd3MgKHVuY2hhbmdlZCkgLS0tXG4gICAgY29uc3Qgc3RvcENvb3Jkc0J5SWQgPSBuZXcgTWFwKClcbiAgICB7XG4gICAgICBsZXQgaGVhZGVyUGFyc2VkID0gZmFsc2VcbiAgICAgIGxldCBzdG9wSWRJbmRleCA9IC0xXG4gICAgICBsZXQgc3RvcExhdEluZGV4ID0gLTFcbiAgICAgIGxldCBzdG9wTG9uSW5kZXggPSAtMVxuXG4gICAgICBjb25zdCByZWFkU3RvcHMgPSByZWFkbGluZS5jcmVhdGVJbnRlcmZhY2Uoe1xuICAgICAgICBpbnB1dDogZnMuY3JlYXRlUmVhZFN0cmVhbShzdG9wc1BhdGgsIHsgZW5jb2Rpbmc6ICd1dGYtOCcgfSksXG4gICAgICAgIGNybGZEZWxheTogSW5maW5pdHksXG4gICAgICB9KVxuXG4gICAgICBmb3IgYXdhaXQgKGNvbnN0IGxpbmUgb2YgcmVhZFN0b3BzKSB7XG4gICAgICAgIGlmICghbGluZSkge1xuICAgICAgICAgIGNvbnRpbnVlXG4gICAgICAgIH1cblxuICAgICAgICBpZiAoIWhlYWRlclBhcnNlZCkge1xuICAgICAgICAgIGNvbnN0IGhlYWRlcnMgPSBwYXJzZUNzdkxpbmUobGluZSlcbiAgICAgICAgICBzdG9wSWRJbmRleCA9IGhlYWRlcnMuaW5kZXhPZignc3RvcF9pZCcpXG4gICAgICAgICAgc3RvcExhdEluZGV4ID0gaGVhZGVycy5pbmRleE9mKCdzdG9wX2xhdCcpXG4gICAgICAgICAgc3RvcExvbkluZGV4ID0gaGVhZGVycy5pbmRleE9mKCdzdG9wX2xvbicpXG4gICAgICAgICAgaGVhZGVyUGFyc2VkID0gdHJ1ZVxuICAgICAgICAgIGNvbnRpbnVlXG4gICAgICAgIH1cblxuICAgICAgICBjb25zdCBmaWVsZHMgPSBwYXJzZUNzdkxpbmUobGluZSlcbiAgICAgICAgY29uc3Qgc3RvcElkID0gc3RvcElkSW5kZXggPj0gMCA/IFN0cmluZyhmaWVsZHNbc3RvcElkSW5kZXhdIHx8ICcnKS50cmltKCkgOiAnJ1xuICAgICAgICBpZiAoIXN0b3BJZCkge1xuICAgICAgICAgIGNvbnRpbnVlXG4gICAgICAgIH1cblxuICAgICAgICBjb25zdCBsYXQgPSBwYXJzZUd0ZnNOdW1iZXIoZmllbGRzW3N0b3BMYXRJbmRleF0sIE5hTilcbiAgICAgICAgY29uc3QgbG5nID0gcGFyc2VHdGZzTnVtYmVyKGZpZWxkc1tzdG9wTG9uSW5kZXhdLCBOYU4pXG4gICAgICAgIGlmICghTnVtYmVyLmlzRmluaXRlKGxhdCkgfHwgIU51bWJlci5pc0Zpbml0ZShsbmcpKSB7XG4gICAgICAgICAgY29udGludWVcbiAgICAgICAgfVxuXG4gICAgICAgIHN0b3BDb29yZHNCeUlkLnNldChzdG9wSWQsIHsgbGF0LCBsbmcgfSlcbiAgICAgIH1cbiAgICB9XG5cbiAgICBjb25zdCByb3V0ZXNCeUlkID0gbmV3IE1hcCgpXG4gICAge1xuICAgICAgbGV0IGhlYWRlclBhcnNlZCA9IGZhbHNlXG4gICAgICBsZXQgcm91dGVJZEluZGV4ID0gLTFcbiAgICAgIGxldCByb3V0ZVNob3J0TmFtZUluZGV4ID0gLTFcbiAgICAgIGxldCByb3V0ZUxvbmdOYW1lSW5kZXggPSAtMVxuICAgICAgbGV0IHJvdXRlVHlwZUluZGV4ID0gLTFcbiAgICAgIGxldCByb3V0ZUNvbG9ySW5kZXggPSAtMVxuXG4gICAgICBjb25zdCByZWFkUm91dGVzID0gcmVhZGxpbmUuY3JlYXRlSW50ZXJmYWNlKHtcbiAgICAgICAgaW5wdXQ6IGZzLmNyZWF0ZVJlYWRTdHJlYW0ocm91dGVzUGF0aCwgeyBlbmNvZGluZzogJ3V0Zi04JyB9KSxcbiAgICAgICAgY3JsZkRlbGF5OiBJbmZpbml0eSxcbiAgICAgIH0pXG5cbiAgICAgIGZvciBhd2FpdCAoY29uc3QgbGluZSBvZiByZWFkUm91dGVzKSB7XG4gICAgICAgIGlmICghbGluZSkge1xuICAgICAgICAgIGNvbnRpbnVlXG4gICAgICAgIH1cblxuICAgICAgICBpZiAoIWhlYWRlclBhcnNlZCkge1xuICAgICAgICAgIGNvbnN0IGhlYWRlcnMgPSBwYXJzZUNzdkxpbmUobGluZSlcbiAgICAgICAgICByb3V0ZUlkSW5kZXggPSBoZWFkZXJzLmluZGV4T2YoJ3JvdXRlX2lkJylcbiAgICAgICAgICByb3V0ZVNob3J0TmFtZUluZGV4ID0gaGVhZGVycy5pbmRleE9mKCdyb3V0ZV9zaG9ydF9uYW1lJylcbiAgICAgICAgICByb3V0ZUxvbmdOYW1lSW5kZXggPSBoZWFkZXJzLmluZGV4T2YoJ3JvdXRlX2xvbmdfbmFtZScpXG4gICAgICAgICAgcm91dGVUeXBlSW5kZXggPSBoZWFkZXJzLmluZGV4T2YoJ3JvdXRlX3R5cGUnKVxuICAgICAgICAgIHJvdXRlQ29sb3JJbmRleCA9IGhlYWRlcnMuaW5kZXhPZigncm91dGVfY29sb3InKVxuICAgICAgICAgIGhlYWRlclBhcnNlZCA9IHRydWVcbiAgICAgICAgICBjb250aW51ZVxuICAgICAgICB9XG5cbiAgICAgICAgY29uc3QgZmllbGRzID0gcGFyc2VDc3ZMaW5lKGxpbmUpXG4gICAgICAgIGNvbnN0IHJvdXRlSWQgPSByb3V0ZUlkSW5kZXggPj0gMCA/IFN0cmluZyhmaWVsZHNbcm91dGVJZEluZGV4XSB8fCAnJykudHJpbSgpIDogJydcbiAgICAgICAgaWYgKCFyb3V0ZUlkKSB7XG4gICAgICAgICAgY29udGludWVcbiAgICAgICAgfVxuXG4gICAgICAgIGNvbnN0IHJvdXRlVHlwZSA9IHBhcnNlR3Rmc051bWJlcihmaWVsZHNbcm91dGVUeXBlSW5kZXhdLCAzKVxuXG4gICAgICAgIGlmICghaXNCdXNSb3V0ZVR5cGUocm91dGVUeXBlKSAmJiAhaXNSYWlsUm91dGVUeXBlKHJvdXRlVHlwZSkpIHtcbiAgICAgICAgICBjb250aW51ZVxuICAgICAgICB9XG5cbiAgICAgICAgY29uc3Qgc2hvcnROYW1lID0gcm91dGVTaG9ydE5hbWVJbmRleCA+PSAwID8gU3RyaW5nKGZpZWxkc1tyb3V0ZVNob3J0TmFtZUluZGV4XSB8fCAnJykudHJpbSgpIDogJydcbiAgICAgICAgY29uc3QgbG9uZ05hbWUgPSByb3V0ZUxvbmdOYW1lSW5kZXggPj0gMCA/IFN0cmluZyhmaWVsZHNbcm91dGVMb25nTmFtZUluZGV4XSB8fCAnJykudHJpbSgpIDogJydcbiAgICAgICAgY29uc3QgY29sb3IgPSBnZXREZXRlcm1pbmlzdGljUm91dGVDb2xvcihyb3V0ZUlkLCByb3V0ZUNvbG9ySW5kZXggPj0gMCA/IGZpZWxkc1tyb3V0ZUNvbG9ySW5kZXhdIDogJycpXG5cbiAgICAgICAgcm91dGVzQnlJZC5zZXQocm91dGVJZCwge1xuICAgICAgICAgIGlkOiByb3V0ZUlkLFxuICAgICAgICAgIHNob3J0TmFtZSxcbiAgICAgICAgICBsb25nTmFtZSxcbiAgICAgICAgICBjb2xvcixcbiAgICAgICAgICByb3V0ZVR5cGUsXG4gICAgICAgICAgc3RvcFBvaW50czogW10sXG4gICAgICAgIH0pXG4gICAgICB9XG4gICAgfVxuXG4gICAgY29uc3QgdHJpcFJvdXRlQnlJZCA9IG5ldyBNYXAoKVxuICAgIHtcbiAgICAgIGxldCBoZWFkZXJQYXJzZWQgPSBmYWxzZVxuICAgICAgbGV0IHRyaXBJZEluZGV4ID0gLTFcbiAgICAgIGxldCByb3V0ZUlkSW5kZXggPSAtMVxuXG4gICAgICBjb25zdCByZWFkVHJpcHMgPSByZWFkbGluZS5jcmVhdGVJbnRlcmZhY2Uoe1xuICAgICAgICBpbnB1dDogZnMuY3JlYXRlUmVhZFN0cmVhbSh0cmlwc1BhdGgsIHsgZW5jb2Rpbmc6ICd1dGYtOCcgfSksXG4gICAgICAgIGNybGZEZWxheTogSW5maW5pdHksXG4gICAgICB9KVxuXG4gICAgICBmb3IgYXdhaXQgKGNvbnN0IGxpbmUgb2YgcmVhZFRyaXBzKSB7XG4gICAgICAgIGlmICghbGluZSkge1xuICAgICAgICAgIGNvbnRpbnVlXG4gICAgICAgIH1cblxuICAgICAgICBpZiAoIWhlYWRlclBhcnNlZCkge1xuICAgICAgICAgIGNvbnN0IGhlYWRlcnMgPSBwYXJzZUNzdkxpbmUobGluZSlcbiAgICAgICAgICB0cmlwSWRJbmRleCA9IGhlYWRlcnMuaW5kZXhPZigndHJpcF9pZCcpXG4gICAgICAgICAgcm91dGVJZEluZGV4ID0gaGVhZGVycy5pbmRleE9mKCdyb3V0ZV9pZCcpXG4gICAgICAgICAgaGVhZGVyUGFyc2VkID0gdHJ1ZVxuICAgICAgICAgIGNvbnRpbnVlXG4gICAgICAgIH1cblxuICAgICAgICBjb25zdCBmaWVsZHMgPSBwYXJzZUNzdkxpbmUobGluZSlcbiAgICAgICAgY29uc3QgdHJpcElkID0gdHJpcElkSW5kZXggPj0gMCA/IFN0cmluZyhmaWVsZHNbdHJpcElkSW5kZXhdIHx8ICcnKS50cmltKCkgOiAnJ1xuICAgICAgICBjb25zdCByb3V0ZUlkID0gcm91dGVJZEluZGV4ID49IDAgPyBTdHJpbmcoZmllbGRzW3JvdXRlSWRJbmRleF0gfHwgJycpLnRyaW0oKSA6ICcnXG5cbiAgICAgICAgaWYgKCF0cmlwSWQgfHwgIXJvdXRlc0J5SWQuaGFzKHJvdXRlSWQpKSB7XG4gICAgICAgICAgY29udGludWVcbiAgICAgICAgfVxuXG4gICAgICAgIHRyaXBSb3V0ZUJ5SWQuc2V0KHRyaXBJZCwgcm91dGVJZClcbiAgICAgIH1cbiAgICB9XG5cbiAgICBjb25zdCB0cmlwU3RvcENvdW50cyA9IG5ldyBNYXAoKVxuICAgIHtcbiAgICAgIGxldCBoZWFkZXJQYXJzZWQgPSBmYWxzZVxuICAgICAgbGV0IHRyaXBJZEluZGV4ID0gLTFcblxuICAgICAgY29uc3QgcmVhZFN0b3BUaW1lcyA9IHJlYWRsaW5lLmNyZWF0ZUludGVyZmFjZSh7XG4gICAgICAgIGlucHV0OiBmcy5jcmVhdGVSZWFkU3RyZWFtKHN0b3BUaW1lc1BhdGgsIHsgZW5jb2Rpbmc6ICd1dGYtOCcgfSksXG4gICAgICAgIGNybGZEZWxheTogSW5maW5pdHksXG4gICAgICB9KVxuXG4gICAgICBmb3IgYXdhaXQgKGNvbnN0IGxpbmUgb2YgcmVhZFN0b3BUaW1lcykge1xuICAgICAgICBpZiAoIWxpbmUpIHtcbiAgICAgICAgICBjb250aW51ZVxuICAgICAgICB9XG5cbiAgICAgICAgaWYgKCFoZWFkZXJQYXJzZWQpIHtcbiAgICAgICAgICBjb25zdCBoZWFkZXJzID0gcGFyc2VDc3ZMaW5lKGxpbmUpXG4gICAgICAgICAgdHJpcElkSW5kZXggPSBoZWFkZXJzLmluZGV4T2YoJ3RyaXBfaWQnKVxuICAgICAgICAgIGhlYWRlclBhcnNlZCA9IHRydWVcbiAgICAgICAgICBjb250aW51ZVxuICAgICAgICB9XG5cbiAgICAgICAgY29uc3QgZmllbGRzID0gcGFyc2VDc3ZMaW5lKGxpbmUpXG4gICAgICAgIGNvbnN0IHRyaXBJZCA9IHRyaXBJZEluZGV4ID49IDAgPyBTdHJpbmcoZmllbGRzW3RyaXBJZEluZGV4XSB8fCAnJykudHJpbSgpIDogJydcbiAgICAgICAgY29uc3Qgcm91dGVJZCA9IHRyaXBSb3V0ZUJ5SWQuZ2V0KHRyaXBJZClcblxuICAgICAgICBpZiAoIXRyaXBJZCB8fCAhcm91dGVJZCkge1xuICAgICAgICAgIGNvbnRpbnVlXG4gICAgICAgIH1cblxuICAgICAgICB0cmlwU3RvcENvdW50cy5zZXQodHJpcElkLCAodHJpcFN0b3BDb3VudHMuZ2V0KHRyaXBJZCkgfHwgMCkgKyAxKVxuICAgICAgfVxuICAgIH1cblxuICAgIGNvbnN0IHJlcHJlc2VudGF0aXZlVHJpcEJ5Um91dGUgPSBuZXcgTWFwKClcbiAgICB0cmlwU3RvcENvdW50cy5mb3JFYWNoKChjb3VudCwgdHJpcElkKSA9PiB7XG4gICAgICBjb25zdCByb3V0ZUlkID0gdHJpcFJvdXRlQnlJZC5nZXQodHJpcElkKVxuICAgICAgaWYgKCFyb3V0ZUlkKSB7XG4gICAgICAgIHJldHVyblxuICAgICAgfVxuXG4gICAgICBjb25zdCBleGlzdGluZyA9IHJlcHJlc2VudGF0aXZlVHJpcEJ5Um91dGUuZ2V0KHJvdXRlSWQpXG4gICAgICBpZiAoIWV4aXN0aW5nIHx8IGNvdW50ID4gZXhpc3RpbmcuY291bnQpIHtcbiAgICAgICAgcmVwcmVzZW50YXRpdmVUcmlwQnlSb3V0ZS5zZXQocm91dGVJZCwgeyB0cmlwSWQsIGNvdW50IH0pXG4gICAgICB9XG4gICAgfSlcblxuICAgIGNvbnN0IHJlcHJlc2VudGF0aXZlVHJpcFNldCA9IG5ldyBTZXQoQXJyYXkuZnJvbShyZXByZXNlbnRhdGl2ZVRyaXBCeVJvdXRlLnZhbHVlcygpKS5tYXAoKGVudHJ5KSA9PiBlbnRyeS50cmlwSWQpKVxuICAgIGNvbnN0IHN0b3BFbnRyaWVzQnlUcmlwID0gbmV3IE1hcCgpXG5cbiAgICB7XG4gICAgICBsZXQgaGVhZGVyUGFyc2VkID0gZmFsc2VcbiAgICAgIGxldCB0cmlwSWRJbmRleCA9IC0xXG4gICAgICBsZXQgc3RvcElkSW5kZXggPSAtMVxuICAgICAgbGV0IHN0b3BTZXF1ZW5jZUluZGV4ID0gLTFcblxuICAgICAgY29uc3QgcmVhZFN0b3BUaW1lcyA9IHJlYWRsaW5lLmNyZWF0ZUludGVyZmFjZSh7XG4gICAgICAgIGlucHV0OiBmcy5jcmVhdGVSZWFkU3RyZWFtKHN0b3BUaW1lc1BhdGgsIHsgZW5jb2Rpbmc6ICd1dGYtOCcgfSksXG4gICAgICAgIGNybGZEZWxheTogSW5maW5pdHksXG4gICAgICB9KVxuXG4gICAgICBmb3IgYXdhaXQgKGNvbnN0IGxpbmUgb2YgcmVhZFN0b3BUaW1lcykge1xuICAgICAgICBpZiAoIWxpbmUpIHtcbiAgICAgICAgICBjb250aW51ZVxuICAgICAgICB9XG5cbiAgICAgICAgaWYgKCFoZWFkZXJQYXJzZWQpIHtcbiAgICAgICAgICBjb25zdCBoZWFkZXJzID0gcGFyc2VDc3ZMaW5lKGxpbmUpXG4gICAgICAgICAgdHJpcElkSW5kZXggPSBoZWFkZXJzLmluZGV4T2YoJ3RyaXBfaWQnKVxuICAgICAgICAgIHN0b3BJZEluZGV4ID0gaGVhZGVycy5pbmRleE9mKCdzdG9wX2lkJylcbiAgICAgICAgICBzdG9wU2VxdWVuY2VJbmRleCA9IGhlYWRlcnMuaW5kZXhPZignc3RvcF9zZXF1ZW5jZScpXG4gICAgICAgICAgaGVhZGVyUGFyc2VkID0gdHJ1ZVxuICAgICAgICAgIGNvbnRpbnVlXG4gICAgICAgIH1cblxuICAgICAgICBjb25zdCBmaWVsZHMgPSBwYXJzZUNzdkxpbmUobGluZSlcbiAgICAgICAgY29uc3QgdHJpcElkID0gdHJpcElkSW5kZXggPj0gMCA/IFN0cmluZyhmaWVsZHNbdHJpcElkSW5kZXhdIHx8ICcnKS50cmltKCkgOiAnJ1xuXG4gICAgICAgIGlmICghdHJpcElkIHx8ICFyZXByZXNlbnRhdGl2ZVRyaXBTZXQuaGFzKHRyaXBJZCkpIHtcbiAgICAgICAgICBjb250aW51ZVxuICAgICAgICB9XG5cbiAgICAgICAgY29uc3Qgc3RvcElkID0gc3RvcElkSW5kZXggPj0gMCA/IFN0cmluZyhmaWVsZHNbc3RvcElkSW5kZXhdIHx8ICcnKS50cmltKCkgOiAnJ1xuICAgICAgICBjb25zdCBzZXF1ZW5jZSA9IHBhcnNlR3Rmc051bWJlcihmaWVsZHNbc3RvcFNlcXVlbmNlSW5kZXhdLCAwKVxuICAgICAgICBjb25zdCBzdG9wUG9pbnQgPSBzdG9wQ29vcmRzQnlJZC5nZXQoc3RvcElkKVxuXG4gICAgICAgIGlmICghc3RvcElkIHx8ICFzdG9wUG9pbnQpIHtcbiAgICAgICAgICBjb250aW51ZVxuICAgICAgICB9XG5cbiAgICAgICAgaWYgKCFzdG9wRW50cmllc0J5VHJpcC5oYXModHJpcElkKSkge1xuICAgICAgICAgIHN0b3BFbnRyaWVzQnlUcmlwLnNldCh0cmlwSWQsIFtdKVxuICAgICAgICB9XG5cbiAgICAgICAgc3RvcEVudHJpZXNCeVRyaXAuZ2V0KHRyaXBJZCkucHVzaCh7XG4gICAgICAgICAgc2VxdWVuY2UsXG4gICAgICAgICAgbGF0OiBzdG9wUG9pbnQubGF0LFxuICAgICAgICAgIGxuZzogc3RvcFBvaW50LmxuZyxcbiAgICAgICAgfSlcbiAgICAgIH1cbiAgICB9XG5cbiAgICBjb25zdCByb3V0ZXMgPSBbXVxuXG4gICAgcm91dGVzQnlJZC5mb3JFYWNoKChyb3V0ZSwgcm91dGVJZCkgPT4ge1xuICAgICAgY29uc3QgcmVwcmVzZW50YXRpdmVUcmlwID0gcmVwcmVzZW50YXRpdmVUcmlwQnlSb3V0ZS5nZXQocm91dGVJZClcbiAgICAgIGlmICghcmVwcmVzZW50YXRpdmVUcmlwKSB7XG4gICAgICAgIHJldHVyblxuICAgICAgfVxuXG4gICAgICBjb25zdCBlbnRyaWVzID0gc3RvcEVudHJpZXNCeVRyaXAuZ2V0KHJlcHJlc2VudGF0aXZlVHJpcC50cmlwSWQpIHx8IFtdXG4gICAgICBlbnRyaWVzLnNvcnQoKGEsIGIpID0+IGEuc2VxdWVuY2UgLSBiLnNlcXVlbmNlKVxuXG4gICAgICBjb25zdCBzdG9wcyA9IHJlbW92ZUNvbnNlY3V0aXZlRHVwbGljYXRlQ29vcmRzKGVudHJpZXMubWFwKChlbnRyeSkgPT4gKHsgbGF0OiBlbnRyeS5sYXQsIGxuZzogZW50cnkubG5nIH0pKSlcbiAgICAgIGlmIChzdG9wcy5sZW5ndGggPCAyKSB7XG4gICAgICAgIHJldHVyblxuICAgICAgfVxuXG4gICAgICByb3V0ZS5zdG9wUG9pbnRzID0gc2FtcGxlUm91dGVTdG9wcyhzdG9wcylcbiAgICAgIHJvdXRlLmRpc3BsYXlOYW1lID0gdG9EaXNwbGF5Um91dGVOYW1lKHJvdXRlKVxuICAgICAgcm91dGVzLnB1c2gocm91dGUpXG4gICAgfSlcblxuICAgIHJvdXRlcy5zb3J0KChhLCBiKSA9PiBhLmRpc3BsYXlOYW1lLmxvY2FsZUNvbXBhcmUoYi5kaXNwbGF5TmFtZSkpXG4gICAgY29uc29sZS5sb2coYFtHVEZTXSBMb2FkZWQgJHtyb3V0ZXMubGVuZ3RofSBzZWFyY2hhYmxlIGJ1cy9yYWlsIHJvdXRlc2ApXG5cbiAgICByZXR1cm4ge1xuICAgICAgcm91dGVzLFxuICAgICAgcm91dGVzQnlJZCxcbiAgICB9XG4gIH0pKClcblxuICByZXR1cm4gZ3Rmc1JvdXRlU2VhcmNoSW5kZXhQcm9taXNlXG59XG5cbmNvbnN0IGRpc3RhbmNlTWV0ZXJzID0gKHBvaW50QSwgcG9pbnRCKSA9PiB7XG4gIGNvbnN0IGRMYXQgPSAocG9pbnRBLmxhdCAtIHBvaW50Qi5sYXQpICogMTExMzIwXG4gIGNvbnN0IGF2Z0xhdFJhZCA9ICgocG9pbnRBLmxhdCArIHBvaW50Qi5sYXQpIC8gMikgKiAoTWF0aC5QSSAvIDE4MClcbiAgY29uc3QgbWV0ZXJzUGVyTG9uID0gMTExMzIwICogTWF0aC5jb3MoYXZnTGF0UmFkKVxuICBjb25zdCBkTG5nID0gKHBvaW50QS5sbmcgLSBwb2ludEIubG5nKSAqIG1ldGVyc1BlckxvblxuICByZXR1cm4gTWF0aC5zcXJ0KChkTGF0ICogZExhdCkgKyAoZExuZyAqIGRMbmcpKVxufVxuXG5jb25zdCBidWlsZFJhaWx3YXlSb3V0ZVF1ZXJ5ID0gKHsgc291dGgsIHdlc3QsIG5vcnRoLCBlYXN0IH0pID0+IGBcbltvdXQ6anNvbl1bdGltZW91dDoyNV07XG4oXG4gIHdheVtcInJhaWx3YXlcIn5cIiR7UkFJTFdBWV9UWVBFU19QQVRURVJOfVwiXSgke3NvdXRofSwke3dlc3R9LCR7bm9ydGh9LCR7ZWFzdH0pO1xuKTtcbm91dCBnZW9tO1xuYFxuXG5jb25zdCBmZXRjaE92ZXJwYXNzUmFpbHdheVBheWxvYWQgPSBhc3luYyAocXVlcnkpID0+IHtcbiAgbGV0IGxhc3RFcnJvciA9IG51bGxcblxuICBmb3IgKGNvbnN0IGVuZHBvaW50IG9mIE9WRVJQQVNTX0VORFBPSU5UUykge1xuICAgIGNvbnN0IGFib3J0Q29udHJvbGxlciA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKVxuICAgIGNvbnN0IHRpbWVvdXRJZCA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgYWJvcnRDb250cm9sbGVyLmFib3J0KClcbiAgICB9LCBSQUlMX09WRVJQQVNTX1RJTUVPVVRfTVMpXG5cbiAgICB0cnkge1xuICAgICAgY29uc3QgcmVzcG9uc2UgPSBhd2FpdCBmZXRjaChlbmRwb2ludCwge1xuICAgICAgICBtZXRob2Q6ICdQT1NUJyxcbiAgICAgICAgaGVhZGVyczoge1xuICAgICAgICAgICdBY2NlcHQnOiAnYXBwbGljYXRpb24vanNvbicsXG4gICAgICAgICAgJ0NvbnRlbnQtVHlwZSc6ICdhcHBsaWNhdGlvbi94LXd3dy1mb3JtLXVybGVuY29kZWQ7IGNoYXJzZXQ9VVRGLTgnLFxuICAgICAgICAgICdVc2VyLUFnZW50JzogJ0J1c1N0b3BUcmFja2VyLzEuMCcsXG4gICAgICAgIH0sXG4gICAgICAgIGJvZHk6IGBkYXRhPSR7ZW5jb2RlVVJJQ29tcG9uZW50KHF1ZXJ5KX1gLFxuICAgICAgICBzaWduYWw6IGFib3J0Q29udHJvbGxlci5zaWduYWwsXG4gICAgICB9KVxuXG4gICAgICBpZiAoIXJlc3BvbnNlLm9rKSB7XG4gICAgICAgIHRocm93IG5ldyBFcnJvcihgT3ZlcnBhc3MgJHtlbmRwb2ludH0gZmFpbGVkOiAke3Jlc3BvbnNlLnN0YXR1c31gKVxuICAgICAgfVxuXG4gICAgICByZXR1cm4gYXdhaXQgcmVzcG9uc2UuanNvbigpXG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgIGxhc3RFcnJvciA9IGVycm9yXG4gICAgfSBmaW5hbGx5IHtcbiAgICAgIGNsZWFyVGltZW91dCh0aW1lb3V0SWQpXG4gICAgfVxuICB9XG5cbiAgdGhyb3cgbGFzdEVycm9yIHx8IG5ldyBFcnJvcignQWxsIE92ZXJwYXNzIHJhaWx3YXkgZW5kcG9pbnRzIGZhaWxlZC4nKVxufVxuXG5jb25zdCB0b1JhaWxHcmFwaE5vZGVLZXkgPSAobGF0LCBsbmcpID0+IGAke2xhdC50b0ZpeGVkKDYpfToke2xuZy50b0ZpeGVkKDYpfWBcblxuY29uc3QgYnVpbGRSYWlsR3JhcGhGcm9tV2F5cyA9IChlbGVtZW50cyA9IFtdKSA9PiB7XG4gIGNvbnN0IG5vZGVzQnlLZXkgPSBuZXcgTWFwKClcbiAgY29uc3QgYWRqYWNlbmN5ID0gbmV3IE1hcCgpXG5cbiAgY29uc3QgZW5zdXJlTm9kZSA9IChsYXQsIGxuZykgPT4ge1xuICAgIGNvbnN0IGtleSA9IHRvUmFpbEdyYXBoTm9kZUtleShsYXQsIGxuZylcbiAgICBpZiAoIW5vZGVzQnlLZXkuaGFzKGtleSkpIHtcbiAgICAgIG5vZGVzQnlLZXkuc2V0KGtleSwgeyBsYXQsIGxuZyB9KVxuICAgICAgYWRqYWNlbmN5LnNldChrZXksIFtdKVxuICAgIH1cbiAgICByZXR1cm4ga2V5XG4gIH1cblxuICBjb25zdCBsaW5rTm9kZXMgPSAoa2V5QSwga2V5QikgPT4ge1xuICAgIGlmICgha2V5QSB8fCAha2V5QiB8fCBrZXlBID09PSBrZXlCKSB7XG4gICAgICByZXR1cm5cbiAgICB9XG5cbiAgICBjb25zdCBwb2ludEEgPSBub2Rlc0J5S2V5LmdldChrZXlBKVxuICAgIGNvbnN0IHBvaW50QiA9IG5vZGVzQnlLZXkuZ2V0KGtleUIpXG5cbiAgICBpZiAoIXBvaW50QSB8fCAhcG9pbnRCKSB7XG4gICAgICByZXR1cm5cbiAgICB9XG5cbiAgICBjb25zdCB3ZWlnaHQgPSBkaXN0YW5jZU1ldGVycyhwb2ludEEsIHBvaW50QilcbiAgICBhZGphY2VuY3kuZ2V0KGtleUEpLnB1c2goeyBrZXk6IGtleUIsIHdlaWdodCB9KVxuICAgIGFkamFjZW5jeS5nZXQoa2V5QikucHVzaCh7IGtleToga2V5QSwgd2VpZ2h0IH0pXG4gIH1cblxuICBlbGVtZW50cy5mb3JFYWNoKChlbGVtZW50KSA9PiB7XG4gICAgaWYgKGVsZW1lbnQ/LnR5cGUgIT09ICd3YXknIHx8ICFBcnJheS5pc0FycmF5KGVsZW1lbnQuZ2VvbWV0cnkpIHx8IGVsZW1lbnQuZ2VvbWV0cnkubGVuZ3RoIDwgMikge1xuICAgICAgcmV0dXJuXG4gICAgfVxuXG4gICAgbGV0IHByZXZpb3VzS2V5ID0gJydcbiAgICBlbGVtZW50Lmdlb21ldHJ5LmZvckVhY2goKGNvb3JkKSA9PiB7XG4gICAgICBjb25zdCBsYXQgPSBOdW1iZXIoY29vcmQ/LmxhdClcbiAgICAgIGNvbnN0IGxuZyA9IE51bWJlcihjb29yZD8ubG9uKVxuXG4gICAgICBpZiAoIU51bWJlci5pc0Zpbml0ZShsYXQpIHx8ICFOdW1iZXIuaXNGaW5pdGUobG5nKSkge1xuICAgICAgICByZXR1cm5cbiAgICAgIH1cblxuICAgICAgY29uc3QgY3VycmVudEtleSA9IGVuc3VyZU5vZGUobGF0LCBsbmcpXG4gICAgICBpZiAocHJldmlvdXNLZXkpIHtcbiAgICAgICAgbGlua05vZGVzKHByZXZpb3VzS2V5LCBjdXJyZW50S2V5KVxuICAgICAgfVxuXG4gICAgICBwcmV2aW91c0tleSA9IGN1cnJlbnRLZXlcbiAgICB9KVxuICB9KVxuXG4gIHJldHVybiB7XG4gICAgbm9kZXNCeUtleSxcbiAgICBhZGphY2VuY3ksXG4gIH1cbn1cblxuY29uc3QgZmluZE5lYXJlc3RSYWlsR3JhcGhOb2RlID0gKG5vZGVzQnlLZXksIHBvaW50LCBtYXhEaXN0YW5jZU1ldGVycyA9IFJBSUxfU1RPUF9TTkFQX01BWF9ESVNUQU5DRV9NRVRFUlMpID0+IHtcbiAgbGV0IG5lYXJlc3RLZXkgPSAnJ1xuICBsZXQgbmVhcmVzdERpc3RhbmNlID0gTnVtYmVyLlBPU0lUSVZFX0lORklOSVRZXG5cbiAgbm9kZXNCeUtleS5mb3JFYWNoKChjYW5kaWRhdGUsIGtleSkgPT4ge1xuICAgIGNvbnN0IGRpc3RhbmNlID0gZGlzdGFuY2VNZXRlcnMoY2FuZGlkYXRlLCBwb2ludClcbiAgICBpZiAoZGlzdGFuY2UgPCBuZWFyZXN0RGlzdGFuY2UpIHtcbiAgICAgIG5lYXJlc3REaXN0YW5jZSA9IGRpc3RhbmNlXG4gICAgICBuZWFyZXN0S2V5ID0ga2V5XG4gICAgfVxuICB9KVxuXG4gIGlmICghbmVhcmVzdEtleSB8fCBuZWFyZXN0RGlzdGFuY2UgPiBtYXhEaXN0YW5jZU1ldGVycykge1xuICAgIHJldHVybiAnJ1xuICB9XG5cbiAgcmV0dXJuIG5lYXJlc3RLZXlcbn1cblxuY29uc3QgZmluZFNob3J0ZXN0UGF0aE9uUmFpbEdyYXBoID0gKGFkamFjZW5jeSwgc3RhcnRLZXksIGVuZEtleSkgPT4ge1xuICBpZiAoIWFkamFjZW5jeS5oYXMoc3RhcnRLZXkpIHx8ICFhZGphY2VuY3kuaGFzKGVuZEtleSkpIHtcbiAgICByZXR1cm4gW11cbiAgfVxuXG4gIGNvbnN0IGRpc3RhbmNlcyA9IG5ldyBNYXAoKVxuICBjb25zdCBwcmV2aW91cyA9IG5ldyBNYXAoKVxuICBjb25zdCBxdWV1ZSA9IG5ldyBTZXQoKVxuXG4gIGFkamFjZW5jeS5mb3JFYWNoKChfLCBrZXkpID0+IHtcbiAgICBkaXN0YW5jZXMuc2V0KGtleSwgTnVtYmVyLlBPU0lUSVZFX0lORklOSVRZKVxuICAgIHF1ZXVlLmFkZChrZXkpXG4gIH0pXG5cbiAgZGlzdGFuY2VzLnNldChzdGFydEtleSwgMClcblxuICB3aGlsZSAocXVldWUuc2l6ZSA+IDApIHtcbiAgICBsZXQgY3VycmVudEtleSA9ICcnXG4gICAgbGV0IGN1cnJlbnREaXN0YW5jZSA9IE51bWJlci5QT1NJVElWRV9JTkZJTklUWVxuXG4gICAgcXVldWUuZm9yRWFjaCgoa2V5KSA9PiB7XG4gICAgICBjb25zdCBkaXN0YW5jZSA9IGRpc3RhbmNlcy5nZXQoa2V5KSB8fCBOdW1iZXIuUE9TSVRJVkVfSU5GSU5JVFlcbiAgICAgIGlmIChkaXN0YW5jZSA8IGN1cnJlbnREaXN0YW5jZSkge1xuICAgICAgICBjdXJyZW50RGlzdGFuY2UgPSBkaXN0YW5jZVxuICAgICAgICBjdXJyZW50S2V5ID0ga2V5XG4gICAgICB9XG4gICAgfSlcblxuICAgIGlmICghY3VycmVudEtleSB8fCBjdXJyZW50RGlzdGFuY2UgPT09IE51bWJlci5QT1NJVElWRV9JTkZJTklUWSkge1xuICAgICAgYnJlYWtcbiAgICB9XG5cbiAgICBxdWV1ZS5kZWxldGUoY3VycmVudEtleSlcblxuICAgIGlmIChjdXJyZW50S2V5ID09PSBlbmRLZXkpIHtcbiAgICAgIGJyZWFrXG4gICAgfVxuXG4gICAgY29uc3QgbmVpZ2hib3JzID0gYWRqYWNlbmN5LmdldChjdXJyZW50S2V5KSB8fCBbXVxuICAgIG5laWdoYm9ycy5mb3JFYWNoKChuZWlnaGJvcikgPT4ge1xuICAgICAgaWYgKCFxdWV1ZS5oYXMobmVpZ2hib3Iua2V5KSkge1xuICAgICAgICByZXR1cm5cbiAgICAgIH1cblxuICAgICAgY29uc3QgYWx0RGlzdGFuY2UgPSBjdXJyZW50RGlzdGFuY2UgKyBuZWlnaGJvci53ZWlnaHRcbiAgICAgIGlmIChhbHREaXN0YW5jZSA8IChkaXN0YW5jZXMuZ2V0KG5laWdoYm9yLmtleSkgfHwgTnVtYmVyLlBPU0lUSVZFX0lORklOSVRZKSkge1xuICAgICAgICBkaXN0YW5jZXMuc2V0KG5laWdoYm9yLmtleSwgYWx0RGlzdGFuY2UpXG4gICAgICAgIHByZXZpb3VzLnNldChuZWlnaGJvci5rZXksIGN1cnJlbnRLZXkpXG4gICAgICB9XG4gICAgfSlcbiAgfVxuXG4gIGlmICgoZGlzdGFuY2VzLmdldChlbmRLZXkpIHx8IE51bWJlci5QT1NJVElWRV9JTkZJTklUWSkgPT09IE51bWJlci5QT1NJVElWRV9JTkZJTklUWSkge1xuICAgIHJldHVybiBbXVxuICB9XG5cbiAgY29uc3QgcGF0aCA9IFtdXG4gIGxldCBjdXJyZW50ID0gZW5kS2V5XG5cbiAgd2hpbGUgKGN1cnJlbnQpIHtcbiAgICBwYXRoLnB1c2goY3VycmVudClcbiAgICBpZiAoY3VycmVudCA9PT0gc3RhcnRLZXkpIHtcbiAgICAgIGJyZWFrXG4gICAgfVxuICAgIGN1cnJlbnQgPSBwcmV2aW91cy5nZXQoY3VycmVudClcbiAgfVxuXG4gIGlmIChwYXRoW3BhdGgubGVuZ3RoIC0gMV0gIT09IHN0YXJ0S2V5KSB7XG4gICAgcmV0dXJuIFtdXG4gIH1cblxuICByZXR1cm4gcGF0aC5yZXZlcnNlKClcbn1cblxuY29uc3QgYnVpbGRSb3V0ZVBvbHlsaW5lT25SYWlsID0gYXN5bmMgKHN0b3BQb2ludHMpID0+IHtcbiAgY29uc3QgcG9pbnRzID0gc2FtcGxlUm91dGVTdG9wcyhyZW1vdmVDb25zZWN1dGl2ZUR1cGxpY2F0ZUNvb3JkcyhzdG9wUG9pbnRzKSlcblxuICBpZiAocG9pbnRzLmxlbmd0aCA8IDIpIHtcbiAgICByZXR1cm4ge1xuICAgICAgc291cmNlOiAnZmFsbGJhY2stc3RvcC1saW5lJyxcbiAgICAgIHBvaW50cyxcbiAgICB9XG4gIH1cblxuICBjb25zdCBib3VuZHMgPSBwb2ludHMucmVkdWNlKChhY2MsIHBvaW50KSA9PiAoe1xuICAgIHNvdXRoOiBNYXRoLm1pbihhY2Muc291dGgsIHBvaW50LmxhdCksXG4gICAgd2VzdDogTWF0aC5taW4oYWNjLndlc3QsIHBvaW50LmxuZyksXG4gICAgbm9ydGg6IE1hdGgubWF4KGFjYy5ub3J0aCwgcG9pbnQubGF0KSxcbiAgICBlYXN0OiBNYXRoLm1heChhY2MuZWFzdCwgcG9pbnQubG5nKSxcbiAgfSksIHtcbiAgICBzb3V0aDogTnVtYmVyLlBPU0lUSVZFX0lORklOSVRZLFxuICAgIHdlc3Q6IE51bWJlci5QT1NJVElWRV9JTkZJTklUWSxcbiAgICBub3J0aDogTnVtYmVyLk5FR0FUSVZFX0lORklOSVRZLFxuICAgIGVhc3Q6IE51bWJlci5ORUdBVElWRV9JTkZJTklUWSxcbiAgfSlcblxuICBjb25zdCBwYWRkZWRCb3VuZHMgPSB7XG4gICAgc291dGg6IGJvdW5kcy5zb3V0aCAtIFJBSUxfVFJBQ0tTX1FVRVJZX1BBRERJTkdfREVHUkVFUyxcbiAgICB3ZXN0OiBib3VuZHMud2VzdCAtIFJBSUxfVFJBQ0tTX1FVRVJZX1BBRERJTkdfREVHUkVFUyxcbiAgICBub3J0aDogYm91bmRzLm5vcnRoICsgUkFJTF9UUkFDS1NfUVVFUllfUEFERElOR19ERUdSRUVTLFxuICAgIGVhc3Q6IGJvdW5kcy5lYXN0ICsgUkFJTF9UUkFDS1NfUVVFUllfUEFERElOR19ERUdSRUVTLFxuICB9XG5cbiAgdHJ5IHtcbiAgICBjb25zdCBvdmVycGFzc1BheWxvYWQgPSBhd2FpdCBmZXRjaE92ZXJwYXNzUmFpbHdheVBheWxvYWQoYnVpbGRSYWlsd2F5Um91dGVRdWVyeShwYWRkZWRCb3VuZHMpKVxuICAgIGNvbnN0IHsgbm9kZXNCeUtleSwgYWRqYWNlbmN5IH0gPSBidWlsZFJhaWxHcmFwaEZyb21XYXlzKG92ZXJwYXNzUGF5bG9hZD8uZWxlbWVudHMgfHwgW10pXG5cbiAgICBpZiAobm9kZXNCeUtleS5zaXplIDwgMikge1xuICAgICAgdGhyb3cgbmV3IEVycm9yKCdObyB1c2FibGUgcmFpbCBuZXR3b3JrIGluIHF1ZXJpZWQgYm91bmRzJylcbiAgICB9XG5cbiAgICBjb25zdCBzbmFwcGVkTm9kZUtleXMgPSBwb2ludHNcbiAgICAgIC5tYXAoKHBvaW50KSA9PiBmaW5kTmVhcmVzdFJhaWxHcmFwaE5vZGUobm9kZXNCeUtleSwgcG9pbnQpKVxuICAgICAgLmZpbHRlcihCb29sZWFuKVxuXG4gICAgaWYgKHNuYXBwZWROb2RlS2V5cy5sZW5ndGggPCAyKSB7XG4gICAgICB0aHJvdyBuZXcgRXJyb3IoJ0NvdWxkIG5vdCBzbmFwIHN0b3BzIHRvIHJhaWwgbmV0d29yaycpXG4gICAgfVxuXG4gICAgY29uc3QgcmFpbFBvbHlsaW5lID0gW11cblxuICAgIGZvciAobGV0IGluZGV4ID0gMDsgaW5kZXggPCBzbmFwcGVkTm9kZUtleXMubGVuZ3RoIC0gMTsgaW5kZXggKz0gMSkge1xuICAgICAgY29uc3Qgc3RhcnRLZXkgPSBzbmFwcGVkTm9kZUtleXNbaW5kZXhdXG4gICAgICBjb25zdCBlbmRLZXkgPSBzbmFwcGVkTm9kZUtleXNbaW5kZXggKyAxXVxuXG4gICAgICBpZiAoIXN0YXJ0S2V5IHx8ICFlbmRLZXkpIHtcbiAgICAgICAgY29udGludWVcbiAgICAgIH1cblxuICAgICAgaWYgKHN0YXJ0S2V5ID09PSBlbmRLZXkpIHtcbiAgICAgICAgY29uc3QgcG9pbnQgPSBub2Rlc0J5S2V5LmdldChzdGFydEtleSlcbiAgICAgICAgaWYgKHBvaW50KSB7XG4gICAgICAgICAgcmFpbFBvbHlsaW5lLnB1c2gocG9pbnQpXG4gICAgICAgIH1cbiAgICAgICAgY29udGludWVcbiAgICAgIH1cblxuICAgICAgY29uc3Qgc2VnbWVudEtleXMgPSBmaW5kU2hvcnRlc3RQYXRoT25SYWlsR3JhcGgoYWRqYWNlbmN5LCBzdGFydEtleSwgZW5kS2V5KVxuXG4gICAgICBpZiAoc2VnbWVudEtleXMubGVuZ3RoIDwgMikge1xuICAgICAgICBjb25zdCBzdGFydFBvaW50ID0gbm9kZXNCeUtleS5nZXQoc3RhcnRLZXkpXG4gICAgICAgIGNvbnN0IGVuZFBvaW50ID0gbm9kZXNCeUtleS5nZXQoZW5kS2V5KVxuICAgICAgICBpZiAoc3RhcnRQb2ludCkge1xuICAgICAgICAgIHJhaWxQb2x5bGluZS5wdXNoKHN0YXJ0UG9pbnQpXG4gICAgICAgIH1cbiAgICAgICAgaWYgKGVuZFBvaW50KSB7XG4gICAgICAgICAgcmFpbFBvbHlsaW5lLnB1c2goZW5kUG9pbnQpXG4gICAgICAgIH1cbiAgICAgICAgY29udGludWVcbiAgICAgIH1cblxuICAgICAgc2VnbWVudEtleXMuZm9yRWFjaCgoc2VnbWVudEtleSkgPT4ge1xuICAgICAgICBjb25zdCBwb2ludCA9IG5vZGVzQnlLZXkuZ2V0KHNlZ21lbnRLZXkpXG4gICAgICAgIGlmIChwb2ludCkge1xuICAgICAgICAgIHJhaWxQb2x5bGluZS5wdXNoKHBvaW50KVxuICAgICAgICB9XG4gICAgICB9KVxuICAgIH1cblxuICAgIGNvbnN0IGRlZHVwZWRQb2x5bGluZSA9IHNhbXBsZVJvdXRlU3RvcHMocmVtb3ZlQ29uc2VjdXRpdmVEdXBsaWNhdGVDb29yZHMocmFpbFBvbHlsaW5lKSlcbiAgICBpZiAoZGVkdXBlZFBvbHlsaW5lLmxlbmd0aCA8IDIpIHtcbiAgICAgIHRocm93IG5ldyBFcnJvcignUmFpbCBwb2x5bGluZSBnZW5lcmF0aW9uIHJldHVybmVkIGxlc3MgdGhhbiB0d28gcG9pbnRzJylcbiAgICB9XG5cbiAgICByZXR1cm4ge1xuICAgICAgc291cmNlOiAnb3ZlcnBhc3MtcmFpbC1nZW9tZXRyeScsXG4gICAgICBwb2ludHM6IGRlZHVwZWRQb2x5bGluZSxcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiB7XG4gICAgICBzb3VyY2U6ICdmYWxsYmFjay1zdG9wLWxpbmUnLFxuICAgICAgcG9pbnRzLFxuICAgIH1cbiAgfVxufVxuXG5jb25zdCBidWlsZFJvdXRlUG9seWxpbmVPblJvYWQgPSBhc3luYyAoc3RvcFBvaW50cykgPT4ge1xuICBjb25zdCBwb2ludHMgPSBzYW1wbGVSb3V0ZVN0b3BzKHJlbW92ZUNvbnNlY3V0aXZlRHVwbGljYXRlQ29vcmRzKHN0b3BQb2ludHMpKVxuICBjb25zb2xlLmxvZyhgW1JvdXRlXSBCdWlsZGluZyByb2FkIHJvdXRlIHdpdGggJHtwb2ludHMubGVuZ3RofSBzdG9wc2ApXG5cbiAgaWYgKHBvaW50cy5sZW5ndGggPCAyKSB7XG4gICAgY29uc29sZS5sb2coJ1tSb3V0ZV0gUmV0dXJuaW5nIGZhbGxiYWNrIC0gbGVzcyB0aGFuIDIgcG9pbnRzJylcbiAgICByZXR1cm4ge1xuICAgICAgc291cmNlOiAnZmFsbGJhY2stc3RvcC1saW5lJyxcbiAgICAgIHBvaW50cyxcbiAgICB9XG4gIH1cblxuICAvLyBSb3V0ZSBiZXR3ZWVuIGNvbnNlY3V0aXZlIHN0b3BzIHRvIGdldCByZWFsIHN0cmVldCBnZW9tZXRyeVxuICBjb25zdCBmdWxsUG9seWxpbmUgPSBbXVxuICBsZXQgc2VnbWVudHNSb3V0ZWQgPSAwXG4gIGxldCBzZWdtZW50c0ZhaWxlZCA9IDBcblxuICB0cnkge1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgcG9pbnRzLmxlbmd0aCAtIDE7IGkgKz0gMSkge1xuICAgICAgY29uc3Qgc3RhcnQgPSBwb2ludHNbaV1cbiAgICAgIGNvbnN0IGVuZCA9IHBvaW50c1tpICsgMV1cbiAgICAgIFxuICAgICAgLy8gU2tpcCBpZiBzdGFydCBhbmQgZW5kIGFyZSB0aGUgc2FtZVxuICAgICAgaWYgKHN0YXJ0LmxhdCA9PT0gZW5kLmxhdCAmJiBzdGFydC5sbmcgPT09IGVuZC5sbmcpIHtcbiAgICAgICAgZnVsbFBvbHlsaW5lLnB1c2goc3RhcnQpXG4gICAgICAgIGNvbnRpbnVlXG4gICAgICB9XG5cbiAgICAgIGNvbnN0IGNvb3JkaW5hdGVzID0gYCR7c3RhcnQubG5nfSwke3N0YXJ0LmxhdH07JHtlbmQubG5nfSwke2VuZC5sYXR9YFxuICAgICAgY29uc3QgdXJsID0gYCR7T1NSTV9ST1VURV9FTkRQT0lOVH0ke2Nvb3JkaW5hdGVzfT9vdmVydmlldz1mdWxsJmdlb21ldHJpZXM9Z2VvanNvbmBcblxuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgY29udHJvbGxlciA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKVxuICAgICAgICBjb25zdCB0aW1lb3V0SWQgPSBzZXRUaW1lb3V0KCgpID0+IGNvbnRyb2xsZXIuYWJvcnQoKSwgMjAwMClcbiAgICAgICAgY29uc3QgcmVzcG9uc2UgPSBhd2FpdCBmZXRjaCh1cmwsIHsgc2lnbmFsOiBjb250cm9sbGVyLnNpZ25hbCB9KVxuICAgICAgICBjbGVhclRpbWVvdXQodGltZW91dElkKVxuXG4gICAgICAgIGlmICghcmVzcG9uc2Uub2spIHtcbiAgICAgICAgICBjb25zb2xlLndhcm4oYFtSb3V0ZV0gT1NSTSBmYWlsZWQgZm9yIHNlZ21lbnQgJHtpfTogJHtyZXNwb25zZS5zdGF0dXN9YClcbiAgICAgICAgICBzZWdtZW50c0ZhaWxlZCsrXG4gICAgICAgICAgLy8gRGlyZWN0IGxpbmUgZmFsbGJhY2tcbiAgICAgICAgICBpZiAoZnVsbFBvbHlsaW5lLmxlbmd0aCA9PT0gMCB8fCBcbiAgICAgICAgICAgICAgZnVsbFBvbHlsaW5lW2Z1bGxQb2x5bGluZS5sZW5ndGggLSAxXS5sYXQgIT09IHN0YXJ0LmxhdCB8fFxuICAgICAgICAgICAgICBmdWxsUG9seWxpbmVbZnVsbFBvbHlsaW5lLmxlbmd0aCAtIDFdLmxuZyAhPT0gc3RhcnQubG5nKSB7XG4gICAgICAgICAgICBmdWxsUG9seWxpbmUucHVzaChzdGFydClcbiAgICAgICAgICB9XG4gICAgICAgICAgZnVsbFBvbHlsaW5lLnB1c2goZW5kKVxuICAgICAgICAgIGNvbnRpbnVlXG4gICAgICAgIH1cblxuICAgICAgICBjb25zdCBwYXlsb2FkID0gYXdhaXQgcmVzcG9uc2UuanNvbigpXG4gICAgICAgIGNvbnN0IGdlb21ldHJ5Q29vcmRzID0gcGF5bG9hZD8ucm91dGVzPy5bMF0/Lmdlb21ldHJ5Py5jb29yZGluYXRlc1xuXG4gICAgICAgIGlmIChBcnJheS5pc0FycmF5KGdlb21ldHJ5Q29vcmRzKSAmJiBnZW9tZXRyeUNvb3Jkcy5sZW5ndGggPj0gMikge1xuICAgICAgICAgIGNvbnN0IHNlZ21lbnRQb2ludHMgPSBnZW9tZXRyeUNvb3Jkc1xuICAgICAgICAgICAgLmZpbHRlcigoY29vcmQpID0+IEFycmF5LmlzQXJyYXkoY29vcmQpICYmIGNvb3JkLmxlbmd0aCA+PSAyKVxuICAgICAgICAgICAgLm1hcCgoY29vcmQpID0+ICh7IGxhdDogTnVtYmVyKGNvb3JkWzFdKSwgbG5nOiBOdW1iZXIoY29vcmRbMF0pIH0pKVxuICAgICAgICAgICAgLmZpbHRlcigoY29vcmQpID0+IE51bWJlci5pc0Zpbml0ZShjb29yZC5sYXQpICYmIE51bWJlci5pc0Zpbml0ZShjb29yZC5sbmcpKVxuXG4gICAgICAgICAgLy8gQWRkIHNlZ21lbnQgcG9pbnRzLCBhdm9pZGluZyBkdXBsaWNhdGVzIGF0IGJvdW5kYXJpZXNcbiAgICAgICAgICBmb3IgKGxldCBqID0gMDsgaiA8IHNlZ21lbnRQb2ludHMubGVuZ3RoOyBqICs9IDEpIHtcbiAgICAgICAgICAgIGNvbnN0IHBvaW50ID0gc2VnbWVudFBvaW50c1tqXVxuICAgICAgICAgICAgaWYgKGZ1bGxQb2x5bGluZS5sZW5ndGggPT09IDAgfHwgXG4gICAgICAgICAgICAgICAgZnVsbFBvbHlsaW5lW2Z1bGxQb2x5bGluZS5sZW5ndGggLSAxXS5sYXQgIT09IHBvaW50LmxhdCB8fFxuICAgICAgICAgICAgICAgIGZ1bGxQb2x5bGluZVtmdWxsUG9seWxpbmUubGVuZ3RoIC0gMV0ubG5nICE9PSBwb2ludC5sbmcpIHtcbiAgICAgICAgICAgICAgZnVsbFBvbHlsaW5lLnB1c2gocG9pbnQpXG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICAgIHNlZ21lbnRzUm91dGVkKytcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBjb25zb2xlLndhcm4oYFtSb3V0ZV0gTm8gZ2VvbWV0cnkgcmV0dXJuZWQgZm9yIHNlZ21lbnQgJHtpfWApXG4gICAgICAgICAgc2VnbWVudHNGYWlsZWQrK1xuICAgICAgICAgIC8vIERpcmVjdCBsaW5lIGZhbGxiYWNrXG4gICAgICAgICAgaWYgKGZ1bGxQb2x5bGluZS5sZW5ndGggPT09IDAgfHwgXG4gICAgICAgICAgICAgIGZ1bGxQb2x5bGluZVtmdWxsUG9seWxpbmUubGVuZ3RoIC0gMV0ubGF0ICE9PSBzdGFydC5sYXQgfHxcbiAgICAgICAgICAgICAgZnVsbFBvbHlsaW5lW2Z1bGxQb2x5bGluZS5sZW5ndGggLSAxXS5sbmcgIT09IHN0YXJ0LmxuZykge1xuICAgICAgICAgICAgZnVsbFBvbHlsaW5lLnB1c2goc3RhcnQpXG4gICAgICAgICAgfVxuICAgICAgICAgIGZ1bGxQb2x5bGluZS5wdXNoKGVuZClcbiAgICAgICAgfVxuICAgICAgfSBjYXRjaCAoc2VnbWVudEVycm9yKSB7XG4gICAgICAgIGNvbnNvbGUud2FybihgW1JvdXRlXSBFcnJvciByb3V0aW5nIHNlZ21lbnQgJHtpfTpgLCBzZWdtZW50RXJyb3IubWVzc2FnZSlcbiAgICAgICAgc2VnbWVudHNGYWlsZWQrK1xuICAgICAgICAvLyBEaXJlY3QgbGluZSBmYWxsYmFja1xuICAgICAgICBpZiAoZnVsbFBvbHlsaW5lLmxlbmd0aCA9PT0gMCB8fCBcbiAgICAgICAgICAgIGZ1bGxQb2x5bGluZVtmdWxsUG9seWxpbmUubGVuZ3RoIC0gMV0ubGF0ICE9PSBzdGFydC5sYXQgfHxcbiAgICAgICAgICAgIGZ1bGxQb2x5bGluZVtmdWxsUG9seWxpbmUubGVuZ3RoIC0gMV0ubG5nICE9PSBzdGFydC5sbmcpIHtcbiAgICAgICAgICBmdWxsUG9seWxpbmUucHVzaChzdGFydClcbiAgICAgICAgfVxuICAgICAgICBmdWxsUG9seWxpbmUucHVzaChlbmQpXG4gICAgICB9XG4gICAgfVxuXG4gICAgY29uc29sZS5sb2coYFtSb3V0ZV0gUm91dGluZyBjb21wbGV0ZTogJHtzZWdtZW50c1JvdXRlZH0gc3VjY2Vzc2Z1bCwgJHtzZWdtZW50c0ZhaWxlZH0gZmFpbGVkLCAke2Z1bGxQb2x5bGluZS5sZW5ndGh9IHRvdGFsIHBvaW50c2ApXG5cbiAgICBpZiAoZnVsbFBvbHlsaW5lLmxlbmd0aCA8IDIpIHtcbiAgICAgIGNvbnNvbGUubG9nKCdbUm91dGVdIEZhbGxiYWNrOiByb3V0aW5nIGZhaWxlZCBjb21wbGV0ZWx5JylcbiAgICAgIHJldHVybiB7XG4gICAgICAgIHNvdXJjZTogJ2ZhbGxiYWNrLXN0b3AtbGluZScsXG4gICAgICAgIHBvaW50cyxcbiAgICAgIH1cbiAgICB9XG5cbiAgICByZXR1cm4ge1xuICAgICAgc291cmNlOiAnb3NybS1yb2FkLWdlb21ldHJ5JyxcbiAgICAgIHBvaW50czogZnVsbFBvbHlsaW5lLFxuICAgIH1cbiAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICBjb25zb2xlLmVycm9yKCdbUm91dGVdIFVuZXhwZWN0ZWQgZXJyb3IgaW4gYnVpbGRSb3V0ZVBvbHlsaW5lT25Sb2FkOicsIGVycm9yKVxuICAgIHJldHVybiB7XG4gICAgICBzb3VyY2U6ICdmYWxsYmFjay1zdG9wLWxpbmUnLFxuICAgICAgcG9pbnRzLFxuICAgIH1cbiAgfVxufVxuXG5jb25zdCBzZWFyY2hSb3V0ZXMgPSBhc3luYyAocXVlcnksIGxpbWl0ID0gUk9VVEVfU0VBUkNIX0RFRkFVTFRfTElNSVQpID0+IHtcbiAgY29uc3QgeyByb3V0ZXMgfSA9IGF3YWl0IGxvYWRHdGZzUm91dGVTZWFyY2hJbmRleCgpXG4gIGNvbnN0IG5vcm1hbGl6ZWRRdWVyeSA9IFN0cmluZyhxdWVyeSB8fCAnJykudHJpbSgpLnRvTG93ZXJDYXNlKClcblxuICBpZiAoIW5vcm1hbGl6ZWRRdWVyeSkge1xuICAgIHJldHVybiBbXVxuICB9XG5cbiAgY29uc3QgbWF4UmVzdWx0cyA9IE1hdGgubWF4KDEsIE1hdGgubWluKDEwMCwgTnVtYmVyKGxpbWl0KSB8fCBST1VURV9TRUFSQ0hfREVGQVVMVF9MSU1JVCkpXG5cbiAgY29uc3QgZmlsdGVyZWQgPSByb3V0ZXMuZmlsdGVyKChyb3V0ZSkgPT4ge1xuICAgIGNvbnN0IHNob3J0TmFtZSA9IFN0cmluZyhyb3V0ZS5zaG9ydE5hbWUgfHwgJycpLnRvTG93ZXJDYXNlKClcbiAgICBjb25zdCBsb25nTmFtZSA9IFN0cmluZyhyb3V0ZS5sb25nTmFtZSB8fCAnJykudG9Mb3dlckNhc2UoKVxuICAgIGNvbnN0IGRpc3BsYXlOYW1lID0gU3RyaW5nKHJvdXRlLmRpc3BsYXlOYW1lIHx8ICcnKS50b0xvd2VyQ2FzZSgpXG4gICAgY29uc3Qgcm91dGVJZCA9IFN0cmluZyhyb3V0ZS5pZCB8fCAnJykudG9Mb3dlckNhc2UoKVxuXG4gICAgcmV0dXJuIHNob3J0TmFtZS5pbmNsdWRlcyhub3JtYWxpemVkUXVlcnkpXG4gICAgICB8fCBsb25nTmFtZS5pbmNsdWRlcyhub3JtYWxpemVkUXVlcnkpXG4gICAgICB8fCBkaXNwbGF5TmFtZS5pbmNsdWRlcyhub3JtYWxpemVkUXVlcnkpXG4gICAgICB8fCByb3V0ZUlkLmluY2x1ZGVzKG5vcm1hbGl6ZWRRdWVyeSlcbiAgfSlcblxuICByZXR1cm4gZmlsdGVyZWQuc2xpY2UoMCwgbWF4UmVzdWx0cykubWFwKChyb3V0ZSkgPT4gKHtcbiAgICBpZDogcm91dGUuaWQsXG4gICAgc2hvcnROYW1lOiByb3V0ZS5zaG9ydE5hbWUsXG4gICAgbG9uZ05hbWU6IHJvdXRlLmxvbmdOYW1lLFxuICAgIGRpc3BsYXlOYW1lOiByb3V0ZS5kaXNwbGF5TmFtZSxcbiAgICBjb2xvcjogcm91dGUuY29sb3IsXG4gICAgcm91dGVUeXBlOiByb3V0ZS5yb3V0ZVR5cGUsXG4gICAgc3RvcENvdW50OiBOdW1iZXIocm91dGUuc3RvcENvdW50IHx8IHJvdXRlLnN0b3BQb2ludHM/Lmxlbmd0aCB8fCAwKSxcbiAgfSkpXG59XG5cbmNvbnN0IGdldFJvdXRlR2VvbWV0cnkgPSBhc3luYyAocm91dGVJZCwgb3B0aW9ucyA9IHt9KSA9PiB7XG4gIGNvbnN0IG5vcm1hbGl6ZWRSb3V0ZUlkID0gU3RyaW5nKHJvdXRlSWQgfHwgJycpLnRyaW0oKVxuICBjb25zb2xlLmxvZyhgW1JvdXRlR2VvbWV0cnldIEdldHRpbmcgZ2VvbWV0cnkgZm9yIHJvdXRlICR7bm9ybWFsaXplZFJvdXRlSWR9YClcbiAgXG4gIGlmICghbm9ybWFsaXplZFJvdXRlSWQpIHtcbiAgICB0aHJvdyBuZXcgRXJyb3IoJ3JvdXRlSWQgaXMgcmVxdWlyZWQnKVxuICB9XG5cbiAgY29uc3Qgcm91dGVDYWNoZUtleSA9IG5vcm1hbGl6ZWRSb3V0ZUlkXG5cbiAgaWYgKHJvdXRlR2VvbWV0cnlDYWNoZS5oYXMocm91dGVDYWNoZUtleSkpIHtcbiAgICBjb25zb2xlLmxvZyhgW1JvdXRlR2VvbWV0cnldIFJldHVybmluZyBjYWNoZWQgZ2VvbWV0cnkgZm9yIHJvdXRlICR7bm9ybWFsaXplZFJvdXRlSWR9YClcbiAgICByZXR1cm4gcm91dGVHZW9tZXRyeUNhY2hlLmdldChyb3V0ZUNhY2hlS2V5KVxuICB9XG5cbiAgY29uc29sZS5sb2coYFtSb3V0ZUdlb21ldHJ5XSBMb2FkaW5nIHJvdXRlIG1ldGFkYXRhIGFuZCBzdG9wIHBvaW50cyBmcm9tIERCLi4uYClcbiAgY29uc3QgbWV0YWRhdGFSb3dzID0gYXdhaXQgZGJRdWVyeShcbiAgICAnU0VMRUNUIHJvdXRlX2lkLCByb3V0ZV90eXBlLCByb3V0ZV9zaG9ydF9uYW1lLCByb3V0ZV9sb25nX25hbWUsIHJvdXRlX2NvbG9yIEZST00gcm91dGVzIFdIRVJFIHJvdXRlX2lkID0gJDEgTElNSVQgMScsXG4gICAgW25vcm1hbGl6ZWRSb3V0ZUlkXVxuICApXG5cbiAgY29uc3Qgcm91dGVSb3cgPSBtZXRhZGF0YVJvd3NbMF1cbiAgaWYgKCFyb3V0ZVJvdykge1xuICAgIHRocm93IG5ldyBFcnJvcihgUm91dGUgJHtub3JtYWxpemVkUm91dGVJZH0gbm90IGZvdW5kIGluIGRhdGFiYXNlYClcbiAgfVxuXG4gIGNvbnN0IHJvdXRlVHlwZSA9IHBhcnNlSW50KHJvdXRlUm93LnJvdXRlX3R5cGUsIDEwKSB8fCAzXG4gIGNvbnN0IHJvdXRlID0ge1xuICAgIGlkOiBub3JtYWxpemVkUm91dGVJZCxcbiAgICBzaG9ydE5hbWU6IFN0cmluZyhyb3V0ZVJvdy5yb3V0ZV9zaG9ydF9uYW1lIHx8ICcnKS50cmltKCksXG4gICAgbG9uZ05hbWU6IFN0cmluZyhyb3V0ZVJvdy5yb3V0ZV9sb25nX25hbWUgfHwgJycpLnRyaW0oKSxcbiAgICBjb2xvcjogZ2V0RGV0ZXJtaW5pc3RpY1JvdXRlQ29sb3Iobm9ybWFsaXplZFJvdXRlSWQsIHJvdXRlUm93LnJvdXRlX2NvbG9yIHx8ICcnKSxcbiAgICByb3V0ZVR5cGUsXG4gIH1cbiAgcm91dGUuZGlzcGxheU5hbWUgPSB0b0Rpc3BsYXlSb3V0ZU5hbWUocm91dGUpXG5cbiAgY29uc3QgcmVwcmVzZW50YXRpdmVUcmlwUm93cyA9IGF3YWl0IGRiUXVlcnkoXG4gICAgYFNFTEVDVCB0LnRyaXBfaWQsIENPVU5UKCopIEFTIHN0b3BfY291bnRcbiAgICAgRlJPTSB0cmlwcyB0XG4gICAgIEpPSU4gc3RvcF90aW1lcyBzdCBPTiBzdC50cmlwX2lkID0gdC50cmlwX2lkXG4gICAgIFdIRVJFIHQucm91dGVfaWQgPSAkMVxuICAgICBHUk9VUCBCWSB0LnRyaXBfaWRcbiAgICAgT1JERVIgQlkgc3RvcF9jb3VudCBERVNDLCB0LnRyaXBfaWQgQVNDXG4gICAgIExJTUlUIDFgLFxuICAgIFtub3JtYWxpemVkUm91dGVJZF1cbiAgKVxuXG4gIGNvbnN0IHJlcHJlc2VudGF0aXZlVHJpcElkID0gcmVwcmVzZW50YXRpdmVUcmlwUm93c1swXT8udHJpcF9pZFxuICBpZiAoIXJlcHJlc2VudGF0aXZlVHJpcElkKSB7XG4gICAgdGhyb3cgbmV3IEVycm9yKCdSb3V0ZSBub3QgZm91bmQgb3IgbWlzc2luZyByb3V0ZSBnZW9tZXRyeScpXG4gIH1cblxuICBjb25zdCBzdG9wUm93cyA9IGF3YWl0IGRiUXVlcnkoXG4gICAgYFNFTEVDVCBzdC5zdG9wX3NlcXVlbmNlLCBzdC5zdG9wX2lkLCBzLnN0b3BfbGF0LCBzLnN0b3BfbG9uXG4gICAgIEZST00gc3RvcF90aW1lcyBzdFxuICAgICBKT0lOIHN0b3BzIHMgT04gcy5zdG9wX2lkID0gc3Quc3RvcF9pZFxuICAgICBXSEVSRSBzdC50cmlwX2lkID0gJDFcbiAgICAgT1JERVIgQlkgc3Quc3RvcF9zZXF1ZW5jZSBBU0NgLFxuICAgIFtyZXByZXNlbnRhdGl2ZVRyaXBJZF1cbiAgKVxuXG4gIGNvbnN0IHRhcmdldFN0b3BQb2ludHMgPSByZW1vdmVDb25zZWN1dGl2ZUR1cGxpY2F0ZUNvb3JkcyhcbiAgICBzdG9wUm93c1xuICAgICAgLm1hcCgocm93KSA9PiAoeyBsYXQ6IE51bWJlcihyb3cuc3RvcF9sYXQpLCBsbmc6IE51bWJlcihyb3cuc3RvcF9sb24pIH0pKVxuICAgICAgLmZpbHRlcigocG9pbnQpID0+IE51bWJlci5pc0Zpbml0ZShwb2ludC5sYXQpICYmIE51bWJlci5pc0Zpbml0ZShwb2ludC5sbmcpKVxuICApXG4gIGNvbnNvbGUubG9nKGBbUm91dGVHZW9tZXRyeV0gUm91dGUgaGFzICR7dGFyZ2V0U3RvcFBvaW50cy5sZW5ndGh9IHN0b3BzYClcblxuICBpZiAodGFyZ2V0U3RvcFBvaW50cy5sZW5ndGggPCAyKSB7XG4gICAgdGhyb3cgbmV3IEVycm9yKCdSb3V0ZSBub3QgZm91bmQgb3IgbWlzc2luZyByb3V0ZSBnZW9tZXRyeScpXG4gIH1cblxuICBjb25zdCBpc1JhaWxSb3V0ZSA9IGlzUmFpbFJvdXRlVHlwZShyb3V0ZVR5cGUpXG4gIGNvbnNvbGUubG9nKGBbUm91dGVHZW9tZXRyeV0gUm91dGUgdHlwZTogJHtpc1JhaWxSb3V0ZSA/ICdSQUlMJyA6ICdCVVMnfWApXG5cbiAgY29uc3QgZ2VvbWV0cnlTdGFydFRpbWUgPSBwZXJmb3JtYW5jZS5ub3coKVxuICBjb25zdCBnZW9tZXRyeSA9IGlzUmFpbFJvdXRlXG4gICAgPyBhd2FpdCBidWlsZFJvdXRlUG9seWxpbmVPblJhaWwodGFyZ2V0U3RvcFBvaW50cylcbiAgICA6IGF3YWl0IGJ1aWxkUm91dGVQb2x5bGluZU9uUm9hZCh0YXJnZXRTdG9wUG9pbnRzKVxuICBjb25zb2xlLmxvZyhgW1JvdXRlR2VvbWV0cnldIEdlb21ldHJ5IGJ1aWx0IGluICR7KHBlcmZvcm1hbmNlLm5vdygpIC0gZ2VvbWV0cnlTdGFydFRpbWUpLnRvRml4ZWQoMCl9bXMsIHNvdXJjZTogJHtnZW9tZXRyeS5zb3VyY2V9LCBwb2ludHM6ICR7Z2VvbWV0cnkucG9pbnRzPy5sZW5ndGggfHwgMH1gKVxuXG4gIGNvbnN0IHBheWxvYWQgPSB7XG4gICAgcm91dGVJZDogcm91dGUuaWQgfHwgbm9ybWFsaXplZFJvdXRlSWQsXG4gICAgZGlzcGxheU5hbWU6IHJvdXRlLmRpc3BsYXlOYW1lIHx8IG5vcm1hbGl6ZWRSb3V0ZUlkLFxuICAgIGNvbG9yOiByb3V0ZS5jb2xvciB8fCBnZXREZXRlcm1pbmlzdGljUm91dGVDb2xvcihub3JtYWxpemVkUm91dGVJZCksXG4gICAgc291cmNlOiBnZW9tZXRyeS5zb3VyY2UsXG4gICAgcG9pbnRzOiBnZW9tZXRyeS5wb2ludHMsXG4gIH1cblxuICByb3V0ZUdlb21ldHJ5Q2FjaGUuc2V0KHJvdXRlQ2FjaGVLZXksIHBheWxvYWQpXG4gIGNvbnNvbGUubG9nKGBbUm91dGVHZW9tZXRyeV0gR2VvbWV0cnkgY2FjaGVkIGZvciBmdXR1cmUgcmVxdWVzdHNgKVxuICByZXR1cm4gcGF5bG9hZFxufVxuXG5sZXQgc3RvcFBvaW50SW5kZXhNZXRhID0ge1xuICBzb3VyY2VTaXplOiAtMSxcbn1cblxubGV0IHN0b3BQb2ludEluZGV4ID0ge1xuICBwb2ludHM6IFtdLFxuICBidWNrZXRzOiBuZXcgTWFwKCksXG59XG5cbmxldCBzdG9wUG9pbnRJbmRleFByb21pc2UgPSBudWxsXG5cbmNvbnN0IHJlc2V0U3RvcFBvaW50SW5kZXggPSAoKSA9PiB7XG4gIHN0b3BQb2ludEluZGV4TWV0YSA9IHsgc291cmNlU2l6ZTogLTEgfVxuICBzdG9wUG9pbnRJbmRleCA9IHtcbiAgICBwb2ludHM6IFtdLFxuICAgIGJ1Y2tldHM6IG5ldyBNYXAoKSxcbiAgfVxuICBzdG9wUG9pbnRJbmRleFByb21pc2UgPSBudWxsXG59XG5cbmNvbnN0IGVuc3VyZVN0b3BQb2ludEluZGV4ID0gYXN5bmMgKCkgPT4ge1xuICAvLyBESVNBQkxFRDogSW5kZXggYnVpbGRpbmcgY2F1c2VzIE9PTSB3aXRoIDQzNGsrIHN0b3BzXG4gIC8vIEFQSSBub3cgbG9hZHMgbWV0cmljcyBvbi1kZW1hbmQgcGVyIGJvdW5kcyBxdWVyeSBpbnN0ZWFkXG4gIHJldHVybiB7XG4gICAgcG9pbnRzOiBbXSxcbiAgICBidWNrZXRzOiBuZXcgTWFwKCksXG4gIH1cbn1cblxuY29uc3QgYnVpbGRTdG9wUG9pbnRJbmRleCA9IGFzeW5jICgpID0+IHtcbiAgY29uc3Qgc291cmNlU3RvcHMgPSBhd2FpdCBnZXRMb2NhbFN0b3BzKClcbiAgY29uc3QgeyBzdG9wTWV0YUJ5SWQsIHN0b3BNZXRyaWNzQnlJZCwgcm91dGVNZXRhQnlJZCB9ID0gYXdhaXQgbG9hZEd0ZnNTdG9wTWV0cmljcygpXG5cbiAgY29uc3QgcGFyZW50U3RhdGlvbk1lbWJlckNvdW50cyA9IG5ldyBNYXAoKVxuXG4gIHNvdXJjZVN0b3BzLmZvckVhY2goKHN0b3AsIGluZGV4KSA9PiB7XG4gICAgY29uc3Qgbm9ybWFsaXplZElkID0gU3RyaW5nKHN0b3AuaWQgfHwgYGZhbGxiYWNrLSR7aW5kZXh9YClcbiAgICBjb25zdCBtZXRhID0gc3RvcE1ldGFCeUlkLmdldChub3JtYWxpemVkSWQpXG4gICAgY29uc3QgcGFyZW50U3RhdGlvbklkID0gU3RyaW5nKG1ldGE/LnBhcmVudFN0YXRpb25JZCB8fCAnJykudHJpbSgpXG5cbiAgICBpZiAocGFyZW50U3RhdGlvbklkKSB7XG4gICAgICBwYXJlbnRTdGF0aW9uTWVtYmVyQ291bnRzLnNldChwYXJlbnRTdGF0aW9uSWQsIChwYXJlbnRTdGF0aW9uTWVtYmVyQ291bnRzLmdldChwYXJlbnRTdGF0aW9uSWQpIHx8IDApICsgMSlcbiAgICB9XG4gIH0pXG5cbiAgY29uc3Qgc3RhdGlvbkh1YnMgPSBuZXcgTWFwKClcblxuICBzb3VyY2VTdG9wcy5mb3JFYWNoKChzdG9wLCBpbmRleCkgPT4ge1xuICAgIGNvbnN0IG5vcm1hbGl6ZWRJZCA9IFN0cmluZyhzdG9wLmlkIHx8IGBmYWxsYmFjay0ke2luZGV4fWApXG4gICAgY29uc3QgbGF0ID0gTnVtYmVyKHN0b3AubGF0KVxuICAgIGNvbnN0IGxuZyA9IE51bWJlcihzdG9wLmxuZylcblxuICAgIGlmICghTnVtYmVyLmlzRmluaXRlKGxhdCkgfHwgIU51bWJlci5pc0Zpbml0ZShsbmcpKSB7XG4gICAgICByZXR1cm5cbiAgICB9XG5cbiAgICBjb25zdCBtZXRhID0gc3RvcE1ldGFCeUlkLmdldChub3JtYWxpemVkSWQpXG4gICAgY29uc3QgbWV0cmljcyA9IHN0b3BNZXRyaWNzQnlJZC5nZXQobm9ybWFsaXplZElkKSB8fCB7IGJ1c1RyaXBzUGVyRGF5OiAwLCByYWlsVHJpcHNQZXJEYXk6IDAgfVxuICAgIGNvbnN0IHBhcmVudFN0YXRpb25JZCA9IFN0cmluZyhtZXRhPy5wYXJlbnRTdGF0aW9uSWQgfHwgJycpLnRyaW0oKVxuICAgIGNvbnN0IGxvY2F0aW9uVHlwZSA9IHBhcnNlR3Rmc051bWJlcihtZXRhPy5sb2NhdGlvblR5cGUsIDApXG4gICAgY29uc3QgcGFyZW50TWVtYmVyQ291bnQgPSBwYXJlbnRTdGF0aW9uSWQgPyAocGFyZW50U3RhdGlvbk1lbWJlckNvdW50cy5nZXQocGFyZW50U3RhdGlvbklkKSB8fCAwKSA6IDBcbiAgICBjb25zdCBvd25QYXJlbnRNZW1iZXJDb3VudCA9IHBhcmVudFN0YXRpb25NZW1iZXJDb3VudHMuZ2V0KG5vcm1hbGl6ZWRJZCkgfHwgMFxuXG4gICAgbGV0IGh1YktleSA9IGBzdG9wOiR7bm9ybWFsaXplZElkfWBcbiAgICBpZiAocGFyZW50U3RhdGlvbklkICYmIHBhcmVudE1lbWJlckNvdW50ID49IENFTlRSQUxfU1RBVElPTl9NSU5fTUVNQkVSUykge1xuICAgICAgaHViS2V5ID0gYHBhcmVudDoke3BhcmVudFN0YXRpb25JZH1gXG4gICAgfSBlbHNlIGlmIChsb2NhdGlvblR5cGUgPT09IDEgJiYgb3duUGFyZW50TWVtYmVyQ291bnQgPj0gQ0VOVFJBTF9TVEFUSU9OX01JTl9NRU1CRVJTKSB7XG4gICAgICBodWJLZXkgPSBgcGFyZW50OiR7bm9ybWFsaXplZElkfWBcbiAgICB9XG5cbiAgICBpZiAoIXN0YXRpb25IdWJzLmhhcyhodWJLZXkpKSB7XG4gICAgICBjb25zdCBodWJTdG9wTWV0YSA9IGh1YktleS5zdGFydHNXaXRoKCdwYXJlbnQ6JykgPyBzdG9wTWV0YUJ5SWQuZ2V0KHBhcmVudFN0YXRpb25JZCkgOiBtZXRhXG4gICAgICBzdGF0aW9uSHVicy5zZXQoaHViS2V5LCB7XG4gICAgICAgIGlkOiBodWJLZXksXG4gICAgICAgIG5hbWU6IGh1YlN0b3BNZXRhPy5uYW1lIHx8IHN0b3AubmFtZSB8fCBgU3RvcCAke25vcm1hbGl6ZWRJZH1gLFxuICAgICAgICBzdW1MYXQ6IDAsXG4gICAgICAgIHN1bUxuZzogMCxcbiAgICAgICAgbWVtYmVyczogMCxcbiAgICAgICAgc3VtQnVzVHJpcHNQZXJEYXk6IDAsXG4gICAgICAgIHN1bVJhaWxUcmlwc1BlckRheTogMCxcbiAgICAgICAgYnVzUm91dGVJZHM6IG5ldyBTZXQoKSxcbiAgICAgICAgcmFpbFJvdXRlSWRzOiBuZXcgU2V0KCksXG4gICAgICAgIG1lbWJlclN0b3BJZHM6IG5ldyBTZXQoKSxcbiAgICAgIH0pXG4gICAgfVxuXG4gICAgY29uc3QgaHViID0gc3RhdGlvbkh1YnMuZ2V0KGh1YktleSlcbiAgICBodWIuc3VtTGF0ICs9IGxhdFxuICAgIGh1Yi5zdW1MbmcgKz0gbG5nXG4gICAgaHViLm1lbWJlcnMgKz0gMVxuICAgIGh1Yi5tZW1iZXJTdG9wSWRzLmFkZChub3JtYWxpemVkSWQpXG4gICAgaHViLnN1bUJ1c1RyaXBzUGVyRGF5ICs9IE51bWJlcihtZXRyaWNzLmJ1c1RyaXBzUGVyRGF5IHx8IDApXG4gICAgaHViLnN1bVJhaWxUcmlwc1BlckRheSArPSBOdW1iZXIobWV0cmljcy5yYWlsVHJpcHNQZXJEYXkgfHwgMClcblxuICAgIDsobWV0cmljcy5idXNSb3V0ZUlkcyB8fCBbXSkuZm9yRWFjaCgocm91dGVJZCkgPT4ge1xuICAgICAgaWYgKGh1Yi5idXNSb3V0ZUlkcy5zaXplIDwgMTIwKSB7XG4gICAgICAgIGh1Yi5idXNSb3V0ZUlkcy5hZGQocm91dGVJZClcbiAgICAgIH1cbiAgICB9KVxuXG4gICAgOyhtZXRyaWNzLnJhaWxSb3V0ZUlkcyB8fCBbXSkuZm9yRWFjaCgocm91dGVJZCkgPT4ge1xuICAgICAgaWYgKGh1Yi5yYWlsUm91dGVJZHMuc2l6ZSA8IDEyMCkge1xuICAgICAgICBodWIucmFpbFJvdXRlSWRzLmFkZChyb3V0ZUlkKVxuICAgICAgfVxuICAgIH0pXG4gIH0pXG5cbiAgY29uc3Qgbm9ybWFsaXplZFN0b3BzID0gQXJyYXkuZnJvbShzdGF0aW9uSHVicy52YWx1ZXMoKSlcbiAgICAubWFwKChodWIpID0+IHtcbiAgICAgIGNvbnN0IGJ1c2VzUGVyRGF5ID0gTnVtYmVyKGh1Yi5zdW1CdXNUcmlwc1BlckRheS50b0ZpeGVkKDEpKVxuICAgICAgY29uc3QgcmFpbFRyaXBzUGVyRGF5ID0gTnVtYmVyKGh1Yi5zdW1SYWlsVHJpcHNQZXJEYXkudG9GaXhlZCgxKSlcbiAgICAgIGNvbnN0IGlzVHJhaW5TdGF0aW9uID0gcmFpbFRyaXBzUGVyRGF5ID4gKGJ1c2VzUGVyRGF5ICogMS4wNSkgJiYgcmFpbFRyaXBzUGVyRGF5ID49IDVcbiAgICAgIGNvbnN0IGJ1c1JvdXRlRW50cmllcyA9IEFycmF5LmZyb20oaHViLmJ1c1JvdXRlSWRzKVxuICAgICAgICAubWFwKChyb3V0ZUlkKSA9PiB7XG4gICAgICAgICAgY29uc3Qgcm91dGVNZXRhID0gcm91dGVNZXRhQnlJZC5nZXQocm91dGVJZClcbiAgICAgICAgICByZXR1cm4ge1xuICAgICAgICAgICAgaWQ6IHJvdXRlSWQsXG4gICAgICAgICAgICBuYW1lOiByb3V0ZU1ldGE/LmRpc3BsYXlOYW1lIHx8IHJvdXRlSWQsXG4gICAgICAgICAgICBjb2xvcjogcm91dGVNZXRhPy5jb2xvciB8fCBnZXREZXRlcm1pbmlzdGljUm91dGVDb2xvcihyb3V0ZUlkKSxcbiAgICAgICAgICB9XG4gICAgICAgIH0pXG4gICAgICAgIC5zb3J0KChhLCBiKSA9PiBhLm5hbWUubG9jYWxlQ29tcGFyZShiLm5hbWUpKVxuICAgICAgICAuc2xpY2UoMCwgMjApXG4gICAgICBjb25zdCByYWlsUm91dGVFbnRyaWVzID0gQXJyYXkuZnJvbShodWIucmFpbFJvdXRlSWRzKVxuICAgICAgICAubWFwKChyb3V0ZUlkKSA9PiB7XG4gICAgICAgICAgY29uc3Qgcm91dGVNZXRhID0gcm91dGVNZXRhQnlJZC5nZXQocm91dGVJZClcbiAgICAgICAgICByZXR1cm4ge1xuICAgICAgICAgICAgaWQ6IHJvdXRlSWQsXG4gICAgICAgICAgICBuYW1lOiByb3V0ZU1ldGE/LmRpc3BsYXlOYW1lIHx8IHJvdXRlSWQsXG4gICAgICAgICAgICBjb2xvcjogcm91dGVNZXRhPy5jb2xvciB8fCBnZXREZXRlcm1pbmlzdGljUm91dGVDb2xvcihyb3V0ZUlkKSxcbiAgICAgICAgICB9XG4gICAgICAgIH0pXG4gICAgICAgIC5zb3J0KChhLCBiKSA9PiBhLm5hbWUubG9jYWxlQ29tcGFyZShiLm5hbWUpKVxuICAgICAgICAuc2xpY2UoMCwgMjApXG5cbiAgICAgIHJldHVybiB7XG4gICAgICAgIGlkOiBodWIuaWQsXG4gICAgICAgIGxhdDogaHViLnN1bUxhdCAvIE1hdGgubWF4KDEsIGh1Yi5tZW1iZXJzKSxcbiAgICAgICAgbG5nOiBodWIuc3VtTG5nIC8gTWF0aC5tYXgoMSwgaHViLm1lbWJlcnMpLFxuICAgICAgICBuYW1lOiBodWIubmFtZSxcbiAgICAgICAgYnVzZXNQZXJEYXksXG4gICAgICAgIHJhaWxUcmlwc1BlckRheSxcbiAgICAgICAgaXNUcmFpblN0YXRpb24sXG4gICAgICAgIHN0YXRpb25TdG9wQ291bnQ6IGh1Yi5tZW1iZXJzLFxuICAgICAgICBidXNSb3V0ZUVudHJpZXMsXG4gICAgICAgIHJhaWxSb3V0ZUVudHJpZXMsXG4gICAgICAgIG1lbWJlclN0b3BJZHM6IEFycmF5LmZyb20oaHViLm1lbWJlclN0b3BJZHMpLFxuICAgICAgfVxuICAgIH0pXG4gICAgLmZpbHRlcigoc3RvcCkgPT4gc3RvcC5idXNlc1BlckRheSA+IDAgfHwgc3RvcC5yYWlsVHJpcHNQZXJEYXkgPiAwKVxuXG4gIGNvbnN0IGdlcm1hbnlTdG9wcyA9IG5vcm1hbGl6ZWRTdG9wcy5maWx0ZXIoKHN0b3ApID0+IGlzSW5zaWRlR2VybWFueUJvcmRlcihzdG9wLmxhdCwgc3RvcC5sbmcpKVxuXG4gIGlmIChzdG9wUG9pbnRJbmRleE1ldGEuc291cmNlU2l6ZSA9PT0gZ2VybWFueVN0b3BzLmxlbmd0aCkge1xuICAgIHJldHVybiBzdG9wUG9pbnRJbmRleFxuICB9XG5cbiAgY29uc3QgYnVja2V0cyA9IG5ldyBNYXAoKVxuXG4gIGdlcm1hbnlTdG9wcy5mb3JFYWNoKChzdG9wKSA9PiB7XG4gICAgY29uc3QgbGF0QnVja2V0ID0gTWF0aC5mbG9vcihzdG9wLmxhdCAvIFNUT1BfUE9JTlRfQlVDS0VUX0RFR1JFRVMpXG4gICAgY29uc3QgbG5nQnVja2V0ID0gTWF0aC5mbG9vcihzdG9wLmxuZyAvIFNUT1BfUE9JTlRfQlVDS0VUX0RFR1JFRVMpXG4gICAgY29uc3Qga2V5ID0gYCR7bGF0QnVja2V0fToke2xuZ0J1Y2tldH1gXG5cbiAgICBpZiAoIWJ1Y2tldHMuaGFzKGtleSkpIHtcbiAgICAgIGJ1Y2tldHMuc2V0KGtleSwgW10pXG4gICAgfVxuXG4gICAgYnVja2V0cy5nZXQoa2V5KS5wdXNoKHN0b3ApXG4gIH0pXG5cbiAgc3RvcFBvaW50SW5kZXhNZXRhID0ge1xuICAgIHNvdXJjZVNpemU6IGdlcm1hbnlTdG9wcy5sZW5ndGgsXG4gIH1cblxuICBzdG9wUG9pbnRJbmRleCA9IHtcbiAgICBwb2ludHM6IGdlcm1hbnlTdG9wcyxcbiAgICBidWNrZXRzLFxuICB9XG5cbiAgcmV0dXJuIHN0b3BQb2ludEluZGV4XG59XG5cbmNvbnN0IHNhbXBsZVBvaW50cyA9IChwb2ludHMsIG1heFBvaW50cykgPT4ge1xuICBpZiAocG9pbnRzLmxlbmd0aCA8PSBtYXhQb2ludHMpIHtcbiAgICByZXR1cm4gcG9pbnRzXG4gIH1cblxuICBjb25zdCBzdHJpZGUgPSBNYXRoLmNlaWwocG9pbnRzLmxlbmd0aCAvIG1heFBvaW50cylcbiAgY29uc3Qgc2FtcGxlZCA9IFtdXG5cbiAgZm9yIChsZXQgaW5kZXggPSAwOyBpbmRleCA8IHBvaW50cy5sZW5ndGg7IGluZGV4ICs9IHN0cmlkZSkge1xuICAgIHNhbXBsZWQucHVzaChwb2ludHNbaW5kZXhdKVxuICB9XG5cbiAgcmV0dXJuIHNhbXBsZWRcbn1cblxuY29uc3QgZ2V0U3RvcFBvaW50c0luQm91bmRzID0gYXN5bmMgKHsgc291dGgsIHdlc3QsIG5vcnRoLCBlYXN0LCBtYXhQb2ludHMgPSBNQVhfU1RPUF9QT0lOVFNfUkVTUE9OU0UgfSkgPT4ge1xuICAvLyBQcmVmZXIgREItYmFja2VkIGxvb2t1cCB3aGVuIGNvbmZpZ3VyZWRcbiAgaWYgKFVTRV9EQikge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBzdGFydFRpbWUgPSBwZXJmb3JtYW5jZS5ub3coKVxuICAgICAgY29uc3QgbGltaXQgPSBtYXhQb2ludHMgPiAwID8gTWF0aC5tYXgobWF4UG9pbnRzICogMiwgMjAwMCkgOiBudWxsXG4gICAgICBjb25zb2xlLmxvZyhgW0RCXSBnZXRTdG9wUG9pbnRzSW5Cb3VuZHMgc3RhcnQgYm91bmRzPVske3NvdXRofSwgJHt3ZXN0fSwgJHtub3J0aH0sICR7ZWFzdH1dIG1heFBvaW50cz0ke21heFBvaW50c30gbGltaXQ9JHtsaW1pdCA9PT0gbnVsbCA/ICdub25lJyA6IGxpbWl0fWApXG4gICAgICBcbiAgICAgIC8vIFNURVAgMTogR2V0IGFsbCBzdG9wcyBpbiB2aWV3cG9ydCBib3VuZHMgd2l0aCBjb21wbGV0ZSBkYXRhXG4gICAgICBjb25zdCBzdG9wc1Jvd3MgPSBhd2FpdCBkYlF1ZXJ5KFxuICAgICAgICBsaW1pdCA9PT0gbnVsbFxuICAgICAgICAgID8gYFNFTEVDVCBESVNUSU5DVCBzLnN0b3BfaWQsIHMuc3RvcF9sYXQsIHMuc3RvcF9sb24sIHMuc3RvcF9uYW1lIFxuICAgICAgICAgICAgIEZST00gc3RvcHMgcyBcbiAgICAgICAgICAgICBXSEVSRSBzLnN0b3BfbGF0ID49ICQxIEFORCBzLnN0b3BfbGF0IDw9ICQyIFxuICAgICAgICAgICAgICAgQU5EIHMuc3RvcF9sb24gPj0gJDMgQU5EIHMuc3RvcF9sb24gPD0gJDRgXG4gICAgICAgICAgOiBgU0VMRUNUIERJU1RJTkNUIHMuc3RvcF9pZCwgcy5zdG9wX2xhdCwgcy5zdG9wX2xvbiwgcy5zdG9wX25hbWUgXG4gICAgICAgICAgICAgRlJPTSBzdG9wcyBzIFxuICAgICAgICAgICAgIFdIRVJFIHMuc3RvcF9sYXQgPj0gJDEgQU5EIHMuc3RvcF9sYXQgPD0gJDIgXG4gICAgICAgICAgICAgICBBTkQgcy5zdG9wX2xvbiA+PSAkMyBBTkQgcy5zdG9wX2xvbiA8PSAkNCBcbiAgICAgICAgICAgICBMSU1JVCAkNWAsXG4gICAgICAgIGxpbWl0ID09PSBudWxsXG4gICAgICAgICAgPyBbc291dGgsIG5vcnRoLCB3ZXN0LCBlYXN0XVxuICAgICAgICAgIDogW3NvdXRoLCBub3J0aCwgd2VzdCwgZWFzdCwgbGltaXRdXG4gICAgICApXG4gICAgICBjb25zb2xlLmxvZyhgW0RCXSBnZXRTdG9wUG9pbnRzSW5Cb3VuZHMgc3RvcCByb3dzOiAke3N0b3BzUm93cy5sZW5ndGh9YClcblxuICAgICAgaWYgKHN0b3BzUm93cy5sZW5ndGggPT09IDApIHtcbiAgICAgICAgY29uc29sZS5sb2coJ1tEQl0gZ2V0U3RvcFBvaW50c0luQm91bmRzIG5vIHN0b3BzIGZvdW5kIGluIGJvdW5kcycpXG4gICAgICAgIHJldHVybiB7IHBvaW50czogW10sIHRvdGFsSW5WaWV3OiAwLCBzYW1wbGVkQ291bnQ6IDAgfVxuICAgICAgfVxuXG4gICAgICBjb25zdCBzdG9wSWRzID0gc3RvcHNSb3dzLm1hcChyID0+IFN0cmluZyhyLnN0b3BfaWQpKVxuXG4gICAgICAvLyBTVEVQIDI6IEdldCByb3V0ZSBpbmZvIGZvciB0aGVzZSBzdG9wcyB3aXRoIHRyaXAgZnJlcXVlbmN5XG4gICAgICBjb25zdCByb3V0ZXNCeVN0b3BSb3dzID0gYXdhaXQgZGJRdWVyeShgXG4gICAgICAgIFNFTEVDVCBESVNUSU5DVFxuICAgICAgICAgIHN0LnN0b3BfaWQsXG4gICAgICAgICAgdC5yb3V0ZV9pZCxcbiAgICAgICAgICByLnJvdXRlX3R5cGUsXG4gICAgICAgICAgci5yb3V0ZV9zaG9ydF9uYW1lLFxuICAgICAgICAgIHIucm91dGVfbG9uZ19uYW1lLFxuICAgICAgICAgIHIucm91dGVfY29sb3IsXG4gICAgICAgICAgQ09VTlQoRElTVElOQ1QgdC50cmlwX2lkKSBhcyB0cmlwX2NvdW50XG4gICAgICAgIEZST00gc3RvcF90aW1lcyBzdFxuICAgICAgICBKT0lOIHRyaXBzIHQgT04gc3QudHJpcF9pZCA9IHQudHJpcF9pZFxuICAgICAgICBKT0lOIHJvdXRlcyByIE9OIHQucm91dGVfaWQgPSByLnJvdXRlX2lkXG4gICAgICAgIFdIRVJFIHN0LnN0b3BfaWQgPSBBTlkoJDEpXG4gICAgICAgIEdST1VQIEJZIHN0LnN0b3BfaWQsIHQucm91dGVfaWQsIHIucm91dGVfdHlwZSwgci5yb3V0ZV9zaG9ydF9uYW1lLCByLnJvdXRlX2xvbmdfbmFtZSwgci5yb3V0ZV9jb2xvclxuICAgICAgYCwgW3N0b3BJZHNdKVxuICAgICAgY29uc29sZS5sb2coYFtEQl0gZ2V0U3RvcFBvaW50c0luQm91bmRzIHJvdXRlIHJvd3M6ICR7cm91dGVzQnlTdG9wUm93cy5sZW5ndGh9YClcblxuICAgICAgLy8gQnVpbGQgbG9va3VwOiBzdG9wX2lkIC0+IHJvdXRlcyB3aXRoIG1ldGFkYXRhIGFuZCB0cmlwIGNvdW50c1xuICAgICAgY29uc3Qgc3RvcFJvdXRlc01hcCA9IG5ldyBNYXAoKVxuICAgICAgY29uc3Qgcm91dGVNZXRhTWFwID0gbmV3IE1hcCgpXG4gICAgICBjb25zdCByb3V0ZVRyaXBDb3VudE1hcCA9IG5ldyBNYXAoKVxuXG4gICAgICBmb3IgKGNvbnN0IHJvdyBvZiByb3V0ZXNCeVN0b3BSb3dzKSB7XG4gICAgICAgIGNvbnN0IHN0b3BJZCA9IFN0cmluZyhyb3cuc3RvcF9pZClcbiAgICAgICAgY29uc3Qgcm91dGVJZCA9IFN0cmluZyhyb3cucm91dGVfaWQpXG4gICAgICAgIGNvbnN0IHJvdXRlVHlwZSA9IHBhcnNlR3Rmc051bWJlcihyb3cucm91dGVfdHlwZSwgMylcbiAgICAgICAgY29uc3QgdHJpcENvdW50ID0gTnVtYmVyKHJvdy50cmlwX2NvdW50IHx8IDEpXG5cbiAgICAgICAgLy8gU3RvcmUgcm91dGUgbWV0YWRhdGFcbiAgICAgICAgaWYgKCFyb3V0ZU1ldGFNYXAuaGFzKHJvdXRlSWQpKSB7XG4gICAgICAgICAgcm91dGVNZXRhTWFwLnNldChyb3V0ZUlkLCB7XG4gICAgICAgICAgICBpZDogcm91dGVJZCxcbiAgICAgICAgICAgIHJvdXRlVHlwZSxcbiAgICAgICAgICAgIHNob3J0TmFtZTogU3RyaW5nKHJvdy5yb3V0ZV9zaG9ydF9uYW1lIHx8ICcnKS50cmltKCksXG4gICAgICAgICAgICBsb25nTmFtZTogU3RyaW5nKHJvdy5yb3V0ZV9sb25nX25hbWUgfHwgJycpLnRyaW0oKSxcbiAgICAgICAgICAgIGNvbG9yOiBnZXREZXRlcm1pbmlzdGljUm91dGVDb2xvcihyb3V0ZUlkLCByb3cucm91dGVfY29sb3IgfHwgJycpLFxuICAgICAgICAgICAgZGlzcGxheU5hbWU6ICcnLFxuICAgICAgICAgIH0pXG4gICAgICAgIH1cblxuICAgICAgICAvLyBTdG9yZSB0cmlwIGNvdW50IGZvciB0aGlzIHJvdXRlXG4gICAgICAgIGNvbnN0IHRyaXBLZXkgPSBgJHtzdG9wSWR9OiR7cm91dGVJZH1gXG4gICAgICAgIHJvdXRlVHJpcENvdW50TWFwLnNldCh0cmlwS2V5LCB0cmlwQ291bnQpXG5cbiAgICAgICAgLy8gVHJhY2sgcm91dGVzIHBlciBzdG9wXG4gICAgICAgIGlmICghc3RvcFJvdXRlc01hcC5oYXMoc3RvcElkKSkge1xuICAgICAgICAgIHN0b3BSb3V0ZXNNYXAuc2V0KHN0b3BJZCwgeyBidXNSb3V0ZUlkczogbmV3IFNldCgpLCByYWlsUm91dGVJZHM6IG5ldyBTZXQoKSB9KVxuICAgICAgICB9XG4gICAgICAgIGNvbnN0IHJvdXRlU2V0ID0gc3RvcFJvdXRlc01hcC5nZXQoc3RvcElkKVxuICAgICAgICBpZiAoaXNCdXNSb3V0ZVR5cGUocm91dGVUeXBlKSkge1xuICAgICAgICAgIHJvdXRlU2V0LmJ1c1JvdXRlSWRzLmFkZChyb3V0ZUlkKVxuICAgICAgICB9XG4gICAgICAgIGlmIChpc1JhaWxSb3V0ZVR5cGUocm91dGVUeXBlKSkge1xuICAgICAgICAgIHJvdXRlU2V0LnJhaWxSb3V0ZUlkcy5hZGQocm91dGVJZClcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICAvLyBTZXQgZGlzcGxheSBuYW1lcyBmb3Igcm91dGVzXG4gICAgICBmb3IgKGNvbnN0IG1ldGEgb2Ygcm91dGVNZXRhTWFwLnZhbHVlcygpKSB7XG4gICAgICAgIG1ldGEuZGlzcGxheU5hbWUgPSB0b1JvdXRlRGlzcGxheU5hbWUobWV0YSlcbiAgICAgIH1cblxuICAgICAgLy8gU1RFUCAzOiBCdWlsZCBmaW5hbCBzdG9wIG9iamVjdHMgd2l0aCBhY2N1cmF0ZSB0cmlwIGNvdW50c1xuICAgICAgY29uc3QgY2FuZGlkYXRlcyA9IHN0b3BzUm93cy5tYXAoKHIpID0+IHtcbiAgICAgICAgY29uc3Qgc3RvcElkID0gU3RyaW5nKHIuc3RvcF9pZClcbiAgICAgICAgY29uc3Qgcm91dGVzID0gc3RvcFJvdXRlc01hcC5nZXQoc3RvcElkKSB8fCB7IGJ1c1JvdXRlSWRzOiBuZXcgU2V0KCksIHJhaWxSb3V0ZUlkczogbmV3IFNldCgpIH1cbiAgICAgICAgXG4gICAgICAgIC8vIENhbGN1bGF0ZSB0cmlwIGZyZXF1ZW5jeTogc3VtIHRyaXBzIHBlciByb3V0ZSB0eXBlLCB3ZWVrZGF5IGZhY3RvciA9IDAuN1xuICAgICAgICBsZXQgYnVzVHJpcENvdW50ID0gMFxuICAgICAgICBmb3IgKGNvbnN0IHJvdXRlSWQgb2Ygcm91dGVzLmJ1c1JvdXRlSWRzKSB7XG4gICAgICAgICAgY29uc3QgdHJpcEtleSA9IGAke3N0b3BJZH06JHtyb3V0ZUlkfWBcbiAgICAgICAgICBidXNUcmlwQ291bnQgKz0gcm91dGVUcmlwQ291bnRNYXAuZ2V0KHRyaXBLZXkpIHx8IDFcbiAgICAgICAgfVxuICAgICAgICBsZXQgcmFpbFRyaXBDb3VudCA9IDBcbiAgICAgICAgZm9yIChjb25zdCByb3V0ZUlkIG9mIHJvdXRlcy5yYWlsUm91dGVJZHMpIHtcbiAgICAgICAgICBjb25zdCB0cmlwS2V5ID0gYCR7c3RvcElkfToke3JvdXRlSWR9YFxuICAgICAgICAgIHJhaWxUcmlwQ291bnQgKz0gcm91dGVUcmlwQ291bnRNYXAuZ2V0KHRyaXBLZXkpIHx8IDFcbiAgICAgICAgfVxuXG4gICAgICAgIGNvbnN0IGJ1c2VzUGVyRGF5ID0gTnVtYmVyKChidXNUcmlwQ291bnQgKiAwLjcpLnRvRml4ZWQoMSkpXG4gICAgICAgIGNvbnN0IHJhaWxUcmlwc1BlckRheSA9IE51bWJlcigocmFpbFRyaXBDb3VudCAqIDAuNSkudG9GaXhlZCgxKSlcbiAgICAgICAgY29uc3QgaXNUcmFpblN0YXRpb24gPSByYWlsVHJpcHNQZXJEYXkgPiAoYnVzZXNQZXJEYXkgKiAxLjA1KSAmJiByYWlsVHJpcHNQZXJEYXkgPj0gNVxuXG4gICAgICAgIGNvbnN0IGJ1c1JvdXRlRW50cmllcyA9IEFycmF5LmZyb20ocm91dGVzLmJ1c1JvdXRlSWRzKVxuICAgICAgICAgIC5tYXAoKHJvdXRlSWQpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IHJvdXRlTWV0YSA9IHJvdXRlTWV0YU1hcC5nZXQocm91dGVJZClcbiAgICAgICAgICAgIHJldHVybiB7XG4gICAgICAgICAgICAgIGlkOiByb3V0ZUlkLFxuICAgICAgICAgICAgICBuYW1lOiByb3V0ZU1ldGE/LmRpc3BsYXlOYW1lIHx8IHJvdXRlSWQsXG4gICAgICAgICAgICAgIGNvbG9yOiByb3V0ZU1ldGE/LmNvbG9yIHx8IGdldERldGVybWluaXN0aWNSb3V0ZUNvbG9yKHJvdXRlSWQpLFxuICAgICAgICAgICAgfVxuICAgICAgICAgIH0pXG4gICAgICAgICAgLnNvcnQoKGEsIGIpID0+IGEubmFtZS5sb2NhbGVDb21wYXJlKGIubmFtZSkpXG4gICAgICAgICAgLnNsaWNlKDAsIDIwKVxuXG4gICAgICAgIGNvbnN0IHJhaWxSb3V0ZUVudHJpZXMgPSBBcnJheS5mcm9tKHJvdXRlcy5yYWlsUm91dGVJZHMpXG4gICAgICAgICAgLm1hcCgocm91dGVJZCkgPT4ge1xuICAgICAgICAgICAgY29uc3Qgcm91dGVNZXRhID0gcm91dGVNZXRhTWFwLmdldChyb3V0ZUlkKVxuICAgICAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICAgICAgaWQ6IHJvdXRlSWQsXG4gICAgICAgICAgICAgIG5hbWU6IHJvdXRlTWV0YT8uZGlzcGxheU5hbWUgfHwgcm91dGVJZCxcbiAgICAgICAgICAgICAgY29sb3I6IHJvdXRlTWV0YT8uY29sb3IgfHwgZ2V0RGV0ZXJtaW5pc3RpY1JvdXRlQ29sb3Iocm91dGVJZCksXG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSlcbiAgICAgICAgICAuc29ydCgoYSwgYikgPT4gYS5uYW1lLmxvY2FsZUNvbXBhcmUoYi5uYW1lKSlcbiAgICAgICAgICAuc2xpY2UoMCwgMjApXG5cbiAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICBpZDogc3RvcElkLFxuICAgICAgICAgIGxhdDogTnVtYmVyKHIuc3RvcF9sYXQpLFxuICAgICAgICAgIGxuZzogTnVtYmVyKHIuc3RvcF9sb24pLFxuICAgICAgICAgIG5hbWU6IFN0cmluZyhyLnN0b3BfbmFtZSB8fCAnJykudHJpbSgpLFxuICAgICAgICAgIGJ1c2VzUGVyRGF5LFxuICAgICAgICAgIHJhaWxUcmlwc1BlckRheSxcbiAgICAgICAgICBpc1RyYWluU3RhdGlvbixcbiAgICAgICAgICBidXNSb3V0ZUVudHJpZXMsXG4gICAgICAgICAgcmFpbFJvdXRlRW50cmllcyxcbiAgICAgICAgfVxuICAgICAgfSlcblxuICAgICAgY29uc3QgaW5Cb3VuZHMgPSBjYW5kaWRhdGVzLmZpbHRlcigocG9pbnQpID0+IChcbiAgICAgICAgcG9pbnQubGF0ID49IHNvdXRoXG4gICAgICAgICYmIHBvaW50LmxhdCA8PSBub3J0aFxuICAgICAgICAmJiBwb2ludC5sbmcgPj0gd2VzdFxuICAgICAgICAmJiBwb2ludC5sbmcgPD0gZWFzdFxuICAgICAgKSlcblxuICAgICAgY29uc3Qgc2FtcGxlZCA9IG1heFBvaW50cyA8PSAwID8gaW5Cb3VuZHMgOiBzYW1wbGVQb2ludHMoaW5Cb3VuZHMsIG1heFBvaW50cylcblxuICAgICAgY29uc29sZS5sb2coYFtEQl0gZ2V0U3RvcFBvaW50c0luQm91bmRzIGZpbmlzaGVkIGluICR7KHBlcmZvcm1hbmNlLm5vdygpIC0gc3RhcnRUaW1lKS50b0ZpeGVkKDApfW1zOiBpbkJvdW5kcz0ke2luQm91bmRzLmxlbmd0aH0sIHNhbXBsZWQ9JHtzYW1wbGVkLmxlbmd0aH0sIHJvdXRlcz0ke3JvdXRlTWV0YU1hcC5zaXplfWApXG5cbiAgICAgIHJldHVybiB7XG4gICAgICAgIHBvaW50czogc2FtcGxlZCxcbiAgICAgICAgdG90YWxJblZpZXc6IGluQm91bmRzLmxlbmd0aCxcbiAgICAgICAgc2FtcGxlZENvdW50OiBzYW1wbGVkLmxlbmd0aCxcbiAgICAgIH1cbiAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgIGNvbnNvbGUuZXJyb3IoJ1tEQl0gZ2V0U3RvcFBvaW50c0luQm91bmRzIGZhaWxlZDonLCBlcnIpXG4gICAgICByZXR1cm4ge1xuICAgICAgICBwb2ludHM6IFtdLFxuICAgICAgICB0b3RhbEluVmlldzogMCxcbiAgICAgICAgc2FtcGxlZENvdW50OiAwLFxuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHJldHVybiB7XG4gICAgcG9pbnRzOiBbXSxcbiAgICB0b3RhbEluVmlldzogMCxcbiAgICBzYW1wbGVkQ291bnQ6IDAsXG4gIH1cbn1cblxuY29uc3QgRUFSVEhfUkFESVVTX01FVEVSUyA9IDYzNzgxMzdcblxuY29uc3QgcHJvamVjdFRvV2ViTWVyY2F0b3IgPSAobGF0LCBsbmcpID0+IHtcbiAgY29uc3QgeCA9IEVBUlRIX1JBRElVU19NRVRFUlMgKiAobG5nICogTWF0aC5QSSAvIDE4MClcbiAgY29uc3QgeSA9IEVBUlRIX1JBRElVU19NRVRFUlMgKiBNYXRoLmxvZyhNYXRoLnRhbihNYXRoLlBJIC8gNCArIChsYXQgKiBNYXRoLlBJIC8gMzYwKSkpXG4gIHJldHVybiB7IHgsIHkgfVxufVxuXG5jb25zdCB1bnByb2plY3RGcm9tV2ViTWVyY2F0b3IgPSAoeCwgeSkgPT4ge1xuICBjb25zdCBsbmcgPSAoeCAvIEVBUlRIX1JBRElVU19NRVRFUlMpICogKDE4MCAvIE1hdGguUEkpXG4gIGNvbnN0IGxhdCA9ICgyICogTWF0aC5hdGFuKE1hdGguZXhwKHkgLyBFQVJUSF9SQURJVVNfTUVURVJTKSkgLSBNYXRoLlBJIC8gMikgKiAoMTgwIC8gTWF0aC5QSSlcbiAgcmV0dXJuIHsgbGF0LCBsbmcgfVxufVxuXG5jb25zdCBzdW1tYXJpemVTdG9wcyA9IChzdG9wcykgPT4ge1xuICBjb25zdCBncmlkU291dGhXZXN0ID0gcHJvamVjdFRvV2ViTWVyY2F0b3IoR0VSTUFOWV9HUklEX0JPVU5EUy5taW5MYXQsIEdFUk1BTllfR1JJRF9CT1VORFMubWluTG9uKVxuICBjb25zdCBncmlkTm9ydGhFYXN0ID0gcHJvamVjdFRvV2ViTWVyY2F0b3IoR0VSTUFOWV9HUklEX0JPVU5EUy5tYXhMYXQsIEdFUk1BTllfR1JJRF9CT1VORFMubWF4TG9uKVxuXG4gIGNvbnN0IG1pblggPSBNYXRoLm1pbihncmlkU291dGhXZXN0LngsIGdyaWROb3J0aEVhc3QueClcbiAgY29uc3QgbWF4WCA9IE1hdGgubWF4KGdyaWRTb3V0aFdlc3QueCwgZ3JpZE5vcnRoRWFzdC54KVxuICBjb25zdCBtaW5ZID0gTWF0aC5taW4oZ3JpZFNvdXRoV2VzdC55LCBncmlkTm9ydGhFYXN0LnkpXG4gIGNvbnN0IG1heFkgPSBNYXRoLm1heChncmlkU291dGhXZXN0LnksIGdyaWROb3J0aEVhc3QueSlcblxuICBjb25zdCBtaW5YSW5kZXggPSBNYXRoLmZsb29yKG1pblggLyBERU5TSVRZX0NFTExfU0laRV9NRVRFUlMpXG4gIGNvbnN0IG1heFhJbmRleCA9IE1hdGguZmxvb3IoKG1heFggLSAxZS05KSAvIERFTlNJVFlfQ0VMTF9TSVpFX01FVEVSUylcbiAgY29uc3QgbWluWUluZGV4ID0gTWF0aC5mbG9vcihtaW5ZIC8gREVOU0lUWV9DRUxMX1NJWkVfTUVURVJTKVxuICBjb25zdCBtYXhZSW5kZXggPSBNYXRoLmZsb29yKChtYXhZIC0gMWUtOSkgLyBERU5TSVRZX0NFTExfU0laRV9NRVRFUlMpXG5cbiAgY29uc3QgZGVuc2l0eUNvdW50cyA9IG5ldyBNYXAoKVxuXG4gIHN0b3BzLmZvckVhY2goKHN0b3ApID0+IHtcbiAgICBpZiAoIWlzSW5zaWRlR2VybWFueUJvcmRlcihzdG9wLmxhdCwgc3RvcC5sbmcpKSB7XG4gICAgICByZXR1cm5cbiAgICB9XG5cbiAgICBjb25zdCBwcm9qZWN0ZWQgPSBwcm9qZWN0VG9XZWJNZXJjYXRvcihzdG9wLmxhdCwgc3RvcC5sbmcpXG4gICAgY29uc3QgeEluZGV4ID0gTWF0aC5mbG9vcihwcm9qZWN0ZWQueCAvIERFTlNJVFlfQ0VMTF9TSVpFX01FVEVSUylcbiAgICBjb25zdCB5SW5kZXggPSBNYXRoLmZsb29yKHByb2plY3RlZC55IC8gREVOU0lUWV9DRUxMX1NJWkVfTUVURVJTKVxuXG4gICAgaWYgKHhJbmRleCA8IG1pblhJbmRleCB8fCB4SW5kZXggPiBtYXhYSW5kZXggfHwgeUluZGV4IDwgbWluWUluZGV4IHx8IHlJbmRleCA+IG1heFlJbmRleCkge1xuICAgICAgcmV0dXJuXG4gICAgfVxuXG4gICAgY29uc3Qga2V5ID0gYCR7eEluZGV4fToke3lJbmRleH1gXG4gICAgaWYgKCFkZW5zaXR5Q291bnRzLmhhcyhrZXkpKSB7XG4gICAgICBkZW5zaXR5Q291bnRzLnNldChrZXksIHtcbiAgICAgICAgY291bnQ6IDAsXG4gICAgICAgIGJ1c0NvdW50OiAwLFxuICAgICAgICB0cmFpbkNvdW50OiAwLFxuICAgICAgfSlcbiAgICB9XG5cbiAgICBjb25zdCBjb3VudHMgPSBkZW5zaXR5Q291bnRzLmdldChrZXkpXG4gICAgY291bnRzLmNvdW50ICs9IDFcbiAgICBpZiAoc3RvcC5pc1RyYWluU3RhdGlvbikge1xuICAgICAgY291bnRzLnRyYWluQ291bnQgKz0gMVxuICAgIH0gZWxzZSB7XG4gICAgICBjb3VudHMuYnVzQ291bnQgKz0gMVxuICAgIH1cbiAgfSlcblxuICBjb25zdCBwb2ludHMgPSBbXVxuXG4gIGZvciAobGV0IHlJbmRleCA9IG1pbllJbmRleDsgeUluZGV4IDw9IG1heFlJbmRleDsgeUluZGV4ICs9IDEpIHtcbiAgICBmb3IgKGxldCB4SW5kZXggPSBtaW5YSW5kZXg7IHhJbmRleCA8PSBtYXhYSW5kZXg7IHhJbmRleCArPSAxKSB7XG4gICAgICBjb25zdCBrZXkgPSBgJHt4SW5kZXh9OiR7eUluZGV4fWBcbiAgICAgIGNvbnN0IGNvdW50cyA9IGRlbnNpdHlDb3VudHMuZ2V0KGtleSkgfHwgeyBjb3VudDogMCwgYnVzQ291bnQ6IDAsIHRyYWluQ291bnQ6IDAgfVxuXG4gICAgICBjb25zdCB4MCA9IHhJbmRleCAqIERFTlNJVFlfQ0VMTF9TSVpFX01FVEVSU1xuICAgICAgY29uc3QgeDEgPSAoeEluZGV4ICsgMSkgKiBERU5TSVRZX0NFTExfU0laRV9NRVRFUlNcbiAgICAgIGNvbnN0IHkwID0geUluZGV4ICogREVOU0lUWV9DRUxMX1NJWkVfTUVURVJTXG4gICAgICBjb25zdCB5MSA9ICh5SW5kZXggKyAxKSAqIERFTlNJVFlfQ0VMTF9TSVpFX01FVEVSU1xuXG4gICAgICBjb25zdCBjZW50ZXIgPSB1bnByb2plY3RGcm9tV2ViTWVyY2F0b3IoXG4gICAgICAgICh4MCArIHgxKSAvIDIsXG4gICAgICAgICh5MCArIHkxKSAvIDIsXG4gICAgICApXG5cbiAgICAgIGlmICghaXNJbnNpZGVHZXJtYW55Qm9yZGVyKGNlbnRlci5sYXQsIGNlbnRlci5sbmcpKSB7XG4gICAgICAgIGNvbnRpbnVlXG4gICAgICB9XG5cbiAgICAgIGNvbnN0IG5vcnRoV2VzdCA9IHVucHJvamVjdEZyb21XZWJNZXJjYXRvcih4MCwgeTEpXG4gICAgICBjb25zdCBzb3V0aEVhc3QgPSB1bnByb2plY3RGcm9tV2ViTWVyY2F0b3IoeDEsIHkwKVxuXG4gICAgICBwb2ludHMucHVzaCh7XG4gICAgICAgIGxhdDogY2VudGVyLmxhdCxcbiAgICAgICAgbG5nOiBjZW50ZXIubG5nLFxuICAgICAgICBjb3VudDogY291bnRzLmNvdW50LFxuICAgICAgICBidXNDb3VudDogY291bnRzLmJ1c0NvdW50LFxuICAgICAgICB0cmFpbkNvdW50OiBjb3VudHMudHJhaW5Db3VudCxcbiAgICAgICAgbm9ydGhXZXN0TGF0OiBub3J0aFdlc3QubGF0LFxuICAgICAgICBub3J0aFdlc3RMbmc6IG5vcnRoV2VzdC5sbmcsXG4gICAgICAgIHNvdXRoRWFzdExhdDogc291dGhFYXN0LmxhdCxcbiAgICAgICAgc291dGhFYXN0TG5nOiBzb3V0aEVhc3QubG5nLFxuICAgICAgfSlcbiAgICB9XG4gIH1cblxuICBjb25zdCBwZWFrQ291bnQgPSBwb2ludHMucmVkdWNlKChwZWFrLCBwb2ludCkgPT4gTWF0aC5tYXgocGVhaywgcG9pbnQuY291bnQpLCAwKVxuICBjb25zdCB0b3RhbFN0b3BzSW5HcmlkID0gQXJyYXkuZnJvbShkZW5zaXR5Q291bnRzLnZhbHVlcygpKS5yZWR1Y2UoKHN1bSwgdmFsdWUpID0+IHN1bSArIHZhbHVlLmNvdW50LCAwKVxuXG4gIHJldHVybiB7XG4gICAgcG9pbnRzLFxuICAgIHBlYWtDb3VudCxcbiAgICB0b3RhbFN0b3BzOiB0b3RhbFN0b3BzSW5HcmlkLFxuICAgIGNsdXN0ZXJDb3VudDogcG9pbnRzLmxlbmd0aCxcbiAgfVxufVxuXG5jb25zdCBmZXRjaE92ZXJwYXNzVGlsZVBheWxvYWQgPSBhc3luYyAocXVlcnkpID0+IHtcbiAgbGV0IGxhc3RFcnJvciA9IG51bGxcblxuICBmb3IgKGNvbnN0IGVuZHBvaW50IG9mIE9WRVJQQVNTX0VORFBPSU5UUykge1xuICAgIGNvbnN0IGFib3J0Q29udHJvbGxlciA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKVxuICAgIGNvbnN0IHRpbWVvdXRJZCA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgYWJvcnRDb250cm9sbGVyLmFib3J0KClcbiAgICB9LCBPVkVSUEFTU19SRVFVRVNUX1RJTUVPVVRfTVMpXG5cbiAgICB0cnkge1xuICAgICAgY29uc3QgcmVzcG9uc2UgPSBhd2FpdCBmZXRjaChlbmRwb2ludCwge1xuICAgICAgICBtZXRob2Q6ICdQT1NUJyxcbiAgICAgICAgaGVhZGVyczoge1xuICAgICAgICAgICdBY2NlcHQnOiAnYXBwbGljYXRpb24vanNvbicsXG4gICAgICAgICAgJ0NvbnRlbnQtVHlwZSc6ICdhcHBsaWNhdGlvbi94LXd3dy1mb3JtLXVybGVuY29kZWQ7IGNoYXJzZXQ9VVRGLTgnLFxuICAgICAgICAgICdVc2VyLUFnZW50JzogJ0J1c1N0b3BUcmFja2VyLzEuMCcsXG4gICAgICAgIH0sXG4gICAgICAgIGJvZHk6IGBkYXRhPSR7ZW5jb2RlVVJJQ29tcG9uZW50KHF1ZXJ5KX1gLFxuICAgICAgICBzaWduYWw6IGFib3J0Q29udHJvbGxlci5zaWduYWwsXG4gICAgICB9KVxuXG4gICAgICBpZiAoIXJlc3BvbnNlLm9rKSB7XG4gICAgICAgIHRocm93IG5ldyBFcnJvcihgT3ZlcnBhc3MgJHtlbmRwb2ludH0gZmFpbGVkOiAke3Jlc3BvbnNlLnN0YXR1c31gKVxuICAgICAgfVxuXG4gICAgICBjb25zdCBwYXlsb2FkID0gYXdhaXQgcmVzcG9uc2UuanNvbigpXG4gICAgICByZXR1cm4gcGF5bG9hZFxuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICBsYXN0RXJyb3IgPSBlcnJvclxuICAgIH0gZmluYWxseSB7XG4gICAgICBjbGVhclRpbWVvdXQodGltZW91dElkKVxuICAgIH1cbiAgfVxuXG4gIHRocm93IGxhc3RFcnJvciB8fCBuZXcgRXJyb3IoJ0FsbCBPdmVycGFzcyBlbmRwb2ludHMgZmFpbGVkLicpXG59XG5cbmNvbnN0IHJ1bldpdGhDb25jdXJyZW5jeSA9IGFzeW5jIChpdGVtcywgY29uY3VycmVuY3ksIHdvcmtlcikgPT4ge1xuICBjb25zdCBxdWV1ZSA9IFsuLi5pdGVtc11cblxuICBjb25zdCB3b3JrZXJzID0gQXJyYXkuZnJvbSh7IGxlbmd0aDogTWF0aC5taW4oY29uY3VycmVuY3ksIGl0ZW1zLmxlbmd0aCkgfSwgYXN5bmMgKCkgPT4ge1xuICAgIHdoaWxlIChxdWV1ZS5sZW5ndGggPiAwKSB7XG4gICAgICBjb25zdCBpdGVtID0gcXVldWUuc2hpZnQoKVxuICAgICAgaWYgKCFpdGVtKSB7XG4gICAgICAgIGJyZWFrXG4gICAgICB9XG5cbiAgICAgIGF3YWl0IHdvcmtlcihpdGVtKVxuICAgIH1cbiAgfSlcblxuICBhd2FpdCBQcm9taXNlLmFsbCh3b3JrZXJzKVxufVxuXG5jb25zdCBmZXRjaE92ZXJwYXNzU3RvcHNUaWxlZCA9IGFzeW5jICgpID0+IHtcbiAgY29uc3QgdGlsZXMgPSBidWlsZFRpbGVzKERBQ0hfQk9VTkRTKVxuICBjb25zdCBkZWR1cCA9IG5ldyBNYXAoKVxuICBjb25zdCBmYWlsZWRUaWxlcyA9IFtdXG5cbiAgYXdhaXQgcnVuV2l0aENvbmN1cnJlbmN5KHRpbGVzLCBNQVhfQ09OQ1VSUkVOVF9USUxFUywgYXN5bmMgKHRpbGUpID0+IHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgcGF5bG9hZCA9IGF3YWl0IGZldGNoT3ZlcnBhc3NUaWxlUGF5bG9hZChjcmVhdGVPdmVycGFzc1RpbGVRdWVyeSh0aWxlKSlcbiAgICAgIGNvbnN0IG1hcHBlZFN0b3BzID0gbWFwT3ZlcnBhc3NFbGVtZW50cyhwYXlsb2FkLmVsZW1lbnRzKVxuXG4gICAgICBtYXBwZWRTdG9wcy5mb3JFYWNoKChzdG9wKSA9PiB7XG4gICAgICAgIGlmICghZGVkdXAuaGFzKHN0b3AuaWQpKSB7XG4gICAgICAgICAgZGVkdXAuc2V0KHN0b3AuaWQsIHN0b3ApXG4gICAgICAgIH1cbiAgICAgIH0pXG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgIGZhaWxlZFRpbGVzLnB1c2goeyB0aWxlLCBlcnJvciB9KVxuICAgIH1cbiAgfSlcblxuICBpZiAoZGVkdXAuc2l6ZSA9PT0gMCkge1xuICAgIHRocm93IG5ldyBFcnJvcihgT3ZlcnBhc3MgZmFpbGVkIGZvciBhbGwgJHt0aWxlcy5sZW5ndGh9IHRpbGVzLmApXG4gIH1cblxuICByZXR1cm4ge1xuICAgIHN0b3BzOiBBcnJheS5mcm9tKGRlZHVwLnZhbHVlcygpKSxcbiAgICBmYWlsZWRUaWxlQ291bnQ6IGZhaWxlZFRpbGVzLmxlbmd0aCxcbiAgICB0aWxlQ291bnQ6IHRpbGVzLmxlbmd0aCxcbiAgfVxufVxuXG5jb25zdCBzdW1tYXJ5Q2FjaGUgPSB7XG4gIHBheWxvYWQ6IG51bGwsXG4gIGV4cGlyZXNBdDogMCxcbiAgbG9hZGluZzogbnVsbCxcbn1cblxuY29uc3QgZ2V0QnVzU3RvcFN1bW1hcnkgPSBhc3luYyAoZm9yY2VSZWZyZXNoID0gZmFsc2UpID0+IHtcbiAgY29uc3Qgbm93ID0gRGF0ZS5ub3coKVxuXG4gIC8vIFJldHVybiBjYWNoZWQgcmVzdWx0IGlmIHN0aWxsIHZhbGlkIGFuZCBub3QgZm9yY2VkIHJlZnJlc2hcbiAgaWYgKCFmb3JjZVJlZnJlc2ggJiYgc3VtbWFyeUNhY2hlLnBheWxvYWQgJiYgc3VtbWFyeUNhY2hlLmV4cGlyZXNBdCA+IG5vdykge1xuICAgIGNvbnNvbGUubG9nKGBbREJdIFJldHVybmluZyBjYWNoZWQgaGVhdG1hcCBzdW1tYXJ5IGZyb20gJHtzdW1tYXJ5Q2FjaGUucGF5bG9hZC5zb3VyY2UgfHwgJ3Vua25vd24nfSAodHRsPSR7TWF0aC5tYXgoMCwgc3VtbWFyeUNhY2hlLmV4cGlyZXNBdCAtIG5vdyl9bXMpYClcbiAgICByZXR1cm4gc3VtbWFyeUNhY2hlLnBheWxvYWRcbiAgfVxuXG4gIC8vIExvYWQgaGVhdG1hcCBmcm9tIERCXG4gIGlmIChVU0VfREIpIHtcbiAgICB0cnkge1xuICAgICAgY29uc3Qgc3RhcnRUaW1lID0gcGVyZm9ybWFuY2Uubm93KClcbiAgICAgIGNvbnNvbGUubG9nKGBbREJdIExvYWRpbmcgYWxsIHN0b3BzIGZvciBoZWF0bWFwIHN1bW1hcnkuLi4gZm9yY2VSZWZyZXNoPSR7Zm9yY2VSZWZyZXNofWApXG4gICAgICAvLyBMb2FkIGFsbCBzdG9wcyB3aXRoIHRoZWlyIHJvdXRlIG1ldHJpY3MgZm9yIGhlYXRtYXBcbiAgICAgIGNvbnN0IHN0b3BzUm93cyA9IGF3YWl0IGRiUXVlcnkoXG4gICAgICAgICdTRUxFQ1Qgc3RvcF9pZCwgc3RvcF9sYXQsIHN0b3BfbG9uIEZST00gc3RvcHMnXG4gICAgICApXG4gICAgICBjb25zb2xlLmxvZyhgW0RCXSBIZWF0bWFwIHN1bW1hcnkgc3RvcHMgcm93czogJHtzdG9wc1Jvd3MubGVuZ3RofWApXG5cbiAgICAgIGNvbnN0IHN0b3BJZHMgPSBzdG9wc1Jvd3MubWFwKHIgPT4gU3RyaW5nKHIuc3RvcF9pZCkpXG5cbiAgICAgIC8vIExvYWQgcm91dGUgbWV0cmljcyB0byBkZXRlcm1pbmUgaWYgdHJhaW4gc3RhdGlvblxuICAgICAgY29uc3QgYnVzVHlwZXMgPSBBcnJheS5mcm9tKEJVU19ST1VURV9UWVBFUykuam9pbignLCcpXG4gICAgICBjb25zdCByYWlsVHlwZXMgPSBBcnJheS5mcm9tKFJBSUxfUk9VVEVfVFlQRVMpLmpvaW4oJywnKVxuICAgICAgY29uc3QgYWxsVHlwZXMgPSBBcnJheS5mcm9tKG5ldyBTZXQoWy4uLkJVU19ST1VURV9UWVBFUywgLi4uUkFJTF9ST1VURV9UWVBFU10pKS5qb2luKCcsJylcbiAgICAgIGNvbnN0IG1ldHJpY3NSb3dzID0gYXdhaXQgZGJRdWVyeShgXG4gICAgICAgIFNFTEVDVCBcbiAgICAgICAgICBzdC5zdG9wX2lkLFxuICAgICAgICAgIFNVTShDQVNFIFdIRU4gci5yb3V0ZV90eXBlIElOICgke2FsbFR5cGVzfSkgVEhFTiAxIEVMU0UgMCBFTkQpIGFzIHJvdXRlX2NvdW50LFxuICAgICAgICAgIFNVTShDQVNFIFdIRU4gci5yb3V0ZV90eXBlIElOICgke2J1c1R5cGVzfSkgVEhFTiAxIEVMU0UgMCBFTkQpIGFzIGJ1c19yb3V0ZV9jb3VudCxcbiAgICAgICAgICBTVU0oQ0FTRSBXSEVOIHIucm91dGVfdHlwZSBJTiAoJHtyYWlsVHlwZXN9KSBUSEVOIDEgRUxTRSAwIEVORCkgYXMgcmFpbF9yb3V0ZV9jb3VudFxuICAgICAgICBGUk9NIHN0b3BfdGltZXMgc3RcbiAgICAgICAgSk9JTiB0cmlwcyB0IE9OIHN0LnRyaXBfaWQgPSB0LnRyaXBfaWRcbiAgICAgICAgSk9JTiByb3V0ZXMgciBPTiB0LnJvdXRlX2lkID0gci5yb3V0ZV9pZFxuICAgICAgICBXSEVSRSBzdC5zdG9wX2lkID0gQU5ZKCQxKVxuICAgICAgICBHUk9VUCBCWSBzdC5zdG9wX2lkXG4gICAgICBgLCBbc3RvcElkc10pXG4gICAgICBjb25zb2xlLmxvZyhgW0RCXSBIZWF0bWFwIHN1bW1hcnkgbWV0cmljIHJvd3M6ICR7bWV0cmljc1Jvd3MubGVuZ3RofWApXG5cbiAgICAgIGNvbnN0IG1ldHJpY3NCeUlkID0gbmV3IE1hcCgpXG4gICAgICBmb3IgKGNvbnN0IHJvdyBvZiBtZXRyaWNzUm93cykge1xuICAgICAgICBtZXRyaWNzQnlJZC5zZXQoU3RyaW5nKHJvdy5zdG9wX2lkKSwge1xuICAgICAgICAgIGJ1c1JvdXRlQ291bnQ6IE51bWJlcihyb3cuYnVzX3JvdXRlX2NvdW50IHx8IDApLFxuICAgICAgICAgIHJhaWxSb3V0ZUNvdW50OiBOdW1iZXIocm93LnJhaWxfcm91dGVfY291bnQgfHwgMCksXG4gICAgICAgIH0pXG4gICAgICB9XG5cbiAgICAgIC8vIEJ1aWxkIHN0b3AgYXJyYXkgd2l0aCBpc1RyYWluU3RhdGlvbiBmbGFnIGZvciBoZWF0bWFwXG4gICAgICBjb25zdCBzdG9wc1dpdGhNZXRyaWNzID0gc3RvcHNSb3dzLm1hcChyID0+IHtcbiAgICAgICAgY29uc3Qgc3RvcElkID0gU3RyaW5nKHIuc3RvcF9pZClcbiAgICAgICAgY29uc3QgbWV0cmljcyA9IG1ldHJpY3NCeUlkLmdldChzdG9wSWQpIHx8IHsgYnVzUm91dGVDb3VudDogMCwgcmFpbFJvdXRlQ291bnQ6IDAgfVxuICAgICAgICBjb25zdCBpc1RyYWluU3RhdGlvbiA9IG1ldHJpY3MucmFpbFJvdXRlQ291bnQgPiAobWV0cmljcy5idXNSb3V0ZUNvdW50ICogMS4wNSkgJiYgbWV0cmljcy5yYWlsUm91dGVDb3VudCA+PSA1XG4gICAgICAgIHJldHVybiB7XG4gICAgICAgICAgbGF0OiBOdW1iZXIoci5zdG9wX2xhdCksXG4gICAgICAgICAgbG5nOiBOdW1iZXIoci5zdG9wX2xvbiksXG4gICAgICAgICAgaXNUcmFpblN0YXRpb24sXG4gICAgICAgIH1cbiAgICAgIH0pXG5cbiAgICAgIGNvbnN0IHN1bW1hcnkgPSBzdW1tYXJpemVTdG9wcyhzdG9wc1dpdGhNZXRyaWNzKVxuICAgICAgY29uc3QgZGJSZXN1bHQgPSB7XG4gICAgICAgIHNvdXJjZTogJ2RhdGFiYXNlJyxcbiAgICAgICAgdXBkYXRlZEF0OiBuZXcgRGF0ZSgpLnRvSVNPU3RyaW5nKCksXG4gICAgICAgIGVycm9yOiAnJyxcbiAgICAgICAgc3VtbWFyeSxcbiAgICAgIH1cblxuICAgICAgY29uc29sZS5sb2coYFtEQl0gSGVhdG1hcCBzdW1tYXJ5IHJlYWR5IGluICR7KHBlcmZvcm1hbmNlLm5vdygpIC0gc3RhcnRUaW1lKS50b0ZpeGVkKDApfW1zOiB0b3RhbFN0b3BzPSR7c3VtbWFyeS50b3RhbFN0b3BzfSwgcGVha0NvdW50PSR7c3VtbWFyeS5wZWFrQ291bnR9LCBjbHVzdGVyQ291bnQ9JHtzdW1tYXJ5LmNsdXN0ZXJDb3VudH1gKVxuXG4gICAgICBzdW1tYXJ5Q2FjaGUucGF5bG9hZCA9IGRiUmVzdWx0XG4gICAgICBzdW1tYXJ5Q2FjaGUuZXhwaXJlc0F0ID0gRGF0ZS5ub3coKSArIENBQ0hFX1RUTF9NU1xuICAgICAgcmV0dXJuIGRiUmVzdWx0XG4gICAgfSBjYXRjaCAoZXJyKSB7XG4gICAgICBjb25zb2xlLmVycm9yKCdbREJdIEZhaWxlZCB0byBsb2FkIHN1bW1hcnkgZnJvbSBEQjonLCBlcnIpXG4gICAgfVxuICB9XG5cbiAgLy8gRmFsbGJhY2sgdG8gbG9jYWwgY2FjaGUgaWYgREIgZmFpbHNcbiAgY29uc3Qgc291cmNlU3RvcHMgPSBjYWNoZWREYWNoU3RvcHMgJiYgY2FjaGVkRGFjaFN0b3BzLmxlbmd0aCA+IDAgPyBjYWNoZWREYWNoU3RvcHMgOiBldXJvcGVCdXNTdG9wc1xuICBjb25zdCBzdW1tYXJ5ID0gc3VtbWFyaXplU3RvcHMoc291cmNlU3RvcHMpXG4gIGNvbnN0IGxvY2FsUmVzdWx0ID0ge1xuICAgIHNvdXJjZTogY2FjaGVkRGFjaFN0b3BzLmxlbmd0aCA+IDAgPyAnbG9jYWwtZGF0YXNldC1jYWNoZScgOiAnbG9jYWwtZGF0YXNldC1mYWxsYmFjaycsXG4gICAgdXBkYXRlZEF0OiBuZXcgRGF0ZSgpLnRvSVNPU3RyaW5nKCksXG4gICAgZXJyb3I6ICcnLFxuICAgIHN1bW1hcnksXG4gIH1cblxuICBjb25zb2xlLmxvZyhgW0RCXSBIZWF0bWFwIHN1bW1hcnkgZmFsbGJhY2sgdXNlZDogc291cmNlPSR7bG9jYWxSZXN1bHQuc291cmNlfSwgdG90YWxTdG9wcz0ke3N1bW1hcnkudG90YWxTdG9wc30sIHBlYWtDb3VudD0ke3N1bW1hcnkucGVha0NvdW50fSwgY2x1c3RlckNvdW50PSR7c3VtbWFyeS5jbHVzdGVyQ291bnR9YClcblxuICBzdW1tYXJ5Q2FjaGUucGF5bG9hZCA9IGxvY2FsUmVzdWx0XG4gIHN1bW1hcnlDYWNoZS5leHBpcmVzQXQgPSBEYXRlLm5vdygpICsgQ0FDSEVfVFRMX01TXG5cbiAgcmV0dXJuIGxvY2FsUmVzdWx0XG59XG5cbi8vIFBvcHVsYXRpb24tc3BlY2lmaWMgaGVhdG1hcCBzdW1tYXJ5XG5jb25zdCBQT1BVTEFUSU9OX1NVTU1BUllfVkVSU0lPTiA9IDNcbmNvbnN0IHBvcHVsYXRpb25TdW1tYXJ5Q2FjaGUgPSB7XG4gIHBheWxvYWQ6IG51bGwsXG4gIGV4cGlyZXNBdDogMCxcbiAgdmVyc2lvbjogUE9QVUxBVElPTl9TVU1NQVJZX1ZFUlNJT04sXG59XG5cbmNvbnN0IGdldFBvcHVsYXRpb25TdW1tYXJ5ID0gYXN5bmMgKGZvcmNlUmVmcmVzaCA9IGZhbHNlKSA9PiB7XG4gIGNvbnN0IG5vdyA9IERhdGUubm93KClcblxuICAvLyBSZXR1cm4gY2FjaGVkIHJlc3VsdCBpZiBzdGlsbCB2YWxpZCBhbmQgbm90IGZvcmNlZCByZWZyZXNoXG4gIGlmICghZm9yY2VSZWZyZXNoICYmIHBvcHVsYXRpb25TdW1tYXJ5Q2FjaGUucGF5bG9hZCAmJiBwb3B1bGF0aW9uU3VtbWFyeUNhY2hlLmV4cGlyZXNBdCA+IG5vdyAmJiBwb3B1bGF0aW9uU3VtbWFyeUNhY2hlLnZlcnNpb24gPT09IFBPUFVMQVRJT05fU1VNTUFSWV9WRVJTSU9OKSB7XG4gICAgY29uc29sZS5sb2coYFtQb3B1bGF0aW9uXSBSZXR1cm5pbmcgY2FjaGVkIHBvcHVsYXRpb24gaGVhdG1hcCBzdW1tYXJ5ICh0dGw9JHtNYXRoLm1heCgwLCBwb3B1bGF0aW9uU3VtbWFyeUNhY2hlLmV4cGlyZXNBdCAtIG5vdyl9bXMpYClcbiAgICByZXR1cm4gcG9wdWxhdGlvblN1bW1hcnlDYWNoZS5wYXlsb2FkXG4gIH1cblxuICAvLyBMb2FkIGhlYXRtYXAgZnJvbSBEQlxuICBpZiAoVVNFX0RCKSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHN0YXJ0VGltZSA9IHBlcmZvcm1hbmNlLm5vdygpXG4gICAgICBjb25zb2xlLmxvZyhgW1BvcHVsYXRpb25dIExvYWRpbmcgcG9wdWxhdGlvbiBncmlkIGZvciBoZWF0bWFwIHN1bW1hcnkuLi4gZm9yY2VSZWZyZXNoPSR7Zm9yY2VSZWZyZXNofWApXG4gICAgICBcbiAgICAgIC8vIExvYWQgYWxsIHBvcHVsYXRpb24gZ3JpZCBjZWxscyBhbmQgcmVjb21wdXRlIFdHUzg0IGZyb20gdGhlIHN0b3JlZCBFUFNHOjMwMzUgY29vcmRpbmF0ZXMuXG4gICAgICAvLyBUaGlzIGtlZXBzIGV4aXN0aW5nIHJvd3MgdmFsaWQgYWZ0ZXIgdHJhbnNmb3JtIGZpeGVzIHdpdGhvdXQgcmVxdWlyaW5nIGEgZnVsbCByZWltcG9ydC5cbiAgICAgIGNvbnN0IGdyaWRSb3dzID0gYXdhaXQgZGJRdWVyeSgnU0VMRUNUIHhfZXBzZzMwMzUsIHlfZXBzZzMwMzUsIHBvcHVsYXRpb25fY291bnQgRlJPTSBwb3B1bGF0aW9uX2dyaWQgV0hFUkUgcG9wdWxhdGlvbl9jb3VudCA+IDAnKVxuICAgICAgY29uc29sZS5sb2coYFtQb3B1bGF0aW9uXSBQb3B1bGF0aW9uIGdyaWQgcm93czogJHtncmlkUm93cy5sZW5ndGh9YClcblxuICAgICAgLy8gQ29udmVydCB0byBmb3JtYXQgY29tcGF0aWJsZSB3aXRoIGV4aXN0aW5nIGhlYXRtYXAgc3VtbWFyaXplclxuICAgICAgY29uc3QgcG9wdWxhdGlvblBvaW50cyA9IGdyaWRSb3dzLm1hcChyID0+ICh7XG4gICAgICAgIC4uLmxhZWEyd2dzODQoTnVtYmVyKHIueF9lcHNnMzAzNSksIE51bWJlcihyLnlfZXBzZzMwMzUpKSxcbiAgICAgICAgaXNUcmFpblN0YXRpb246IGZhbHNlLCAvLyBOb3QgYXBwbGljYWJsZSBmb3IgcG9wdWxhdGlvblxuICAgICAgICBjb3VudDogTnVtYmVyKHIucG9wdWxhdGlvbl9jb3VudCB8fCAwKVxuICAgICAgfSkpXG5cbiAgICAgIC8vIFVzZSBhIGN1c3RvbSBzdW1tYXJpemF0aW9uIHRoYXQgcmVzcGVjdHMgdGhlIHBvcHVsYXRpb24gZ3JpZCBjZWxsIGJvdW5kYXJpZXNcbiAgICAgIGNvbnN0IHN1bW1hcnkgPSBzdW1tYXJpemVQb3B1bGF0aW9uKHBvcHVsYXRpb25Qb2ludHMpXG4gICAgICBjb25zdCBkYlJlc3VsdCA9IHtcbiAgICAgICAgc3VtbWFyeVZlcnNpb246IFBPUFVMQVRJT05fU1VNTUFSWV9WRVJTSU9OLFxuICAgICAgICBzb3VyY2U6ICdwb3B1bGF0aW9uLWRhdGFiYXNlJyxcbiAgICAgICAgdXBkYXRlZEF0OiBuZXcgRGF0ZSgpLnRvSVNPU3RyaW5nKCksXG4gICAgICAgIGVycm9yOiAnJyxcbiAgICAgICAgc3VtbWFyeSxcbiAgICAgIH1cblxuICAgICAgY29uc29sZS5sb2coYFtQb3B1bGF0aW9uXSBIZWF0bWFwIHN1bW1hcnkgcmVhZHkgaW4gJHsocGVyZm9ybWFuY2Uubm93KCkgLSBzdGFydFRpbWUpLnRvRml4ZWQoMCl9bXM6IHRvdGFsUG9wdWxhdGlvbj0ke3N1bW1hcnkudG90YWxTdG9wc30sIHBlYWtEZW5zaXR5PSR7c3VtbWFyeS5wZWFrQ291bnR9LCBjbHVzdGVyQ291bnQ9JHtzdW1tYXJ5LmNsdXN0ZXJDb3VudH1gKVxuXG4gICAgICBwb3B1bGF0aW9uU3VtbWFyeUNhY2hlLnBheWxvYWQgPSBkYlJlc3VsdFxuICAgICAgcG9wdWxhdGlvblN1bW1hcnlDYWNoZS5leHBpcmVzQXQgPSBEYXRlLm5vdygpICsgQ0FDSEVfVFRMX01TXG4gICAgICBwb3B1bGF0aW9uU3VtbWFyeUNhY2hlLnZlcnNpb24gPSBQT1BVTEFUSU9OX1NVTU1BUllfVkVSU0lPTlxuICAgICAgcmV0dXJuIGRiUmVzdWx0XG4gICAgfSBjYXRjaCAoZXJyKSB7XG4gICAgICBjb25zb2xlLmVycm9yKCdbUG9wdWxhdGlvbl0gRmFpbGVkIHRvIGxvYWQgc3VtbWFyeSBmcm9tIERCOicsIGVycilcbiAgICB9XG4gIH1cblxuICAvLyBGYWxsYmFjazogZW1wdHkgcG9wdWxhdGlvbiBoZWF0bWFwXG4gIGNvbnN0IGZhbGxiYWNrUmVzdWx0ID0ge1xuICAgIHN1bW1hcnlWZXJzaW9uOiBQT1BVTEFUSU9OX1NVTU1BUllfVkVSU0lPTixcbiAgICBzb3VyY2U6ICdwb3B1bGF0aW9uLWZhbGxiYWNrJyxcbiAgICB1cGRhdGVkQXQ6IG5ldyBEYXRlKCkudG9JU09TdHJpbmcoKSxcbiAgICBlcnJvcjogJ1BvcHVsYXRpb24gZGF0YSBub3QgYXZhaWxhYmxlJyxcbiAgICBzdW1tYXJ5OiB7XG4gICAgICBwb2ludHM6IFtdLFxuICAgICAgcGVha0NvdW50OiAwLFxuICAgICAgdG90YWxTdG9wczogMCxcbiAgICAgIGNsdXN0ZXJDb3VudDogMCxcbiAgICB9LFxuICB9XG5cbiAgY29uc29sZS5sb2coJ1tQb3B1bGF0aW9uXSBIZWF0bWFwIHN1bW1hcnkgZmFsbGJhY2sgdXNlZCcpXG5cbiAgcG9wdWxhdGlvblN1bW1hcnlDYWNoZS5wYXlsb2FkID0gZmFsbGJhY2tSZXN1bHRcbiAgcG9wdWxhdGlvblN1bW1hcnlDYWNoZS5leHBpcmVzQXQgPSBEYXRlLm5vdygpICsgQ0FDSEVfVFRMX01TXG4gIHBvcHVsYXRpb25TdW1tYXJ5Q2FjaGUudmVyc2lvbiA9IFBPUFVMQVRJT05fU1VNTUFSWV9WRVJTSU9OXG5cbiAgcmV0dXJuIGZhbGxiYWNrUmVzdWx0XG59XG5cbi8vIEN1c3RvbSBwb3B1bGF0aW9uIHN1bW1hcml6ZXIgLSBzaW1pbGFyIHRvIHN1bW1hcml6ZVN0b3BzIGJ1dCBmb3IgcG9wdWxhdGlvbiBkZW5zaXR5XG5jb25zdCBzdW1tYXJpemVQb3B1bGF0aW9uID0gKHBvcHVsYXRpb25DZWxscykgPT4ge1xuICBjb25zdCBncmlkU291dGhXZXN0ID0gcHJvamVjdFRvV2ViTWVyY2F0b3IoR0VSTUFOWV9HUklEX0JPVU5EUy5taW5MYXQsIEdFUk1BTllfR1JJRF9CT1VORFMubWluTG9uKVxuICBjb25zdCBncmlkTm9ydGhFYXN0ID0gcHJvamVjdFRvV2ViTWVyY2F0b3IoR0VSTUFOWV9HUklEX0JPVU5EUy5tYXhMYXQsIEdFUk1BTllfR1JJRF9CT1VORFMubWF4TG9uKVxuXG4gIGNvbnN0IG1pblggPSBNYXRoLm1pbihncmlkU291dGhXZXN0LngsIGdyaWROb3J0aEVhc3QueClcbiAgY29uc3QgbWF4WCA9IE1hdGgubWF4KGdyaWRTb3V0aFdlc3QueCwgZ3JpZE5vcnRoRWFzdC54KVxuICBjb25zdCBtaW5ZID0gTWF0aC5taW4oZ3JpZFNvdXRoV2VzdC55LCBncmlkTm9ydGhFYXN0LnkpXG4gIGNvbnN0IG1heFkgPSBNYXRoLm1heChncmlkU291dGhXZXN0LnksIGdyaWROb3J0aEVhc3QueSlcblxuICBjb25zdCBtaW5YSW5kZXggPSBNYXRoLmZsb29yKG1pblggLyBERU5TSVRZX0NFTExfU0laRV9NRVRFUlMpXG4gIGNvbnN0IG1heFhJbmRleCA9IE1hdGguZmxvb3IoKG1heFggLSAxZS05KSAvIERFTlNJVFlfQ0VMTF9TSVpFX01FVEVSUylcbiAgY29uc3QgbWluWUluZGV4ID0gTWF0aC5mbG9vcihtaW5ZIC8gREVOU0lUWV9DRUxMX1NJWkVfTUVURVJTKVxuICBjb25zdCBtYXhZSW5kZXggPSBNYXRoLmZsb29yKChtYXhZIC0gMWUtOSkgLyBERU5TSVRZX0NFTExfU0laRV9NRVRFUlMpXG5cbiAgY29uc3QgZGVuc2l0eUNvdW50cyA9IG5ldyBNYXAoKVxuXG4gIHBvcHVsYXRpb25DZWxscy5mb3JFYWNoKChjZWxsKSA9PiB7XG4gICAgaWYgKCFpc0luc2lkZUdlcm1hbnlCb3JkZXIoY2VsbC5sYXQsIGNlbGwubG5nKSkge1xuICAgICAgcmV0dXJuXG4gICAgfVxuXG4gICAgY29uc3QgcHJvamVjdGVkID0gcHJvamVjdFRvV2ViTWVyY2F0b3IoY2VsbC5sYXQsIGNlbGwubG5nKVxuICAgIGNvbnN0IHhJbmRleCA9IE1hdGguZmxvb3IocHJvamVjdGVkLnggLyBERU5TSVRZX0NFTExfU0laRV9NRVRFUlMpXG4gICAgY29uc3QgeUluZGV4ID0gTWF0aC5mbG9vcihwcm9qZWN0ZWQueSAvIERFTlNJVFlfQ0VMTF9TSVpFX01FVEVSUylcblxuICAgIGlmICh4SW5kZXggPCBtaW5YSW5kZXggfHwgeEluZGV4ID4gbWF4WEluZGV4IHx8IHlJbmRleCA8IG1pbllJbmRleCB8fCB5SW5kZXggPiBtYXhZSW5kZXgpIHtcbiAgICAgIHJldHVyblxuICAgIH1cblxuICAgIGNvbnN0IGtleSA9IGAke3hJbmRleH06JHt5SW5kZXh9YFxuICAgIGlmICghZGVuc2l0eUNvdW50cy5oYXMoa2V5KSkge1xuICAgICAgZGVuc2l0eUNvdW50cy5zZXQoa2V5LCB7IGNvdW50OiAwIH0pXG4gICAgfVxuXG4gICAgY29uc3QgY291bnRzID0gZGVuc2l0eUNvdW50cy5nZXQoa2V5KVxuICAgIGNvdW50cy5jb3VudCArPSBjZWxsLmNvdW50IC8vIFN1bSBwb3B1bGF0aW9uIGluIHRoaXMgZGVuc2l0eSBjZWxsXG4gIH0pXG5cbiAgY29uc3QgcG9pbnRzID0gW11cblxuICBmb3IgKGxldCB5SW5kZXggPSBtaW5ZSW5kZXg7IHlJbmRleCA8PSBtYXhZSW5kZXg7IHlJbmRleCArPSAxKSB7XG4gICAgZm9yIChsZXQgeEluZGV4ID0gbWluWEluZGV4OyB4SW5kZXggPD0gbWF4WEluZGV4OyB4SW5kZXggKz0gMSkge1xuICAgICAgY29uc3Qga2V5ID0gYCR7eEluZGV4fToke3lJbmRleH1gXG4gICAgICBjb25zdCBjb3VudHMgPSBkZW5zaXR5Q291bnRzLmdldChrZXkpIHx8IHsgY291bnQ6IDAgfVxuXG4gICAgICBjb25zdCB4MCA9IHhJbmRleCAqIERFTlNJVFlfQ0VMTF9TSVpFX01FVEVSU1xuICAgICAgY29uc3QgeDEgPSAoeEluZGV4ICsgMSkgKiBERU5TSVRZX0NFTExfU0laRV9NRVRFUlNcbiAgICAgIGNvbnN0IHkwID0geUluZGV4ICogREVOU0lUWV9DRUxMX1NJWkVfTUVURVJTXG4gICAgICBjb25zdCB5MSA9ICh5SW5kZXggKyAxKSAqIERFTlNJVFlfQ0VMTF9TSVpFX01FVEVSU1xuXG4gICAgICBjb25zdCBjZW50ZXIgPSB1bnByb2plY3RGcm9tV2ViTWVyY2F0b3IoXG4gICAgICAgICh4MCArIHgxKSAvIDIsXG4gICAgICAgICh5MCArIHkxKSAvIDIsXG4gICAgICApXG5cbiAgICAgIGlmICghaXNJbnNpZGVHZXJtYW55Qm9yZGVyKGNlbnRlci5sYXQsIGNlbnRlci5sbmcpKSB7XG4gICAgICAgIGNvbnRpbnVlXG4gICAgICB9XG5cbiAgICAgIGNvbnN0IG5vcnRoV2VzdCA9IHVucHJvamVjdEZyb21XZWJNZXJjYXRvcih4MCwgeTEpXG4gICAgICBjb25zdCBzb3V0aEVhc3QgPSB1bnByb2plY3RGcm9tV2ViTWVyY2F0b3IoeDEsIHkwKVxuXG4gICAgICBwb2ludHMucHVzaCh7XG4gICAgICAgIGxhdDogY2VudGVyLmxhdCxcbiAgICAgICAgbG5nOiBjZW50ZXIubG5nLFxuICAgICAgICBjb3VudDogY291bnRzLmNvdW50LFxuICAgICAgICBidXNDb3VudDogMCwgLy8gTm90IGFwcGxpY2FibGVcbiAgICAgICAgdHJhaW5Db3VudDogMCwgLy8gTm90IGFwcGxpY2FibGVcbiAgICAgICAgbm9ydGhXZXN0TGF0OiBub3J0aFdlc3QubGF0LFxuICAgICAgICBub3J0aFdlc3RMbmc6IG5vcnRoV2VzdC5sbmcsXG4gICAgICAgIHNvdXRoRWFzdExhdDogc291dGhFYXN0LmxhdCxcbiAgICAgICAgc291dGhFYXN0TG5nOiBzb3V0aEVhc3QubG5nLFxuICAgICAgfSlcbiAgICB9XG4gIH1cblxuICBjb25zdCBwZWFrQ291bnQgPSBwb2ludHMucmVkdWNlKChwZWFrLCBwb2ludCkgPT4gTWF0aC5tYXgocGVhaywgcG9pbnQuY291bnQpLCAwKVxuICBjb25zdCB0b3RhbFBvcHVsYXRpb24gPSBBcnJheS5mcm9tKGRlbnNpdHlDb3VudHMudmFsdWVzKCkpLnJlZHVjZSgoc3VtLCB2YWx1ZSkgPT4gc3VtICsgdmFsdWUuY291bnQsIDApXG5cbiAgcmV0dXJuIHtcbiAgICBwb2ludHMsXG4gICAgcGVha0NvdW50LFxuICAgIHRvdGFsU3RvcHM6IHRvdGFsUG9wdWxhdGlvbixcbiAgICBjbHVzdGVyQ291bnQ6IHBvaW50cy5sZW5ndGgsXG4gIH1cbn1cblxuY29uc3QgY3JlYXRlQnVzU3RvcHNBcGlNaWRkbGV3YXJlID0gKCkgPT4gYXN5bmMgKHJlcSwgcmVzLCBuZXh0KSA9PiB7XG4gIGlmICghcmVxLnVybD8uc3RhcnRzV2l0aCgnL2FwaS9idXMtc3RvcHMnKSkge1xuICAgIG5leHQoKVxuICAgIHJldHVyblxuICB9XG5cbiAgaWYgKHJlcS5tZXRob2QgIT09ICdHRVQnKSB7XG4gICAgcmVzLnN0YXR1c0NvZGUgPSA0MDVcbiAgICByZXMuc2V0SGVhZGVyKCdDb250ZW50LVR5cGUnLCAnYXBwbGljYXRpb24vanNvbicpXG4gICAgcmVzLmVuZChKU09OLnN0cmluZ2lmeSh7IGVycm9yOiAnTWV0aG9kIG5vdCBhbGxvd2VkJyB9KSlcbiAgICByZXR1cm5cbiAgfVxuXG4gIGNvbnN0IHVybCA9IG5ldyBVUkwocmVxLnVybCwgJ2h0dHA6Ly9sb2NhbGhvc3QnKVxuXG4gIGlmICh1cmwucGF0aG5hbWUgPT09ICcvYXBpL2J1cy1zdG9wcy9wb2ludHMnKSB7XG4gICAgY29uc3Qgc3RhcnRUaW1lID0gcGVyZm9ybWFuY2Uubm93KClcbiAgICBjb25zb2xlLmxvZygnW0FQSV0gL2FwaS9idXMtc3RvcHMvcG9pbnRzIHJlcXVlc3QgcmVjZWl2ZWQnKVxuICAgIFxuICAgIHRyeSB7XG4gICAgICBjb25zdCBzb3V0aCA9IE51bWJlcih1cmwuc2VhcmNoUGFyYW1zLmdldCgnc291dGgnKSlcbiAgICAgIGNvbnN0IHdlc3QgPSBOdW1iZXIodXJsLnNlYXJjaFBhcmFtcy5nZXQoJ3dlc3QnKSlcbiAgICAgIGNvbnN0IG5vcnRoID0gTnVtYmVyKHVybC5zZWFyY2hQYXJhbXMuZ2V0KCdub3J0aCcpKVxuICAgICAgY29uc3QgZWFzdCA9IE51bWJlcih1cmwuc2VhcmNoUGFyYW1zLmdldCgnZWFzdCcpKVxuICAgICAgY29uc3QgbWF4UG9pbnRzUGFyYW0gPSB1cmwuc2VhcmNoUGFyYW1zLmdldCgnbWF4UG9pbnRzJylcbiAgICAgIGNvbnN0IG1heFBvaW50c1JhdyA9IG1heFBvaW50c1BhcmFtID09PSBudWxsID8gTUFYX1NUT1BfUE9JTlRTX1JFU1BPTlNFIDogTnVtYmVyKG1heFBvaW50c1BhcmFtKVxuICAgICAgY29uc3QgbWF4UG9pbnRzID0gTnVtYmVyLmlzRmluaXRlKG1heFBvaW50c1JhdylcbiAgICAgICAgPyBNYXRoLm1heCgwLCBNYXRoLmZsb29yKG1heFBvaW50c1JhdykpXG4gICAgICAgIDogTUFYX1NUT1BfUE9JTlRTX1JFU1BPTlNFXG5cbiAgICAgIGNvbnNvbGUubG9nKGBbQVBJXSBRdWVyeSBwYXJhbXMgLSBib3VuZHM6IFske3NvdXRofSwgJHt3ZXN0fSwgJHtub3J0aH0sICR7ZWFzdH1dLCBtYXhQb2ludHM6ICR7bWF4UG9pbnRzfWApXG5cbiAgICAgIGlmIChcbiAgICAgICAgIU51bWJlci5pc0Zpbml0ZShzb3V0aClcbiAgICAgICAgfHwgIU51bWJlci5pc0Zpbml0ZSh3ZXN0KVxuICAgICAgICB8fCAhTnVtYmVyLmlzRmluaXRlKG5vcnRoKVxuICAgICAgICB8fCAhTnVtYmVyLmlzRmluaXRlKGVhc3QpXG4gICAgICAgIHx8IHNvdXRoID49IG5vcnRoXG4gICAgICAgIHx8IHdlc3QgPj0gZWFzdFxuICAgICAgKSB7XG4gICAgICAgIGNvbnNvbGUud2FybignW0FQSV0gSW52YWxpZCBib3VuZHMgcGFyYW1ldGVycycpXG4gICAgICAgIHJlcy5zdGF0dXNDb2RlID0gNDAwXG4gICAgICAgIHJlcy5zZXRIZWFkZXIoJ0NvbnRlbnQtVHlwZScsICdhcHBsaWNhdGlvbi9qc29uJylcbiAgICAgICAgcmVzLmVuZChKU09OLnN0cmluZ2lmeSh7IGVycm9yOiAnSW52YWxpZCBib3VuZHMgZm9yIHN0b3AgcG9pbnRzIHF1ZXJ5LicgfSkpXG4gICAgICAgIHJldHVyblxuICAgICAgfVxuXG4gICAgICBjb25zb2xlLmxvZygnW0FQSV0gU3RhcnRpbmcgZ2V0U3RvcFBvaW50c0luQm91bmRzLi4uJylcbiAgICAgIGNvbnN0IGluZGV4U3RhcnRUaW1lID0gcGVyZm9ybWFuY2Uubm93KClcbiAgICAgIGNvbnN0IHBheWxvYWQgPSBhd2FpdCBnZXRTdG9wUG9pbnRzSW5Cb3VuZHMoe1xuICAgICAgICBzb3V0aCxcbiAgICAgICAgd2VzdCxcbiAgICAgICAgbm9ydGgsXG4gICAgICAgIGVhc3QsXG4gICAgICAgIG1heFBvaW50cyxcbiAgICAgIH0pXG4gICAgICBjb25zdCBpbmRleFRpbWUgPSBwZXJmb3JtYW5jZS5ub3coKSAtIGluZGV4U3RhcnRUaW1lXG4gICAgICBjb25zb2xlLmxvZyhgW0FQSV0gZ2V0U3RvcFBvaW50c0luQm91bmRzIGNvbXBsZXRlZCBpbiAke2luZGV4VGltZS50b0ZpeGVkKDApfW1zLCBmb3VuZCAke3BheWxvYWQucG9pbnRzLmxlbmd0aH0vJHtwYXlsb2FkLnRvdGFsSW5WaWV3fSBwb2ludHNgKVxuXG4gICAgICByZXMuc3RhdHVzQ29kZSA9IDIwMFxuICAgICAgcmVzLnNldEhlYWRlcignQ29udGVudC1UeXBlJywgJ2FwcGxpY2F0aW9uL2pzb24nKVxuICAgICAgcmVzLmVuZChKU09OLnN0cmluZ2lmeShwYXlsb2FkKSlcbiAgICAgIFxuICAgICAgY29uc3QgdG90YWxUaW1lID0gcGVyZm9ybWFuY2Uubm93KCkgLSBzdGFydFRpbWVcbiAgICAgIGNvbnNvbGUubG9nKGBbQVBJXSBSZXF1ZXN0IGNvbXBsZXRlZCBpbiAke3RvdGFsVGltZS50b0ZpeGVkKDApfW1zYClcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgY29uc29sZS5lcnJvcignW0FQSV0gRXJyb3IgaW4gL2FwaS9idXMtc3RvcHMvcG9pbnRzOicsIGVycm9yKVxuICAgICAgcmVzLnN0YXR1c0NvZGUgPSA1MDBcbiAgICAgIHJlcy5zZXRIZWFkZXIoJ0NvbnRlbnQtVHlwZScsICdhcHBsaWNhdGlvbi9qc29uJylcbiAgICAgIHJlcy5lbmQoSlNPTi5zdHJpbmdpZnkoeyBlcnJvcjogJ0ludGVybmFsIHNlcnZlciBlcnJvcicgfSkpXG4gICAgfVxuICAgIHJldHVyblxuICB9XG5cbiAgaWYgKHVybC5wYXRobmFtZSA9PT0gJy9hcGkvYnVzLXN0b3BzL3JvdXRlLWdlb21ldHJ5Jykge1xuICAgIGNvbnN0IHJvdXRlSWQgPSBTdHJpbmcodXJsLnNlYXJjaFBhcmFtcy5nZXQoJ3JvdXRlSWQnKSB8fCAnJykudHJpbSgpXG4gICAgY29uc3Qgc3RvcElkcyA9IHVybC5zZWFyY2hQYXJhbXMuZ2V0QWxsKCdzdG9wSWQnKS5tYXAoKHZhbHVlKSA9PiBTdHJpbmcodmFsdWUgfHwgJycpLnRyaW0oKSkuZmlsdGVyKEJvb2xlYW4pXG4gICAgY29uc3Qgc3RhcnRUaW1lID0gcGVyZm9ybWFuY2Uubm93KClcblxuICAgIGNvbnNvbGUubG9nKGBbQVBJXSAvYXBpL2J1cy1zdG9wcy9yb3V0ZS1nZW9tZXRyeSByZXF1ZXN0OiByb3V0ZUlkPSR7cm91dGVJZH0sIHN0b3BJZHM9WyR7c3RvcElkcy5qb2luKCcsJyl9XWApXG5cbiAgICBpZiAoIXJvdXRlSWQpIHtcbiAgICAgIGNvbnNvbGUud2FybignW0FQSV0gTWlzc2luZyByb3V0ZUlkIHBhcmFtZXRlcicpXG4gICAgICByZXMuc3RhdHVzQ29kZSA9IDQwMFxuICAgICAgcmVzLnNldEhlYWRlcignQ29udGVudC1UeXBlJywgJ2FwcGxpY2F0aW9uL2pzb24nKVxuICAgICAgcmVzLmVuZChKU09OLnN0cmluZ2lmeSh7IGVycm9yOiAncm91dGVJZCBpcyByZXF1aXJlZC4nIH0pKVxuICAgICAgcmV0dXJuXG4gICAgfVxuXG4gICAgdHJ5IHtcbiAgICAgIGNvbnNvbGUubG9nKCdbQVBJXSBDYWxsaW5nIGdldFJvdXRlR2VvbWV0cnkuLi4nKVxuICAgICAgY29uc3QgcGF5bG9hZCA9IGF3YWl0IGdldFJvdXRlR2VvbWV0cnkocm91dGVJZCwge1xuICAgICAgICBwcmVmZXJyZWRTdG9wSWRzOiBzdG9wSWRzLFxuICAgICAgfSlcbiAgICAgIGNvbnN0IGR1cmF0aW9uID0gcGVyZm9ybWFuY2Uubm93KCkgLSBzdGFydFRpbWVcbiAgICAgIGNvbnNvbGUubG9nKGBbQVBJXSBnZXRSb3V0ZUdlb21ldHJ5IGNvbXBsZXRlZCBpbiAke2R1cmF0aW9uLnRvRml4ZWQoMCl9bXMsIHNvdXJjZTogJHtwYXlsb2FkLnNvdXJjZX1gKVxuICAgICAgXG4gICAgICByZXMuc3RhdHVzQ29kZSA9IDIwMFxuICAgICAgcmVzLnNldEhlYWRlcignQ29udGVudC1UeXBlJywgJ2FwcGxpY2F0aW9uL2pzb24nKVxuICAgICAgcmVzLmVuZChKU09OLnN0cmluZ2lmeShwYXlsb2FkKSlcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgY29uc3QgZHVyYXRpb24gPSBwZXJmb3JtYW5jZS5ub3coKSAtIHN0YXJ0VGltZVxuICAgICAgY29uc29sZS5lcnJvcihgW0FQSV0gRXJyb3IgaW4gZ2V0Um91dGVHZW9tZXRyeSAoJHtkdXJhdGlvbi50b0ZpeGVkKDApfW1zKTpgLCBlcnJvcilcbiAgICAgIHJlcy5zdGF0dXNDb2RlID0gNDA0XG4gICAgICByZXMuc2V0SGVhZGVyKCdDb250ZW50LVR5cGUnLCAnYXBwbGljYXRpb24vanNvbicpXG4gICAgICByZXMuZW5kKEpTT04uc3RyaW5naWZ5KHtcbiAgICAgICAgZXJyb3I6IGVycm9yIGluc3RhbmNlb2YgRXJyb3IgPyBlcnJvci5tZXNzYWdlIDogJ1JvdXRlIGdlb21ldHJ5IG5vdCBhdmFpbGFibGUuJyxcbiAgICAgIH0pKVxuICAgIH1cbiAgICByZXR1cm5cbiAgfVxuXG4gIGNvbnN0IGZvcmNlUmVmcmVzaCA9IHVybC5zZWFyY2hQYXJhbXMuZ2V0KCdyZWZyZXNoJykgPT09ICcxJ1xuXG4gIGNvbnN0IHBheWxvYWQgPSBhd2FpdCBnZXRCdXNTdG9wU3VtbWFyeShmb3JjZVJlZnJlc2gpXG5cbiAgY29uc29sZS5sb2coYFtBUEldIC9hcGkvYnVzLXN0b3BzIHJlc3BvbnNlIHNvdXJjZT0ke3BheWxvYWQuc291cmNlfSwgdG90YWxTdG9wcz0ke3BheWxvYWQuc3VtbWFyeT8udG90YWxTdG9wcyB8fCAwfSwgcGVha0NvdW50PSR7cGF5bG9hZC5zdW1tYXJ5Py5wZWFrQ291bnQgfHwgMH0sIGNsdXN0ZXJDb3VudD0ke3BheWxvYWQuc3VtbWFyeT8uY2x1c3RlckNvdW50IHx8IDB9YClcblxuICByZXMuc3RhdHVzQ29kZSA9IDIwMFxuICByZXMuc2V0SGVhZGVyKCdDb250ZW50LVR5cGUnLCAnYXBwbGljYXRpb24vanNvbicpXG4gIHJlcy5lbmQoSlNPTi5zdHJpbmdpZnkocGF5bG9hZCkpXG59XG5cbi8vIFBvcHVsYXRpb24gaGVhdG1hcCBtaWRkbGV3YXJlXG5jb25zdCBjcmVhdGVQb3B1bGF0aW9uSGVhdG1hcE1pZGRsZXdhcmUgPSAoKSA9PiBhc3luYyAocmVxLCByZXMsIG5leHQpID0+IHtcbiAgaWYgKCFyZXEudXJsPy5zdGFydHNXaXRoKCcvYXBpL3BvcHVsYXRpb24taGVhdG1hcCcpKSB7XG4gICAgbmV4dCgpXG4gICAgcmV0dXJuXG4gIH1cblxuICBpZiAocmVxLm1ldGhvZCAhPT0gJ0dFVCcpIHtcbiAgICByZXMuc3RhdHVzQ29kZSA9IDQwNVxuICAgIHJlcy5zZXRIZWFkZXIoJ0NvbnRlbnQtVHlwZScsICdhcHBsaWNhdGlvbi9qc29uJylcbiAgICByZXMuZW5kKEpTT04uc3RyaW5naWZ5KHsgZXJyb3I6ICdNZXRob2Qgbm90IGFsbG93ZWQnIH0pKVxuICAgIHJldHVyblxuICB9XG5cbiAgY29uc3QgdXJsID0gbmV3IFVSTChyZXEudXJsLCAnaHR0cDovL2xvY2FsaG9zdCcpXG4gIGNvbnN0IGZvcmNlUmVmcmVzaCA9IHVybC5zZWFyY2hQYXJhbXMuZ2V0KCdyZWZyZXNoJykgPT09ICcxJ1xuXG4gIHRyeSB7XG4gICAgY29uc3QgcGF5bG9hZCA9IGF3YWl0IGdldFBvcHVsYXRpb25TdW1tYXJ5KGZvcmNlUmVmcmVzaClcblxuICAgIGNvbnNvbGUubG9nKGBbQVBJXSAvYXBpL3BvcHVsYXRpb24taGVhdG1hcCByZXNwb25zZSBzb3VyY2U9JHtwYXlsb2FkLnNvdXJjZX0sIHRvdGFsUG9wdWxhdGlvbj0ke3BheWxvYWQuc3VtbWFyeT8udG90YWxTdG9wcyB8fCAwfSwgcGVha0RlbnNpdHk9JHtwYXlsb2FkLnN1bW1hcnk/LnBlYWtDb3VudCB8fCAwfSwgY2x1c3RlckNvdW50PSR7cGF5bG9hZC5zdW1tYXJ5Py5jbHVzdGVyQ291bnQgfHwgMH1gKVxuXG4gICAgcmVzLnN0YXR1c0NvZGUgPSAyMDBcbiAgICByZXMuc2V0SGVhZGVyKCdDb250ZW50LVR5cGUnLCAnYXBwbGljYXRpb24vanNvbicpXG4gICAgcmVzLmVuZChKU09OLnN0cmluZ2lmeShwYXlsb2FkKSlcbiAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICBjb25zb2xlLmVycm9yKCdbQVBJXSAvYXBpL3BvcHVsYXRpb24taGVhdG1hcCBlcnJvcjonLCBlcnJvcilcbiAgICByZXMuc3RhdHVzQ29kZSA9IDUwMFxuICAgIHJlcy5zZXRIZWFkZXIoJ0NvbnRlbnQtVHlwZScsICdhcHBsaWNhdGlvbi9qc29uJylcbiAgICByZXMuZW5kKEpTT04uc3RyaW5naWZ5KHtcbiAgICAgIGVycm9yOiBlcnJvciBpbnN0YW5jZW9mIEVycm9yID8gZXJyb3IubWVzc2FnZSA6ICdGYWlsZWQgdG8gbG9hZCBwb3B1bGF0aW9uIGhlYXRtYXAnLFxuICAgIH0pKVxuICB9XG59XG5cbmNvbnN0IGJ1c1N0b3BzQXBpUGx1Z2luID0gKCkgPT4gKHtcbiAgbmFtZTogJ2J1cy1zdG9wcy1hcGknLFxuICBjb25maWd1cmVTZXJ2ZXIoc2VydmVyKSB7XG4gICAgc2VydmVyLm1pZGRsZXdhcmVzLnVzZShjcmVhdGVCdXNTdG9wc0FwaU1pZGRsZXdhcmUoKSlcbiAgICBzZXJ2ZXIubWlkZGxld2FyZXMudXNlKGNyZWF0ZVBvcHVsYXRpb25IZWF0bWFwTWlkZGxld2FyZSgpKVxuICAgIC8vIFdhcm0gdXAgaGVhdnkgaW5kaWNlcyBpbiBiYWNrZ3JvdW5kIHRvIGF2b2lkIHNsb3cgZmlyc3QgcmVxdWVzdC9yb3V0ZSBjbGljay5cbiAgICBzZXRUaW1lb3V0KGFzeW5jICgpID0+IHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGF3YWl0IGVuc3VyZURiSW5kZXhlcygpXG4gICAgICAgIGF3YWl0IGluaXRpYWxpemVQb3B1bGF0aW9uRGF0YSgpXG4gICAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgICAgY29uc29sZS53YXJuKCdbQnVzU3RvcHNBUEldIEZhaWxlZCB0byBlbnN1cmUgREIgaW5kZXhlcyBvciBpbml0aWFsaXplIHBvcHVsYXRpb24gZGF0YTonLCBlcnIpXG4gICAgICB9XG5cbiAgICAgIC8vIERvbid0IHByZWxvYWQgYWxsIG1ldHJpY3MgLSBsb2FkIG9uLWRlbWFuZCBwZXIgcXVlcnkgdG8gYXZvaWQgT09NXG4gICAgICBjb25zb2xlLmxvZygnW0J1c1N0b3BzQVBJXSBSZWFkeSAobWV0cmljcyBsb2FkZWQgb24tZGVtYW5kKScpXG5cbiAgICAgIC8vIFRPRE86IGJ1aWxkU3RvcFBvaW50SW5kZXggY2F1c2VzIE9PTSB3aXRoIDQzNGsrIHN0b3BzLiBFbmFibGUgb24tZGVtYW5kIGxvYWRpbmcgaW5zdGVhZC5cbiAgICAgIC8vIGVuc3VyZVN0b3BQb2ludEluZGV4KCkuY2F0Y2goKGVycikgPT4ge1xuICAgICAgLy8gICBjb25zb2xlLndhcm4oJ1tCdXNTdG9wc0FQSV0gRmFpbGVkIHRvIHdhcm0gdXAgc3RvcCBwb2ludCBpbmRleDonLCBlcnIpXG4gICAgICAvLyB9KVxuXG4gICAgICAvLyBUT0RPOiBsb2FkR3Rmc1JvdXRlU2VhcmNoSW5kZXggYWxzbyBjYXVzZXMgT09NIC0gbG9hZCBvbi1kZW1hbmQgaW5zdGVhZFxuICAgICAgLy8gbG9hZEd0ZnNSb3V0ZVNlYXJjaEluZGV4KCkuY2F0Y2goKGVycikgPT4ge1xuICAgICAgLy8gICBjb25zb2xlLndhcm4oJ1tCdXNTdG9wc0FQSV0gRmFpbGVkIHRvIHdhcm0gdXAgcm91dGUgc2VhcmNoIGluZGV4OicsIGVycilcbiAgICAgIC8vIH0pXG4gICAgfSwgMTAwMClcbiAgfSxcbiAgY29uZmlndXJlUHJldmlld1NlcnZlcihzZXJ2ZXIpIHtcbiAgICBzZXJ2ZXIubWlkZGxld2FyZXMudXNlKGNyZWF0ZUJ1c1N0b3BzQXBpTWlkZGxld2FyZSgpKVxuICAgIHNlcnZlci5taWRkbGV3YXJlcy51c2UoY3JlYXRlUG9wdWxhdGlvbkhlYXRtYXBNaWRkbGV3YXJlKCkpXG4gICAgLy8gRG9uJ3Qgd2FybSB1cCBpbmRpY2VzIC0gbG9hZCBvbi1kZW1hbmQgdG8gYXZvaWQgT09NXG4gICAgLy8gc2V0VGltZW91dCgoKSA9PiB7XG4gICAgLy8gICBlbnN1cmVTdG9wUG9pbnRJbmRleCgpLmNhdGNoKChlcnIpID0+IHtcbiAgICAvLyAgICAgY29uc29sZS53YXJuKCdbQnVzU3RvcHNBUEldIEZhaWxlZCB0byB3YXJtIHVwIHN0b3AgcG9pbnQgaW5kZXg6JywgZXJyKVxuICAgIC8vICAgfSlcblxuICAgIC8vICAgbG9hZEd0ZnNSb3V0ZVNlYXJjaEluZGV4KCkuY2F0Y2goKGVycikgPT4ge1xuICAgIC8vICAgICBjb25zb2xlLndhcm4oJ1tCdXNTdG9wc0FQSV0gRmFpbGVkIHRvIHdhcm0gdXAgcm91dGUgc2VhcmNoIGluZGV4OicsIGVycilcbiAgICAvLyAgIH0pXG4gICAgLy8gfSwgMTAwMClcbiAgfVxufSlcblxuZXhwb3J0IGRlZmF1bHQgZGVmaW5lQ29uZmlnKHtcbiAgcGx1Z2luczogW1xuICAgIHJlYWN0KCksXG4gICAgdGFpbHdpbmRjc3MoKSxcbiAgICBidXNTdG9wc0FwaVBsdWdpbigpLFxuICBdLFxufSkiLCAiY29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2Rpcm5hbWUgPSBcIkM6XFxcXERva3VtZW50ZVxcXFxESEJXXFxcXFNlbWVzdGVyXzZcXFxcRGF0YV9TY2llbmNlXFxcXEJ1c1N0b3BUcmFja2VyXFxcXHNyY1xcXFxkYXRhXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ZpbGVuYW1lID0gXCJDOlxcXFxEb2t1bWVudGVcXFxcREhCV1xcXFxTZW1lc3Rlcl82XFxcXERhdGFfU2NpZW5jZVxcXFxCdXNTdG9wVHJhY2tlclxcXFxzcmNcXFxcZGF0YVxcXFxldXJvcGVCdXNTdG9wcy5qc1wiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9pbXBvcnRfbWV0YV91cmwgPSBcImZpbGU6Ly8vQzovRG9rdW1lbnRlL0RIQlcvU2VtZXN0ZXJfNi9EYXRhX1NjaWVuY2UvQnVzU3RvcFRyYWNrZXIvc3JjL2RhdGEvZXVyb3BlQnVzU3RvcHMuanNcIjtleHBvcnQgY29uc3QgZXVyb3BlQnVzU3RvcHMgPSBbXHJcbiAge1xyXG4gICAgaWQ6IFwiREUtQkVSLVpPQi0wMDFcIixcclxuICAgIG5hbWU6IFwiQmVybGluIFplbnRyYWxlciBPbW5pYnVzYmFobmhvZlwiLFxyXG4gICAgY2l0eTogXCJCZXJsaW5cIixcclxuICAgIGNvdW50cnk6IFwiR2VybWFueVwiLFxyXG4gICAgbGF0OiA1Mi41MDk2LFxyXG4gICAgbG5nOiAxMy4yODEyLFxyXG4gICAgdHlwZTogXCJJTlRFUkNJVFlcIixcclxuICAgIG9wZXJhdG9yOiBcIkJWR1wiLFxyXG4gICAgbGluZXM6IFtcIk00OVwiLCBcIlgzNFwiLCBcIkEwNVwiXSxcclxuICAgIGFjY2Vzc2liaWxpdHk6IFwid2hlZWxjaGFpclwiXHJcbiAgfSxcclxuICB7XHJcbiAgICBpZDogXCJERS1IQU0tSEJGLTAwMVwiLFxyXG4gICAgbmFtZTogXCJIYW1idXJnIEhhdXB0YmFobmhvZi9aT0JcIixcclxuICAgIGNpdHk6IFwiSGFtYnVyZ1wiLFxyXG4gICAgY291bnRyeTogXCJHZXJtYW55XCIsXHJcbiAgICBsYXQ6IDUzLjU1MjYsXHJcbiAgICBsbmc6IDEwLjAwNjcsXHJcbiAgICB0eXBlOiBcIklOVEVSQ0lUWVwiLFxyXG4gICAgb3BlcmF0b3I6IFwiSFZWXCIsXHJcbiAgICBsaW5lczogW1wiNlwiLCBcIjE3XCIsIFwiMTIwXCJdLFxyXG4gICAgYWNjZXNzaWJpbGl0eTogXCJ3aGVlbGNoYWlyXCJcclxuICB9LFxyXG4gIHtcclxuICAgIGlkOiBcIkZSLVBBUi1CRVItMDAxXCIsXHJcbiAgICBuYW1lOiBcIlBhcmlzIEJlcmN5IFNlaW5lXCIsXHJcbiAgICBjaXR5OiBcIlBhcmlzXCIsXHJcbiAgICBjb3VudHJ5OiBcIkZyYW5jZVwiLFxyXG4gICAgbGF0OiA0OC44Mzg5LFxyXG4gICAgbG5nOiAyLjM4MjMsXHJcbiAgICB0eXBlOiBcIklOVEVSQ0lUWVwiLFxyXG4gICAgb3BlcmF0b3I6IFwiUkFUUFwiLFxyXG4gICAgbGluZXM6IFtcIjI0XCIsIFwiODdcIiwgXCJOMzJcIl0sXHJcbiAgICBhY2Nlc3NpYmlsaXR5OiBcIndoZWVsY2hhaXJcIlxyXG4gIH0sXHJcbiAge1xyXG4gICAgaWQ6IFwiRlItTFlPLVBFUi0wMDFcIixcclxuICAgIG5hbWU6IFwiTHlvbiBQZXJyYWNoZSBCdXMgU3RhdGlvblwiLFxyXG4gICAgY2l0eTogXCJMeW9uXCIsXHJcbiAgICBjb3VudHJ5OiBcIkZyYW5jZVwiLFxyXG4gICAgbGF0OiA0NS43NDg1LFxyXG4gICAgbG5nOiA0LjgyNTYsXHJcbiAgICB0eXBlOiBcIklOVEVSQ0lUWVwiLFxyXG4gICAgb3BlcmF0b3I6IFwiVENMXCIsXHJcbiAgICBsaW5lczogW1wiQzIxXCIsIFwiUzFcIiwgXCIzMVwiXSxcclxuICAgIGFjY2Vzc2liaWxpdHk6IFwid2hlZWxjaGFpclwiXHJcbiAgfSxcclxuICB7XHJcbiAgICBpZDogXCJOTC1BTVMtU0xPLTAwMVwiLFxyXG4gICAgbmFtZTogXCJBbXN0ZXJkYW0gU2xvdGVyZGlqa1wiLFxyXG4gICAgY2l0eTogXCJBbXN0ZXJkYW1cIixcclxuICAgIGNvdW50cnk6IFwiTmV0aGVybGFuZHNcIixcclxuICAgIGxhdDogNTIuMzg5MSxcclxuICAgIGxuZzogNC44MzgzLFxyXG4gICAgdHlwZTogXCJVUkJBTlwiLFxyXG4gICAgb3BlcmF0b3I6IFwiR1ZCXCIsXHJcbiAgICBsaW5lczogW1wiMTVcIiwgXCIyMlwiLCBcIjM2OVwiXSxcclxuICAgIGFjY2Vzc2liaWxpdHk6IFwid2hlZWxjaGFpclwiXHJcbiAgfSxcclxuICB7XHJcbiAgICBpZDogXCJCRS1CUlUtTk9PLTAwMVwiLFxyXG4gICAgbmFtZTogXCJCcnVzc2VscyBOb3J0aCBTdGF0aW9uXCIsXHJcbiAgICBjaXR5OiBcIkJydXNzZWxzXCIsXHJcbiAgICBjb3VudHJ5OiBcIkJlbGdpdW1cIixcclxuICAgIGxhdDogNTAuODYwNyxcclxuICAgIGxuZzogNC4zNjE3LFxyXG4gICAgdHlwZTogXCJVUkJBTlwiLFxyXG4gICAgb3BlcmF0b3I6IFwiU1RJQlwiLFxyXG4gICAgbGluZXM6IFtcIjE0XCIsIFwiNTdcIiwgXCI4OFwiXSxcclxuICAgIGFjY2Vzc2liaWxpdHk6IFwid2hlZWxjaGFpclwiXHJcbiAgfSxcclxuICB7XHJcbiAgICBpZDogXCJHQi1MT04tVklDLTAwMVwiLFxyXG4gICAgbmFtZTogXCJMb25kb24gVmljdG9yaWEgQ29hY2ggU3RhdGlvblwiLFxyXG4gICAgY2l0eTogXCJMb25kb25cIixcclxuICAgIGNvdW50cnk6IFwiVW5pdGVkIEtpbmdkb21cIixcclxuICAgIGxhdDogNTEuNDkzMixcclxuICAgIGxuZzogLTAuMTQ4MixcclxuICAgIHR5cGU6IFwiSU5URVJDSVRZXCIsXHJcbiAgICBvcGVyYXRvcjogXCJUZkxcIixcclxuICAgIGxpbmVzOiBbXCIxMVwiLCBcIjI0XCIsIFwiQzFcIl0sXHJcbiAgICBhY2Nlc3NpYmlsaXR5OiBcIndoZWVsY2hhaXJcIlxyXG4gIH0sXHJcbiAge1xyXG4gICAgaWQ6IFwiSUUtRFVCLUJVUy0wMDFcIixcclxuICAgIG5hbWU6IFwiRHVibGluIEJ1c2FyYXNcIixcclxuICAgIGNpdHk6IFwiRHVibGluXCIsXHJcbiAgICBjb3VudHJ5OiBcIklyZWxhbmRcIixcclxuICAgIGxhdDogNTMuMzUwNyxcclxuICAgIGxuZzogLTYuMjUxNyxcclxuICAgIHR5cGU6IFwiSU5URVJDSVRZXCIsXHJcbiAgICBvcGVyYXRvcjogXCJEdWJsaW4gQnVzXCIsXHJcbiAgICBsaW5lczogW1wiMVwiLCBcIjE2XCIsIFwiNDFcIl0sXHJcbiAgICBhY2Nlc3NpYmlsaXR5OiBcImxpbWl0ZWRcIlxyXG4gIH0sXHJcbiAge1xyXG4gICAgaWQ6IFwiRVMtTUFELUFWRS0wMDFcIixcclxuICAgIG5hbWU6IFwiTWFkcmlkIEF2ZW5pZGEgZGUgQW1lcmljYVwiLFxyXG4gICAgY2l0eTogXCJNYWRyaWRcIixcclxuICAgIGNvdW50cnk6IFwiU3BhaW5cIixcclxuICAgIGxhdDogNDAuNDM4NixcclxuICAgIGxuZzogLTMuNjc2NCxcclxuICAgIHR5cGU6IFwiVVJCQU5cIixcclxuICAgIG9wZXJhdG9yOiBcIkVNVCBNYWRyaWRcIixcclxuICAgIGxpbmVzOiBbXCIyMDBcIiwgXCIxMTRcIiwgXCIxMjJcIl0sXHJcbiAgICBhY2Nlc3NpYmlsaXR5OiBcIndoZWVsY2hhaXJcIlxyXG4gIH0sXHJcbiAge1xyXG4gICAgaWQ6IFwiRVMtQkNOLU5PUi0wMDFcIixcclxuICAgIG5hbWU6IFwiQmFyY2Vsb25hIE5vcmRcIixcclxuICAgIGNpdHk6IFwiQmFyY2Vsb25hXCIsXHJcbiAgICBjb3VudHJ5OiBcIlNwYWluXCIsXHJcbiAgICBsYXQ6IDQxLjM5MTUsXHJcbiAgICBsbmc6IDIuMTgwMixcclxuICAgIHR5cGU6IFwiSU5URVJDSVRZXCIsXHJcbiAgICBvcGVyYXRvcjogXCJUTUJcIixcclxuICAgIGxpbmVzOiBbXCI1NFwiLCBcIjZcIiwgXCJON1wiXSxcclxuICAgIGFjY2Vzc2liaWxpdHk6IFwid2hlZWxjaGFpclwiXHJcbiAgfSxcclxuICB7XHJcbiAgICBpZDogXCJQVC1MSVMtT1JJLTAwMVwiLFxyXG4gICAgbmFtZTogXCJMaXNib24gT3JpZW50ZSBCdXMgVGVybWluYWxcIixcclxuICAgIGNpdHk6IFwiTGlzYm9uXCIsXHJcbiAgICBjb3VudHJ5OiBcIlBvcnR1Z2FsXCIsXHJcbiAgICBsYXQ6IDM4Ljc2NzcsXHJcbiAgICBsbmc6IC05LjA5OTIsXHJcbiAgICB0eXBlOiBcIklOVEVSQ0lUWVwiLFxyXG4gICAgb3BlcmF0b3I6IFwiQ2FycmlzXCIsXHJcbiAgICBsaW5lczogW1wiNzA1XCIsIFwiNzA4XCIsIFwiNzQ0XCJdLFxyXG4gICAgYWNjZXNzaWJpbGl0eTogXCJ3aGVlbGNoYWlyXCJcclxuICB9LFxyXG4gIHtcclxuICAgIGlkOiBcIklULVJPTS1USUItMDAxXCIsXHJcbiAgICBuYW1lOiBcIlJvbWUgVGlidXJ0aW5hIEJ1cyBUZXJtaW5hbFwiLFxyXG4gICAgY2l0eTogXCJSb21lXCIsXHJcbiAgICBjb3VudHJ5OiBcIkl0YWx5XCIsXHJcbiAgICBsYXQ6IDQxLjkxMDYsXHJcbiAgICBsbmc6IDEyLjUzMDcsXHJcbiAgICB0eXBlOiBcIklOVEVSQ0lUWVwiLFxyXG4gICAgb3BlcmF0b3I6IFwiQVRBQ1wiLFxyXG4gICAgbGluZXM6IFtcIjYyXCIsIFwiNDkyXCIsIFwiNzFcIl0sXHJcbiAgICBhY2Nlc3NpYmlsaXR5OiBcIndoZWVsY2hhaXJcIlxyXG4gIH0sXHJcbiAge1xyXG4gICAgaWQ6IFwiSVQtTUlMLUxBTS0wMDFcIixcclxuICAgIG5hbWU6IFwiTWlsYW4gTGFtcHVnbmFub1wiLFxyXG4gICAgY2l0eTogXCJNaWxhblwiLFxyXG4gICAgY291bnRyeTogXCJJdGFseVwiLFxyXG4gICAgbGF0OiA0NS41MDUyLFxyXG4gICAgbG5nOiA5LjEzNDcsXHJcbiAgICB0eXBlOiBcIklOVEVSQ0lUWVwiLFxyXG4gICAgb3BlcmF0b3I6IFwiQVRNIE1pbGFub1wiLFxyXG4gICAgbGluZXM6IFtcIjY4XCIsIFwiOTBcIiwgXCI5MVwiXSxcclxuICAgIGFjY2Vzc2liaWxpdHk6IFwid2hlZWxjaGFpclwiXHJcbiAgfSxcclxuICB7XHJcbiAgICBpZDogXCJDSC1aUkgtQ0VOLTAwMVwiLFxyXG4gICAgbmFtZTogXCJadXJpY2ggQ2VudHJhbCBCdXMgU3RhdGlvblwiLFxyXG4gICAgY2l0eTogXCJadXJpY2hcIixcclxuICAgIGNvdW50cnk6IFwiU3dpdHplcmxhbmRcIixcclxuICAgIGxhdDogNDcuMzc4MixcclxuICAgIGxuZzogOC41NDAyLFxyXG4gICAgdHlwZTogXCJSRUdJT05BTFwiLFxyXG4gICAgb3BlcmF0b3I6IFwiVkJaXCIsXHJcbiAgICBsaW5lczogW1wiMzFcIiwgXCI0NlwiLCBcIk4xXCJdLFxyXG4gICAgYWNjZXNzaWJpbGl0eTogXCJ3aGVlbGNoYWlyXCJcclxuICB9LFxyXG4gIHtcclxuICAgIGlkOiBcIkFULVZJRS1FQVItMDAxXCIsXHJcbiAgICBuYW1lOiBcIlZpZW5uYSBFcmRiZXJnXCIsXHJcbiAgICBjaXR5OiBcIlZpZW5uYVwiLFxyXG4gICAgY291bnRyeTogXCJBdXN0cmlhXCIsXHJcbiAgICBsYXQ6IDQ4LjE4NjUsXHJcbiAgICBsbmc6IDE2LjQyMDQsXHJcbiAgICB0eXBlOiBcIklOVEVSQ0lUWVwiLFxyXG4gICAgb3BlcmF0b3I6IFwiV2llbmVyIExpbmllblwiLFxyXG4gICAgbGluZXM6IFtcIjc0QVwiLCBcIjc3QVwiLCBcIk43NVwiXSxcclxuICAgIGFjY2Vzc2liaWxpdHk6IFwid2hlZWxjaGFpclwiXHJcbiAgfSxcclxuICB7XHJcbiAgICBpZDogXCJDWi1QUkEtRkxPLTAwMVwiLFxyXG4gICAgbmFtZTogXCJQcmFndWUgRmxvcmVuY1wiLFxyXG4gICAgY2l0eTogXCJQcmFndWVcIixcclxuICAgIGNvdW50cnk6IFwiQ3plY2ggUmVwdWJsaWNcIixcclxuICAgIGxhdDogNTAuMDkwNyxcclxuICAgIGxuZzogMTQuNDM4LFxyXG4gICAgdHlwZTogXCJJTlRFUkNJVFlcIixcclxuICAgIG9wZXJhdG9yOiBcIlBJRFwiLFxyXG4gICAgbGluZXM6IFtcIjEzM1wiLCBcIjE3NVwiLCBcIjIwN1wiXSxcclxuICAgIGFjY2Vzc2liaWxpdHk6IFwid2hlZWxjaGFpclwiXHJcbiAgfSxcclxuICB7XHJcbiAgICBpZDogXCJQTC1XQVctWkFDLTAwMVwiLFxyXG4gICAgbmFtZTogXCJXYXJzYXcgWmFjaG9kbmlhXCIsXHJcbiAgICBjaXR5OiBcIldhcnNhd1wiLFxyXG4gICAgY291bnRyeTogXCJQb2xhbmRcIixcclxuICAgIGxhdDogNTIuMjE5OSxcclxuICAgIGxuZzogMjAuOTY2NCxcclxuICAgIHR5cGU6IFwiSU5URVJDSVRZXCIsXHJcbiAgICBvcGVyYXRvcjogXCJaVE0gV2Fyc3phd2FcIixcclxuICAgIGxpbmVzOiBbXCIxMjdcIiwgXCIxNThcIiwgXCI1MTdcIl0sXHJcbiAgICBhY2Nlc3NpYmlsaXR5OiBcIndoZWVsY2hhaXJcIlxyXG4gIH0sXHJcbiAge1xyXG4gICAgaWQ6IFwiSFUtQlVELU5FUC0wMDFcIixcclxuICAgIG5hbWU6IFwiQnVkYXBlc3QgTmVwbGlnZXRcIixcclxuICAgIGNpdHk6IFwiQnVkYXBlc3RcIixcclxuICAgIGNvdW50cnk6IFwiSHVuZ2FyeVwiLFxyXG4gICAgbGF0OiA0Ny40NzU3LFxyXG4gICAgbG5nOiAxOS4wOTgxLFxyXG4gICAgdHlwZTogXCJJTlRFUkNJVFlcIixcclxuICAgIG9wZXJhdG9yOiBcIkJLS1wiLFxyXG4gICAgbGluZXM6IFtcIjEwM1wiLCBcIjIwMEVcIiwgXCI5MDFcIl0sXHJcbiAgICBhY2Nlc3NpYmlsaXR5OiBcImxpbWl0ZWRcIlxyXG4gIH0sXHJcbiAge1xyXG4gICAgaWQ6IFwiUk8tQlVDLUZJTC0wMDFcIixcclxuICAgIG5hbWU6IFwiQnVjaGFyZXN0IEZpbGFyZXRcIixcclxuICAgIGNpdHk6IFwiQnVjaGFyZXN0XCIsXHJcbiAgICBjb3VudHJ5OiBcIlJvbWFuaWFcIixcclxuICAgIGxhdDogNDQuNDE3OCxcclxuICAgIGxuZzogMjYuMDk1OCxcclxuICAgIHR5cGU6IFwiUkVHSU9OQUxcIixcclxuICAgIG9wZXJhdG9yOiBcIlNUQlwiLFxyXG4gICAgbGluZXM6IFtcIjExNlwiLCBcIjExN1wiLCBcIjM4NVwiXSxcclxuICAgIGFjY2Vzc2liaWxpdHk6IFwibGltaXRlZFwiXHJcbiAgfSxcclxuICB7XHJcbiAgICBpZDogXCJCRy1TT0YtQ0VOLTAwMVwiLFxyXG4gICAgbmFtZTogXCJTb2ZpYSBDZW50cmFsIEJ1cyBTdGF0aW9uXCIsXHJcbiAgICBjaXR5OiBcIlNvZmlhXCIsXHJcbiAgICBjb3VudHJ5OiBcIkJ1bGdhcmlhXCIsXHJcbiAgICBsYXQ6IDQyLjcxMDcsXHJcbiAgICBsbmc6IDIzLjMyMzgsXHJcbiAgICB0eXBlOiBcIklOVEVSQ0lUWVwiLFxyXG4gICAgb3BlcmF0b3I6IFwiQ0dNIFNvZmlhXCIsXHJcbiAgICBsaW5lczogW1wiNzlcIiwgXCI4NVwiLCBcIk40XCJdLFxyXG4gICAgYWNjZXNzaWJpbGl0eTogXCJ3aGVlbGNoYWlyXCJcclxuICB9LFxyXG4gIHtcclxuICAgIGlkOiBcIkdSLUFUSC1LSUYtMDAxXCIsXHJcbiAgICBuYW1lOiBcIkF0aGVucyBLaWZpc29zXCIsXHJcbiAgICBjaXR5OiBcIkF0aGVuc1wiLFxyXG4gICAgY291bnRyeTogXCJHcmVlY2VcIixcclxuICAgIGxhdDogMzcuOTk1NyxcclxuICAgIGxuZzogMjMuNzA4OCxcclxuICAgIHR5cGU6IFwiSU5URVJDSVRZXCIsXHJcbiAgICBvcGVyYXRvcjogXCJPQVNBXCIsXHJcbiAgICBsaW5lczogW1wiMDQ5XCIsIFwiMDUxXCIsIFwiQTE2XCJdLFxyXG4gICAgYWNjZXNzaWJpbGl0eTogXCJsaW1pdGVkXCJcclxuICB9LFxyXG4gIHtcclxuICAgIGlkOiBcIkhSLVpBRy1DRU4tMDAxXCIsXHJcbiAgICBuYW1lOiBcIlphZ3JlYiBDZW50cmFsIEJ1cyBUZXJtaW5hbFwiLFxyXG4gICAgY2l0eTogXCJaYWdyZWJcIixcclxuICAgIGNvdW50cnk6IFwiQ3JvYXRpYVwiLFxyXG4gICAgbGF0OiA0NS44MDUyLFxyXG4gICAgbG5nOiAxNS45OTE5LFxyXG4gICAgdHlwZTogXCJJTlRFUkNJVFlcIixcclxuICAgIG9wZXJhdG9yOiBcIlpFVFwiLFxyXG4gICAgbGluZXM6IFtcIjIxOFwiLCBcIjIzNFwiLCBcIjI2OFwiXSxcclxuICAgIGFjY2Vzc2liaWxpdHk6IFwid2hlZWxjaGFpclwiXHJcbiAgfSxcclxuICB7XHJcbiAgICBpZDogXCJTSS1MSlUtQVVULTAwMVwiLFxyXG4gICAgbmFtZTogXCJManVibGphbmEgQnVzIFN0YXRpb25cIixcclxuICAgIGNpdHk6IFwiTGp1YmxqYW5hXCIsXHJcbiAgICBjb3VudHJ5OiBcIlNsb3ZlbmlhXCIsXHJcbiAgICBsYXQ6IDQ2LjA1ODIsXHJcbiAgICBsbmc6IDE0LjUxMDcsXHJcbiAgICB0eXBlOiBcIlJFR0lPTkFMXCIsXHJcbiAgICBvcGVyYXRvcjogXCJMUFBcIixcclxuICAgIGxpbmVzOiBbXCIyXCIsIFwiOVwiLCBcIjI3XCJdLFxyXG4gICAgYWNjZXNzaWJpbGl0eTogXCJ3aGVlbGNoYWlyXCJcclxuICB9LFxyXG4gIHtcclxuICAgIGlkOiBcIlNLLUJUUy1NTlktMDAxXCIsXHJcbiAgICBuYW1lOiBcIkJyYXRpc2xhdmEgTWx5bnNrZSBOaXZ5XCIsXHJcbiAgICBjaXR5OiBcIkJyYXRpc2xhdmFcIixcclxuICAgIGNvdW50cnk6IFwiU2xvdmFraWFcIixcclxuICAgIGxhdDogNDguMTQ1NSxcclxuICAgIGxuZzogMTcuMTMzNyxcclxuICAgIHR5cGU6IFwiSU5URVJDSVRZXCIsXHJcbiAgICBvcGVyYXRvcjogXCJEUEJcIixcclxuICAgIGxpbmVzOiBbXCIyMVwiLCBcIjcwXCIsIFwiTjcyXCJdLFxyXG4gICAgYWNjZXNzaWJpbGl0eTogXCJ3aGVlbGNoYWlyXCJcclxuICB9LFxyXG4gIHtcclxuICAgIGlkOiBcIlNFLVNUTy1DSVQtMDAxXCIsXHJcbiAgICBuYW1lOiBcIlN0b2NraG9sbSBDaXR5dGVybWluYWxlblwiLFxyXG4gICAgY2l0eTogXCJTdG9ja2hvbG1cIixcclxuICAgIGNvdW50cnk6IFwiU3dlZGVuXCIsXHJcbiAgICBsYXQ6IDU5LjMzMDMsXHJcbiAgICBsbmc6IDE4LjA1NjgsXHJcbiAgICB0eXBlOiBcIklOVEVSQ0lUWVwiLFxyXG4gICAgb3BlcmF0b3I6IFwiU0xcIixcclxuICAgIGxpbmVzOiBbXCIxXCIsIFwiM1wiLCBcIjRcIl0sXHJcbiAgICBhY2Nlc3NpYmlsaXR5OiBcIndoZWVsY2hhaXJcIlxyXG4gIH0sXHJcbiAge1xyXG4gICAgaWQ6IFwiTk8tT1NMLUJVUy0wMDFcIixcclxuICAgIG5hbWU6IFwiT3NsbyBCdXNzdGVybWluYWxcIixcclxuICAgIGNpdHk6IFwiT3Nsb1wiLFxyXG4gICAgY291bnRyeTogXCJOb3J3YXlcIixcclxuICAgIGxhdDogNTkuOTExMixcclxuICAgIGxuZzogMTAuNzYwMixcclxuICAgIHR5cGU6IFwiSU5URVJDSVRZXCIsXHJcbiAgICBvcGVyYXRvcjogXCJSdXRlclwiLFxyXG4gICAgbGluZXM6IFtcIjIwXCIsIFwiMzdcIiwgXCJONTRcIl0sXHJcbiAgICBhY2Nlc3NpYmlsaXR5OiBcIndoZWVsY2hhaXJcIlxyXG4gIH0sXHJcbiAge1xyXG4gICAgaWQ6IFwiRkktSEVMLUtBTS0wMDFcIixcclxuICAgIG5hbWU6IFwiSGVsc2lua2kgS2FtcHBpXCIsXHJcbiAgICBjaXR5OiBcIkhlbHNpbmtpXCIsXHJcbiAgICBjb3VudHJ5OiBcIkZpbmxhbmRcIixcclxuICAgIGxhdDogNjAuMTY5NSxcclxuICAgIGxuZzogMjQuOTMxNixcclxuICAgIHR5cGU6IFwiSU5URVJDSVRZXCIsXHJcbiAgICBvcGVyYXRvcjogXCJIU0xcIixcclxuICAgIGxpbmVzOiBbXCIyMFwiLCBcIjMwXCIsIFwiTjJcIl0sXHJcbiAgICBhY2Nlc3NpYmlsaXR5OiBcIndoZWVsY2hhaXJcIlxyXG4gIH0sXHJcbiAge1xyXG4gICAgaWQ6IFwiREstQ1BILUlORS0wMDFcIixcclxuICAgIG5hbWU6IFwiQ29wZW5oYWdlbiBJbmdlcnNsZXZzZ2FkZVwiLFxyXG4gICAgY2l0eTogXCJDb3BlbmhhZ2VuXCIsXHJcbiAgICBjb3VudHJ5OiBcIkRlbm1hcmtcIixcclxuICAgIGxhdDogNTUuNjY2MixcclxuICAgIGxuZzogMTIuNTYyNSxcclxuICAgIHR5cGU6IFwiSU5URVJDSVRZXCIsXHJcbiAgICBvcGVyYXRvcjogXCJNb3ZpYVwiLFxyXG4gICAgbGluZXM6IFtcIjFBXCIsIFwiN0FcIiwgXCI1Q1wiXSxcclxuICAgIGFjY2Vzc2liaWxpdHk6IFwid2hlZWxjaGFpclwiXHJcbiAgfSxcclxuICB7XHJcbiAgICBpZDogXCJFRS1UTEwtQkFMLTAwMVwiLFxyXG4gICAgbmFtZTogXCJUYWxsaW5uIEJ1cyBTdGF0aW9uXCIsXHJcbiAgICBjaXR5OiBcIlRhbGxpbm5cIixcclxuICAgIGNvdW50cnk6IFwiRXN0b25pYVwiLFxyXG4gICAgbGF0OiA1OS40MzA2LFxyXG4gICAgbG5nOiAyNC43NzI5LFxyXG4gICAgdHlwZTogXCJSRUdJT05BTFwiLFxyXG4gICAgb3BlcmF0b3I6IFwiVExUXCIsXHJcbiAgICBsaW5lczogW1wiMlwiLCBcIjE1XCIsIFwiNjdcIl0sXHJcbiAgICBhY2Nlc3NpYmlsaXR5OiBcIndoZWVsY2hhaXJcIlxyXG4gIH0sXHJcbiAge1xyXG4gICAgaWQ6IFwiTFYtUklYLUFVVC0wMDFcIixcclxuICAgIG5hbWU6IFwiUmlnYSBJbnRlcm5hdGlvbmFsIEJ1cyBTdGF0aW9uXCIsXHJcbiAgICBjaXR5OiBcIlJpZ2FcIixcclxuICAgIGNvdW50cnk6IFwiTGF0dmlhXCIsXHJcbiAgICBsYXQ6IDU2Ljk0NjcsXHJcbiAgICBsbmc6IDI0LjExMixcclxuICAgIHR5cGU6IFwiSU5URVJDSVRZXCIsXHJcbiAgICBvcGVyYXRvcjogXCJSaWdhcyBTYXRpa3NtZVwiLFxyXG4gICAgbGluZXM6IFtcIjNcIiwgXCI3XCIsIFwiMjJcIl0sXHJcbiAgICBhY2Nlc3NpYmlsaXR5OiBcImxpbWl0ZWRcIlxyXG4gIH0sXHJcbiAge1xyXG4gICAgaWQ6IFwiTFQtVk5PLUNFTi0wMDFcIixcclxuICAgIG5hbWU6IFwiVmlsbml1cyBCdXMgU3RhdGlvblwiLFxyXG4gICAgY2l0eTogXCJWaWxuaXVzXCIsXHJcbiAgICBjb3VudHJ5OiBcIkxpdGh1YW5pYVwiLFxyXG4gICAgbGF0OiA1NC42NzAyLFxyXG4gICAgbG5nOiAyNS4yODQ3LFxyXG4gICAgdHlwZTogXCJSRUdJT05BTFwiLFxyXG4gICAgb3BlcmF0b3I6IFwiVmlsbmlhdXMgVmllc2FzaXMgVHJhbnNwb3J0YXNcIixcclxuICAgIGxpbmVzOiBbXCIxXCIsIFwiMkdcIiwgXCI4OFwiXSxcclxuICAgIGFjY2Vzc2liaWxpdHk6IFwid2hlZWxjaGFpclwiXHJcbiAgfSxcclxuICB7XHJcbiAgICBpZDogXCJSUy1CRUctQkFTLTAwMVwiLFxyXG4gICAgbmFtZTogXCJCZWxncmFkZSBNYWluIEJ1cyBTdGF0aW9uXCIsXHJcbiAgICBjaXR5OiBcIkJlbGdyYWRlXCIsXHJcbiAgICBjb3VudHJ5OiBcIlNlcmJpYVwiLFxyXG4gICAgbGF0OiA0NC44MDYsXHJcbiAgICBsbmc6IDIwLjQ1NjgsXHJcbiAgICB0eXBlOiBcIklOVEVSQ0lUWVwiLFxyXG4gICAgb3BlcmF0b3I6IFwiR1NQIEJlb2dyYWRcIixcclxuICAgIGxpbmVzOiBbXCIyN1wiLCBcIjMxXCIsIFwiOTVcIl0sXHJcbiAgICBhY2Nlc3NpYmlsaXR5OiBcImxpbWl0ZWRcIlxyXG4gIH0sXHJcbiAge1xyXG4gICAgaWQ6IFwiVFItSVNULUVTQS0wMDFcIixcclxuICAgIG5hbWU6IFwiSXN0YW5idWwgRXNlbmxlciBPdG9nYXJpXCIsXHJcbiAgICBjaXR5OiBcIklzdGFuYnVsXCIsXHJcbiAgICBjb3VudHJ5OiBcIlR1cmtleVwiLFxyXG4gICAgbGF0OiA0MS4wNDU1LFxyXG4gICAgbG5nOiAyOC44OTYsXHJcbiAgICB0eXBlOiBcIklOVEVSQ0lUWVwiLFxyXG4gICAgb3BlcmF0b3I6IFwiSUVUVFwiLFxyXG4gICAgbGluZXM6IFtcIjMzQlwiLCBcIjgzT1wiLCBcIk1LMVwiXSxcclxuICAgIGFjY2Vzc2liaWxpdHk6IFwibGltaXRlZFwiXHJcbiAgfVxyXG5dO1xyXG4iXSwKICAibWFwcGluZ3MiOiAiO0FBQXNXLFNBQVMsb0JBQW9CO0FBQ25ZLE9BQU8sV0FBVztBQUNsQixPQUFPLGlCQUFpQjs7O0FDRjBYLElBQU0saUJBQWlCO0FBQUEsRUFDdmE7QUFBQSxJQUNFLElBQUk7QUFBQSxJQUNKLE1BQU07QUFBQSxJQUNOLE1BQU07QUFBQSxJQUNOLFNBQVM7QUFBQSxJQUNULEtBQUs7QUFBQSxJQUNMLEtBQUs7QUFBQSxJQUNMLE1BQU07QUFBQSxJQUNOLFVBQVU7QUFBQSxJQUNWLE9BQU8sQ0FBQyxPQUFPLE9BQU8sS0FBSztBQUFBLElBQzNCLGVBQWU7QUFBQSxFQUNqQjtBQUFBLEVBQ0E7QUFBQSxJQUNFLElBQUk7QUFBQSxJQUNKLE1BQU07QUFBQSxJQUNOLE1BQU07QUFBQSxJQUNOLFNBQVM7QUFBQSxJQUNULEtBQUs7QUFBQSxJQUNMLEtBQUs7QUFBQSxJQUNMLE1BQU07QUFBQSxJQUNOLFVBQVU7QUFBQSxJQUNWLE9BQU8sQ0FBQyxLQUFLLE1BQU0sS0FBSztBQUFBLElBQ3hCLGVBQWU7QUFBQSxFQUNqQjtBQUFBLEVBQ0E7QUFBQSxJQUNFLElBQUk7QUFBQSxJQUNKLE1BQU07QUFBQSxJQUNOLE1BQU07QUFBQSxJQUNOLFNBQVM7QUFBQSxJQUNULEtBQUs7QUFBQSxJQUNMLEtBQUs7QUFBQSxJQUNMLE1BQU07QUFBQSxJQUNOLFVBQVU7QUFBQSxJQUNWLE9BQU8sQ0FBQyxNQUFNLE1BQU0sS0FBSztBQUFBLElBQ3pCLGVBQWU7QUFBQSxFQUNqQjtBQUFBLEVBQ0E7QUFBQSxJQUNFLElBQUk7QUFBQSxJQUNKLE1BQU07QUFBQSxJQUNOLE1BQU07QUFBQSxJQUNOLFNBQVM7QUFBQSxJQUNULEtBQUs7QUFBQSxJQUNMLEtBQUs7QUFBQSxJQUNMLE1BQU07QUFBQSxJQUNOLFVBQVU7QUFBQSxJQUNWLE9BQU8sQ0FBQyxPQUFPLE1BQU0sSUFBSTtBQUFBLElBQ3pCLGVBQWU7QUFBQSxFQUNqQjtBQUFBLEVBQ0E7QUFBQSxJQUNFLElBQUk7QUFBQSxJQUNKLE1BQU07QUFBQSxJQUNOLE1BQU07QUFBQSxJQUNOLFNBQVM7QUFBQSxJQUNULEtBQUs7QUFBQSxJQUNMLEtBQUs7QUFBQSxJQUNMLE1BQU07QUFBQSxJQUNOLFVBQVU7QUFBQSxJQUNWLE9BQU8sQ0FBQyxNQUFNLE1BQU0sS0FBSztBQUFBLElBQ3pCLGVBQWU7QUFBQSxFQUNqQjtBQUFBLEVBQ0E7QUFBQSxJQUNFLElBQUk7QUFBQSxJQUNKLE1BQU07QUFBQSxJQUNOLE1BQU07QUFBQSxJQUNOLFNBQVM7QUFBQSxJQUNULEtBQUs7QUFBQSxJQUNMLEtBQUs7QUFBQSxJQUNMLE1BQU07QUFBQSxJQUNOLFVBQVU7QUFBQSxJQUNWLE9BQU8sQ0FBQyxNQUFNLE1BQU0sSUFBSTtBQUFBLElBQ3hCLGVBQWU7QUFBQSxFQUNqQjtBQUFBLEVBQ0E7QUFBQSxJQUNFLElBQUk7QUFBQSxJQUNKLE1BQU07QUFBQSxJQUNOLE1BQU07QUFBQSxJQUNOLFNBQVM7QUFBQSxJQUNULEtBQUs7QUFBQSxJQUNMLEtBQUs7QUFBQSxJQUNMLE1BQU07QUFBQSxJQUNOLFVBQVU7QUFBQSxJQUNWLE9BQU8sQ0FBQyxNQUFNLE1BQU0sSUFBSTtBQUFBLElBQ3hCLGVBQWU7QUFBQSxFQUNqQjtBQUFBLEVBQ0E7QUFBQSxJQUNFLElBQUk7QUFBQSxJQUNKLE1BQU07QUFBQSxJQUNOLE1BQU07QUFBQSxJQUNOLFNBQVM7QUFBQSxJQUNULEtBQUs7QUFBQSxJQUNMLEtBQUs7QUFBQSxJQUNMLE1BQU07QUFBQSxJQUNOLFVBQVU7QUFBQSxJQUNWLE9BQU8sQ0FBQyxLQUFLLE1BQU0sSUFBSTtBQUFBLElBQ3ZCLGVBQWU7QUFBQSxFQUNqQjtBQUFBLEVBQ0E7QUFBQSxJQUNFLElBQUk7QUFBQSxJQUNKLE1BQU07QUFBQSxJQUNOLE1BQU07QUFBQSxJQUNOLFNBQVM7QUFBQSxJQUNULEtBQUs7QUFBQSxJQUNMLEtBQUs7QUFBQSxJQUNMLE1BQU07QUFBQSxJQUNOLFVBQVU7QUFBQSxJQUNWLE9BQU8sQ0FBQyxPQUFPLE9BQU8sS0FBSztBQUFBLElBQzNCLGVBQWU7QUFBQSxFQUNqQjtBQUFBLEVBQ0E7QUFBQSxJQUNFLElBQUk7QUFBQSxJQUNKLE1BQU07QUFBQSxJQUNOLE1BQU07QUFBQSxJQUNOLFNBQVM7QUFBQSxJQUNULEtBQUs7QUFBQSxJQUNMLEtBQUs7QUFBQSxJQUNMLE1BQU07QUFBQSxJQUNOLFVBQVU7QUFBQSxJQUNWLE9BQU8sQ0FBQyxNQUFNLEtBQUssSUFBSTtBQUFBLElBQ3ZCLGVBQWU7QUFBQSxFQUNqQjtBQUFBLEVBQ0E7QUFBQSxJQUNFLElBQUk7QUFBQSxJQUNKLE1BQU07QUFBQSxJQUNOLE1BQU07QUFBQSxJQUNOLFNBQVM7QUFBQSxJQUNULEtBQUs7QUFBQSxJQUNMLEtBQUs7QUFBQSxJQUNMLE1BQU07QUFBQSxJQUNOLFVBQVU7QUFBQSxJQUNWLE9BQU8sQ0FBQyxPQUFPLE9BQU8sS0FBSztBQUFBLElBQzNCLGVBQWU7QUFBQSxFQUNqQjtBQUFBLEVBQ0E7QUFBQSxJQUNFLElBQUk7QUFBQSxJQUNKLE1BQU07QUFBQSxJQUNOLE1BQU07QUFBQSxJQUNOLFNBQVM7QUFBQSxJQUNULEtBQUs7QUFBQSxJQUNMLEtBQUs7QUFBQSxJQUNMLE1BQU07QUFBQSxJQUNOLFVBQVU7QUFBQSxJQUNWLE9BQU8sQ0FBQyxNQUFNLE9BQU8sSUFBSTtBQUFBLElBQ3pCLGVBQWU7QUFBQSxFQUNqQjtBQUFBLEVBQ0E7QUFBQSxJQUNFLElBQUk7QUFBQSxJQUNKLE1BQU07QUFBQSxJQUNOLE1BQU07QUFBQSxJQUNOLFNBQVM7QUFBQSxJQUNULEtBQUs7QUFBQSxJQUNMLEtBQUs7QUFBQSxJQUNMLE1BQU07QUFBQSxJQUNOLFVBQVU7QUFBQSxJQUNWLE9BQU8sQ0FBQyxNQUFNLE1BQU0sSUFBSTtBQUFBLElBQ3hCLGVBQWU7QUFBQSxFQUNqQjtBQUFBLEVBQ0E7QUFBQSxJQUNFLElBQUk7QUFBQSxJQUNKLE1BQU07QUFBQSxJQUNOLE1BQU07QUFBQSxJQUNOLFNBQVM7QUFBQSxJQUNULEtBQUs7QUFBQSxJQUNMLEtBQUs7QUFBQSxJQUNMLE1BQU07QUFBQSxJQUNOLFVBQVU7QUFBQSxJQUNWLE9BQU8sQ0FBQyxNQUFNLE1BQU0sSUFBSTtBQUFBLElBQ3hCLGVBQWU7QUFBQSxFQUNqQjtBQUFBLEVBQ0E7QUFBQSxJQUNFLElBQUk7QUFBQSxJQUNKLE1BQU07QUFBQSxJQUNOLE1BQU07QUFBQSxJQUNOLFNBQVM7QUFBQSxJQUNULEtBQUs7QUFBQSxJQUNMLEtBQUs7QUFBQSxJQUNMLE1BQU07QUFBQSxJQUNOLFVBQVU7QUFBQSxJQUNWLE9BQU8sQ0FBQyxPQUFPLE9BQU8sS0FBSztBQUFBLElBQzNCLGVBQWU7QUFBQSxFQUNqQjtBQUFBLEVBQ0E7QUFBQSxJQUNFLElBQUk7QUFBQSxJQUNKLE1BQU07QUFBQSxJQUNOLE1BQU07QUFBQSxJQUNOLFNBQVM7QUFBQSxJQUNULEtBQUs7QUFBQSxJQUNMLEtBQUs7QUFBQSxJQUNMLE1BQU07QUFBQSxJQUNOLFVBQVU7QUFBQSxJQUNWLE9BQU8sQ0FBQyxPQUFPLE9BQU8sS0FBSztBQUFBLElBQzNCLGVBQWU7QUFBQSxFQUNqQjtBQUFBLEVBQ0E7QUFBQSxJQUNFLElBQUk7QUFBQSxJQUNKLE1BQU07QUFBQSxJQUNOLE1BQU07QUFBQSxJQUNOLFNBQVM7QUFBQSxJQUNULEtBQUs7QUFBQSxJQUNMLEtBQUs7QUFBQSxJQUNMLE1BQU07QUFBQSxJQUNOLFVBQVU7QUFBQSxJQUNWLE9BQU8sQ0FBQyxPQUFPLE9BQU8sS0FBSztBQUFBLElBQzNCLGVBQWU7QUFBQSxFQUNqQjtBQUFBLEVBQ0E7QUFBQSxJQUNFLElBQUk7QUFBQSxJQUNKLE1BQU07QUFBQSxJQUNOLE1BQU07QUFBQSxJQUNOLFNBQVM7QUFBQSxJQUNULEtBQUs7QUFBQSxJQUNMLEtBQUs7QUFBQSxJQUNMLE1BQU07QUFBQSxJQUNOLFVBQVU7QUFBQSxJQUNWLE9BQU8sQ0FBQyxPQUFPLFFBQVEsS0FBSztBQUFBLElBQzVCLGVBQWU7QUFBQSxFQUNqQjtBQUFBLEVBQ0E7QUFBQSxJQUNFLElBQUk7QUFBQSxJQUNKLE1BQU07QUFBQSxJQUNOLE1BQU07QUFBQSxJQUNOLFNBQVM7QUFBQSxJQUNULEtBQUs7QUFBQSxJQUNMLEtBQUs7QUFBQSxJQUNMLE1BQU07QUFBQSxJQUNOLFVBQVU7QUFBQSxJQUNWLE9BQU8sQ0FBQyxPQUFPLE9BQU8sS0FBSztBQUFBLElBQzNCLGVBQWU7QUFBQSxFQUNqQjtBQUFBLEVBQ0E7QUFBQSxJQUNFLElBQUk7QUFBQSxJQUNKLE1BQU07QUFBQSxJQUNOLE1BQU07QUFBQSxJQUNOLFNBQVM7QUFBQSxJQUNULEtBQUs7QUFBQSxJQUNMLEtBQUs7QUFBQSxJQUNMLE1BQU07QUFBQSxJQUNOLFVBQVU7QUFBQSxJQUNWLE9BQU8sQ0FBQyxNQUFNLE1BQU0sSUFBSTtBQUFBLElBQ3hCLGVBQWU7QUFBQSxFQUNqQjtBQUFBLEVBQ0E7QUFBQSxJQUNFLElBQUk7QUFBQSxJQUNKLE1BQU07QUFBQSxJQUNOLE1BQU07QUFBQSxJQUNOLFNBQVM7QUFBQSxJQUNULEtBQUs7QUFBQSxJQUNMLEtBQUs7QUFBQSxJQUNMLE1BQU07QUFBQSxJQUNOLFVBQVU7QUFBQSxJQUNWLE9BQU8sQ0FBQyxPQUFPLE9BQU8sS0FBSztBQUFBLElBQzNCLGVBQWU7QUFBQSxFQUNqQjtBQUFBLEVBQ0E7QUFBQSxJQUNFLElBQUk7QUFBQSxJQUNKLE1BQU07QUFBQSxJQUNOLE1BQU07QUFBQSxJQUNOLFNBQVM7QUFBQSxJQUNULEtBQUs7QUFBQSxJQUNMLEtBQUs7QUFBQSxJQUNMLE1BQU07QUFBQSxJQUNOLFVBQVU7QUFBQSxJQUNWLE9BQU8sQ0FBQyxPQUFPLE9BQU8sS0FBSztBQUFBLElBQzNCLGVBQWU7QUFBQSxFQUNqQjtBQUFBLEVBQ0E7QUFBQSxJQUNFLElBQUk7QUFBQSxJQUNKLE1BQU07QUFBQSxJQUNOLE1BQU07QUFBQSxJQUNOLFNBQVM7QUFBQSxJQUNULEtBQUs7QUFBQSxJQUNMLEtBQUs7QUFBQSxJQUNMLE1BQU07QUFBQSxJQUNOLFVBQVU7QUFBQSxJQUNWLE9BQU8sQ0FBQyxLQUFLLEtBQUssSUFBSTtBQUFBLElBQ3RCLGVBQWU7QUFBQSxFQUNqQjtBQUFBLEVBQ0E7QUFBQSxJQUNFLElBQUk7QUFBQSxJQUNKLE1BQU07QUFBQSxJQUNOLE1BQU07QUFBQSxJQUNOLFNBQVM7QUFBQSxJQUNULEtBQUs7QUFBQSxJQUNMLEtBQUs7QUFBQSxJQUNMLE1BQU07QUFBQSxJQUNOLFVBQVU7QUFBQSxJQUNWLE9BQU8sQ0FBQyxNQUFNLE1BQU0sS0FBSztBQUFBLElBQ3pCLGVBQWU7QUFBQSxFQUNqQjtBQUFBLEVBQ0E7QUFBQSxJQUNFLElBQUk7QUFBQSxJQUNKLE1BQU07QUFBQSxJQUNOLE1BQU07QUFBQSxJQUNOLFNBQVM7QUFBQSxJQUNULEtBQUs7QUFBQSxJQUNMLEtBQUs7QUFBQSxJQUNMLE1BQU07QUFBQSxJQUNOLFVBQVU7QUFBQSxJQUNWLE9BQU8sQ0FBQyxLQUFLLEtBQUssR0FBRztBQUFBLElBQ3JCLGVBQWU7QUFBQSxFQUNqQjtBQUFBLEVBQ0E7QUFBQSxJQUNFLElBQUk7QUFBQSxJQUNKLE1BQU07QUFBQSxJQUNOLE1BQU07QUFBQSxJQUNOLFNBQVM7QUFBQSxJQUNULEtBQUs7QUFBQSxJQUNMLEtBQUs7QUFBQSxJQUNMLE1BQU07QUFBQSxJQUNOLFVBQVU7QUFBQSxJQUNWLE9BQU8sQ0FBQyxNQUFNLE1BQU0sS0FBSztBQUFBLElBQ3pCLGVBQWU7QUFBQSxFQUNqQjtBQUFBLEVBQ0E7QUFBQSxJQUNFLElBQUk7QUFBQSxJQUNKLE1BQU07QUFBQSxJQUNOLE1BQU07QUFBQSxJQUNOLFNBQVM7QUFBQSxJQUNULEtBQUs7QUFBQSxJQUNMLEtBQUs7QUFBQSxJQUNMLE1BQU07QUFBQSxJQUNOLFVBQVU7QUFBQSxJQUNWLE9BQU8sQ0FBQyxNQUFNLE1BQU0sSUFBSTtBQUFBLElBQ3hCLGVBQWU7QUFBQSxFQUNqQjtBQUFBLEVBQ0E7QUFBQSxJQUNFLElBQUk7QUFBQSxJQUNKLE1BQU07QUFBQSxJQUNOLE1BQU07QUFBQSxJQUNOLFNBQVM7QUFBQSxJQUNULEtBQUs7QUFBQSxJQUNMLEtBQUs7QUFBQSxJQUNMLE1BQU07QUFBQSxJQUNOLFVBQVU7QUFBQSxJQUNWLE9BQU8sQ0FBQyxNQUFNLE1BQU0sSUFBSTtBQUFBLElBQ3hCLGVBQWU7QUFBQSxFQUNqQjtBQUFBLEVBQ0E7QUFBQSxJQUNFLElBQUk7QUFBQSxJQUNKLE1BQU07QUFBQSxJQUNOLE1BQU07QUFBQSxJQUNOLFNBQVM7QUFBQSxJQUNULEtBQUs7QUFBQSxJQUNMLEtBQUs7QUFBQSxJQUNMLE1BQU07QUFBQSxJQUNOLFVBQVU7QUFBQSxJQUNWLE9BQU8sQ0FBQyxLQUFLLE1BQU0sSUFBSTtBQUFBLElBQ3ZCLGVBQWU7QUFBQSxFQUNqQjtBQUFBLEVBQ0E7QUFBQSxJQUNFLElBQUk7QUFBQSxJQUNKLE1BQU07QUFBQSxJQUNOLE1BQU07QUFBQSxJQUNOLFNBQVM7QUFBQSxJQUNULEtBQUs7QUFBQSxJQUNMLEtBQUs7QUFBQSxJQUNMLE1BQU07QUFBQSxJQUNOLFVBQVU7QUFBQSxJQUNWLE9BQU8sQ0FBQyxLQUFLLEtBQUssSUFBSTtBQUFBLElBQ3RCLGVBQWU7QUFBQSxFQUNqQjtBQUFBLEVBQ0E7QUFBQSxJQUNFLElBQUk7QUFBQSxJQUNKLE1BQU07QUFBQSxJQUNOLE1BQU07QUFBQSxJQUNOLFNBQVM7QUFBQSxJQUNULEtBQUs7QUFBQSxJQUNMLEtBQUs7QUFBQSxJQUNMLE1BQU07QUFBQSxJQUNOLFVBQVU7QUFBQSxJQUNWLE9BQU8sQ0FBQyxLQUFLLE1BQU0sSUFBSTtBQUFBLElBQ3ZCLGVBQWU7QUFBQSxFQUNqQjtBQUFBLEVBQ0E7QUFBQSxJQUNFLElBQUk7QUFBQSxJQUNKLE1BQU07QUFBQSxJQUNOLE1BQU07QUFBQSxJQUNOLFNBQVM7QUFBQSxJQUNULEtBQUs7QUFBQSxJQUNMLEtBQUs7QUFBQSxJQUNMLE1BQU07QUFBQSxJQUNOLFVBQVU7QUFBQSxJQUNWLE9BQU8sQ0FBQyxNQUFNLE1BQU0sSUFBSTtBQUFBLElBQ3hCLGVBQWU7QUFBQSxFQUNqQjtBQUFBLEVBQ0E7QUFBQSxJQUNFLElBQUk7QUFBQSxJQUNKLE1BQU07QUFBQSxJQUNOLE1BQU07QUFBQSxJQUNOLFNBQVM7QUFBQSxJQUNULEtBQUs7QUFBQSxJQUNMLEtBQUs7QUFBQSxJQUNMLE1BQU07QUFBQSxJQUNOLFVBQVU7QUFBQSxJQUNWLE9BQU8sQ0FBQyxPQUFPLE9BQU8sS0FBSztBQUFBLElBQzNCLGVBQWU7QUFBQSxFQUNqQjtBQUNGOzs7QUR6WUEsT0FBTyxRQUFRO0FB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QTRCLENBQUM7QUFDcEQsV0FBTyxZQUFZLElBQUksa0NBQWtDLENBQUM7QUFFMUQsZUFBVyxZQUFZO0FBQ3JCLFVBQUk7QUFDRixjQUFNLGdCQUFnQjtBQUN0QixjQUFNLHlCQUF5QjtBQUFBLE1BQ2pDLFNBQVMsS0FBSztBQUNaLGdCQUFRLEtBQUssNEVBQTRFLEdBQUc7QUFBQSxNQUM5RjtBQUdBLGNBQVEsSUFBSSxnREFBZ0Q7QUFBQSxJQVc5RCxHQUFHLEdBQUk7QUFBQSxFQUNUO0FBQUEsRUFDQSx1QkFBdUIsUUFBUTtBQUM3QixXQUFPLFlBQVksSUFBSSw0QkFBNEIsQ0FBQztBQUNwRCxXQUFPLFlBQVksSUFBSSxrQ0FBa0MsQ0FBQztBQUFBLEVBVzVEO0FBQ0Y7QUFFQSxJQUFPLHNCQUFRLGFBQWE7QUFBQSxFQUMxQixTQUFTO0FBQUEsSUFDUCxNQUFNO0FBQUEsSUFDTixZQUFZO0FBQUEsSUFDWixrQkFBa0I7QUFBQSxFQUNwQjtBQUNGLENBQUM7IiwKICAibmFtZXMiOiBbInBhdGgiLCAic3VtbWFyeSIsICJwYXlsb2FkIl0KfQo=
