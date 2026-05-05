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
var STOP_POINT_BUCKET_DEGREES = 0.1;
var MAX_STOP_POINTS_RESPONSE = 12e3;
var CENTRAL_STATION_MIN_MEMBERS = 4;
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
var getLocalStops = () => {
  if (USE_DB) {
    return (async () => {
      try {
        console.log("[DB] Fetching all stops from DB");
        const rows = await dbQuery("SELECT stop_id as id, stop_lat as lat, stop_lon as lng FROM stops");
        return rows.map((r) => ({ id: String(r.id), lat: Number(r.lat), lng: Number(r.lng) }));
      } catch (err) {
        console.error("[DB] Failed to fetch stops, falling back to local cache", err);
        return cachedDachStops && cachedDachStops.length > 0 ? cachedDachStops : europeBusStops;
      }
    })();
  }
  if (cachedDachStops && cachedDachStops.length > 0) {
    return cachedDachStops;
  }
  return europeBusStops;
};
var parseCsvLine = (line) => {
  const fields = [];
  let current = "";
  let inQuotes = false;
  for (let index = 0; index < line.length; index += 1) {
    const char = line[index];
    const next = line[index + 1];
    if (char === '"') {
      if (inQuotes && next === '"') {
        current += '"';
        index += 1;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === "," && !inQuotes) {
      fields.push(current);
      current = "";
    } else {
      current += char;
    }
  }
  fields.push(current);
  return fields;
};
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
var DB_PASSWORD = process.env.DB_PASSWORD || process.env.PG_PASSWORD || "";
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
var toGtfsDateNumber = (date) => {
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, "0");
  const day = String(date.getUTCDate()).padStart(2, "0");
  return Number(`${year}${month}${day}`);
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
var gtfsStopMetricsPromise = null;
var loadGtfsStopMetrics = async () => {
  if (gtfsStopMetricsPromise) {
    return gtfsStopMetricsPromise;
  }
  gtfsStopMetricsPromise = (async () => {
    const stopsPath = path.join(GTFS_DATASET_DIR, "stops.txt");
    const routesPath = path.join(GTFS_DATASET_DIR, "routes.txt");
    const tripsPath = path.join(GTFS_DATASET_DIR, "trips.txt");
    const calendarPath = path.join(GTFS_DATASET_DIR, "calendar.txt");
    const calendarDatesPath = path.join(GTFS_DATASET_DIR, "calendar_dates.txt");
    const stopTimesPath = path.join(GTFS_DATASET_DIR, "stop_times.txt");
    if (!fs.existsSync(stopTimesPath) || !fs.existsSync(tripsPath) || !fs.existsSync(routesPath)) {
      return {
        stopMetaById: /* @__PURE__ */ new Map(),
        stopMetricsById: /* @__PURE__ */ new Map(),
        routeMetaById: /* @__PURE__ */ new Map()
      };
    }
    const stopMetaById = /* @__PURE__ */ new Map();
    if (fs.existsSync(stopsPath)) {
      let stopIdIndex = -1;
      let stopNameIndex = -1;
      let parentStationIndex = -1;
      let locationTypeIndex = -1;
      let headerParsed = false;
      const readStops = readline.createInterface({
        input: fs.createReadStream(stopsPath, { encoding: "utf-8" }),
        crlfDelay: Infinity
      });
      for await (const line of readStops) {
        if (!line) {
          continue;
        }
        if (!headerParsed) {
          const headers = parseCsvLine(line);
          stopIdIndex = headers.indexOf("stop_id");
          stopNameIndex = headers.indexOf("stop_name");
          parentStationIndex = headers.indexOf("parent_station");
          locationTypeIndex = headers.indexOf("location_type");
          headerParsed = true;
          continue;
        }
        const fields = parseCsvLine(line);
        const stopId = stopIdIndex >= 0 ? String(fields[stopIdIndex] || "").trim() : "";
        if (!stopId) {
          continue;
        }
        stopMetaById.set(stopId, {
          id: stopId,
          name: stopNameIndex >= 0 ? String(fields[stopNameIndex] || "").trim() : "",
          parentStationId: parentStationIndex >= 0 ? String(fields[parentStationIndex] || "").trim() : "",
          locationType: locationTypeIndex >= 0 ? parseGtfsNumber(fields[locationTypeIndex], 0) : 0
        });
      }
    }
    const routeMetaById = /* @__PURE__ */ new Map();
    {
      let routeIdIndex = -1;
      let routeTypeIndex = -1;
      let routeShortNameIndex = -1;
      let routeLongNameIndex = -1;
      let routeColorIndex = -1;
      let headerParsed = false;
      const readRoutes = readline.createInterface({
        input: fs.createReadStream(routesPath, { encoding: "utf-8" }),
        crlfDelay: Infinity
      });
      for await (const line of readRoutes) {
        if (!line) {
          continue;
        }
        if (!headerParsed) {
          const headers = parseCsvLine(line);
          routeIdIndex = headers.indexOf("route_id");
          routeTypeIndex = headers.indexOf("route_type");
          routeShortNameIndex = headers.indexOf("route_short_name");
          routeLongNameIndex = headers.indexOf("route_long_name");
          routeColorIndex = headers.indexOf("route_color");
          headerParsed = true;
          continue;
        }
        const fields = parseCsvLine(line);
        const routeId = routeIdIndex >= 0 ? String(fields[routeIdIndex] || "").trim() : "";
        if (!routeId) {
          continue;
        }
        const routeType = routeTypeIndex >= 0 ? parseGtfsNumber(fields[routeTypeIndex], 3) : 3;
        const routeMeta = {
          id: routeId,
          routeType,
          shortName: routeShortNameIndex >= 0 ? String(fields[routeShortNameIndex] || "").trim() : "",
          longName: routeLongNameIndex >= 0 ? String(fields[routeLongNameIndex] || "").trim() : "",
          color: getDeterministicRouteColor(routeId, routeColorIndex >= 0 ? fields[routeColorIndex] : "")
        };
        routeMetaById.set(routeId, {
          ...routeMeta,
          displayName: toRouteDisplayName(routeMeta)
        });
      }
    }
    const serviceFactorById = /* @__PURE__ */ new Map();
    const weekdayKeys = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"];
    const today = /* @__PURE__ */ new Date();
    const todayNumber = toGtfsDateNumber(today);
    const windowDays = 28;
    const windowEnd = new Date(today);
    windowEnd.setUTCDate(windowEnd.getUTCDate() + (windowDays - 1));
    const windowEndNumber = toGtfsDateNumber(windowEnd);
    if (fs.existsSync(calendarPath)) {
      let headerParsed = false;
      let serviceIdIndex = -1;
      let startDateIndex = -1;
      let endDateIndex = -1;
      const weekdayIndexes = {};
      const readCalendar = readline.createInterface({
        input: fs.createReadStream(calendarPath, { encoding: "utf-8" }),
        crlfDelay: Infinity
      });
      for await (const line of readCalendar) {
        if (!line) {
          continue;
        }
        if (!headerParsed) {
          const headers = parseCsvLine(line);
          serviceIdIndex = headers.indexOf("service_id");
          startDateIndex = headers.indexOf("start_date");
          endDateIndex = headers.indexOf("end_date");
          weekdayKeys.forEach((key) => {
            weekdayIndexes[key] = headers.indexOf(key);
          });
          headerParsed = true;
          continue;
        }
        const fields = parseCsvLine(line);
        const serviceId = serviceIdIndex >= 0 ? String(fields[serviceIdIndex] || "").trim() : "";
        if (!serviceId) {
          continue;
        }
        const startDate = startDateIndex >= 0 ? parseGtfsNumber(fields[startDateIndex], 0) : 0;
        const endDate = endDateIndex >= 0 ? parseGtfsNumber(fields[endDateIndex], 99991231) : 99991231;
        const isCurrentService = todayNumber >= startDate && todayNumber <= endDate;
        const activeWeekdays = weekdayKeys.reduce((sum, key) => {
          const index = weekdayIndexes[key];
          if (index < 0) {
            return sum;
          }
          return sum + (parseGtfsNumber(fields[index], 0) ? 1 : 0);
        }, 0);
        const baseRatio = isCurrentService ? activeWeekdays / 7 : 0;
        serviceFactorById.set(serviceId, baseRatio);
      }
    }
    if (fs.existsSync(calendarDatesPath)) {
      let headerParsed = false;
      let serviceIdIndex = -1;
      let dateIndex = -1;
      let exceptionTypeIndex = -1;
      const readCalendarDates = readline.createInterface({
        input: fs.createReadStream(calendarDatesPath, { encoding: "utf-8" }),
        crlfDelay: Infinity
      });
      for await (const line of readCalendarDates) {
        if (!line) {
          continue;
        }
        if (!headerParsed) {
          const headers = parseCsvLine(line);
          serviceIdIndex = headers.indexOf("service_id");
          dateIndex = headers.indexOf("date");
          exceptionTypeIndex = headers.indexOf("exception_type");
          headerParsed = true;
          continue;
        }
        const fields = parseCsvLine(line);
        const serviceId = serviceIdIndex >= 0 ? String(fields[serviceIdIndex] || "").trim() : "";
        if (!serviceId) {
          continue;
        }
        const exceptionDate = dateIndex >= 0 ? parseGtfsNumber(fields[dateIndex], 0) : 0;
        if (exceptionDate < todayNumber || exceptionDate > windowEndNumber) {
          continue;
        }
        const exceptionType = exceptionTypeIndex >= 0 ? parseGtfsNumber(fields[exceptionTypeIndex], 0) : 0;
        const base = serviceFactorById.get(serviceId) || 0;
        const delta = exceptionType === 1 ? 1 / windowDays : exceptionType === 2 ? -1 / windowDays : 0;
        serviceFactorById.set(serviceId, Math.max(0, Math.min(1, base + delta)));
      }
    }
    const tripMetaById = /* @__PURE__ */ new Map();
    {
      let headerParsed = false;
      let tripIdIndex = -1;
      let routeIdIndex = -1;
      let serviceIdIndex = -1;
      const readTrips = readline.createInterface({
        input: fs.createReadStream(tripsPath, { encoding: "utf-8" }),
        crlfDelay: Infinity
      });
      for await (const line of readTrips) {
        if (!line) {
          continue;
        }
        if (!headerParsed) {
          const headers = parseCsvLine(line);
          tripIdIndex = headers.indexOf("trip_id");
          routeIdIndex = headers.indexOf("route_id");
          serviceIdIndex = headers.indexOf("service_id");
          headerParsed = true;
          continue;
        }
        const fields = parseCsvLine(line);
        const tripId = tripIdIndex >= 0 ? String(fields[tripIdIndex] || "").trim() : "";
        if (!tripId) {
          continue;
        }
        const routeId = routeIdIndex >= 0 ? String(fields[routeIdIndex] || "").trim() : "";
        const serviceId = serviceIdIndex >= 0 ? String(fields[serviceIdIndex] || "").trim() : "";
        const routeMeta = routeMetaById.get(routeId) || { routeType: 3 };
        const serviceFactor = serviceFactorById.has(serviceId) ? serviceFactorById.get(serviceId) : 1;
        tripMetaById.set(tripId, {
          routeType: routeMeta.routeType,
          routeId,
          serviceFactor
        });
      }
    }
    const stopMetricsById = /* @__PURE__ */ new Map();
    {
      let headerParsed = false;
      let tripIdIndex = -1;
      let stopIdIndex = -1;
      const readStopTimes = readline.createInterface({
        input: fs.createReadStream(stopTimesPath, { encoding: "utf-8" }),
        crlfDelay: Infinity
      });
      for await (const line of readStopTimes) {
        if (!line) {
          continue;
        }
        if (!headerParsed) {
          const headers = parseCsvLine(line);
          tripIdIndex = headers.indexOf("trip_id");
          stopIdIndex = headers.indexOf("stop_id");
          headerParsed = true;
          continue;
        }
        const fields = parseCsvLine(line);
        const tripId = tripIdIndex >= 0 ? String(fields[tripIdIndex] || "").trim() : "";
        const stopId = stopIdIndex >= 0 ? String(fields[stopIdIndex] || "").trim() : "";
        if (!tripId || !stopId) {
          continue;
        }
        const tripMeta = tripMetaById.get(tripId);
        if (!tripMeta) {
          continue;
        }
        if (!stopMetricsById.has(stopId)) {
          stopMetricsById.set(stopId, {
            busTripsPerDay: 0,
            railTripsPerDay: 0,
            busRouteIds: /* @__PURE__ */ new Set(),
            railRouteIds: /* @__PURE__ */ new Set()
          });
        }
        const metrics = stopMetricsById.get(stopId);
        const weight = Math.max(0, tripMeta.serviceFactor);
        if (isRailRouteType(tripMeta.routeType)) {
          metrics.railTripsPerDay += weight;
          if (tripMeta.routeId) {
            metrics.railRouteIds.add(tripMeta.routeId);
          }
        }
        if (isBusRouteType(tripMeta.routeType)) {
          metrics.busTripsPerDay += weight;
          if (tripMeta.routeId) {
            metrics.busRouteIds.add(tripMeta.routeId);
          }
        }
      }
    }
    console.log(`[GTFS] Loaded stop metrics for ${stopMetricsById.size} stops`);
    return {
      stopMetaById,
      stopMetricsById,
      routeMetaById
    };
  })();
  return gtfsStopMetricsPromise;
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
var gtfsRouteSearchIndexPromise = null;
var routeGeometryCache = /* @__PURE__ */ new Map();
var loadGtfsRouteSearchIndex = async () => {
  if (gtfsRouteSearchIndexPromise) {
    return gtfsRouteSearchIndexPromise;
  }
  gtfsRouteSearchIndexPromise = (async () => {
    if (USE_DB) {
      try {
        console.log("[DB] Loading route search index from DB");
        const rows = await dbQuery(`
          SELECT r.route_id as route_id, r.route_type as route_type, r.route_short_name as route_short_name,
                 r.route_long_name as route_long_name, r.route_color as route_color,
                 t.trip_id as trip_id, st.stop_id as stop_id, s.stop_lat as stop_lat, s.stop_lon as stop_lon, st.stop_sequence as stop_sequence
          FROM routes r
          JOIN trips t ON t.route_id = r.route_id
          JOIN stop_times st ON st.trip_id = t.trip_id
          JOIN stops s ON s.stop_id = st.stop_id
          ORDER BY r.route_id, t.trip_id, st.stop_sequence
        `);
        const routesById2 = /* @__PURE__ */ new Map();
        const tripStops = /* @__PURE__ */ new Map();
        const tripRoute = /* @__PURE__ */ new Map();
        for (const r of rows) {
          const routeId = String(r.route_id);
          if (!routesById2.has(routeId)) {
            const routeType = parseInt(r.route_type, 10) || 3;
            if (!isBusRouteType(routeType) && !isRailRouteType(routeType)) {
              routesById2.set(routeId, null);
              continue;
            }
            routesById2.set(routeId, {
              id: routeId,
              shortName: String(r.route_short_name || "").trim(),
              longName: String(r.route_long_name || "").trim(),
              color: getDeterministicRouteColor(routeId, r.route_color || ""),
              routeType,
              stopPoints: []
            });
          }
          const tripId = String(r.trip_id);
          tripRoute.set(tripId, routeId);
          if (!tripStops.has(tripId)) tripStops.set(tripId, []);
          tripStops.get(tripId).push({ sequence: Number(r.stop_sequence), stopId: String(r.stop_id), lat: Number(r.stop_lat), lng: Number(r.stop_lon) });
        }
        const representativeTripByRoute2 = /* @__PURE__ */ new Map();
        for (const [tripId, stops] of tripStops.entries()) {
          const routeId = tripRoute.get(tripId);
          if (!routeId) continue;
          const existing = representativeTripByRoute2.get(routeId);
          if (!existing || stops.length > existing.count) {
            representativeTripByRoute2.set(routeId, { tripId, count: stops.length });
          }
        }
        const routes2 = [];
        for (const [routeId, meta] of routesById2.entries()) {
          if (!meta) continue;
          const rep = representativeTripByRoute2.get(routeId);
          if (!rep) continue;
          const entries = (tripStops.get(rep.tripId) || []).slice().sort((a, b) => a.sequence - b.sequence);
          const stops = removeConsecutiveDuplicateCoords(entries.map((e) => ({ lat: e.lat, lng: e.lng })));
          if (stops.length < 2) continue;
          meta.stopPoints = sampleRouteStops(stops);
          meta.displayName = toDisplayRouteName(meta);
          routes2.push(meta);
        }
        routes2.sort((a, b) => a.displayName.localeCompare(b.displayName));
        console.log(`[DB] Loaded ${routes2.length} searchable bus/rail routes from DB`);
        return { routes: routes2, routesById: routesById2 };
      } catch (err) {
        console.error("[DB] Failed to build route search index from DB, falling back to CSV parsing", err);
      }
    }
    const stopsPath = path.join(GTFS_DATASET_DIR, "stops.txt");
    const routesPath = path.join(GTFS_DATASET_DIR, "routes.txt");
    const tripsPath = path.join(GTFS_DATASET_DIR, "trips.txt");
    const stopTimesPath = path.join(GTFS_DATASET_DIR, "stop_times.txt");
    if (!fs.existsSync(stopsPath) || !fs.existsSync(routesPath) || !fs.existsSync(tripsPath) || !fs.existsSync(stopTimesPath)) {
      return {
        routes: [],
        routesById: /* @__PURE__ */ new Map()
      };
    }
    const stopCoordsById = /* @__PURE__ */ new Map();
    {
      let headerParsed = false;
      let stopIdIndex = -1;
      let stopLatIndex = -1;
      let stopLonIndex = -1;
      const readStops = readline.createInterface({
        input: fs.createReadStream(stopsPath, { encoding: "utf-8" }),
        crlfDelay: Infinity
      });
      for await (const line of readStops) {
        if (!line) {
          continue;
        }
        if (!headerParsed) {
          const headers = parseCsvLine(line);
          stopIdIndex = headers.indexOf("stop_id");
          stopLatIndex = headers.indexOf("stop_lat");
          stopLonIndex = headers.indexOf("stop_lon");
          headerParsed = true;
          continue;
        }
        const fields = parseCsvLine(line);
        const stopId = stopIdIndex >= 0 ? String(fields[stopIdIndex] || "").trim() : "";
        if (!stopId) {
          continue;
        }
        const lat = parseGtfsNumber(fields[stopLatIndex], NaN);
        const lng = parseGtfsNumber(fields[stopLonIndex], NaN);
        if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
          continue;
        }
        stopCoordsById.set(stopId, { lat, lng });
      }
    }
    const routesById = /* @__PURE__ */ new Map();
    {
      let headerParsed = false;
      let routeIdIndex = -1;
      let routeShortNameIndex = -1;
      let routeLongNameIndex = -1;
      let routeTypeIndex = -1;
      let routeColorIndex = -1;
      const readRoutes = readline.createInterface({
        input: fs.createReadStream(routesPath, { encoding: "utf-8" }),
        crlfDelay: Infinity
      });
      for await (const line of readRoutes) {
        if (!line) {
          continue;
        }
        if (!headerParsed) {
          const headers = parseCsvLine(line);
          routeIdIndex = headers.indexOf("route_id");
          routeShortNameIndex = headers.indexOf("route_short_name");
          routeLongNameIndex = headers.indexOf("route_long_name");
          routeTypeIndex = headers.indexOf("route_type");
          routeColorIndex = headers.indexOf("route_color");
          headerParsed = true;
          continue;
        }
        const fields = parseCsvLine(line);
        const routeId = routeIdIndex >= 0 ? String(fields[routeIdIndex] || "").trim() : "";
        if (!routeId) {
          continue;
        }
        const routeType = parseGtfsNumber(fields[routeTypeIndex], 3);
        if (!isBusRouteType(routeType) && !isRailRouteType(routeType)) {
          continue;
        }
        const shortName = routeShortNameIndex >= 0 ? String(fields[routeShortNameIndex] || "").trim() : "";
        const longName = routeLongNameIndex >= 0 ? String(fields[routeLongNameIndex] || "").trim() : "";
        const color = getDeterministicRouteColor(routeId, routeColorIndex >= 0 ? fields[routeColorIndex] : "");
        routesById.set(routeId, {
          id: routeId,
          shortName,
          longName,
          color,
          routeType,
          stopPoints: []
        });
      }
    }
    const tripRouteById = /* @__PURE__ */ new Map();
    {
      let headerParsed = false;
      let tripIdIndex = -1;
      let routeIdIndex = -1;
      const readTrips = readline.createInterface({
        input: fs.createReadStream(tripsPath, { encoding: "utf-8" }),
        crlfDelay: Infinity
      });
      for await (const line of readTrips) {
        if (!line) {
          continue;
        }
        if (!headerParsed) {
          const headers = parseCsvLine(line);
          tripIdIndex = headers.indexOf("trip_id");
          routeIdIndex = headers.indexOf("route_id");
          headerParsed = true;
          continue;
        }
        const fields = parseCsvLine(line);
        const tripId = tripIdIndex >= 0 ? String(fields[tripIdIndex] || "").trim() : "";
        const routeId = routeIdIndex >= 0 ? String(fields[routeIdIndex] || "").trim() : "";
        if (!tripId || !routesById.has(routeId)) {
          continue;
        }
        tripRouteById.set(tripId, routeId);
      }
    }
    const tripStopCounts = /* @__PURE__ */ new Map();
    {
      let headerParsed = false;
      let tripIdIndex = -1;
      const readStopTimes = readline.createInterface({
        input: fs.createReadStream(stopTimesPath, { encoding: "utf-8" }),
        crlfDelay: Infinity
      });
      for await (const line of readStopTimes) {
        if (!line) {
          continue;
        }
        if (!headerParsed) {
          const headers = parseCsvLine(line);
          tripIdIndex = headers.indexOf("trip_id");
          headerParsed = true;
          continue;
        }
        const fields = parseCsvLine(line);
        const tripId = tripIdIndex >= 0 ? String(fields[tripIdIndex] || "").trim() : "";
        const routeId = tripRouteById.get(tripId);
        if (!tripId || !routeId) {
          continue;
        }
        tripStopCounts.set(tripId, (tripStopCounts.get(tripId) || 0) + 1);
      }
    }
    const representativeTripByRoute = /* @__PURE__ */ new Map();
    tripStopCounts.forEach((count, tripId) => {
      const routeId = tripRouteById.get(tripId);
      if (!routeId) {
        return;
      }
      const existing = representativeTripByRoute.get(routeId);
      if (!existing || count > existing.count) {
        representativeTripByRoute.set(routeId, { tripId, count });
      }
    });
    const representativeTripSet = new Set(Array.from(representativeTripByRoute.values()).map((entry) => entry.tripId));
    const stopEntriesByTrip = /* @__PURE__ */ new Map();
    {
      let headerParsed = false;
      let tripIdIndex = -1;
      let stopIdIndex = -1;
      let stopSequenceIndex = -1;
      const readStopTimes = readline.createInterface({
        input: fs.createReadStream(stopTimesPath, { encoding: "utf-8" }),
        crlfDelay: Infinity
      });
      for await (const line of readStopTimes) {
        if (!line) {
          continue;
        }
        if (!headerParsed) {
          const headers = parseCsvLine(line);
          tripIdIndex = headers.indexOf("trip_id");
          stopIdIndex = headers.indexOf("stop_id");
          stopSequenceIndex = headers.indexOf("stop_sequence");
          headerParsed = true;
          continue;
        }
        const fields = parseCsvLine(line);
        const tripId = tripIdIndex >= 0 ? String(fields[tripIdIndex] || "").trim() : "";
        if (!tripId || !representativeTripSet.has(tripId)) {
          continue;
        }
        const stopId = stopIdIndex >= 0 ? String(fields[stopIdIndex] || "").trim() : "";
        const sequence = parseGtfsNumber(fields[stopSequenceIndex], 0);
        const stopPoint = stopCoordsById.get(stopId);
        if (!stopId || !stopPoint) {
          continue;
        }
        if (!stopEntriesByTrip.has(tripId)) {
          stopEntriesByTrip.set(tripId, []);
        }
        stopEntriesByTrip.get(tripId).push({
          sequence,
          lat: stopPoint.lat,
          lng: stopPoint.lng
        });
      }
    }
    const routes = [];
    routesById.forEach((route, routeId) => {
      const representativeTrip = representativeTripByRoute.get(routeId);
      if (!representativeTrip) {
        return;
      }
      const entries = stopEntriesByTrip.get(representativeTrip.tripId) || [];
      entries.sort((a, b) => a.sequence - b.sequence);
      const stops = removeConsecutiveDuplicateCoords(entries.map((entry) => ({ lat: entry.lat, lng: entry.lng })));
      if (stops.length < 2) {
        return;
      }
      route.stopPoints = sampleRouteStops(stops);
      route.displayName = toDisplayRouteName(route);
      routes.push(route);
    });
    routes.sort((a, b) => a.displayName.localeCompare(b.displayName));
    console.log(`[GTFS] Loaded ${routes.length} searchable bus/rail routes`);
    return {
      routes,
      routesById
    };
  })();
  return gtfsRouteSearchIndexPromise;
};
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
  console.log(`[RouteGeometry] Loading GTFS route search index...`);
  const indexStartTime = performance.now();
  const { routesById } = await loadGtfsRouteSearchIndex();
  console.log(`[RouteGeometry] Index loaded in ${(performance.now() - indexStartTime).toFixed(0)}ms`);
  const route = routesById.get(normalizedRouteId);
  if (!route) {
    throw new Error(`Route ${normalizedRouteId} not found in index`);
  }
  const targetStopPoints = Array.isArray(route?.stopPoints) ? route.stopPoints : [];
  console.log(`[RouteGeometry] Route has ${targetStopPoints.length} stops`);
  if (targetStopPoints.length < 2) {
    throw new Error("Route not found or missing route geometry");
  }
  const isRailRoute = isRailRouteType(route?.routeType);
  console.log(`[RouteGeometry] Route type: ${isRailRoute ? "RAIL" : "BUS"}`);
  const geometryStartTime = performance.now();
  const geometry = isRailRoute ? await buildRoutePolylineOnRail(targetStopPoints) : await buildRoutePolylineOnRoad(targetStopPoints);
  console.log(`[RouteGeometry] Geometry built in ${(performance.now() - geometryStartTime).toFixed(0)}ms, source: ${geometry.source}, points: ${geometry.points?.length || 0}`);
  const payload = {
    routeId: route?.id || normalizedRouteId,
    displayName: route?.displayName || toDisplayRouteName(route) || normalizedRouteId,
    color: route?.color || getDeterministicRouteColor(normalizedRouteId),
    source: geometry.source,
    points: geometry.points
  };
  routeGeometryCache.set(routeCacheKey, payload);
  console.log(`[RouteGeometry] Geometry cached for future requests`);
  return payload;
};
var stopPointIndexMeta = {
  sourceSize: -1
};
var stopPointIndex = {
  points: [],
  buckets: /* @__PURE__ */ new Map()
};
var stopPointIndexPromise = null;
var ensureStopPointIndex = async () => {
  if (stopPointIndexPromise) {
    console.log("[Index] Index already building/built, returning cached promise");
    return stopPointIndexPromise;
  }
  console.log("[Index] Starting stop point index build...");
  const buildStartTime = performance.now();
  stopPointIndexPromise = (async () => {
    const result = await buildStopPointIndex();
    console.log(`[Index] Stop point index built in ${(performance.now() - buildStartTime).toFixed(0)}ms`);
    return result;
  })();
  return stopPointIndexPromise;
};
var buildStopPointIndex = async () => {
  const sourceStops = await getLocalStops();
  const { stopMetaById, stopMetricsById, routeMetaById } = await loadGtfsStopMetrics();
  const parentStationMemberCounts = /* @__PURE__ */ new Map();
  sourceStops.forEach((stop, index) => {
    const normalizedId = String(stop.id || `fallback-${index}`);
    const meta = stopMetaById.get(normalizedId);
    const parentStationId = String(meta?.parentStationId || "").trim();
    if (parentStationId) {
      parentStationMemberCounts.set(parentStationId, (parentStationMemberCounts.get(parentStationId) || 0) + 1);
    }
  });
  const stationHubs = /* @__PURE__ */ new Map();
  sourceStops.forEach((stop, index) => {
    const normalizedId = String(stop.id || `fallback-${index}`);
    const lat = Number(stop.lat);
    const lng = Number(stop.lng);
    if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
      return;
    }
    const meta = stopMetaById.get(normalizedId);
    const metrics = stopMetricsById.get(normalizedId) || { busTripsPerDay: 0, railTripsPerDay: 0 };
    const parentStationId = String(meta?.parentStationId || "").trim();
    const locationType = parseGtfsNumber(meta?.locationType, 0);
    const parentMemberCount = parentStationId ? parentStationMemberCounts.get(parentStationId) || 0 : 0;
    const ownParentMemberCount = parentStationMemberCounts.get(normalizedId) || 0;
    let hubKey = `stop:${normalizedId}`;
    if (parentStationId && parentMemberCount >= CENTRAL_STATION_MIN_MEMBERS) {
      hubKey = `parent:${parentStationId}`;
    } else if (locationType === 1 && ownParentMemberCount >= CENTRAL_STATION_MIN_MEMBERS) {
      hubKey = `parent:${normalizedId}`;
    }
    if (!stationHubs.has(hubKey)) {
      const hubStopMeta = hubKey.startsWith("parent:") ? stopMetaById.get(parentStationId) : meta;
      stationHubs.set(hubKey, {
        id: hubKey,
        name: hubStopMeta?.name || stop.name || `Stop ${normalizedId}`,
        sumLat: 0,
        sumLng: 0,
        members: 0,
        sumBusTripsPerDay: 0,
        sumRailTripsPerDay: 0,
        busRouteIds: /* @__PURE__ */ new Set(),
        railRouteIds: /* @__PURE__ */ new Set(),
        memberStopIds: /* @__PURE__ */ new Set()
      });
    }
    const hub = stationHubs.get(hubKey);
    hub.sumLat += lat;
    hub.sumLng += lng;
    hub.members += 1;
    hub.memberStopIds.add(normalizedId);
    hub.sumBusTripsPerDay += Number(metrics.busTripsPerDay || 0);
    hub.sumRailTripsPerDay += Number(metrics.railTripsPerDay || 0);
    (metrics.busRouteIds || []).forEach((routeId) => {
      if (hub.busRouteIds.size < 120) {
        hub.busRouteIds.add(routeId);
      }
    });
    (metrics.railRouteIds || []).forEach((routeId) => {
      if (hub.railRouteIds.size < 120) {
        hub.railRouteIds.add(routeId);
      }
    });
  });
  const normalizedStops = Array.from(stationHubs.values()).map((hub) => {
    const busesPerDay = Number(hub.sumBusTripsPerDay.toFixed(1));
    const railTripsPerDay = Number(hub.sumRailTripsPerDay.toFixed(1));
    const isTrainStation = railTripsPerDay > busesPerDay * 1.05 && railTripsPerDay >= 5;
    const busRouteEntries = Array.from(hub.busRouteIds).map((routeId) => {
      const routeMeta = routeMetaById.get(routeId);
      return {
        id: routeId,
        name: routeMeta?.displayName || routeId,
        color: routeMeta?.color || getDeterministicRouteColor(routeId)
      };
    }).sort((a, b) => a.name.localeCompare(b.name)).slice(0, 20);
    const railRouteEntries = Array.from(hub.railRouteIds).map((routeId) => {
      const routeMeta = routeMetaById.get(routeId);
      return {
        id: routeId,
        name: routeMeta?.displayName || routeId,
        color: routeMeta?.color || getDeterministicRouteColor(routeId)
      };
    }).sort((a, b) => a.name.localeCompare(b.name)).slice(0, 20);
    return {
      id: hub.id,
      lat: hub.sumLat / Math.max(1, hub.members),
      lng: hub.sumLng / Math.max(1, hub.members),
      name: hub.name,
      busesPerDay,
      railTripsPerDay,
      isTrainStation,
      stationStopCount: hub.members,
      busRouteEntries,
      railRouteEntries,
      memberStopIds: Array.from(hub.memberStopIds)
    };
  });
  const germanyStops = normalizedStops.filter((stop) => isInsideGermanyBorder(stop.lat, stop.lng));
  if (stopPointIndexMeta.sourceSize === germanyStops.length) {
    return stopPointIndex;
  }
  const buckets = /* @__PURE__ */ new Map();
  germanyStops.forEach((stop) => {
    const latBucket = Math.floor(stop.lat / STOP_POINT_BUCKET_DEGREES);
    const lngBucket = Math.floor(stop.lng / STOP_POINT_BUCKET_DEGREES);
    const key = `${latBucket}:${lngBucket}`;
    if (!buckets.has(key)) {
      buckets.set(key, []);
    }
    buckets.get(key).push(stop);
  });
  stopPointIndexMeta = {
    sourceSize: germanyStops.length
  };
  stopPointIndex = {
    points: germanyStops,
    buckets
  };
  return stopPointIndex;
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
      const limit = Math.max(maxPoints * 2, 1e3);
      const rows = await dbQuery(
        "SELECT stop_id as id, stop_lat as lat, stop_lon as lng FROM stops WHERE stop_lat >= $1 AND stop_lat <= $2 AND stop_lon >= $3 AND stop_lon <= $4 LIMIT $5",
        [south, north, west, east, limit]
      );
      const candidates2 = rows.map((r) => ({ id: String(r.id), lat: Number(r.lat), lng: Number(r.lng) }));
      const inBounds2 = candidates2.filter((point) => point.lat >= south && point.lat <= north && point.lng >= west && point.lng <= east && isInsideGermanyBorder(point.lat, point.lng));
      const sampled2 = maxPoints <= 0 ? inBounds2 : samplePoints(inBounds2, maxPoints);
      return {
        points: sampled2,
        totalInView: inBounds2.length,
        sampledCount: sampled2.length
      };
    } catch (err) {
      console.error("[DB] getStopPointsInBounds failed, falling back to index method", err);
    }
  }
  console.log("[Index] Ensuring stop point index...");
  const indexTime = performance.now();
  const { buckets } = await ensureStopPointIndex();
  console.log(`[Index] Index ready in ${(performance.now() - indexTime).toFixed(0)}ms`);
  const minLatBucket = Math.floor(south / STOP_POINT_BUCKET_DEGREES);
  const maxLatBucket = Math.floor(north / STOP_POINT_BUCKET_DEGREES);
  const minLngBucket = Math.floor(west / STOP_POINT_BUCKET_DEGREES);
  const maxLngBucket = Math.floor(east / STOP_POINT_BUCKET_DEGREES);
  console.log(`[Index] Querying buckets lat:[${minLatBucket}-${maxLatBucket}] lng:[${minLngBucket}-${maxLngBucket}]`);
  const candidates = [];
  for (let latBucket = minLatBucket; latBucket <= maxLatBucket; latBucket += 1) {
    for (let lngBucket = minLngBucket; lngBucket <= maxLngBucket; lngBucket += 1) {
      const bucketPoints = buckets.get(`${latBucket}:${lngBucket}`);
      if (bucketPoints?.length) {
        candidates.push(...bucketPoints);
      }
    }
  }
  console.log(`[Index] Found ${candidates.length} candidate points in buckets`);
  const filterTime = performance.now();
  const inBounds = candidates.filter((point) => point.lat >= south && point.lat <= north && point.lng >= west && point.lng <= east && isInsideGermanyBorder(point.lat, point.lng));
  console.log(`[Index] Filtered to ${inBounds.length} points in bounds (${(performance.now() - filterTime).toFixed(0)}ms)`);
  const sampled = maxPoints <= 0 ? inBounds : samplePoints(inBounds, maxPoints);
  console.log(`[Index] Sampled to ${sampled.length} points for response`);
  return {
    points: sampled,
    totalInView: inBounds.length,
    sampledCount: sampled.length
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
    return summaryCache.payload;
  }
  const { points } = await ensureStopPointIndex();
  const summary = summarizeStops(points);
  const localResult = {
    source: cachedDachStops.length > 0 ? "local-dataset-cache" : "local-dataset-fallback",
    updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
    error: "",
    summary
  };
  summaryCache.payload = localResult;
  summaryCache.expiresAt = Date.now() + CACHE_TTL_MS;
  return localResult;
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
  res.statusCode = 200;
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify(payload));
};
var busStopsApiPlugin = () => ({
  name: "bus-stops-api",
  configureServer(server) {
    server.middlewares.use(createBusStopsApiMiddleware());
    setTimeout(() => {
      ensureStopPointIndex().catch((err) => {
        console.warn("[BusStopsAPI] Failed to warm up stop point index:", err);
      });
      loadGtfsRouteSearchIndex().catch((err) => {
        console.warn("[BusStopsAPI] Failed to warm up route search index:", err);
      });
    }, 1e3);
  },
  configurePreviewServer(server) {
    server.middlewares.use(createBusStopsApiMiddleware());
    setTimeout(() => {
      ensureStopPointIndex().catch((err) => {
        console.warn("[BusStopsAPI] Failed to warm up stop point index:", err);
      });
      loadGtfsRouteSearchIndex().catch((err) => {
        console.warn("[BusStopsAPI] Failed to warm up route search index:", err);
      });
    }, 1e3);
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
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsidml0ZS5jb25maWcuanMiLCAic3JjL2RhdGEvZXVyb3BlQnVzU3RvcHMuanMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCJDOlxcXFxEb2t1bWVudGVcXFxcREhCV1xcXFxTZW1lc3Rlcl82XFxcXERhdGFfU2NpZW5jZVxcXFxCdXNTdG9wVHJhY2tlclwiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9maWxlbmFtZSA9IFwiQzpcXFxcRG9rdW1lbnRlXFxcXERIQldcXFxcU2VtZXN0ZXJfNlxcXFxEYXRhX1NjaWVuY2VcXFxcQnVzU3RvcFRyYWNrZXJcXFxcdml0ZS5jb25maWcuanNcIjtjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfaW1wb3J0X21ldGFfdXJsID0gXCJmaWxlOi8vL0M6L0Rva3VtZW50ZS9ESEJXL1NlbWVzdGVyXzYvRGF0YV9TY2llbmNlL0J1c1N0b3BUcmFja2VyL3ZpdGUuY29uZmlnLmpzXCI7aW1wb3J0IHsgZGVmaW5lQ29uZmlnIH0gZnJvbSAndml0ZSdcbmltcG9ydCByZWFjdCBmcm9tICdAdml0ZWpzL3BsdWdpbi1yZWFjdCdcbmltcG9ydCB0YWlsd2luZGNzcyBmcm9tICdAdGFpbHdpbmRjc3Mvdml0ZSdcbmltcG9ydCB7IGV1cm9wZUJ1c1N0b3BzIH0gZnJvbSAnLi9zcmMvZGF0YS9ldXJvcGVCdXNTdG9wcydcbmltcG9ydCBmcyBmcm9tICdmcydcbmltcG9ydCBwYXRoIGZyb20gJ3BhdGgnXG5pbXBvcnQgcmVhZGxpbmUgZnJvbSAncmVhZGxpbmUnXG5pbXBvcnQgeyBQb29sIH0gZnJvbSAncGcnXG5cbi8vIExvYWQgY2FjaGVkIERBQ0ggZGF0YSBvbiBzdGFydHVwXG5sZXQgY2FjaGVkRGFjaFN0b3BzID0gW11cbmNvbnN0IGNhY2hlRmlsZVBhdGggPSBwYXRoLmpvaW4ocHJvY2Vzcy5jd2QoKSwgJ3NyYy9kYXRhL2RhY2hCdXNTdG9wcy5qc29uJylcbnRyeSB7XG4gIGNvbnN0IGZpbGVDb250ZW50ID0gZnMucmVhZEZpbGVTeW5jKGNhY2hlRmlsZVBhdGgsICd1dGYtOCcpXG4gIGNhY2hlZERhY2hTdG9wcyA9IEpTT04ucGFyc2UoZmlsZUNvbnRlbnQpXG4gIGNvbnNvbGUubG9nKGBbQ2FjaGVdIExvYWRlZCAke2NhY2hlZERhY2hTdG9wcy5sZW5ndGh9IHN0b3BzIGZyb20gZGFjaEJ1c1N0b3BzLmpzb25gKVxufSBjYXRjaCAoZXJyKSB7XG4gIGNvbnNvbGUubG9nKCdbQ2FjaGVdIE5vIGNhY2hlZCBkYXRhIGF2YWlsYWJsZTsgdXNpbmcgbG9jYWwgR1RGUy1vbmx5IGZhbGxiYWNrJylcbn1cblxuLy8gSWYgREIgaXMgY29uZmlndXJlZCwgaWdub3JlIGxvY2FsIGNhY2hlZCBmaWxlIGFuZCBwcmVmZXIgREIgYXMgc2luZ2xlIHNvdXJjZSBvZiB0cnV0aFxuaWYgKFVTRV9EQikge1xuICBjYWNoZWREYWNoU3RvcHMgPSBbXVxuICBjb25zb2xlLmxvZygnW0NhY2hlXSBEQiBjb25maWd1cmVkIC0gaWdub3JpbmcgbG9jYWwgY2FjaGVkIGRhY2hCdXNTdG9wcy5qc29uJylcbiAgdHJ5IHtcbiAgICBpZiAoZnMuZXhpc3RzU3luYyhjYWNoZUZpbGVQYXRoKSkge1xuICAgICAgZnMudW5saW5rU3luYyhjYWNoZUZpbGVQYXRoKVxuICAgICAgY29uc29sZS5sb2coJ1tDYWNoZV0gRGVsZXRlZCBsb2NhbCBjYWNoZSBmaWxlIGRhY2hCdXNTdG9wcy5qc29uJylcbiAgICB9XG4gIH0gY2F0Y2ggKGVycikge1xuICAgIGNvbnNvbGUud2FybignW0NhY2hlXSBDb3VsZCBub3QgZGVsZXRlIGNhY2hlIGZpbGU6JywgZXJyKVxuICB9XG59XG5cbmxldCBnZXJtYW55Qm91bmRhcnlHZW9tZXRyaWVzID0gW11cbmNvbnN0IGdlcm1hbnlCb3VuZGFyeVBhdGggPSBwYXRoLmpvaW4ocHJvY2Vzcy5jd2QoKSwgJ3NyYy9kYXRhL2dlcm1hbnlCb3VuZGFyeS5nZW9qc29uJylcbnRyeSB7XG4gIGNvbnN0IGZpbGVDb250ZW50ID0gZnMucmVhZEZpbGVTeW5jKGdlcm1hbnlCb3VuZGFyeVBhdGgsICd1dGYtOCcpXG4gIGNvbnN0IHBhcnNlZCA9IEpTT04ucGFyc2UoZmlsZUNvbnRlbnQpXG5cbiAgaWYgKHBhcnNlZD8udHlwZSA9PT0gJ0ZlYXR1cmVDb2xsZWN0aW9uJyAmJiBwYXJzZWQuZmVhdHVyZXM/Lmxlbmd0aCA+IDApIHtcbiAgICBnZXJtYW55Qm91bmRhcnlHZW9tZXRyaWVzID0gcGFyc2VkLmZlYXR1cmVzXG4gICAgICAubWFwKChmZWF0dXJlKSA9PiBmZWF0dXJlPy5nZW9tZXRyeSlcbiAgICAgIC5maWx0ZXIoKGdlb21ldHJ5KSA9PiBnZW9tZXRyeT8udHlwZSA9PT0gJ1BvbHlnb24nIHx8IGdlb21ldHJ5Py50eXBlID09PSAnTXVsdGlQb2x5Z29uJylcbiAgfSBlbHNlIGlmIChwYXJzZWQ/LnR5cGUgPT09ICdGZWF0dXJlJykge1xuICAgIGlmIChwYXJzZWQuZ2VvbWV0cnk/LnR5cGUgPT09ICdQb2x5Z29uJyB8fCBwYXJzZWQuZ2VvbWV0cnk/LnR5cGUgPT09ICdNdWx0aVBvbHlnb24nKSB7XG4gICAgICBnZXJtYW55Qm91bmRhcnlHZW9tZXRyaWVzID0gW3BhcnNlZC5nZW9tZXRyeV1cbiAgICB9XG4gIH0gZWxzZSBpZiAocGFyc2VkPy50eXBlID09PSAnUG9seWdvbicgfHwgcGFyc2VkPy50eXBlID09PSAnTXVsdGlQb2x5Z29uJykge1xuICAgIGdlcm1hbnlCb3VuZGFyeUdlb21ldHJpZXMgPSBbcGFyc2VkXVxuICB9XG5cbiAgaWYgKGdlcm1hbnlCb3VuZGFyeUdlb21ldHJpZXMubGVuZ3RoID4gMCkge1xuICAgIGNvbnNvbGUubG9nKGBbQm91bmRhcnldIExvYWRlZCBHZXJtYW55IGJvdW5kYXJ5IGdlb21ldHJ5ICgke2dlcm1hbnlCb3VuZGFyeUdlb21ldHJpZXMubGVuZ3RofSBwYXJ0cylgKVxuICB9IGVsc2Uge1xuICAgIGNvbnNvbGUud2FybignW0JvdW5kYXJ5XSBObyB1c2FibGUgZ2VvbWV0cnkgaW4gZ2VybWFueUJvdW5kYXJ5Lmdlb2pzb247IGZhbGxpbmcgYmFjayB0byBib3VuZGluZyBib3ggY2xpcHBpbmcnKVxuICB9XG59IGNhdGNoIChlcnIpIHtcbiAgY29uc29sZS53YXJuKCdbQm91bmRhcnldIENvdWxkIG5vdCBsb2FkIGdlcm1hbnlCb3VuZGFyeS5nZW9qc29uOyBmYWxsaW5nIGJhY2sgdG8gYm91bmRpbmcgYm94IGNsaXBwaW5nJylcbn1cblxuY29uc3QgREFDSF9CT1VORFMgPSB7XG4gIG1pbkxvbjogNS44LFxuICBtaW5MYXQ6IDQ1LjcsXG4gIG1heExvbjogMTUuMyxcbiAgbWF4TGF0OiA1NS4xLFxufVxuXG5jb25zdCBHRVJNQU5ZX0dSSURfQk9VTkRTID0ge1xuICBtaW5Mb246IDUuNSxcbiAgbWluTGF0OiA0Ny4wLFxuICBtYXhMb246IDE1LjYsXG4gIG1heExhdDogNTUuMixcbn1cblxuY29uc3QgcG9pbnRJblJpbmcgPSAobG5nLCBsYXQsIHJpbmcpID0+IHtcbiAgbGV0IGluc2lkZSA9IGZhbHNlXG5cbiAgZm9yIChsZXQgaSA9IDAsIGogPSByaW5nLmxlbmd0aCAtIDE7IGkgPCByaW5nLmxlbmd0aDsgaiA9IGksIGkgKz0gMSkge1xuICAgIGNvbnN0IHhpID0gcmluZ1tpXVswXVxuICAgIGNvbnN0IHlpID0gcmluZ1tpXVsxXVxuICAgIGNvbnN0IHhqID0gcmluZ1tqXVswXVxuICAgIGNvbnN0IHlqID0gcmluZ1tqXVsxXVxuXG4gICAgY29uc3QgaW50ZXJzZWN0cyA9ICgoeWkgPiBsYXQpICE9PSAoeWogPiBsYXQpKVxuICAgICAgJiYgKGxuZyA8ICgoeGogLSB4aSkgKiAobGF0IC0geWkpKSAvICgoeWogLSB5aSkgfHwgMWUtMTIpICsgeGkpXG5cbiAgICBpZiAoaW50ZXJzZWN0cykge1xuICAgICAgaW5zaWRlID0gIWluc2lkZVxuICAgIH1cbiAgfVxuXG4gIHJldHVybiBpbnNpZGVcbn1cblxuY29uc3QgcG9pbnRJblBvbHlnb24gPSAobG5nLCBsYXQsIHBvbHlnb25Db29yZGluYXRlcykgPT4ge1xuICBpZiAoIXBvbHlnb25Db29yZGluYXRlcz8ubGVuZ3RoKSB7XG4gICAgcmV0dXJuIGZhbHNlXG4gIH1cblxuICBjb25zdCBbb3V0ZXJSaW5nLCAuLi5ob2xlc10gPSBwb2x5Z29uQ29vcmRpbmF0ZXNcblxuICBpZiAoIXBvaW50SW5SaW5nKGxuZywgbGF0LCBvdXRlclJpbmcpKSB7XG4gICAgcmV0dXJuIGZhbHNlXG4gIH1cblxuICBmb3IgKGNvbnN0IGhvbGUgb2YgaG9sZXMpIHtcbiAgICBpZiAocG9pbnRJblJpbmcobG5nLCBsYXQsIGhvbGUpKSB7XG4gICAgICByZXR1cm4gZmFsc2VcbiAgICB9XG4gIH1cblxuICByZXR1cm4gdHJ1ZVxufVxuXG5jb25zdCBpc0luc2lkZUdlcm1hbnlCb3JkZXIgPSAobGF0LCBsbmcpID0+IHtcbiAgaWYgKFxuICAgIGxhdCA8IEdFUk1BTllfR1JJRF9CT1VORFMubWluTGF0XG4gICAgfHwgbGF0ID4gR0VSTUFOWV9HUklEX0JPVU5EUy5tYXhMYXRcbiAgICB8fCBsbmcgPCBHRVJNQU5ZX0dSSURfQk9VTkRTLm1pbkxvblxuICAgIHx8IGxuZyA+IEdFUk1BTllfR1JJRF9CT1VORFMubWF4TG9uXG4gICkge1xuICAgIHJldHVybiBmYWxzZVxuICB9XG5cbiAgaWYgKCFnZXJtYW55Qm91bmRhcnlHZW9tZXRyaWVzLmxlbmd0aCkge1xuICAgIHJldHVybiB0cnVlXG4gIH1cblxuICByZXR1cm4gZ2VybWFueUJvdW5kYXJ5R2VvbWV0cmllcy5zb21lKChnZW9tZXRyeSkgPT4ge1xuICAgIGlmIChnZW9tZXRyeS50eXBlID09PSAnUG9seWdvbicpIHtcbiAgICAgIHJldHVybiBwb2ludEluUG9seWdvbihsbmcsIGxhdCwgZ2VvbWV0cnkuY29vcmRpbmF0ZXMpXG4gICAgfVxuXG4gICAgaWYgKGdlb21ldHJ5LnR5cGUgPT09ICdNdWx0aVBvbHlnb24nKSB7XG4gICAgICByZXR1cm4gZ2VvbWV0cnkuY29vcmRpbmF0ZXMuc29tZSgocG9seWdvbkNvb3JkaW5hdGVzKSA9PlxuICAgICAgICBwb2ludEluUG9seWdvbihsbmcsIGxhdCwgcG9seWdvbkNvb3JkaW5hdGVzKVxuICAgICAgKVxuICAgIH1cblxuICAgIHJldHVybiBmYWxzZVxuICB9KVxufVxuXG5jb25zdCBDQUNIRV9UVExfTVMgPSAxMDAwICogNjAgKiAzMFxuY29uc3QgVElMRV9DT0xVTU5TID0gNFxuY29uc3QgVElMRV9ST1dTID0gNFxuY29uc3QgTUFYX0NPTkNVUlJFTlRfVElMRVMgPSAxXG5jb25zdCBERU5TSVRZX0NFTExfU0laRV9NRVRFUlMgPSAzMDAwXG5jb25zdCBPVkVSUEFTU19SRVFVRVNUX1RJTUVPVVRfTVMgPSA2MDAwMFxuY29uc3QgU1RPUF9QT0lOVF9CVUNLRVRfREVHUkVFUyA9IDAuMVxuY29uc3QgTUFYX1NUT1BfUE9JTlRTX1JFU1BPTlNFID0gMTIwMDBcbmNvbnN0IENFTlRSQUxfU1RBVElPTl9NSU5fTUVNQkVSUyA9IDRcbmNvbnN0IE1BWF9ST1VURV9TSEFQRV9QT0lOVFMgPSA4MFxuY29uc3QgUk9VVEVfU0VBUkNIX0RFRkFVTFRfTElNSVQgPSAyMFxuY29uc3QgT1NSTV9ST1VURV9FTkRQT0lOVCA9ICdodHRwczovL3JvdXRlci5wcm9qZWN0LW9zcm0ub3JnL3JvdXRlL3YxL2RyaXZpbmcvJ1xuY29uc3QgUkFJTF9PVkVSUEFTU19USU1FT1VUX01TID0gNzAwMFxuY29uc3QgUkFJTF9TVE9QX1NOQVBfTUFYX0RJU1RBTkNFX01FVEVSUyA9IDE4MDBcbmNvbnN0IFJBSUxfVFJBQ0tTX1FVRVJZX1BBRERJTkdfREVHUkVFUyA9IDAuMDhcbmNvbnN0IFJBSUxXQVlfVFlQRVNfUEFUVEVSTiA9ICdyYWlsfGxpZ2h0X3JhaWx8c3Vid2F5fHRyYW18bmFycm93X2dhdWdlfG1vbm9yYWlsJ1xuY29uc3QgT1ZFUlBBU1NfRU5EUE9JTlRTID0gW1xuICAnaHR0cHM6Ly9vdmVycGFzcy5rdW1pLnN5c3RlbXMvYXBpL2ludGVycHJldGVyJyxcbiAgJ2h0dHBzOi8vb3ZlcnBhc3MucHJpdmF0ZS5jb2ZmZWUvYXBpL2ludGVycHJldGVyJyxcbl1cblxuY29uc3QgYnVpbGRUaWxlcyA9IChib3VuZHMpID0+IHtcbiAgY29uc3QgbG5nU3BhbiA9IChib3VuZHMubWF4TG9uIC0gYm91bmRzLm1pbkxvbikgLyBUSUxFX0NPTFVNTlNcbiAgY29uc3QgbGF0U3BhbiA9IChib3VuZHMubWF4TGF0IC0gYm91bmRzLm1pbkxhdCkgLyBUSUxFX1JPV1NcblxuICBjb25zdCB0aWxlcyA9IFtdXG5cbiAgZm9yIChsZXQgcm93ID0gMDsgcm93IDwgVElMRV9ST1dTOyByb3cgKz0gMSkge1xuICAgIGZvciAobGV0IGNvbHVtbiA9IDA7IGNvbHVtbiA8IFRJTEVfQ09MVU1OUzsgY29sdW1uICs9IDEpIHtcbiAgICAgIGNvbnN0IG1pbkxvbiA9IGJvdW5kcy5taW5Mb24gKyBjb2x1bW4gKiBsbmdTcGFuXG4gICAgICBjb25zdCBtYXhMb24gPSBjb2x1bW4gPT09IFRJTEVfQ09MVU1OUyAtIDEgPyBib3VuZHMubWF4TG9uIDogbWluTG9uICsgbG5nU3BhblxuICAgICAgY29uc3QgbWluTGF0ID0gYm91bmRzLm1pbkxhdCArIHJvdyAqIGxhdFNwYW5cbiAgICAgIGNvbnN0IG1heExhdCA9IHJvdyA9PT0gVElMRV9ST1dTIC0gMSA/IGJvdW5kcy5tYXhMYXQgOiBtaW5MYXQgKyBsYXRTcGFuXG5cbiAgICAgIHRpbGVzLnB1c2goeyBtaW5MYXQsIG1pbkxvbiwgbWF4TGF0LCBtYXhMb24gfSlcbiAgICB9XG4gIH1cblxuICByZXR1cm4gdGlsZXNcbn1cblxuY29uc3QgY3JlYXRlT3ZlcnBhc3NUaWxlUXVlcnkgPSAodGlsZSkgPT4gYFxuW291dDpqc29uXVt0aW1lb3V0OjE4MF07XG4oXG4gIG5vZGVbXCJoaWdod2F5XCI9XCJidXNfc3RvcFwiXSgke3RpbGUubWluTGF0fSwke3RpbGUubWluTG9ufSwke3RpbGUubWF4TGF0fSwke3RpbGUubWF4TG9ufSk7XG4gIG5vZGVbXCJwdWJsaWNfdHJhbnNwb3J0XCI9XCJwbGF0Zm9ybVwiXVtcImJ1c1wiPVwieWVzXCJdKCR7dGlsZS5taW5MYXR9LCR7dGlsZS5taW5Mb259LCR7dGlsZS5tYXhMYXR9LCR7dGlsZS5tYXhMb259KTtcbiAgbm9kZVtcInB1YmxpY190cmFuc3BvcnRcIj1cInN0b3BfcG9zaXRpb25cIl1bXCJidXNcIj1cInllc1wiXSgke3RpbGUubWluTGF0fSwke3RpbGUubWluTG9ufSwke3RpbGUubWF4TGF0fSwke3RpbGUubWF4TG9ufSk7XG4gIG5vZGVbXCJhbWVuaXR5XCI9XCJidXNfc3RhdGlvblwiXSgke3RpbGUubWluTGF0fSwke3RpbGUubWluTG9ufSwke3RpbGUubWF4TGF0fSwke3RpbGUubWF4TG9ufSk7XG4gIHdheVtcImhpZ2h3YXlcIj1cImJ1c19zdG9wXCJdKCR7dGlsZS5taW5MYXR9LCR7dGlsZS5taW5Mb259LCR7dGlsZS5tYXhMYXR9LCR7dGlsZS5tYXhMb259KTtcbiAgd2F5W1wicHVibGljX3RyYW5zcG9ydFwiPVwicGxhdGZvcm1cIl1bXCJidXNcIj1cInllc1wiXSgke3RpbGUubWluTGF0fSwke3RpbGUubWluTG9ufSwke3RpbGUubWF4TGF0fSwke3RpbGUubWF4TG9ufSk7XG4gIHdheVtcInB1YmxpY190cmFuc3BvcnRcIj1cInN0b3BfcG9zaXRpb25cIl1bXCJidXNcIj1cInllc1wiXSgke3RpbGUubWluTGF0fSwke3RpbGUubWluTG9ufSwke3RpbGUubWF4TGF0fSwke3RpbGUubWF4TG9ufSk7XG4gIHdheVtcImFtZW5pdHlcIj1cImJ1c19zdGF0aW9uXCJdKCR7dGlsZS5taW5MYXR9LCR7dGlsZS5taW5Mb259LCR7dGlsZS5tYXhMYXR9LCR7dGlsZS5tYXhMb259KTtcbik7XG5vdXQgY2VudGVyIHF0O1xuYFxuXG5jb25zdCBtYXBPdmVycGFzc0VsZW1lbnRzID0gKGVsZW1lbnRzID0gW10pID0+IHtcbiAgY29uc3QgbWFwcGVkID0gW11cblxuICBlbGVtZW50cy5mb3JFYWNoKChlbGVtZW50KSA9PiB7XG4gICAgY29uc3QgbGF0ID0gZWxlbWVudC50eXBlID09PSAnbm9kZScgPyBlbGVtZW50LmxhdCA6IGVsZW1lbnQuY2VudGVyPy5sYXRcbiAgICBjb25zdCBsbmcgPSBlbGVtZW50LnR5cGUgPT09ICdub2RlJyA/IGVsZW1lbnQubG9uIDogZWxlbWVudC5jZW50ZXI/LmxvblxuXG4gICAgaWYgKHR5cGVvZiBsYXQgIT09ICdudW1iZXInIHx8IHR5cGVvZiBsbmcgIT09ICdudW1iZXInKSB7XG4gICAgICByZXR1cm5cbiAgICB9XG5cbiAgICBtYXBwZWQucHVzaCh7XG4gICAgICBpZDogYCR7ZWxlbWVudC50eXBlfToke2VsZW1lbnQuaWR9YCxcbiAgICAgIGxhdCxcbiAgICAgIGxuZyxcbiAgICB9KVxuICB9KVxuXG4gIHJldHVybiBtYXBwZWRcbn1cblxuY29uc3QgbWFwRmFsbGJhY2tTdG9wcyA9IChzdG9wcykgPT5cbiAgc3RvcHMubWFwKChzdG9wLCBpbmRleCkgPT4gKHtcbiAgICBpZDogc3RvcC5pZCB8fCBgZmFsbGJhY2stJHtpbmRleH1gLFxuICAgIGxhdDogTnVtYmVyKHN0b3AubGF0KSxcbiAgICBsbmc6IE51bWJlcihzdG9wLmxuZyksXG4gIH0pKVxuXG5jb25zdCBnZXRMb2NhbFN0b3BzID0gKCkgPT4ge1xuICAvLyBQcmVmZXIgREIgaWYgY29uZmlndXJlZDsgb3RoZXJ3aXNlIHByZWZlciBjYWNoZWQgREFDSCBkYXRhLCB0aGVuIGV1cm9wZUJ1c1N0b3BzXG4gIGlmIChVU0VfREIpIHtcbiAgICByZXR1cm4gKGFzeW5jICgpID0+IHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnNvbGUubG9nKCdbREJdIEZldGNoaW5nIGFsbCBzdG9wcyBmcm9tIERCJylcbiAgICAgICAgY29uc3Qgcm93cyA9IGF3YWl0IGRiUXVlcnkoJ1NFTEVDVCBzdG9wX2lkIGFzIGlkLCBzdG9wX2xhdCBhcyBsYXQsIHN0b3BfbG9uIGFzIGxuZyBGUk9NIHN0b3BzJylcbiAgICAgICAgcmV0dXJuIHJvd3MubWFwKChyKSA9PiAoeyBpZDogU3RyaW5nKHIuaWQpLCBsYXQ6IE51bWJlcihyLmxhdCksIGxuZzogTnVtYmVyKHIubG5nKSB9KSlcbiAgICAgIH0gY2F0Y2ggKGVycikge1xuICAgICAgICBjb25zb2xlLmVycm9yKCdbREJdIEZhaWxlZCB0byBmZXRjaCBzdG9wcywgZmFsbGluZyBiYWNrIHRvIGxvY2FsIGNhY2hlJywgZXJyKVxuICAgICAgICByZXR1cm4gY2FjaGVkRGFjaFN0b3BzICYmIGNhY2hlZERhY2hTdG9wcy5sZW5ndGggPiAwID8gY2FjaGVkRGFjaFN0b3BzIDogZXVyb3BlQnVzU3RvcHNcbiAgICAgIH1cbiAgICB9KSgpXG4gIH1cblxuICBpZiAoY2FjaGVkRGFjaFN0b3BzICYmIGNhY2hlZERhY2hTdG9wcy5sZW5ndGggPiAwKSB7XG4gICAgcmV0dXJuIGNhY2hlZERhY2hTdG9wc1xuICB9XG5cbiAgcmV0dXJuIGV1cm9wZUJ1c1N0b3BzXG59XG5cbmNvbnN0IHBhcnNlQ3N2TGluZSA9IChsaW5lKSA9PiB7XG4gIGNvbnN0IGZpZWxkcyA9IFtdXG4gIGxldCBjdXJyZW50ID0gJydcbiAgbGV0IGluUXVvdGVzID0gZmFsc2VcblxuICBmb3IgKGxldCBpbmRleCA9IDA7IGluZGV4IDwgbGluZS5sZW5ndGg7IGluZGV4ICs9IDEpIHtcbiAgICBjb25zdCBjaGFyID0gbGluZVtpbmRleF1cbiAgICBjb25zdCBuZXh0ID0gbGluZVtpbmRleCArIDFdXG5cbiAgICBpZiAoY2hhciA9PT0gJ1wiJykge1xuICAgICAgaWYgKGluUXVvdGVzICYmIG5leHQgPT09ICdcIicpIHtcbiAgICAgICAgY3VycmVudCArPSAnXCInXG4gICAgICAgIGluZGV4ICs9IDFcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGluUXVvdGVzID0gIWluUXVvdGVzXG4gICAgICB9XG4gICAgfSBlbHNlIGlmIChjaGFyID09PSAnLCcgJiYgIWluUXVvdGVzKSB7XG4gICAgICBmaWVsZHMucHVzaChjdXJyZW50KVxuICAgICAgY3VycmVudCA9ICcnXG4gICAgfSBlbHNlIHtcbiAgICAgIGN1cnJlbnQgKz0gY2hhclxuICAgIH1cbiAgfVxuXG4gIGZpZWxkcy5wdXNoKGN1cnJlbnQpXG4gIHJldHVybiBmaWVsZHNcbn1cblxuY29uc3QgR1RGU19EQVRBU0VUX0NBTkRJREFURVMgPSBbXG4gIHBhdGguam9pbihwcm9jZXNzLmN3ZCgpLCAnc3JjL2Fzc2V0cy9CdXNTdG9wRGF0YXNldCcpLFxuICBwYXRoLmpvaW4ocHJvY2Vzcy5jd2QoKSwgJ3NyYy9CdXNTdG9wRGF0YXNldCcpLFxuXVxuY29uc3QgR1RGU19EQVRBU0VUX0RJUiA9IEdURlNfREFUQVNFVF9DQU5ESURBVEVTLmZpbmQoKGNhbmRpZGF0ZVBhdGgpID0+IGZzLmV4aXN0c1N5bmMoY2FuZGlkYXRlUGF0aCkpXG4gIHx8IEdURlNfREFUQVNFVF9DQU5ESURBVEVTWzBdXG5jb25zdCBCVVNfUk9VVEVfVFlQRVMgPSBuZXcgU2V0KFszLCAxMSwgNzAwLCA3MDEsIDcwMiwgNzA0LCA3MTUsIDcxNl0pXG5jb25zdCBSQUlMX1JPVVRFX1RZUEVTID0gbmV3IFNldChbMCwgMSwgMiwgNSwgNiwgNywgMTIsIDEwMCwgMTAxLCAxMDIsIDEwNiwgMTA5XSlcblxuaWYgKCFmcy5leGlzdHNTeW5jKEdURlNfREFUQVNFVF9ESVIpKSB7XG4gIGNvbnNvbGUud2FybihgW0dURlNdIERhdGFzZXQgZGlyZWN0b3J5IG5vdCBmb3VuZCBhdCAke0dURlNfREFUQVNFVF9ESVJ9YClcbn1cblxuLy8gRGF0YWJhc2UgY29uZmlndXJhdGlvbiAoUG9zdGdyZVNRTCkuIFByZWZlciBlbnZpcm9ubWVudCB2YXJpYWJsZXM7IGZhbGwgYmFjayB0byBwcm92aWRlZCBkZWZhdWx0cy5cbmNvbnN0IERCX0hPU1QgPSBwcm9jZXNzLmVudi5EQl9IT1NUIHx8ICcxMC41MC4xNS44NCdcbmNvbnN0IERCX1BPUlQgPSBOdW1iZXIocHJvY2Vzcy5lbnYuREJfUE9SVCB8fCA1NDMyKVxuY29uc3QgREJfVVNFUiA9IHByb2Nlc3MuZW52LkRCX1VTRVIgfHwgJ29uMjNkMmc0J1xuY29uc3QgREJfTkFNRSA9IHByb2Nlc3MuZW52LkRCX05BTUUgfHwgJ29uMjNkMmc0J1xuY29uc3QgREJfUEFTU1dPUkQgPSBwcm9jZXNzLmVudi5EQl9QQVNTV09SRCB8fCBwcm9jZXNzLmVudi5QR19QQVNTV09SRCB8fCAnJ1xuXG5jb25zdCBVU0VfREIgPSBCb29sZWFuKERCX0hPU1QgJiYgREJfVVNFUiAmJiBEQl9OQU1FICYmIERCX1BBU1NXT1JEKVxuXG5sZXQgZGJQb29sID0gbnVsbFxuY29uc3QgZ2V0RGJQb29sID0gKCkgPT4ge1xuICBpZiAoIWRiUG9vbCkge1xuICAgIGRiUG9vbCA9IG5ldyBQb29sKHsgaG9zdDogREJfSE9TVCwgcG9ydDogREJfUE9SVCwgdXNlcjogREJfVVNFUiwgZGF0YWJhc2U6IERCX05BTUUsIHBhc3N3b3JkOiBEQl9QQVNTV09SRCwgbWF4OiAxMCB9KVxuICAgIGRiUG9vbC5vbignZXJyb3InLCAoZXJyKSA9PiBjb25zb2xlLmVycm9yKCdbREJdIFVuZXhwZWN0ZWQgZXJyb3Igb24gaWRsZSBjbGllbnQnLCBlcnIpKVxuICAgIGNvbnNvbGUubG9nKCdbREJdIFBvc3RncmVTUUwgcG9vbCBjcmVhdGVkJywgVVNFX0RCID8gJyhlbmFibGVkKScgOiAnKGRpc2FibGVkIC0gbWlzc2luZyBwYXNzd29yZCknKVxuICB9XG4gIHJldHVybiBkYlBvb2xcbn1cblxuY29uc3QgZGJRdWVyeSA9IGFzeW5jICh0ZXh0LCBwYXJhbXMgPSBbXSkgPT4ge1xuICBjb25zdCBwb29sID0gZ2V0RGJQb29sKClcbiAgY29uc3QgY2xpZW50ID0gYXdhaXQgcG9vbC5jb25uZWN0KClcbiAgdHJ5IHtcbiAgICBjb25zdCByZXMgPSBhd2FpdCBjbGllbnQucXVlcnkodGV4dCwgcGFyYW1zKVxuICAgIHJldHVybiByZXMucm93c1xuICB9IGZpbmFsbHkge1xuICAgIGNsaWVudC5yZWxlYXNlKClcbiAgfVxufVxuXG5jb25zdCBwYXJzZUd0ZnNOdW1iZXIgPSAodmFsdWUsIGZhbGxiYWNrID0gMCkgPT4ge1xuICBjb25zdCBwYXJzZWQgPSBOdW1iZXIodmFsdWUpXG4gIHJldHVybiBOdW1iZXIuaXNGaW5pdGUocGFyc2VkKSA/IHBhcnNlZCA6IGZhbGxiYWNrXG59XG5cbmNvbnN0IHRvUm91dGVEaXNwbGF5TmFtZSA9ICh7IGlkID0gJycsIHNob3J0TmFtZSA9ICcnLCBsb25nTmFtZSA9ICcnIH0pID0+IHtcbiAgY29uc3Qgc2hvcnQgPSBTdHJpbmcoc2hvcnROYW1lIHx8ICcnKS50cmltKClcbiAgY29uc3QgbG9uZyA9IFN0cmluZyhsb25nTmFtZSB8fCAnJykudHJpbSgpXG5cbiAgaWYgKHNob3J0ICYmIGxvbmcpIHtcbiAgICByZXR1cm4gYCR7c2hvcnR9IC0gJHtsb25nfWBcbiAgfVxuXG4gIGlmIChzaG9ydCkge1xuICAgIHJldHVybiBzaG9ydFxuICB9XG5cbiAgaWYgKGxvbmcpIHtcbiAgICByZXR1cm4gbG9uZ1xuICB9XG5cbiAgcmV0dXJuIFN0cmluZyhpZCB8fCAnJykudHJpbSgpXG59XG5cbmNvbnN0IHRvR3Rmc0RhdGVOdW1iZXIgPSAoZGF0ZSkgPT4ge1xuICBjb25zdCB5ZWFyID0gZGF0ZS5nZXRVVENGdWxsWWVhcigpXG4gIGNvbnN0IG1vbnRoID0gU3RyaW5nKGRhdGUuZ2V0VVRDTW9udGgoKSArIDEpLnBhZFN0YXJ0KDIsICcwJylcbiAgY29uc3QgZGF5ID0gU3RyaW5nKGRhdGUuZ2V0VVRDRGF0ZSgpKS5wYWRTdGFydCgyLCAnMCcpXG4gIHJldHVybiBOdW1iZXIoYCR7eWVhcn0ke21vbnRofSR7ZGF5fWApXG59XG5cbmNvbnN0IGlzQnVzUm91dGVUeXBlID0gKHJvdXRlVHlwZSkgPT4ge1xuICBjb25zdCBudW1lcmljVHlwZSA9IHBhcnNlR3Rmc051bWJlcihyb3V0ZVR5cGUsIE5hTilcblxuICBpZiAoTnVtYmVyLmlzTmFOKG51bWVyaWNUeXBlKSkge1xuICAgIHJldHVybiB0cnVlXG4gIH1cblxuICBpZiAoQlVTX1JPVVRFX1RZUEVTLmhhcyhudW1lcmljVHlwZSkpIHtcbiAgICByZXR1cm4gdHJ1ZVxuICB9XG5cbiAgcmV0dXJuIG51bWVyaWNUeXBlID49IDcwMCAmJiBudW1lcmljVHlwZSA8IDgwMFxufVxuXG5jb25zdCBpc1JhaWxSb3V0ZVR5cGUgPSAocm91dGVUeXBlKSA9PiB7XG4gIGNvbnN0IG51bWVyaWNUeXBlID0gcGFyc2VHdGZzTnVtYmVyKHJvdXRlVHlwZSwgTmFOKVxuICBpZiAoTnVtYmVyLmlzTmFOKG51bWVyaWNUeXBlKSkge1xuICAgIHJldHVybiBmYWxzZVxuICB9XG5cbiAgaWYgKFJBSUxfUk9VVEVfVFlQRVMuaGFzKG51bWVyaWNUeXBlKSkge1xuICAgIHJldHVybiB0cnVlXG4gIH1cblxuICByZXR1cm4gbnVtZXJpY1R5cGUgPj0gMTAwICYmIG51bWVyaWNUeXBlIDwgMjAwXG59XG5cbmxldCBndGZzU3RvcE1ldHJpY3NQcm9taXNlID0gbnVsbFxuXG5jb25zdCBsb2FkR3Rmc1N0b3BNZXRyaWNzID0gYXN5bmMgKCkgPT4ge1xuICBpZiAoZ3Rmc1N0b3BNZXRyaWNzUHJvbWlzZSkge1xuICAgIHJldHVybiBndGZzU3RvcE1ldHJpY3NQcm9taXNlXG4gIH1cblxuICBndGZzU3RvcE1ldHJpY3NQcm9taXNlID0gKGFzeW5jICgpID0+IHtcbiAgICBjb25zdCBzdG9wc1BhdGggPSBwYXRoLmpvaW4oR1RGU19EQVRBU0VUX0RJUiwgJ3N0b3BzLnR4dCcpXG4gICAgY29uc3Qgcm91dGVzUGF0aCA9IHBhdGguam9pbihHVEZTX0RBVEFTRVRfRElSLCAncm91dGVzLnR4dCcpXG4gICAgY29uc3QgdHJpcHNQYXRoID0gcGF0aC5qb2luKEdURlNfREFUQVNFVF9ESVIsICd0cmlwcy50eHQnKVxuICAgIGNvbnN0IGNhbGVuZGFyUGF0aCA9IHBhdGguam9pbihHVEZTX0RBVEFTRVRfRElSLCAnY2FsZW5kYXIudHh0JylcbiAgICBjb25zdCBjYWxlbmRhckRhdGVzUGF0aCA9IHBhdGguam9pbihHVEZTX0RBVEFTRVRfRElSLCAnY2FsZW5kYXJfZGF0ZXMudHh0JylcbiAgICBjb25zdCBzdG9wVGltZXNQYXRoID0gcGF0aC5qb2luKEdURlNfREFUQVNFVF9ESVIsICdzdG9wX3RpbWVzLnR4dCcpXG5cbiAgICBpZiAoIWZzLmV4aXN0c1N5bmMoc3RvcFRpbWVzUGF0aCkgfHwgIWZzLmV4aXN0c1N5bmModHJpcHNQYXRoKSB8fCAhZnMuZXhpc3RzU3luYyhyb3V0ZXNQYXRoKSkge1xuICAgICAgcmV0dXJuIHtcbiAgICAgICAgc3RvcE1ldGFCeUlkOiBuZXcgTWFwKCksXG4gICAgICAgIHN0b3BNZXRyaWNzQnlJZDogbmV3IE1hcCgpLFxuICAgICAgICByb3V0ZU1ldGFCeUlkOiBuZXcgTWFwKCksXG4gICAgICB9XG4gICAgfVxuXG4gICAgY29uc3Qgc3RvcE1ldGFCeUlkID0gbmV3IE1hcCgpXG4gICAgaWYgKGZzLmV4aXN0c1N5bmMoc3RvcHNQYXRoKSkge1xuICAgICAgbGV0IHN0b3BJZEluZGV4ID0gLTFcbiAgICAgIGxldCBzdG9wTmFtZUluZGV4ID0gLTFcbiAgICAgIGxldCBwYXJlbnRTdGF0aW9uSW5kZXggPSAtMVxuICAgICAgbGV0IGxvY2F0aW9uVHlwZUluZGV4ID0gLTFcbiAgICAgIGxldCBoZWFkZXJQYXJzZWQgPSBmYWxzZVxuXG4gICAgICBjb25zdCByZWFkU3RvcHMgPSByZWFkbGluZS5jcmVhdGVJbnRlcmZhY2Uoe1xuICAgICAgICBpbnB1dDogZnMuY3JlYXRlUmVhZFN0cmVhbShzdG9wc1BhdGgsIHsgZW5jb2Rpbmc6ICd1dGYtOCcgfSksXG4gICAgICAgIGNybGZEZWxheTogSW5maW5pdHksXG4gICAgICB9KVxuXG4gICAgICBmb3IgYXdhaXQgKGNvbnN0IGxpbmUgb2YgcmVhZFN0b3BzKSB7XG4gICAgICAgIGlmICghbGluZSkge1xuICAgICAgICAgIGNvbnRpbnVlXG4gICAgICAgIH1cblxuICAgICAgICBpZiAoIWhlYWRlclBhcnNlZCkge1xuICAgICAgICAgIGNvbnN0IGhlYWRlcnMgPSBwYXJzZUNzdkxpbmUobGluZSlcbiAgICAgICAgICBzdG9wSWRJbmRleCA9IGhlYWRlcnMuaW5kZXhPZignc3RvcF9pZCcpXG4gICAgICAgICAgc3RvcE5hbWVJbmRleCA9IGhlYWRlcnMuaW5kZXhPZignc3RvcF9uYW1lJylcbiAgICAgICAgICBwYXJlbnRTdGF0aW9uSW5kZXggPSBoZWFkZXJzLmluZGV4T2YoJ3BhcmVudF9zdGF0aW9uJylcbiAgICAgICAgICBsb2NhdGlvblR5cGVJbmRleCA9IGhlYWRlcnMuaW5kZXhPZignbG9jYXRpb25fdHlwZScpXG4gICAgICAgICAgaGVhZGVyUGFyc2VkID0gdHJ1ZVxuICAgICAgICAgIGNvbnRpbnVlXG4gICAgICAgIH1cblxuICAgICAgICBjb25zdCBmaWVsZHMgPSBwYXJzZUNzdkxpbmUobGluZSlcbiAgICAgICAgY29uc3Qgc3RvcElkID0gc3RvcElkSW5kZXggPj0gMCA/IFN0cmluZyhmaWVsZHNbc3RvcElkSW5kZXhdIHx8ICcnKS50cmltKCkgOiAnJ1xuXG4gICAgICAgIGlmICghc3RvcElkKSB7XG4gICAgICAgICAgY29udGludWVcbiAgICAgICAgfVxuXG4gICAgICAgIHN0b3BNZXRhQnlJZC5zZXQoc3RvcElkLCB7XG4gICAgICAgICAgaWQ6IHN0b3BJZCxcbiAgICAgICAgICBuYW1lOiBzdG9wTmFtZUluZGV4ID49IDAgPyBTdHJpbmcoZmllbGRzW3N0b3BOYW1lSW5kZXhdIHx8ICcnKS50cmltKCkgOiAnJyxcbiAgICAgICAgICBwYXJlbnRTdGF0aW9uSWQ6IHBhcmVudFN0YXRpb25JbmRleCA+PSAwID8gU3RyaW5nKGZpZWxkc1twYXJlbnRTdGF0aW9uSW5kZXhdIHx8ICcnKS50cmltKCkgOiAnJyxcbiAgICAgICAgICBsb2NhdGlvblR5cGU6IGxvY2F0aW9uVHlwZUluZGV4ID49IDAgPyBwYXJzZUd0ZnNOdW1iZXIoZmllbGRzW2xvY2F0aW9uVHlwZUluZGV4XSwgMCkgOiAwLFxuICAgICAgICB9KVxuICAgICAgfVxuICAgIH1cblxuICAgIGNvbnN0IHJvdXRlTWV0YUJ5SWQgPSBuZXcgTWFwKClcbiAgICB7XG4gICAgICBsZXQgcm91dGVJZEluZGV4ID0gLTFcbiAgICAgIGxldCByb3V0ZVR5cGVJbmRleCA9IC0xXG4gICAgICBsZXQgcm91dGVTaG9ydE5hbWVJbmRleCA9IC0xXG4gICAgICBsZXQgcm91dGVMb25nTmFtZUluZGV4ID0gLTFcbiAgICAgIGxldCByb3V0ZUNvbG9ySW5kZXggPSAtMVxuICAgICAgbGV0IGhlYWRlclBhcnNlZCA9IGZhbHNlXG5cbiAgICAgIGNvbnN0IHJlYWRSb3V0ZXMgPSByZWFkbGluZS5jcmVhdGVJbnRlcmZhY2Uoe1xuICAgICAgICBpbnB1dDogZnMuY3JlYXRlUmVhZFN0cmVhbShyb3V0ZXNQYXRoLCB7IGVuY29kaW5nOiAndXRmLTgnIH0pLFxuICAgICAgICBjcmxmRGVsYXk6IEluZmluaXR5LFxuICAgICAgfSlcblxuICAgICAgZm9yIGF3YWl0IChjb25zdCBsaW5lIG9mIHJlYWRSb3V0ZXMpIHtcbiAgICAgICAgaWYgKCFsaW5lKSB7XG4gICAgICAgICAgY29udGludWVcbiAgICAgICAgfVxuXG4gICAgICAgIGlmICghaGVhZGVyUGFyc2VkKSB7XG4gICAgICAgICAgY29uc3QgaGVhZGVycyA9IHBhcnNlQ3N2TGluZShsaW5lKVxuICAgICAgICAgIHJvdXRlSWRJbmRleCA9IGhlYWRlcnMuaW5kZXhPZigncm91dGVfaWQnKVxuICAgICAgICAgIHJvdXRlVHlwZUluZGV4ID0gaGVhZGVycy5pbmRleE9mKCdyb3V0ZV90eXBlJylcbiAgICAgICAgICByb3V0ZVNob3J0TmFtZUluZGV4ID0gaGVhZGVycy5pbmRleE9mKCdyb3V0ZV9zaG9ydF9uYW1lJylcbiAgICAgICAgICByb3V0ZUxvbmdOYW1lSW5kZXggPSBoZWFkZXJzLmluZGV4T2YoJ3JvdXRlX2xvbmdfbmFtZScpXG4gICAgICAgICAgcm91dGVDb2xvckluZGV4ID0gaGVhZGVycy5pbmRleE9mKCdyb3V0ZV9jb2xvcicpXG4gICAgICAgICAgaGVhZGVyUGFyc2VkID0gdHJ1ZVxuICAgICAgICAgIGNvbnRpbnVlXG4gICAgICAgIH1cblxuICAgICAgICBjb25zdCBmaWVsZHMgPSBwYXJzZUNzdkxpbmUobGluZSlcbiAgICAgICAgY29uc3Qgcm91dGVJZCA9IHJvdXRlSWRJbmRleCA+PSAwID8gU3RyaW5nKGZpZWxkc1tyb3V0ZUlkSW5kZXhdIHx8ICcnKS50cmltKCkgOiAnJ1xuICAgICAgICBpZiAoIXJvdXRlSWQpIHtcbiAgICAgICAgICBjb250aW51ZVxuICAgICAgICB9XG5cbiAgICAgICAgY29uc3Qgcm91dGVUeXBlID0gcm91dGVUeXBlSW5kZXggPj0gMCA/IHBhcnNlR3Rmc051bWJlcihmaWVsZHNbcm91dGVUeXBlSW5kZXhdLCAzKSA6IDNcbiAgICAgICAgY29uc3Qgcm91dGVNZXRhID0ge1xuICAgICAgICAgIGlkOiByb3V0ZUlkLFxuICAgICAgICAgIHJvdXRlVHlwZSxcbiAgICAgICAgICBzaG9ydE5hbWU6IHJvdXRlU2hvcnROYW1lSW5kZXggPj0gMCA/IFN0cmluZyhmaWVsZHNbcm91dGVTaG9ydE5hbWVJbmRleF0gfHwgJycpLnRyaW0oKSA6ICcnLFxuICAgICAgICAgIGxvbmdOYW1lOiByb3V0ZUxvbmdOYW1lSW5kZXggPj0gMCA/IFN0cmluZyhmaWVsZHNbcm91dGVMb25nTmFtZUluZGV4XSB8fCAnJykudHJpbSgpIDogJycsXG4gICAgICAgICAgY29sb3I6IGdldERldGVybWluaXN0aWNSb3V0ZUNvbG9yKHJvdXRlSWQsIHJvdXRlQ29sb3JJbmRleCA+PSAwID8gZmllbGRzW3JvdXRlQ29sb3JJbmRleF0gOiAnJyksXG4gICAgICAgIH1cblxuICAgICAgICByb3V0ZU1ldGFCeUlkLnNldChyb3V0ZUlkLCB7XG4gICAgICAgICAgLi4ucm91dGVNZXRhLFxuICAgICAgICAgIGRpc3BsYXlOYW1lOiB0b1JvdXRlRGlzcGxheU5hbWUocm91dGVNZXRhKSxcbiAgICAgICAgfSlcbiAgICAgIH1cbiAgICB9XG5cbiAgICBjb25zdCBzZXJ2aWNlRmFjdG9yQnlJZCA9IG5ldyBNYXAoKVxuICAgIGNvbnN0IHdlZWtkYXlLZXlzID0gWydtb25kYXknLCAndHVlc2RheScsICd3ZWRuZXNkYXknLCAndGh1cnNkYXknLCAnZnJpZGF5JywgJ3NhdHVyZGF5JywgJ3N1bmRheSddXG4gICAgY29uc3QgdG9kYXkgPSBuZXcgRGF0ZSgpXG4gICAgY29uc3QgdG9kYXlOdW1iZXIgPSB0b0d0ZnNEYXRlTnVtYmVyKHRvZGF5KVxuICAgIGNvbnN0IHdpbmRvd0RheXMgPSAyOFxuICAgIGNvbnN0IHdpbmRvd0VuZCA9IG5ldyBEYXRlKHRvZGF5KVxuICAgIHdpbmRvd0VuZC5zZXRVVENEYXRlKHdpbmRvd0VuZC5nZXRVVENEYXRlKCkgKyAod2luZG93RGF5cyAtIDEpKVxuICAgIGNvbnN0IHdpbmRvd0VuZE51bWJlciA9IHRvR3Rmc0RhdGVOdW1iZXIod2luZG93RW5kKVxuXG4gICAgaWYgKGZzLmV4aXN0c1N5bmMoY2FsZW5kYXJQYXRoKSkge1xuICAgICAgbGV0IGhlYWRlclBhcnNlZCA9IGZhbHNlXG4gICAgICBsZXQgc2VydmljZUlkSW5kZXggPSAtMVxuICAgICAgbGV0IHN0YXJ0RGF0ZUluZGV4ID0gLTFcbiAgICAgIGxldCBlbmREYXRlSW5kZXggPSAtMVxuICAgICAgY29uc3Qgd2Vla2RheUluZGV4ZXMgPSB7fVxuXG4gICAgICBjb25zdCByZWFkQ2FsZW5kYXIgPSByZWFkbGluZS5jcmVhdGVJbnRlcmZhY2Uoe1xuICAgICAgICBpbnB1dDogZnMuY3JlYXRlUmVhZFN0cmVhbShjYWxlbmRhclBhdGgsIHsgZW5jb2Rpbmc6ICd1dGYtOCcgfSksXG4gICAgICAgIGNybGZEZWxheTogSW5maW5pdHksXG4gICAgICB9KVxuXG4gICAgICBmb3IgYXdhaXQgKGNvbnN0IGxpbmUgb2YgcmVhZENhbGVuZGFyKSB7XG4gICAgICAgIGlmICghbGluZSkge1xuICAgICAgICAgIGNvbnRpbnVlXG4gICAgICAgIH1cblxuICAgICAgICBpZiAoIWhlYWRlclBhcnNlZCkge1xuICAgICAgICAgIGNvbnN0IGhlYWRlcnMgPSBwYXJzZUNzdkxpbmUobGluZSlcbiAgICAgICAgICBzZXJ2aWNlSWRJbmRleCA9IGhlYWRlcnMuaW5kZXhPZignc2VydmljZV9pZCcpXG4gICAgICAgICAgc3RhcnREYXRlSW5kZXggPSBoZWFkZXJzLmluZGV4T2YoJ3N0YXJ0X2RhdGUnKVxuICAgICAgICAgIGVuZERhdGVJbmRleCA9IGhlYWRlcnMuaW5kZXhPZignZW5kX2RhdGUnKVxuICAgICAgICAgIHdlZWtkYXlLZXlzLmZvckVhY2goKGtleSkgPT4ge1xuICAgICAgICAgICAgd2Vla2RheUluZGV4ZXNba2V5XSA9IGhlYWRlcnMuaW5kZXhPZihrZXkpXG4gICAgICAgICAgfSlcbiAgICAgICAgICBoZWFkZXJQYXJzZWQgPSB0cnVlXG4gICAgICAgICAgY29udGludWVcbiAgICAgICAgfVxuXG4gICAgICAgIGNvbnN0IGZpZWxkcyA9IHBhcnNlQ3N2TGluZShsaW5lKVxuICAgICAgICBjb25zdCBzZXJ2aWNlSWQgPSBzZXJ2aWNlSWRJbmRleCA+PSAwID8gU3RyaW5nKGZpZWxkc1tzZXJ2aWNlSWRJbmRleF0gfHwgJycpLnRyaW0oKSA6ICcnXG4gICAgICAgIGlmICghc2VydmljZUlkKSB7XG4gICAgICAgICAgY29udGludWVcbiAgICAgICAgfVxuXG4gICAgICAgIGNvbnN0IHN0YXJ0RGF0ZSA9IHN0YXJ0RGF0ZUluZGV4ID49IDAgPyBwYXJzZUd0ZnNOdW1iZXIoZmllbGRzW3N0YXJ0RGF0ZUluZGV4XSwgMCkgOiAwXG4gICAgICAgIGNvbnN0IGVuZERhdGUgPSBlbmREYXRlSW5kZXggPj0gMCA/IHBhcnNlR3Rmc051bWJlcihmaWVsZHNbZW5kRGF0ZUluZGV4XSwgOTk5OTEyMzEpXG4gICAgICAgICAgOiA5OTk5MTIzMVxuICAgICAgICBjb25zdCBpc0N1cnJlbnRTZXJ2aWNlID0gdG9kYXlOdW1iZXIgPj0gc3RhcnREYXRlICYmIHRvZGF5TnVtYmVyIDw9IGVuZERhdGVcblxuICAgICAgICBjb25zdCBhY3RpdmVXZWVrZGF5cyA9IHdlZWtkYXlLZXlzLnJlZHVjZSgoc3VtLCBrZXkpID0+IHtcbiAgICAgICAgICBjb25zdCBpbmRleCA9IHdlZWtkYXlJbmRleGVzW2tleV1cbiAgICAgICAgICBpZiAoaW5kZXggPCAwKSB7XG4gICAgICAgICAgICByZXR1cm4gc3VtXG4gICAgICAgICAgfVxuICAgICAgICAgIHJldHVybiBzdW0gKyAocGFyc2VHdGZzTnVtYmVyKGZpZWxkc1tpbmRleF0sIDApID8gMSA6IDApXG4gICAgICAgIH0sIDApXG5cbiAgICAgICAgY29uc3QgYmFzZVJhdGlvID0gaXNDdXJyZW50U2VydmljZSA/IGFjdGl2ZVdlZWtkYXlzIC8gNyA6IDBcbiAgICAgICAgc2VydmljZUZhY3RvckJ5SWQuc2V0KHNlcnZpY2VJZCwgYmFzZVJhdGlvKVxuICAgICAgfVxuICAgIH1cblxuICAgIGlmIChmcy5leGlzdHNTeW5jKGNhbGVuZGFyRGF0ZXNQYXRoKSkge1xuICAgICAgbGV0IGhlYWRlclBhcnNlZCA9IGZhbHNlXG4gICAgICBsZXQgc2VydmljZUlkSW5kZXggPSAtMVxuICAgICAgbGV0IGRhdGVJbmRleCA9IC0xXG4gICAgICBsZXQgZXhjZXB0aW9uVHlwZUluZGV4ID0gLTFcblxuICAgICAgY29uc3QgcmVhZENhbGVuZGFyRGF0ZXMgPSByZWFkbGluZS5jcmVhdGVJbnRlcmZhY2Uoe1xuICAgICAgICBpbnB1dDogZnMuY3JlYXRlUmVhZFN0cmVhbShjYWxlbmRhckRhdGVzUGF0aCwgeyBlbmNvZGluZzogJ3V0Zi04JyB9KSxcbiAgICAgICAgY3JsZkRlbGF5OiBJbmZpbml0eSxcbiAgICAgIH0pXG5cbiAgICAgIGZvciBhd2FpdCAoY29uc3QgbGluZSBvZiByZWFkQ2FsZW5kYXJEYXRlcykge1xuICAgICAgICBpZiAoIWxpbmUpIHtcbiAgICAgICAgICBjb250aW51ZVxuICAgICAgICB9XG5cbiAgICAgICAgaWYgKCFoZWFkZXJQYXJzZWQpIHtcbiAgICAgICAgICBjb25zdCBoZWFkZXJzID0gcGFyc2VDc3ZMaW5lKGxpbmUpXG4gICAgICAgICAgc2VydmljZUlkSW5kZXggPSBoZWFkZXJzLmluZGV4T2YoJ3NlcnZpY2VfaWQnKVxuICAgICAgICAgIGRhdGVJbmRleCA9IGhlYWRlcnMuaW5kZXhPZignZGF0ZScpXG4gICAgICAgICAgZXhjZXB0aW9uVHlwZUluZGV4ID0gaGVhZGVycy5pbmRleE9mKCdleGNlcHRpb25fdHlwZScpXG4gICAgICAgICAgaGVhZGVyUGFyc2VkID0gdHJ1ZVxuICAgICAgICAgIGNvbnRpbnVlXG4gICAgICAgIH1cblxuICAgICAgICBjb25zdCBmaWVsZHMgPSBwYXJzZUNzdkxpbmUobGluZSlcbiAgICAgICAgY29uc3Qgc2VydmljZUlkID0gc2VydmljZUlkSW5kZXggPj0gMCA/IFN0cmluZyhmaWVsZHNbc2VydmljZUlkSW5kZXhdIHx8ICcnKS50cmltKCkgOiAnJ1xuICAgICAgICBpZiAoIXNlcnZpY2VJZCkge1xuICAgICAgICAgIGNvbnRpbnVlXG4gICAgICAgIH1cblxuICAgICAgICBjb25zdCBleGNlcHRpb25EYXRlID0gZGF0ZUluZGV4ID49IDAgPyBwYXJzZUd0ZnNOdW1iZXIoZmllbGRzW2RhdGVJbmRleF0sIDApIDogMFxuICAgICAgICBpZiAoZXhjZXB0aW9uRGF0ZSA8IHRvZGF5TnVtYmVyIHx8IGV4Y2VwdGlvbkRhdGUgPiB3aW5kb3dFbmROdW1iZXIpIHtcbiAgICAgICAgICBjb250aW51ZVxuICAgICAgICB9XG5cbiAgICAgICAgY29uc3QgZXhjZXB0aW9uVHlwZSA9IGV4Y2VwdGlvblR5cGVJbmRleCA+PSAwID8gcGFyc2VHdGZzTnVtYmVyKGZpZWxkc1tleGNlcHRpb25UeXBlSW5kZXhdLCAwKSA6IDBcbiAgICAgICAgY29uc3QgYmFzZSA9IHNlcnZpY2VGYWN0b3JCeUlkLmdldChzZXJ2aWNlSWQpIHx8IDBcbiAgICAgICAgY29uc3QgZGVsdGEgPSBleGNlcHRpb25UeXBlID09PSAxID8gKDEgLyB3aW5kb3dEYXlzKSA6IGV4Y2VwdGlvblR5cGUgPT09IDIgPyAoLTEgLyB3aW5kb3dEYXlzKSA6IDBcbiAgICAgICAgc2VydmljZUZhY3RvckJ5SWQuc2V0KHNlcnZpY2VJZCwgTWF0aC5tYXgoMCwgTWF0aC5taW4oMSwgYmFzZSArIGRlbHRhKSkpXG4gICAgICB9XG4gICAgfVxuXG4gICAgY29uc3QgdHJpcE1ldGFCeUlkID0gbmV3IE1hcCgpXG4gICAge1xuICAgICAgbGV0IGhlYWRlclBhcnNlZCA9IGZhbHNlXG4gICAgICBsZXQgdHJpcElkSW5kZXggPSAtMVxuICAgICAgbGV0IHJvdXRlSWRJbmRleCA9IC0xXG4gICAgICBsZXQgc2VydmljZUlkSW5kZXggPSAtMVxuXG4gICAgICBjb25zdCByZWFkVHJpcHMgPSByZWFkbGluZS5jcmVhdGVJbnRlcmZhY2Uoe1xuICAgICAgICBpbnB1dDogZnMuY3JlYXRlUmVhZFN0cmVhbSh0cmlwc1BhdGgsIHsgZW5jb2Rpbmc6ICd1dGYtOCcgfSksXG4gICAgICAgIGNybGZEZWxheTogSW5maW5pdHksXG4gICAgICB9KVxuXG4gICAgICBmb3IgYXdhaXQgKGNvbnN0IGxpbmUgb2YgcmVhZFRyaXBzKSB7XG4gICAgICAgIGlmICghbGluZSkge1xuICAgICAgICAgIGNvbnRpbnVlXG4gICAgICAgIH1cblxuICAgICAgICBpZiAoIWhlYWRlclBhcnNlZCkge1xuICAgICAgICAgIGNvbnN0IGhlYWRlcnMgPSBwYXJzZUNzdkxpbmUobGluZSlcbiAgICAgICAgICB0cmlwSWRJbmRleCA9IGhlYWRlcnMuaW5kZXhPZigndHJpcF9pZCcpXG4gICAgICAgICAgcm91dGVJZEluZGV4ID0gaGVhZGVycy5pbmRleE9mKCdyb3V0ZV9pZCcpXG4gICAgICAgICAgc2VydmljZUlkSW5kZXggPSBoZWFkZXJzLmluZGV4T2YoJ3NlcnZpY2VfaWQnKVxuICAgICAgICAgIGhlYWRlclBhcnNlZCA9IHRydWVcbiAgICAgICAgICBjb250aW51ZVxuICAgICAgICB9XG5cbiAgICAgICAgY29uc3QgZmllbGRzID0gcGFyc2VDc3ZMaW5lKGxpbmUpXG4gICAgICAgIGNvbnN0IHRyaXBJZCA9IHRyaXBJZEluZGV4ID49IDAgPyBTdHJpbmcoZmllbGRzW3RyaXBJZEluZGV4XSB8fCAnJykudHJpbSgpIDogJydcbiAgICAgICAgaWYgKCF0cmlwSWQpIHtcbiAgICAgICAgICBjb250aW51ZVxuICAgICAgICB9XG5cbiAgICAgICAgY29uc3Qgcm91dGVJZCA9IHJvdXRlSWRJbmRleCA+PSAwID8gU3RyaW5nKGZpZWxkc1tyb3V0ZUlkSW5kZXhdIHx8ICcnKS50cmltKCkgOiAnJ1xuICAgICAgICBjb25zdCBzZXJ2aWNlSWQgPSBzZXJ2aWNlSWRJbmRleCA+PSAwID8gU3RyaW5nKGZpZWxkc1tzZXJ2aWNlSWRJbmRleF0gfHwgJycpLnRyaW0oKSA6ICcnXG4gICAgICAgIGNvbnN0IHJvdXRlTWV0YSA9IHJvdXRlTWV0YUJ5SWQuZ2V0KHJvdXRlSWQpIHx8IHsgcm91dGVUeXBlOiAzIH1cbiAgICAgICAgY29uc3Qgc2VydmljZUZhY3RvciA9IHNlcnZpY2VGYWN0b3JCeUlkLmhhcyhzZXJ2aWNlSWQpID8gc2VydmljZUZhY3RvckJ5SWQuZ2V0KHNlcnZpY2VJZCkgOiAxXG5cbiAgICAgICAgdHJpcE1ldGFCeUlkLnNldCh0cmlwSWQsIHtcbiAgICAgICAgICByb3V0ZVR5cGU6IHJvdXRlTWV0YS5yb3V0ZVR5cGUsXG4gICAgICAgICAgcm91dGVJZCxcbiAgICAgICAgICBzZXJ2aWNlRmFjdG9yLFxuICAgICAgICB9KVxuICAgICAgfVxuICAgIH1cblxuICAgIGNvbnN0IHN0b3BNZXRyaWNzQnlJZCA9IG5ldyBNYXAoKVxuICAgIHtcbiAgICAgIGxldCBoZWFkZXJQYXJzZWQgPSBmYWxzZVxuICAgICAgbGV0IHRyaXBJZEluZGV4ID0gLTFcbiAgICAgIGxldCBzdG9wSWRJbmRleCA9IC0xXG5cbiAgICAgIGNvbnN0IHJlYWRTdG9wVGltZXMgPSByZWFkbGluZS5jcmVhdGVJbnRlcmZhY2Uoe1xuICAgICAgICBpbnB1dDogZnMuY3JlYXRlUmVhZFN0cmVhbShzdG9wVGltZXNQYXRoLCB7IGVuY29kaW5nOiAndXRmLTgnIH0pLFxuICAgICAgICBjcmxmRGVsYXk6IEluZmluaXR5LFxuICAgICAgfSlcblxuICAgICAgZm9yIGF3YWl0IChjb25zdCBsaW5lIG9mIHJlYWRTdG9wVGltZXMpIHtcbiAgICAgICAgaWYgKCFsaW5lKSB7XG4gICAgICAgICAgY29udGludWVcbiAgICAgICAgfVxuXG4gICAgICAgIGlmICghaGVhZGVyUGFyc2VkKSB7XG4gICAgICAgICAgY29uc3QgaGVhZGVycyA9IHBhcnNlQ3N2TGluZShsaW5lKVxuICAgICAgICAgIHRyaXBJZEluZGV4ID0gaGVhZGVycy5pbmRleE9mKCd0cmlwX2lkJylcbiAgICAgICAgICBzdG9wSWRJbmRleCA9IGhlYWRlcnMuaW5kZXhPZignc3RvcF9pZCcpXG4gICAgICAgICAgaGVhZGVyUGFyc2VkID0gdHJ1ZVxuICAgICAgICAgIGNvbnRpbnVlXG4gICAgICAgIH1cblxuICAgICAgICBjb25zdCBmaWVsZHMgPSBwYXJzZUNzdkxpbmUobGluZSlcbiAgICAgICAgY29uc3QgdHJpcElkID0gdHJpcElkSW5kZXggPj0gMCA/IFN0cmluZyhmaWVsZHNbdHJpcElkSW5kZXhdIHx8ICcnKS50cmltKCkgOiAnJ1xuICAgICAgICBjb25zdCBzdG9wSWQgPSBzdG9wSWRJbmRleCA+PSAwID8gU3RyaW5nKGZpZWxkc1tzdG9wSWRJbmRleF0gfHwgJycpLnRyaW0oKSA6ICcnXG5cbiAgICAgICAgaWYgKCF0cmlwSWQgfHwgIXN0b3BJZCkge1xuICAgICAgICAgIGNvbnRpbnVlXG4gICAgICAgIH1cblxuICAgICAgICBjb25zdCB0cmlwTWV0YSA9IHRyaXBNZXRhQnlJZC5nZXQodHJpcElkKVxuICAgICAgICBpZiAoIXRyaXBNZXRhKSB7XG4gICAgICAgICAgY29udGludWVcbiAgICAgICAgfVxuXG4gICAgICAgIGlmICghc3RvcE1ldHJpY3NCeUlkLmhhcyhzdG9wSWQpKSB7XG4gICAgICAgICAgc3RvcE1ldHJpY3NCeUlkLnNldChzdG9wSWQsIHtcbiAgICAgICAgICAgIGJ1c1RyaXBzUGVyRGF5OiAwLFxuICAgICAgICAgICAgcmFpbFRyaXBzUGVyRGF5OiAwLFxuICAgICAgICAgICAgYnVzUm91dGVJZHM6IG5ldyBTZXQoKSxcbiAgICAgICAgICAgIHJhaWxSb3V0ZUlkczogbmV3IFNldCgpLFxuICAgICAgICAgIH0pXG4gICAgICAgIH1cblxuICAgICAgICBjb25zdCBtZXRyaWNzID0gc3RvcE1ldHJpY3NCeUlkLmdldChzdG9wSWQpXG4gICAgICAgIGNvbnN0IHdlaWdodCA9IE1hdGgubWF4KDAsIHRyaXBNZXRhLnNlcnZpY2VGYWN0b3IpXG5cbiAgICAgICAgaWYgKGlzUmFpbFJvdXRlVHlwZSh0cmlwTWV0YS5yb3V0ZVR5cGUpKSB7XG4gICAgICAgICAgbWV0cmljcy5yYWlsVHJpcHNQZXJEYXkgKz0gd2VpZ2h0XG4gICAgICAgICAgaWYgKHRyaXBNZXRhLnJvdXRlSWQpIHtcbiAgICAgICAgICAgIG1ldHJpY3MucmFpbFJvdXRlSWRzLmFkZCh0cmlwTWV0YS5yb3V0ZUlkKVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChpc0J1c1JvdXRlVHlwZSh0cmlwTWV0YS5yb3V0ZVR5cGUpKSB7XG4gICAgICAgICAgbWV0cmljcy5idXNUcmlwc1BlckRheSArPSB3ZWlnaHRcbiAgICAgICAgICBpZiAodHJpcE1ldGEucm91dGVJZCkge1xuICAgICAgICAgICAgbWV0cmljcy5idXNSb3V0ZUlkcy5hZGQodHJpcE1ldGEucm91dGVJZClcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICBjb25zb2xlLmxvZyhgW0dURlNdIExvYWRlZCBzdG9wIG1ldHJpY3MgZm9yICR7c3RvcE1ldHJpY3NCeUlkLnNpemV9IHN0b3BzYClcblxuICAgIHJldHVybiB7XG4gICAgICBzdG9wTWV0YUJ5SWQsXG4gICAgICBzdG9wTWV0cmljc0J5SWQsXG4gICAgICByb3V0ZU1ldGFCeUlkLFxuICAgIH1cbiAgfSkoKVxuXG4gIHJldHVybiBndGZzU3RvcE1ldHJpY3NQcm9taXNlXG59XG5cbmNvbnN0IGdldERldGVybWluaXN0aWNSb3V0ZUNvbG9yID0gKHJvdXRlSWQsIHJvdXRlQ29sb3IgPSAnJykgPT4ge1xuICBjb25zdCBub3JtYWxpemVkQ29sb3IgPSBTdHJpbmcocm91dGVDb2xvciB8fCAnJykudHJpbSgpXG4gIGlmICgvXlswLTlhLWZBLUZdezZ9JC8udGVzdChub3JtYWxpemVkQ29sb3IpKSB7XG4gICAgcmV0dXJuIGAjJHtub3JtYWxpemVkQ29sb3J9YFxuICB9XG5cbiAgY29uc3Qga2V5ID0gU3RyaW5nKHJvdXRlSWQgfHwgJ3JvdXRlJylcbiAgbGV0IGhhc2ggPSAwXG5cbiAgZm9yIChsZXQgaW5kZXggPSAwOyBpbmRleCA8IGtleS5sZW5ndGg7IGluZGV4ICs9IDEpIHtcbiAgICBoYXNoID0gKChoYXNoIDw8IDUpIC0gaGFzaCkgKyBrZXkuY2hhckNvZGVBdChpbmRleClcbiAgICBoYXNoIHw9IDBcbiAgfVxuXG4gIGNvbnN0IGh1ZSA9IE1hdGguYWJzKGhhc2gpICUgMzYwXG4gIHJldHVybiBgaHNsKCR7aHVlfSA4NCUgNTIlKWBcbn1cblxuY29uc3Qgc2FtcGxlUm91dGVTdG9wcyA9IChzdG9wcykgPT4ge1xuICBpZiAoc3RvcHMubGVuZ3RoIDw9IE1BWF9ST1VURV9TSEFQRV9QT0lOVFMpIHtcbiAgICByZXR1cm4gc3RvcHNcbiAgfVxuXG4gIGNvbnN0IHN0cmlkZSA9IE1hdGguY2VpbChzdG9wcy5sZW5ndGggLyBNQVhfUk9VVEVfU0hBUEVfUE9JTlRTKVxuICBjb25zdCBzYW1wbGVkID0gW11cblxuICBmb3IgKGxldCBpbmRleCA9IDA7IGluZGV4IDwgc3RvcHMubGVuZ3RoOyBpbmRleCArPSBzdHJpZGUpIHtcbiAgICBzYW1wbGVkLnB1c2goc3RvcHNbaW5kZXhdKVxuICB9XG5cbiAgY29uc3QgbGFzdCA9IHN0b3BzW3N0b3BzLmxlbmd0aCAtIDFdXG4gIGlmIChzYW1wbGVkW3NhbXBsZWQubGVuZ3RoIC0gMV0gIT09IGxhc3QpIHtcbiAgICBzYW1wbGVkLnB1c2gobGFzdClcbiAgfVxuXG4gIHJldHVybiBzYW1wbGVkXG59XG5cbmNvbnN0IHJlbW92ZUNvbnNlY3V0aXZlRHVwbGljYXRlQ29vcmRzID0gKHBvaW50cykgPT4ge1xuICBjb25zdCBkZWR1cGVkID0gW11cblxuICBwb2ludHMuZm9yRWFjaCgocG9pbnQpID0+IHtcbiAgICBjb25zdCBwcmV2aW91cyA9IGRlZHVwZWRbZGVkdXBlZC5sZW5ndGggLSAxXVxuICAgIGlmICghcHJldmlvdXMgfHwgcHJldmlvdXMubGF0ICE9PSBwb2ludC5sYXQgfHwgcHJldmlvdXMubG5nICE9PSBwb2ludC5sbmcpIHtcbiAgICAgIGRlZHVwZWQucHVzaChwb2ludClcbiAgICB9XG4gIH0pXG5cbiAgcmV0dXJuIGRlZHVwZWRcbn1cblxuY29uc3QgdG9EaXNwbGF5Um91dGVOYW1lID0gKHJvdXRlKSA9PiB7XG4gIGNvbnN0IHNob3J0TmFtZSA9IFN0cmluZyhyb3V0ZS5zaG9ydE5hbWUgfHwgJycpLnRyaW0oKVxuICBjb25zdCBsb25nTmFtZSA9IFN0cmluZyhyb3V0ZS5sb25nTmFtZSB8fCAnJykudHJpbSgpXG5cbiAgaWYgKHNob3J0TmFtZSAmJiBsb25nTmFtZSkge1xuICAgIHJldHVybiBgJHtzaG9ydE5hbWV9IC0gJHtsb25nTmFtZX1gXG4gIH1cblxuICBpZiAoc2hvcnROYW1lKSB7XG4gICAgcmV0dXJuIHNob3J0TmFtZVxuICB9XG5cbiAgaWYgKGxvbmdOYW1lKSB7XG4gICAgcmV0dXJuIGxvbmdOYW1lXG4gIH1cblxuICByZXR1cm4gcm91dGUuaWRcbn1cblxubGV0IGd0ZnNTdG9wQ29vcmRzUHJvbWlzZSA9IG51bGxcblxuY29uc3QgbG9hZEd0ZnNTdG9wQ29vcmRzID0gYXN5bmMgKCkgPT4ge1xuICBpZiAoZ3Rmc1N0b3BDb29yZHNQcm9taXNlKSB7XG4gICAgcmV0dXJuIGd0ZnNTdG9wQ29vcmRzUHJvbWlzZVxuICB9XG5cbiAgZ3Rmc1N0b3BDb29yZHNQcm9taXNlID0gKGFzeW5jICgpID0+IHtcbiAgICBjb25zdCBzdG9wQ29vcmRzQnlJZCA9IG5ldyBNYXAoKVxuXG4gICAgaWYgKFVTRV9EQikge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3Qgcm93cyA9IGF3YWl0IGRiUXVlcnkoJ1NFTEVDVCBzdG9wX2lkIGFzIHN0b3BfaWQsIHN0b3BfbGF0IGFzIGxhdCwgc3RvcF9sb24gYXMgbG5nIEZST00gc3RvcHMnKVxuICAgICAgICByb3dzLmZvckVhY2goKHIpID0+IHtcbiAgICAgICAgICBpZiAoci5zdG9wX2lkICYmIE51bWJlci5pc0Zpbml0ZShOdW1iZXIoci5sYXQpKSAmJiBOdW1iZXIuaXNGaW5pdGUoTnVtYmVyKHIubG5nKSkpIHtcbiAgICAgICAgICAgIHN0b3BDb29yZHNCeUlkLnNldChTdHJpbmcoci5zdG9wX2lkKSwgeyBsYXQ6IE51bWJlcihyLmxhdCksIGxuZzogTnVtYmVyKHIubG5nKSB9KVxuICAgICAgICAgIH1cbiAgICAgICAgfSlcbiAgICAgICAgcmV0dXJuIHN0b3BDb29yZHNCeUlkXG4gICAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgICAgY29uc29sZS5lcnJvcignW0RCXSBsb2FkR3Rmc1N0b3BDb29yZHMgZmFpbGVkLCBmYWxsaW5nIGJhY2sgdG8gQ1NWIHBhcnNpbmcnLCBlcnIpXG4gICAgICB9XG4gICAgfVxuXG4gICAgY29uc3Qgc3RvcHNQYXRoID0gcGF0aC5qb2luKEdURlNfREFUQVNFVF9ESVIsICdzdG9wcy50eHQnKVxuICAgIGlmICghZnMuZXhpc3RzU3luYyhzdG9wc1BhdGgpKSB7XG4gICAgICByZXR1cm4gc3RvcENvb3Jkc0J5SWRcbiAgICB9XG5cbiAgICBsZXQgaGVhZGVyUGFyc2VkID0gZmFsc2VcbiAgICBsZXQgc3RvcElkSW5kZXggPSAtMVxuICAgIGxldCBzdG9wTGF0SW5kZXggPSAtMVxuICAgIGxldCBzdG9wTG9uSW5kZXggPSAtMVxuXG4gICAgY29uc3QgcmVhZFN0b3BzID0gcmVhZGxpbmUuY3JlYXRlSW50ZXJmYWNlKHtcbiAgICAgIGlucHV0OiBmcy5jcmVhdGVSZWFkU3RyZWFtKHN0b3BzUGF0aCwgeyBlbmNvZGluZzogJ3V0Zi04JyB9KSxcbiAgICAgIGNybGZEZWxheTogSW5maW5pdHksXG4gICAgfSlcblxuICAgIGZvciBhd2FpdCAoY29uc3QgbGluZSBvZiByZWFkU3RvcHMpIHtcbiAgICAgIGlmICghbGluZSkge1xuICAgICAgICBjb250aW51ZVxuICAgICAgfVxuXG4gICAgICBpZiAoIWhlYWRlclBhcnNlZCkge1xuICAgICAgICBjb25zdCBoZWFkZXJzID0gcGFyc2VDc3ZMaW5lKGxpbmUpXG4gICAgICAgIHN0b3BJZEluZGV4ID0gaGVhZGVycy5pbmRleE9mKCdzdG9wX2lkJylcbiAgICAgICAgc3RvcExhdEluZGV4ID0gaGVhZGVycy5pbmRleE9mKCdzdG9wX2xhdCcpXG4gICAgICAgIHN0b3BMb25JbmRleCA9IGhlYWRlcnMuaW5kZXhPZignc3RvcF9sb24nKVxuICAgICAgICBoZWFkZXJQYXJzZWQgPSB0cnVlXG4gICAgICAgIGNvbnRpbnVlXG4gICAgICB9XG5cbiAgICAgIGNvbnN0IGZpZWxkcyA9IHBhcnNlQ3N2TGluZShsaW5lKVxuICAgICAgY29uc3Qgc3RvcElkID0gc3RvcElkSW5kZXggPj0gMCA/IFN0cmluZyhmaWVsZHNbc3RvcElkSW5kZXhdIHx8ICcnKS50cmltKCkgOiAnJ1xuICAgICAgY29uc3QgbGF0ID0gcGFyc2VHdGZzTnVtYmVyKGZpZWxkc1tzdG9wTGF0SW5kZXhdLCBOYU4pXG4gICAgICBjb25zdCBsbmcgPSBwYXJzZUd0ZnNOdW1iZXIoZmllbGRzW3N0b3BMb25JbmRleF0sIE5hTilcblxuICAgICAgaWYgKCFzdG9wSWQgfHwgIU51bWJlci5pc0Zpbml0ZShsYXQpIHx8ICFOdW1iZXIuaXNGaW5pdGUobG5nKSkge1xuICAgICAgICBjb250aW51ZVxuICAgICAgfVxuXG4gICAgICBzdG9wQ29vcmRzQnlJZC5zZXQoc3RvcElkLCB7IGxhdCwgbG5nIH0pXG4gICAgfVxuXG4gICAgcmV0dXJuIHN0b3BDb29yZHNCeUlkXG4gIH0pKClcblxuICByZXR1cm4gZ3Rmc1N0b3BDb29yZHNQcm9taXNlXG59XG5cbmxldCBndGZzUm91dGVTZWFyY2hJbmRleFByb21pc2UgPSBudWxsXG5jb25zdCByb3V0ZUdlb21ldHJ5Q2FjaGUgPSBuZXcgTWFwKClcblxuY29uc3QgbG9hZEd0ZnNSb3V0ZVNlYXJjaEluZGV4ID0gYXN5bmMgKCkgPT4ge1xuICBpZiAoZ3Rmc1JvdXRlU2VhcmNoSW5kZXhQcm9taXNlKSB7XG4gICAgcmV0dXJuIGd0ZnNSb3V0ZVNlYXJjaEluZGV4UHJvbWlzZVxuICB9XG5cbiAgZ3Rmc1JvdXRlU2VhcmNoSW5kZXhQcm9taXNlID0gKGFzeW5jICgpID0+IHtcbiAgICAvLyBJZiBEQiBpcyBhdmFpbGFibGUsIGJ1aWxkIGluZGV4IGZyb20gREIgdGFibGVzIGluc3RlYWQgb2YgQ1NWIGZpbGVzXG4gICAgaWYgKFVTRV9EQikge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc29sZS5sb2coJ1tEQl0gTG9hZGluZyByb3V0ZSBzZWFyY2ggaW5kZXggZnJvbSBEQicpXG4gICAgICAgIC8vIEZldGNoIGpvaW5lZCByb3dzOiByb3V0ZSwgdHJpcCwgc3RvcF90aW1lcywgc3RvcHNcbiAgICAgICAgY29uc3Qgcm93cyA9IGF3YWl0IGRiUXVlcnkoYFxuICAgICAgICAgIFNFTEVDVCByLnJvdXRlX2lkIGFzIHJvdXRlX2lkLCByLnJvdXRlX3R5cGUgYXMgcm91dGVfdHlwZSwgci5yb3V0ZV9zaG9ydF9uYW1lIGFzIHJvdXRlX3Nob3J0X25hbWUsXG4gICAgICAgICAgICAgICAgIHIucm91dGVfbG9uZ19uYW1lIGFzIHJvdXRlX2xvbmdfbmFtZSwgci5yb3V0ZV9jb2xvciBhcyByb3V0ZV9jb2xvcixcbiAgICAgICAgICAgICAgICAgdC50cmlwX2lkIGFzIHRyaXBfaWQsIHN0LnN0b3BfaWQgYXMgc3RvcF9pZCwgcy5zdG9wX2xhdCBhcyBzdG9wX2xhdCwgcy5zdG9wX2xvbiBhcyBzdG9wX2xvbiwgc3Quc3RvcF9zZXF1ZW5jZSBhcyBzdG9wX3NlcXVlbmNlXG4gICAgICAgICAgRlJPTSByb3V0ZXMgclxuICAgICAgICAgIEpPSU4gdHJpcHMgdCBPTiB0LnJvdXRlX2lkID0gci5yb3V0ZV9pZFxuICAgICAgICAgIEpPSU4gc3RvcF90aW1lcyBzdCBPTiBzdC50cmlwX2lkID0gdC50cmlwX2lkXG4gICAgICAgICAgSk9JTiBzdG9wcyBzIE9OIHMuc3RvcF9pZCA9IHN0LnN0b3BfaWRcbiAgICAgICAgICBPUkRFUiBCWSByLnJvdXRlX2lkLCB0LnRyaXBfaWQsIHN0LnN0b3Bfc2VxdWVuY2VcbiAgICAgICAgYClcblxuICAgICAgICBjb25zdCByb3V0ZXNCeUlkID0gbmV3IE1hcCgpXG4gICAgICAgIGNvbnN0IHRyaXBTdG9wcyA9IG5ldyBNYXAoKVxuICAgICAgICBjb25zdCB0cmlwUm91dGUgPSBuZXcgTWFwKClcblxuICAgICAgICBmb3IgKGNvbnN0IHIgb2Ygcm93cykge1xuICAgICAgICAgIGNvbnN0IHJvdXRlSWQgPSBTdHJpbmcoci5yb3V0ZV9pZClcbiAgICAgICAgICBpZiAoIXJvdXRlc0J5SWQuaGFzKHJvdXRlSWQpKSB7XG4gICAgICAgICAgICBjb25zdCByb3V0ZVR5cGUgPSBwYXJzZUludChyLnJvdXRlX3R5cGUsIDEwKSB8fCAzXG4gICAgICAgICAgICBpZiAoIWlzQnVzUm91dGVUeXBlKHJvdXRlVHlwZSkgJiYgIWlzUmFpbFJvdXRlVHlwZShyb3V0ZVR5cGUpKSB7XG4gICAgICAgICAgICAgIHJvdXRlc0J5SWQuc2V0KHJvdXRlSWQsIG51bGwpXG4gICAgICAgICAgICAgIGNvbnRpbnVlXG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByb3V0ZXNCeUlkLnNldChyb3V0ZUlkLCB7XG4gICAgICAgICAgICAgIGlkOiByb3V0ZUlkLFxuICAgICAgICAgICAgICBzaG9ydE5hbWU6IFN0cmluZyhyLnJvdXRlX3Nob3J0X25hbWUgfHwgJycpLnRyaW0oKSxcbiAgICAgICAgICAgICAgbG9uZ05hbWU6IFN0cmluZyhyLnJvdXRlX2xvbmdfbmFtZSB8fCAnJykudHJpbSgpLFxuICAgICAgICAgICAgICBjb2xvcjogZ2V0RGV0ZXJtaW5pc3RpY1JvdXRlQ29sb3Iocm91dGVJZCwgci5yb3V0ZV9jb2xvciB8fCAnJyksXG4gICAgICAgICAgICAgIHJvdXRlVHlwZSxcbiAgICAgICAgICAgICAgc3RvcFBvaW50czogW10sXG4gICAgICAgICAgICB9KVxuICAgICAgICAgIH1cblxuICAgICAgICAgIGNvbnN0IHRyaXBJZCA9IFN0cmluZyhyLnRyaXBfaWQpXG4gICAgICAgICAgdHJpcFJvdXRlLnNldCh0cmlwSWQsIHJvdXRlSWQpXG4gICAgICAgICAgaWYgKCF0cmlwU3RvcHMuaGFzKHRyaXBJZCkpIHRyaXBTdG9wcy5zZXQodHJpcElkLCBbXSlcbiAgICAgICAgICB0cmlwU3RvcHMuZ2V0KHRyaXBJZCkucHVzaCh7IHNlcXVlbmNlOiBOdW1iZXIoci5zdG9wX3NlcXVlbmNlKSwgc3RvcElkOiBTdHJpbmcoci5zdG9wX2lkKSwgbGF0OiBOdW1iZXIoci5zdG9wX2xhdCksIGxuZzogTnVtYmVyKHIuc3RvcF9sb24pIH0pXG4gICAgICAgIH1cblxuICAgICAgICAvLyBGb3IgZWFjaCByb3V0ZSwgcGljayB0aGUgdHJpcCB3aXRoIHRoZSBtb3N0IHN0b3BzIGFzIHJlcHJlc2VudGF0aXZlXG4gICAgICAgIGNvbnN0IHJlcHJlc2VudGF0aXZlVHJpcEJ5Um91dGUgPSBuZXcgTWFwKClcbiAgICAgICAgZm9yIChjb25zdCBbdHJpcElkLCBzdG9wc10gb2YgdHJpcFN0b3BzLmVudHJpZXMoKSkge1xuICAgICAgICAgIGNvbnN0IHJvdXRlSWQgPSB0cmlwUm91dGUuZ2V0KHRyaXBJZClcbiAgICAgICAgICBpZiAoIXJvdXRlSWQpIGNvbnRpbnVlXG4gICAgICAgICAgY29uc3QgZXhpc3RpbmcgPSByZXByZXNlbnRhdGl2ZVRyaXBCeVJvdXRlLmdldChyb3V0ZUlkKVxuICAgICAgICAgIGlmICghZXhpc3RpbmcgfHwgc3RvcHMubGVuZ3RoID4gZXhpc3RpbmcuY291bnQpIHtcbiAgICAgICAgICAgIHJlcHJlc2VudGF0aXZlVHJpcEJ5Um91dGUuc2V0KHJvdXRlSWQsIHsgdHJpcElkLCBjb3VudDogc3RvcHMubGVuZ3RoIH0pXG4gICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgY29uc3Qgcm91dGVzID0gW11cbiAgICAgICAgZm9yIChjb25zdCBbcm91dGVJZCwgbWV0YV0gb2Ygcm91dGVzQnlJZC5lbnRyaWVzKCkpIHtcbiAgICAgICAgICBpZiAoIW1ldGEpIGNvbnRpbnVlXG4gICAgICAgICAgY29uc3QgcmVwID0gcmVwcmVzZW50YXRpdmVUcmlwQnlSb3V0ZS5nZXQocm91dGVJZClcbiAgICAgICAgICBpZiAoIXJlcCkgY29udGludWVcbiAgICAgICAgICBjb25zdCBlbnRyaWVzID0gKHRyaXBTdG9wcy5nZXQocmVwLnRyaXBJZCkgfHwgW10pLnNsaWNlKCkuc29ydCgoYSxiKSA9PiBhLnNlcXVlbmNlIC0gYi5zZXF1ZW5jZSlcbiAgICAgICAgICBjb25zdCBzdG9wcyA9IHJlbW92ZUNvbnNlY3V0aXZlRHVwbGljYXRlQ29vcmRzKGVudHJpZXMubWFwKChlKSA9PiAoeyBsYXQ6IGUubGF0LCBsbmc6IGUubG5nIH0pKSlcbiAgICAgICAgICBpZiAoc3RvcHMubGVuZ3RoIDwgMikgY29udGludWVcbiAgICAgICAgICBtZXRhLnN0b3BQb2ludHMgPSBzYW1wbGVSb3V0ZVN0b3BzKHN0b3BzKVxuICAgICAgICAgIG1ldGEuZGlzcGxheU5hbWUgPSB0b0Rpc3BsYXlSb3V0ZU5hbWUobWV0YSlcbiAgICAgICAgICByb3V0ZXMucHVzaChtZXRhKVxuICAgICAgICB9XG5cbiAgICAgICAgcm91dGVzLnNvcnQoKGEsYikgPT4gYS5kaXNwbGF5TmFtZS5sb2NhbGVDb21wYXJlKGIuZGlzcGxheU5hbWUpKVxuICAgICAgICBjb25zb2xlLmxvZyhgW0RCXSBMb2FkZWQgJHtyb3V0ZXMubGVuZ3RofSBzZWFyY2hhYmxlIGJ1cy9yYWlsIHJvdXRlcyBmcm9tIERCYClcbiAgICAgICAgcmV0dXJuIHsgcm91dGVzLCByb3V0ZXNCeUlkIH1cbiAgICAgIH0gY2F0Y2ggKGVycikge1xuICAgICAgICBjb25zb2xlLmVycm9yKCdbREJdIEZhaWxlZCB0byBidWlsZCByb3V0ZSBzZWFyY2ggaW5kZXggZnJvbSBEQiwgZmFsbGluZyBiYWNrIHRvIENTViBwYXJzaW5nJywgZXJyKVxuICAgICAgfVxuICAgIH1cblxuICAgIC8vIEZhbGxiYWNrOiBvcmlnaW5hbCBDU1YtYmFzZWQgbG9hZGVyICh1bmNoYW5nZWQpXG4gICAgY29uc3Qgc3RvcHNQYXRoID0gcGF0aC5qb2luKEdURlNfREFUQVNFVF9ESVIsICdzdG9wcy50eHQnKVxuICAgIGNvbnN0IHJvdXRlc1BhdGggPSBwYXRoLmpvaW4oR1RGU19EQVRBU0VUX0RJUiwgJ3JvdXRlcy50eHQnKVxuICAgIGNvbnN0IHRyaXBzUGF0aCA9IHBhdGguam9pbihHVEZTX0RBVEFTRVRfRElSLCAndHJpcHMudHh0JylcbiAgICBjb25zdCBzdG9wVGltZXNQYXRoID0gcGF0aC5qb2luKEdURlNfREFUQVNFVF9ESVIsICdzdG9wX3RpbWVzLnR4dCcpXG5cbiAgICBpZiAoIWZzLmV4aXN0c1N5bmMoc3RvcHNQYXRoKSB8fCAhZnMuZXhpc3RzU3luYyhyb3V0ZXNQYXRoKSB8fCAhZnMuZXhpc3RzU3luYyh0cmlwc1BhdGgpIHx8ICFmcy5leGlzdHNTeW5jKHN0b3BUaW1lc1BhdGgpKSB7XG4gICAgICByZXR1cm4ge1xuICAgICAgICByb3V0ZXM6IFtdLFxuICAgICAgICByb3V0ZXNCeUlkOiBuZXcgTWFwKCksXG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gLS0tIG9yaWdpbmFsIENTViBwYXJzaW5nIGxvZ2ljIGZvbGxvd3MgKHVuY2hhbmdlZCkgLS0tXG4gICAgY29uc3Qgc3RvcENvb3Jkc0J5SWQgPSBuZXcgTWFwKClcbiAgICB7XG4gICAgICBsZXQgaGVhZGVyUGFyc2VkID0gZmFsc2VcbiAgICAgIGxldCBzdG9wSWRJbmRleCA9IC0xXG4gICAgICBsZXQgc3RvcExhdEluZGV4ID0gLTFcbiAgICAgIGxldCBzdG9wTG9uSW5kZXggPSAtMVxuXG4gICAgICBjb25zdCByZWFkU3RvcHMgPSByZWFkbGluZS5jcmVhdGVJbnRlcmZhY2Uoe1xuICAgICAgICBpbnB1dDogZnMuY3JlYXRlUmVhZFN0cmVhbShzdG9wc1BhdGgsIHsgZW5jb2Rpbmc6ICd1dGYtOCcgfSksXG4gICAgICAgIGNybGZEZWxheTogSW5maW5pdHksXG4gICAgICB9KVxuXG4gICAgICBmb3IgYXdhaXQgKGNvbnN0IGxpbmUgb2YgcmVhZFN0b3BzKSB7XG4gICAgICAgIGlmICghbGluZSkge1xuICAgICAgICAgIGNvbnRpbnVlXG4gICAgICAgIH1cblxuICAgICAgICBpZiAoIWhlYWRlclBhcnNlZCkge1xuICAgICAgICAgIGNvbnN0IGhlYWRlcnMgPSBwYXJzZUNzdkxpbmUobGluZSlcbiAgICAgICAgICBzdG9wSWRJbmRleCA9IGhlYWRlcnMuaW5kZXhPZignc3RvcF9pZCcpXG4gICAgICAgICAgc3RvcExhdEluZGV4ID0gaGVhZGVycy5pbmRleE9mKCdzdG9wX2xhdCcpXG4gICAgICAgICAgc3RvcExvbkluZGV4ID0gaGVhZGVycy5pbmRleE9mKCdzdG9wX2xvbicpXG4gICAgICAgICAgaGVhZGVyUGFyc2VkID0gdHJ1ZVxuICAgICAgICAgIGNvbnRpbnVlXG4gICAgICAgIH1cblxuICAgICAgICBjb25zdCBmaWVsZHMgPSBwYXJzZUNzdkxpbmUobGluZSlcbiAgICAgICAgY29uc3Qgc3RvcElkID0gc3RvcElkSW5kZXggPj0gMCA/IFN0cmluZyhmaWVsZHNbc3RvcElkSW5kZXhdIHx8ICcnKS50cmltKCkgOiAnJ1xuICAgICAgICBpZiAoIXN0b3BJZCkge1xuICAgICAgICAgIGNvbnRpbnVlXG4gICAgICAgIH1cblxuICAgICAgICBjb25zdCBsYXQgPSBwYXJzZUd0ZnNOdW1iZXIoZmllbGRzW3N0b3BMYXRJbmRleF0sIE5hTilcbiAgICAgICAgY29uc3QgbG5nID0gcGFyc2VHdGZzTnVtYmVyKGZpZWxkc1tzdG9wTG9uSW5kZXhdLCBOYU4pXG4gICAgICAgIGlmICghTnVtYmVyLmlzRmluaXRlKGxhdCkgfHwgIU51bWJlci5pc0Zpbml0ZShsbmcpKSB7XG4gICAgICAgICAgY29udGludWVcbiAgICAgICAgfVxuXG4gICAgICAgIHN0b3BDb29yZHNCeUlkLnNldChzdG9wSWQsIHsgbGF0LCBsbmcgfSlcbiAgICAgIH1cbiAgICB9XG5cbiAgICBjb25zdCByb3V0ZXNCeUlkID0gbmV3IE1hcCgpXG4gICAge1xuICAgICAgbGV0IGhlYWRlclBhcnNlZCA9IGZhbHNlXG4gICAgICBsZXQgcm91dGVJZEluZGV4ID0gLTFcbiAgICAgIGxldCByb3V0ZVNob3J0TmFtZUluZGV4ID0gLTFcbiAgICAgIGxldCByb3V0ZUxvbmdOYW1lSW5kZXggPSAtMVxuICAgICAgbGV0IHJvdXRlVHlwZUluZGV4ID0gLTFcbiAgICAgIGxldCByb3V0ZUNvbG9ySW5kZXggPSAtMVxuXG4gICAgICBjb25zdCByZWFkUm91dGVzID0gcmVhZGxpbmUuY3JlYXRlSW50ZXJmYWNlKHtcbiAgICAgICAgaW5wdXQ6IGZzLmNyZWF0ZVJlYWRTdHJlYW0ocm91dGVzUGF0aCwgeyBlbmNvZGluZzogJ3V0Zi04JyB9KSxcbiAgICAgICAgY3JsZkRlbGF5OiBJbmZpbml0eSxcbiAgICAgIH0pXG5cbiAgICAgIGZvciBhd2FpdCAoY29uc3QgbGluZSBvZiByZWFkUm91dGVzKSB7XG4gICAgICAgIGlmICghbGluZSkge1xuICAgICAgICAgIGNvbnRpbnVlXG4gICAgICAgIH1cblxuICAgICAgICBpZiAoIWhlYWRlclBhcnNlZCkge1xuICAgICAgICAgIGNvbnN0IGhlYWRlcnMgPSBwYXJzZUNzdkxpbmUobGluZSlcbiAgICAgICAgICByb3V0ZUlkSW5kZXggPSBoZWFkZXJzLmluZGV4T2YoJ3JvdXRlX2lkJylcbiAgICAgICAgICByb3V0ZVNob3J0TmFtZUluZGV4ID0gaGVhZGVycy5pbmRleE9mKCdyb3V0ZV9zaG9ydF9uYW1lJylcbiAgICAgICAgICByb3V0ZUxvbmdOYW1lSW5kZXggPSBoZWFkZXJzLmluZGV4T2YoJ3JvdXRlX2xvbmdfbmFtZScpXG4gICAgICAgICAgcm91dGVUeXBlSW5kZXggPSBoZWFkZXJzLmluZGV4T2YoJ3JvdXRlX3R5cGUnKVxuICAgICAgICAgIHJvdXRlQ29sb3JJbmRleCA9IGhlYWRlcnMuaW5kZXhPZigncm91dGVfY29sb3InKVxuICAgICAgICAgIGhlYWRlclBhcnNlZCA9IHRydWVcbiAgICAgICAgICBjb250aW51ZVxuICAgICAgICB9XG5cbiAgICAgICAgY29uc3QgZmllbGRzID0gcGFyc2VDc3ZMaW5lKGxpbmUpXG4gICAgICAgIGNvbnN0IHJvdXRlSWQgPSByb3V0ZUlkSW5kZXggPj0gMCA/IFN0cmluZyhmaWVsZHNbcm91dGVJZEluZGV4XSB8fCAnJykudHJpbSgpIDogJydcbiAgICAgICAgaWYgKCFyb3V0ZUlkKSB7XG4gICAgICAgICAgY29udGludWVcbiAgICAgICAgfVxuXG4gICAgICAgIGNvbnN0IHJvdXRlVHlwZSA9IHBhcnNlR3Rmc051bWJlcihmaWVsZHNbcm91dGVUeXBlSW5kZXhdLCAzKVxuXG4gICAgICAgIGlmICghaXNCdXNSb3V0ZVR5cGUocm91dGVUeXBlKSAmJiAhaXNSYWlsUm91dGVUeXBlKHJvdXRlVHlwZSkpIHtcbiAgICAgICAgICBjb250aW51ZVxuICAgICAgICB9XG5cbiAgICAgICAgY29uc3Qgc2hvcnROYW1lID0gcm91dGVTaG9ydE5hbWVJbmRleCA+PSAwID8gU3RyaW5nKGZpZWxkc1tyb3V0ZVNob3J0TmFtZUluZGV4XSB8fCAnJykudHJpbSgpIDogJydcbiAgICAgICAgY29uc3QgbG9uZ05hbWUgPSByb3V0ZUxvbmdOYW1lSW5kZXggPj0gMCA/IFN0cmluZyhmaWVsZHNbcm91dGVMb25nTmFtZUluZGV4XSB8fCAnJykudHJpbSgpIDogJydcbiAgICAgICAgY29uc3QgY29sb3IgPSBnZXREZXRlcm1pbmlzdGljUm91dGVDb2xvcihyb3V0ZUlkLCByb3V0ZUNvbG9ySW5kZXggPj0gMCA/IGZpZWxkc1tyb3V0ZUNvbG9ySW5kZXhdIDogJycpXG5cbiAgICAgICAgcm91dGVzQnlJZC5zZXQocm91dGVJZCwge1xuICAgICAgICAgIGlkOiByb3V0ZUlkLFxuICAgICAgICAgIHNob3J0TmFtZSxcbiAgICAgICAgICBsb25nTmFtZSxcbiAgICAgICAgICBjb2xvcixcbiAgICAgICAgICByb3V0ZVR5cGUsXG4gICAgICAgICAgc3RvcFBvaW50czogW10sXG4gICAgICAgIH0pXG4gICAgICB9XG4gICAgfVxuXG4gICAgY29uc3QgdHJpcFJvdXRlQnlJZCA9IG5ldyBNYXAoKVxuICAgIHtcbiAgICAgIGxldCBoZWFkZXJQYXJzZWQgPSBmYWxzZVxuICAgICAgbGV0IHRyaXBJZEluZGV4ID0gLTFcbiAgICAgIGxldCByb3V0ZUlkSW5kZXggPSAtMVxuXG4gICAgICBjb25zdCByZWFkVHJpcHMgPSByZWFkbGluZS5jcmVhdGVJbnRlcmZhY2Uoe1xuICAgICAgICBpbnB1dDogZnMuY3JlYXRlUmVhZFN0cmVhbSh0cmlwc1BhdGgsIHsgZW5jb2Rpbmc6ICd1dGYtOCcgfSksXG4gICAgICAgIGNybGZEZWxheTogSW5maW5pdHksXG4gICAgICB9KVxuXG4gICAgICBmb3IgYXdhaXQgKGNvbnN0IGxpbmUgb2YgcmVhZFRyaXBzKSB7XG4gICAgICAgIGlmICghbGluZSkge1xuICAgICAgICAgIGNvbnRpbnVlXG4gICAgICAgIH1cblxuICAgICAgICBpZiAoIWhlYWRlclBhcnNlZCkge1xuICAgICAgICAgIGNvbnN0IGhlYWRlcnMgPSBwYXJzZUNzdkxpbmUobGluZSlcbiAgICAgICAgICB0cmlwSWRJbmRleCA9IGhlYWRlcnMuaW5kZXhPZigndHJpcF9pZCcpXG4gICAgICAgICAgcm91dGVJZEluZGV4ID0gaGVhZGVycy5pbmRleE9mKCdyb3V0ZV9pZCcpXG4gICAgICAgICAgaGVhZGVyUGFyc2VkID0gdHJ1ZVxuICAgICAgICAgIGNvbnRpbnVlXG4gICAgICAgIH1cblxuICAgICAgICBjb25zdCBmaWVsZHMgPSBwYXJzZUNzdkxpbmUobGluZSlcbiAgICAgICAgY29uc3QgdHJpcElkID0gdHJpcElkSW5kZXggPj0gMCA/IFN0cmluZyhmaWVsZHNbdHJpcElkSW5kZXhdIHx8ICcnKS50cmltKCkgOiAnJ1xuICAgICAgICBjb25zdCByb3V0ZUlkID0gcm91dGVJZEluZGV4ID49IDAgPyBTdHJpbmcoZmllbGRzW3JvdXRlSWRJbmRleF0gfHwgJycpLnRyaW0oKSA6ICcnXG5cbiAgICAgICAgaWYgKCF0cmlwSWQgfHwgIXJvdXRlc0J5SWQuaGFzKHJvdXRlSWQpKSB7XG4gICAgICAgICAgY29udGludWVcbiAgICAgICAgfVxuXG4gICAgICAgIHRyaXBSb3V0ZUJ5SWQuc2V0KHRyaXBJZCwgcm91dGVJZClcbiAgICAgIH1cbiAgICB9XG5cbiAgICBjb25zdCB0cmlwU3RvcENvdW50cyA9IG5ldyBNYXAoKVxuICAgIHtcbiAgICAgIGxldCBoZWFkZXJQYXJzZWQgPSBmYWxzZVxuICAgICAgbGV0IHRyaXBJZEluZGV4ID0gLTFcblxuICAgICAgY29uc3QgcmVhZFN0b3BUaW1lcyA9IHJlYWRsaW5lLmNyZWF0ZUludGVyZmFjZSh7XG4gICAgICAgIGlucHV0OiBmcy5jcmVhdGVSZWFkU3RyZWFtKHN0b3BUaW1lc1BhdGgsIHsgZW5jb2Rpbmc6ICd1dGYtOCcgfSksXG4gICAgICAgIGNybGZEZWxheTogSW5maW5pdHksXG4gICAgICB9KVxuXG4gICAgICBmb3IgYXdhaXQgKGNvbnN0IGxpbmUgb2YgcmVhZFN0b3BUaW1lcykge1xuICAgICAgICBpZiAoIWxpbmUpIHtcbiAgICAgICAgICBjb250aW51ZVxuICAgICAgICB9XG5cbiAgICAgICAgaWYgKCFoZWFkZXJQYXJzZWQpIHtcbiAgICAgICAgICBjb25zdCBoZWFkZXJzID0gcGFyc2VDc3ZMaW5lKGxpbmUpXG4gICAgICAgICAgdHJpcElkSW5kZXggPSBoZWFkZXJzLmluZGV4T2YoJ3RyaXBfaWQnKVxuICAgICAgICAgIGhlYWRlclBhcnNlZCA9IHRydWVcbiAgICAgICAgICBjb250aW51ZVxuICAgICAgICB9XG5cbiAgICAgICAgY29uc3QgZmllbGRzID0gcGFyc2VDc3ZMaW5lKGxpbmUpXG4gICAgICAgIGNvbnN0IHRyaXBJZCA9IHRyaXBJZEluZGV4ID49IDAgPyBTdHJpbmcoZmllbGRzW3RyaXBJZEluZGV4XSB8fCAnJykudHJpbSgpIDogJydcbiAgICAgICAgY29uc3Qgcm91dGVJZCA9IHRyaXBSb3V0ZUJ5SWQuZ2V0KHRyaXBJZClcblxuICAgICAgICBpZiAoIXRyaXBJZCB8fCAhcm91dGVJZCkge1xuICAgICAgICAgIGNvbnRpbnVlXG4gICAgICAgIH1cblxuICAgICAgICB0cmlwU3RvcENvdW50cy5zZXQodHJpcElkLCAodHJpcFN0b3BDb3VudHMuZ2V0KHRyaXBJZCkgfHwgMCkgKyAxKVxuICAgICAgfVxuICAgIH1cblxuICAgIGNvbnN0IHJlcHJlc2VudGF0aXZlVHJpcEJ5Um91dGUgPSBuZXcgTWFwKClcbiAgICB0cmlwU3RvcENvdW50cy5mb3JFYWNoKChjb3VudCwgdHJpcElkKSA9PiB7XG4gICAgICBjb25zdCByb3V0ZUlkID0gdHJpcFJvdXRlQnlJZC5nZXQodHJpcElkKVxuICAgICAgaWYgKCFyb3V0ZUlkKSB7XG4gICAgICAgIHJldHVyblxuICAgICAgfVxuXG4gICAgICBjb25zdCBleGlzdGluZyA9IHJlcHJlc2VudGF0aXZlVHJpcEJ5Um91dGUuZ2V0KHJvdXRlSWQpXG4gICAgICBpZiAoIWV4aXN0aW5nIHx8IGNvdW50ID4gZXhpc3RpbmcuY291bnQpIHtcbiAgICAgICAgcmVwcmVzZW50YXRpdmVUcmlwQnlSb3V0ZS5zZXQocm91dGVJZCwgeyB0cmlwSWQsIGNvdW50IH0pXG4gICAgICB9XG4gICAgfSlcblxuICAgIGNvbnN0IHJlcHJlc2VudGF0aXZlVHJpcFNldCA9IG5ldyBTZXQoQXJyYXkuZnJvbShyZXByZXNlbnRhdGl2ZVRyaXBCeVJvdXRlLnZhbHVlcygpKS5tYXAoKGVudHJ5KSA9PiBlbnRyeS50cmlwSWQpKVxuICAgIGNvbnN0IHN0b3BFbnRyaWVzQnlUcmlwID0gbmV3IE1hcCgpXG5cbiAgICB7XG4gICAgICBsZXQgaGVhZGVyUGFyc2VkID0gZmFsc2VcbiAgICAgIGxldCB0cmlwSWRJbmRleCA9IC0xXG4gICAgICBsZXQgc3RvcElkSW5kZXggPSAtMVxuICAgICAgbGV0IHN0b3BTZXF1ZW5jZUluZGV4ID0gLTFcblxuICAgICAgY29uc3QgcmVhZFN0b3BUaW1lcyA9IHJlYWRsaW5lLmNyZWF0ZUludGVyZmFjZSh7XG4gICAgICAgIGlucHV0OiBmcy5jcmVhdGVSZWFkU3RyZWFtKHN0b3BUaW1lc1BhdGgsIHsgZW5jb2Rpbmc6ICd1dGYtOCcgfSksXG4gICAgICAgIGNybGZEZWxheTogSW5maW5pdHksXG4gICAgICB9KVxuXG4gICAgICBmb3IgYXdhaXQgKGNvbnN0IGxpbmUgb2YgcmVhZFN0b3BUaW1lcykge1xuICAgICAgICBpZiAoIWxpbmUpIHtcbiAgICAgICAgICBjb250aW51ZVxuICAgICAgICB9XG5cbiAgICAgICAgaWYgKCFoZWFkZXJQYXJzZWQpIHtcbiAgICAgICAgICBjb25zdCBoZWFkZXJzID0gcGFyc2VDc3ZMaW5lKGxpbmUpXG4gICAgICAgICAgdHJpcElkSW5kZXggPSBoZWFkZXJzLmluZGV4T2YoJ3RyaXBfaWQnKVxuICAgICAgICAgIHN0b3BJZEluZGV4ID0gaGVhZGVycy5pbmRleE9mKCdzdG9wX2lkJylcbiAgICAgICAgICBzdG9wU2VxdWVuY2VJbmRleCA9IGhlYWRlcnMuaW5kZXhPZignc3RvcF9zZXF1ZW5jZScpXG4gICAgICAgICAgaGVhZGVyUGFyc2VkID0gdHJ1ZVxuICAgICAgICAgIGNvbnRpbnVlXG4gICAgICAgIH1cblxuICAgICAgICBjb25zdCBmaWVsZHMgPSBwYXJzZUNzdkxpbmUobGluZSlcbiAgICAgICAgY29uc3QgdHJpcElkID0gdHJpcElkSW5kZXggPj0gMCA/IFN0cmluZyhmaWVsZHNbdHJpcElkSW5kZXhdIHx8ICcnKS50cmltKCkgOiAnJ1xuXG4gICAgICAgIGlmICghdHJpcElkIHx8ICFyZXByZXNlbnRhdGl2ZVRyaXBTZXQuaGFzKHRyaXBJZCkpIHtcbiAgICAgICAgICBjb250aW51ZVxuICAgICAgICB9XG5cbiAgICAgICAgY29uc3Qgc3RvcElkID0gc3RvcElkSW5kZXggPj0gMCA/IFN0cmluZyhmaWVsZHNbc3RvcElkSW5kZXhdIHx8ICcnKS50cmltKCkgOiAnJ1xuICAgICAgICBjb25zdCBzZXF1ZW5jZSA9IHBhcnNlR3Rmc051bWJlcihmaWVsZHNbc3RvcFNlcXVlbmNlSW5kZXhdLCAwKVxuICAgICAgICBjb25zdCBzdG9wUG9pbnQgPSBzdG9wQ29vcmRzQnlJZC5nZXQoc3RvcElkKVxuXG4gICAgICAgIGlmICghc3RvcElkIHx8ICFzdG9wUG9pbnQpIHtcbiAgICAgICAgICBjb250aW51ZVxuICAgICAgICB9XG5cbiAgICAgICAgaWYgKCFzdG9wRW50cmllc0J5VHJpcC5oYXModHJpcElkKSkge1xuICAgICAgICAgIHN0b3BFbnRyaWVzQnlUcmlwLnNldCh0cmlwSWQsIFtdKVxuICAgICAgICB9XG5cbiAgICAgICAgc3RvcEVudHJpZXNCeVRyaXAuZ2V0KHRyaXBJZCkucHVzaCh7XG4gICAgICAgICAgc2VxdWVuY2UsXG4gICAgICAgICAgbGF0OiBzdG9wUG9pbnQubGF0LFxuICAgICAgICAgIGxuZzogc3RvcFBvaW50LmxuZyxcbiAgICAgICAgfSlcbiAgICAgIH1cbiAgICB9XG5cbiAgICBjb25zdCByb3V0ZXMgPSBbXVxuXG4gICAgcm91dGVzQnlJZC5mb3JFYWNoKChyb3V0ZSwgcm91dGVJZCkgPT4ge1xuICAgICAgY29uc3QgcmVwcmVzZW50YXRpdmVUcmlwID0gcmVwcmVzZW50YXRpdmVUcmlwQnlSb3V0ZS5nZXQocm91dGVJZClcbiAgICAgIGlmICghcmVwcmVzZW50YXRpdmVUcmlwKSB7XG4gICAgICAgIHJldHVyblxuICAgICAgfVxuXG4gICAgICBjb25zdCBlbnRyaWVzID0gc3RvcEVudHJpZXNCeVRyaXAuZ2V0KHJlcHJlc2VudGF0aXZlVHJpcC50cmlwSWQpIHx8IFtdXG4gICAgICBlbnRyaWVzLnNvcnQoKGEsIGIpID0+IGEuc2VxdWVuY2UgLSBiLnNlcXVlbmNlKVxuXG4gICAgICBjb25zdCBzdG9wcyA9IHJlbW92ZUNvbnNlY3V0aXZlRHVwbGljYXRlQ29vcmRzKGVudHJpZXMubWFwKChlbnRyeSkgPT4gKHsgbGF0OiBlbnRyeS5sYXQsIGxuZzogZW50cnkubG5nIH0pKSlcbiAgICAgIGlmIChzdG9wcy5sZW5ndGggPCAyKSB7XG4gICAgICAgIHJldHVyblxuICAgICAgfVxuXG4gICAgICByb3V0ZS5zdG9wUG9pbnRzID0gc2FtcGxlUm91dGVTdG9wcyhzdG9wcylcbiAgICAgIHJvdXRlLmRpc3BsYXlOYW1lID0gdG9EaXNwbGF5Um91dGVOYW1lKHJvdXRlKVxuICAgICAgcm91dGVzLnB1c2gocm91dGUpXG4gICAgfSlcblxuICAgIHJvdXRlcy5zb3J0KChhLCBiKSA9PiBhLmRpc3BsYXlOYW1lLmxvY2FsZUNvbXBhcmUoYi5kaXNwbGF5TmFtZSkpXG4gICAgY29uc29sZS5sb2coYFtHVEZTXSBMb2FkZWQgJHtyb3V0ZXMubGVuZ3RofSBzZWFyY2hhYmxlIGJ1cy9yYWlsIHJvdXRlc2ApXG5cbiAgICByZXR1cm4ge1xuICAgICAgcm91dGVzLFxuICAgICAgcm91dGVzQnlJZCxcbiAgICB9XG4gIH0pKClcblxuICByZXR1cm4gZ3Rmc1JvdXRlU2VhcmNoSW5kZXhQcm9taXNlXG59XG5cbmNvbnN0IGRpc3RhbmNlTWV0ZXJzID0gKHBvaW50QSwgcG9pbnRCKSA9PiB7XG4gIGNvbnN0IGRMYXQgPSAocG9pbnRBLmxhdCAtIHBvaW50Qi5sYXQpICogMTExMzIwXG4gIGNvbnN0IGF2Z0xhdFJhZCA9ICgocG9pbnRBLmxhdCArIHBvaW50Qi5sYXQpIC8gMikgKiAoTWF0aC5QSSAvIDE4MClcbiAgY29uc3QgbWV0ZXJzUGVyTG9uID0gMTExMzIwICogTWF0aC5jb3MoYXZnTGF0UmFkKVxuICBjb25zdCBkTG5nID0gKHBvaW50QS5sbmcgLSBwb2ludEIubG5nKSAqIG1ldGVyc1BlckxvblxuICByZXR1cm4gTWF0aC5zcXJ0KChkTGF0ICogZExhdCkgKyAoZExuZyAqIGRMbmcpKVxufVxuXG5jb25zdCBidWlsZFJhaWx3YXlSb3V0ZVF1ZXJ5ID0gKHsgc291dGgsIHdlc3QsIG5vcnRoLCBlYXN0IH0pID0+IGBcbltvdXQ6anNvbl1bdGltZW91dDoyNV07XG4oXG4gIHdheVtcInJhaWx3YXlcIn5cIiR7UkFJTFdBWV9UWVBFU19QQVRURVJOfVwiXSgke3NvdXRofSwke3dlc3R9LCR7bm9ydGh9LCR7ZWFzdH0pO1xuKTtcbm91dCBnZW9tO1xuYFxuXG5jb25zdCBmZXRjaE92ZXJwYXNzUmFpbHdheVBheWxvYWQgPSBhc3luYyAocXVlcnkpID0+IHtcbiAgbGV0IGxhc3RFcnJvciA9IG51bGxcblxuICBmb3IgKGNvbnN0IGVuZHBvaW50IG9mIE9WRVJQQVNTX0VORFBPSU5UUykge1xuICAgIGNvbnN0IGFib3J0Q29udHJvbGxlciA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKVxuICAgIGNvbnN0IHRpbWVvdXRJZCA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgYWJvcnRDb250cm9sbGVyLmFib3J0KClcbiAgICB9LCBSQUlMX09WRVJQQVNTX1RJTUVPVVRfTVMpXG5cbiAgICB0cnkge1xuICAgICAgY29uc3QgcmVzcG9uc2UgPSBhd2FpdCBmZXRjaChlbmRwb2ludCwge1xuICAgICAgICBtZXRob2Q6ICdQT1NUJyxcbiAgICAgICAgaGVhZGVyczoge1xuICAgICAgICAgICdBY2NlcHQnOiAnYXBwbGljYXRpb24vanNvbicsXG4gICAgICAgICAgJ0NvbnRlbnQtVHlwZSc6ICdhcHBsaWNhdGlvbi94LXd3dy1mb3JtLXVybGVuY29kZWQ7IGNoYXJzZXQ9VVRGLTgnLFxuICAgICAgICAgICdVc2VyLUFnZW50JzogJ0J1c1N0b3BUcmFja2VyLzEuMCcsXG4gICAgICAgIH0sXG4gICAgICAgIGJvZHk6IGBkYXRhPSR7ZW5jb2RlVVJJQ29tcG9uZW50KHF1ZXJ5KX1gLFxuICAgICAgICBzaWduYWw6IGFib3J0Q29udHJvbGxlci5zaWduYWwsXG4gICAgICB9KVxuXG4gICAgICBpZiAoIXJlc3BvbnNlLm9rKSB7XG4gICAgICAgIHRocm93IG5ldyBFcnJvcihgT3ZlcnBhc3MgJHtlbmRwb2ludH0gZmFpbGVkOiAke3Jlc3BvbnNlLnN0YXR1c31gKVxuICAgICAgfVxuXG4gICAgICByZXR1cm4gYXdhaXQgcmVzcG9uc2UuanNvbigpXG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgIGxhc3RFcnJvciA9IGVycm9yXG4gICAgfSBmaW5hbGx5IHtcbiAgICAgIGNsZWFyVGltZW91dCh0aW1lb3V0SWQpXG4gICAgfVxuICB9XG5cbiAgdGhyb3cgbGFzdEVycm9yIHx8IG5ldyBFcnJvcignQWxsIE92ZXJwYXNzIHJhaWx3YXkgZW5kcG9pbnRzIGZhaWxlZC4nKVxufVxuXG5jb25zdCB0b1JhaWxHcmFwaE5vZGVLZXkgPSAobGF0LCBsbmcpID0+IGAke2xhdC50b0ZpeGVkKDYpfToke2xuZy50b0ZpeGVkKDYpfWBcblxuY29uc3QgYnVpbGRSYWlsR3JhcGhGcm9tV2F5cyA9IChlbGVtZW50cyA9IFtdKSA9PiB7XG4gIGNvbnN0IG5vZGVzQnlLZXkgPSBuZXcgTWFwKClcbiAgY29uc3QgYWRqYWNlbmN5ID0gbmV3IE1hcCgpXG5cbiAgY29uc3QgZW5zdXJlTm9kZSA9IChsYXQsIGxuZykgPT4ge1xuICAgIGNvbnN0IGtleSA9IHRvUmFpbEdyYXBoTm9kZUtleShsYXQsIGxuZylcbiAgICBpZiAoIW5vZGVzQnlLZXkuaGFzKGtleSkpIHtcbiAgICAgIG5vZGVzQnlLZXkuc2V0KGtleSwgeyBsYXQsIGxuZyB9KVxuICAgICAgYWRqYWNlbmN5LnNldChrZXksIFtdKVxuICAgIH1cbiAgICByZXR1cm4ga2V5XG4gIH1cblxuICBjb25zdCBsaW5rTm9kZXMgPSAoa2V5QSwga2V5QikgPT4ge1xuICAgIGlmICgha2V5QSB8fCAha2V5QiB8fCBrZXlBID09PSBrZXlCKSB7XG4gICAgICByZXR1cm5cbiAgICB9XG5cbiAgICBjb25zdCBwb2ludEEgPSBub2Rlc0J5S2V5LmdldChrZXlBKVxuICAgIGNvbnN0IHBvaW50QiA9IG5vZGVzQnlLZXkuZ2V0KGtleUIpXG5cbiAgICBpZiAoIXBvaW50QSB8fCAhcG9pbnRCKSB7XG4gICAgICByZXR1cm5cbiAgICB9XG5cbiAgICBjb25zdCB3ZWlnaHQgPSBkaXN0YW5jZU1ldGVycyhwb2ludEEsIHBvaW50QilcbiAgICBhZGphY2VuY3kuZ2V0KGtleUEpLnB1c2goeyBrZXk6IGtleUIsIHdlaWdodCB9KVxuICAgIGFkamFjZW5jeS5nZXQoa2V5QikucHVzaCh7IGtleToga2V5QSwgd2VpZ2h0IH0pXG4gIH1cblxuICBlbGVtZW50cy5mb3JFYWNoKChlbGVtZW50KSA9PiB7XG4gICAgaWYgKGVsZW1lbnQ/LnR5cGUgIT09ICd3YXknIHx8ICFBcnJheS5pc0FycmF5KGVsZW1lbnQuZ2VvbWV0cnkpIHx8IGVsZW1lbnQuZ2VvbWV0cnkubGVuZ3RoIDwgMikge1xuICAgICAgcmV0dXJuXG4gICAgfVxuXG4gICAgbGV0IHByZXZpb3VzS2V5ID0gJydcbiAgICBlbGVtZW50Lmdlb21ldHJ5LmZvckVhY2goKGNvb3JkKSA9PiB7XG4gICAgICBjb25zdCBsYXQgPSBOdW1iZXIoY29vcmQ/LmxhdClcbiAgICAgIGNvbnN0IGxuZyA9IE51bWJlcihjb29yZD8ubG9uKVxuXG4gICAgICBpZiAoIU51bWJlci5pc0Zpbml0ZShsYXQpIHx8ICFOdW1iZXIuaXNGaW5pdGUobG5nKSkge1xuICAgICAgICByZXR1cm5cbiAgICAgIH1cblxuICAgICAgY29uc3QgY3VycmVudEtleSA9IGVuc3VyZU5vZGUobGF0LCBsbmcpXG4gICAgICBpZiAocHJldmlvdXNLZXkpIHtcbiAgICAgICAgbGlua05vZGVzKHByZXZpb3VzS2V5LCBjdXJyZW50S2V5KVxuICAgICAgfVxuXG4gICAgICBwcmV2aW91c0tleSA9IGN1cnJlbnRLZXlcbiAgICB9KVxuICB9KVxuXG4gIHJldHVybiB7XG4gICAgbm9kZXNCeUtleSxcbiAgICBhZGphY2VuY3ksXG4gIH1cbn1cblxuY29uc3QgZmluZE5lYXJlc3RSYWlsR3JhcGhOb2RlID0gKG5vZGVzQnlLZXksIHBvaW50LCBtYXhEaXN0YW5jZU1ldGVycyA9IFJBSUxfU1RPUF9TTkFQX01BWF9ESVNUQU5DRV9NRVRFUlMpID0+IHtcbiAgbGV0IG5lYXJlc3RLZXkgPSAnJ1xuICBsZXQgbmVhcmVzdERpc3RhbmNlID0gTnVtYmVyLlBPU0lUSVZFX0lORklOSVRZXG5cbiAgbm9kZXNCeUtleS5mb3JFYWNoKChjYW5kaWRhdGUsIGtleSkgPT4ge1xuICAgIGNvbnN0IGRpc3RhbmNlID0gZGlzdGFuY2VNZXRlcnMoY2FuZGlkYXRlLCBwb2ludClcbiAgICBpZiAoZGlzdGFuY2UgPCBuZWFyZXN0RGlzdGFuY2UpIHtcbiAgICAgIG5lYXJlc3REaXN0YW5jZSA9IGRpc3RhbmNlXG4gICAgICBuZWFyZXN0S2V5ID0ga2V5XG4gICAgfVxuICB9KVxuXG4gIGlmICghbmVhcmVzdEtleSB8fCBuZWFyZXN0RGlzdGFuY2UgPiBtYXhEaXN0YW5jZU1ldGVycykge1xuICAgIHJldHVybiAnJ1xuICB9XG5cbiAgcmV0dXJuIG5lYXJlc3RLZXlcbn1cblxuY29uc3QgZmluZFNob3J0ZXN0UGF0aE9uUmFpbEdyYXBoID0gKGFkamFjZW5jeSwgc3RhcnRLZXksIGVuZEtleSkgPT4ge1xuICBpZiAoIWFkamFjZW5jeS5oYXMoc3RhcnRLZXkpIHx8ICFhZGphY2VuY3kuaGFzKGVuZEtleSkpIHtcbiAgICByZXR1cm4gW11cbiAgfVxuXG4gIGNvbnN0IGRpc3RhbmNlcyA9IG5ldyBNYXAoKVxuICBjb25zdCBwcmV2aW91cyA9IG5ldyBNYXAoKVxuICBjb25zdCBxdWV1ZSA9IG5ldyBTZXQoKVxuXG4gIGFkamFjZW5jeS5mb3JFYWNoKChfLCBrZXkpID0+IHtcbiAgICBkaXN0YW5jZXMuc2V0KGtleSwgTnVtYmVyLlBPU0lUSVZFX0lORklOSVRZKVxuICAgIHF1ZXVlLmFkZChrZXkpXG4gIH0pXG5cbiAgZGlzdGFuY2VzLnNldChzdGFydEtleSwgMClcblxuICB3aGlsZSAocXVldWUuc2l6ZSA+IDApIHtcbiAgICBsZXQgY3VycmVudEtleSA9ICcnXG4gICAgbGV0IGN1cnJlbnREaXN0YW5jZSA9IE51bWJlci5QT1NJVElWRV9JTkZJTklUWVxuXG4gICAgcXVldWUuZm9yRWFjaCgoa2V5KSA9PiB7XG4gICAgICBjb25zdCBkaXN0YW5jZSA9IGRpc3RhbmNlcy5nZXQoa2V5KSB8fCBOdW1iZXIuUE9TSVRJVkVfSU5GSU5JVFlcbiAgICAgIGlmIChkaXN0YW5jZSA8IGN1cnJlbnREaXN0YW5jZSkge1xuICAgICAgICBjdXJyZW50RGlzdGFuY2UgPSBkaXN0YW5jZVxuICAgICAgICBjdXJyZW50S2V5ID0ga2V5XG4gICAgICB9XG4gICAgfSlcblxuICAgIGlmICghY3VycmVudEtleSB8fCBjdXJyZW50RGlzdGFuY2UgPT09IE51bWJlci5QT1NJVElWRV9JTkZJTklUWSkge1xuICAgICAgYnJlYWtcbiAgICB9XG5cbiAgICBxdWV1ZS5kZWxldGUoY3VycmVudEtleSlcblxuICAgIGlmIChjdXJyZW50S2V5ID09PSBlbmRLZXkpIHtcbiAgICAgIGJyZWFrXG4gICAgfVxuXG4gICAgY29uc3QgbmVpZ2hib3JzID0gYWRqYWNlbmN5LmdldChjdXJyZW50S2V5KSB8fCBbXVxuICAgIG5laWdoYm9ycy5mb3JFYWNoKChuZWlnaGJvcikgPT4ge1xuICAgICAgaWYgKCFxdWV1ZS5oYXMobmVpZ2hib3Iua2V5KSkge1xuICAgICAgICByZXR1cm5cbiAgICAgIH1cblxuICAgICAgY29uc3QgYWx0RGlzdGFuY2UgPSBjdXJyZW50RGlzdGFuY2UgKyBuZWlnaGJvci53ZWlnaHRcbiAgICAgIGlmIChhbHREaXN0YW5jZSA8IChkaXN0YW5jZXMuZ2V0KG5laWdoYm9yLmtleSkgfHwgTnVtYmVyLlBPU0lUSVZFX0lORklOSVRZKSkge1xuICAgICAgICBkaXN0YW5jZXMuc2V0KG5laWdoYm9yLmtleSwgYWx0RGlzdGFuY2UpXG4gICAgICAgIHByZXZpb3VzLnNldChuZWlnaGJvci5rZXksIGN1cnJlbnRLZXkpXG4gICAgICB9XG4gICAgfSlcbiAgfVxuXG4gIGlmICgoZGlzdGFuY2VzLmdldChlbmRLZXkpIHx8IE51bWJlci5QT1NJVElWRV9JTkZJTklUWSkgPT09IE51bWJlci5QT1NJVElWRV9JTkZJTklUWSkge1xuICAgIHJldHVybiBbXVxuICB9XG5cbiAgY29uc3QgcGF0aCA9IFtdXG4gIGxldCBjdXJyZW50ID0gZW5kS2V5XG5cbiAgd2hpbGUgKGN1cnJlbnQpIHtcbiAgICBwYXRoLnB1c2goY3VycmVudClcbiAgICBpZiAoY3VycmVudCA9PT0gc3RhcnRLZXkpIHtcbiAgICAgIGJyZWFrXG4gICAgfVxuICAgIGN1cnJlbnQgPSBwcmV2aW91cy5nZXQoY3VycmVudClcbiAgfVxuXG4gIGlmIChwYXRoW3BhdGgubGVuZ3RoIC0gMV0gIT09IHN0YXJ0S2V5KSB7XG4gICAgcmV0dXJuIFtdXG4gIH1cblxuICByZXR1cm4gcGF0aC5yZXZlcnNlKClcbn1cblxuY29uc3QgYnVpbGRSb3V0ZVBvbHlsaW5lT25SYWlsID0gYXN5bmMgKHN0b3BQb2ludHMpID0+IHtcbiAgY29uc3QgcG9pbnRzID0gc2FtcGxlUm91dGVTdG9wcyhyZW1vdmVDb25zZWN1dGl2ZUR1cGxpY2F0ZUNvb3JkcyhzdG9wUG9pbnRzKSlcblxuICBpZiAocG9pbnRzLmxlbmd0aCA8IDIpIHtcbiAgICByZXR1cm4ge1xuICAgICAgc291cmNlOiAnZmFsbGJhY2stc3RvcC1saW5lJyxcbiAgICAgIHBvaW50cyxcbiAgICB9XG4gIH1cblxuICBjb25zdCBib3VuZHMgPSBwb2ludHMucmVkdWNlKChhY2MsIHBvaW50KSA9PiAoe1xuICAgIHNvdXRoOiBNYXRoLm1pbihhY2Muc291dGgsIHBvaW50LmxhdCksXG4gICAgd2VzdDogTWF0aC5taW4oYWNjLndlc3QsIHBvaW50LmxuZyksXG4gICAgbm9ydGg6IE1hdGgubWF4KGFjYy5ub3J0aCwgcG9pbnQubGF0KSxcbiAgICBlYXN0OiBNYXRoLm1heChhY2MuZWFzdCwgcG9pbnQubG5nKSxcbiAgfSksIHtcbiAgICBzb3V0aDogTnVtYmVyLlBPU0lUSVZFX0lORklOSVRZLFxuICAgIHdlc3Q6IE51bWJlci5QT1NJVElWRV9JTkZJTklUWSxcbiAgICBub3J0aDogTnVtYmVyLk5FR0FUSVZFX0lORklOSVRZLFxuICAgIGVhc3Q6IE51bWJlci5ORUdBVElWRV9JTkZJTklUWSxcbiAgfSlcblxuICBjb25zdCBwYWRkZWRCb3VuZHMgPSB7XG4gICAgc291dGg6IGJvdW5kcy5zb3V0aCAtIFJBSUxfVFJBQ0tTX1FVRVJZX1BBRERJTkdfREVHUkVFUyxcbiAgICB3ZXN0OiBib3VuZHMud2VzdCAtIFJBSUxfVFJBQ0tTX1FVRVJZX1BBRERJTkdfREVHUkVFUyxcbiAgICBub3J0aDogYm91bmRzLm5vcnRoICsgUkFJTF9UUkFDS1NfUVVFUllfUEFERElOR19ERUdSRUVTLFxuICAgIGVhc3Q6IGJvdW5kcy5lYXN0ICsgUkFJTF9UUkFDS1NfUVVFUllfUEFERElOR19ERUdSRUVTLFxuICB9XG5cbiAgdHJ5IHtcbiAgICBjb25zdCBvdmVycGFzc1BheWxvYWQgPSBhd2FpdCBmZXRjaE92ZXJwYXNzUmFpbHdheVBheWxvYWQoYnVpbGRSYWlsd2F5Um91dGVRdWVyeShwYWRkZWRCb3VuZHMpKVxuICAgIGNvbnN0IHsgbm9kZXNCeUtleSwgYWRqYWNlbmN5IH0gPSBidWlsZFJhaWxHcmFwaEZyb21XYXlzKG92ZXJwYXNzUGF5bG9hZD8uZWxlbWVudHMgfHwgW10pXG5cbiAgICBpZiAobm9kZXNCeUtleS5zaXplIDwgMikge1xuICAgICAgdGhyb3cgbmV3IEVycm9yKCdObyB1c2FibGUgcmFpbCBuZXR3b3JrIGluIHF1ZXJpZWQgYm91bmRzJylcbiAgICB9XG5cbiAgICBjb25zdCBzbmFwcGVkTm9kZUtleXMgPSBwb2ludHNcbiAgICAgIC5tYXAoKHBvaW50KSA9PiBmaW5kTmVhcmVzdFJhaWxHcmFwaE5vZGUobm9kZXNCeUtleSwgcG9pbnQpKVxuICAgICAgLmZpbHRlcihCb29sZWFuKVxuXG4gICAgaWYgKHNuYXBwZWROb2RlS2V5cy5sZW5ndGggPCAyKSB7XG4gICAgICB0aHJvdyBuZXcgRXJyb3IoJ0NvdWxkIG5vdCBzbmFwIHN0b3BzIHRvIHJhaWwgbmV0d29yaycpXG4gICAgfVxuXG4gICAgY29uc3QgcmFpbFBvbHlsaW5lID0gW11cblxuICAgIGZvciAobGV0IGluZGV4ID0gMDsgaW5kZXggPCBzbmFwcGVkTm9kZUtleXMubGVuZ3RoIC0gMTsgaW5kZXggKz0gMSkge1xuICAgICAgY29uc3Qgc3RhcnRLZXkgPSBzbmFwcGVkTm9kZUtleXNbaW5kZXhdXG4gICAgICBjb25zdCBlbmRLZXkgPSBzbmFwcGVkTm9kZUtleXNbaW5kZXggKyAxXVxuXG4gICAgICBpZiAoIXN0YXJ0S2V5IHx8ICFlbmRLZXkpIHtcbiAgICAgICAgY29udGludWVcbiAgICAgIH1cblxuICAgICAgaWYgKHN0YXJ0S2V5ID09PSBlbmRLZXkpIHtcbiAgICAgICAgY29uc3QgcG9pbnQgPSBub2Rlc0J5S2V5LmdldChzdGFydEtleSlcbiAgICAgICAgaWYgKHBvaW50KSB7XG4gICAgICAgICAgcmFpbFBvbHlsaW5lLnB1c2gocG9pbnQpXG4gICAgICAgIH1cbiAgICAgICAgY29udGludWVcbiAgICAgIH1cblxuICAgICAgY29uc3Qgc2VnbWVudEtleXMgPSBmaW5kU2hvcnRlc3RQYXRoT25SYWlsR3JhcGgoYWRqYWNlbmN5LCBzdGFydEtleSwgZW5kS2V5KVxuXG4gICAgICBpZiAoc2VnbWVudEtleXMubGVuZ3RoIDwgMikge1xuICAgICAgICBjb25zdCBzdGFydFBvaW50ID0gbm9kZXNCeUtleS5nZXQoc3RhcnRLZXkpXG4gICAgICAgIGNvbnN0IGVuZFBvaW50ID0gbm9kZXNCeUtleS5nZXQoZW5kS2V5KVxuICAgICAgICBpZiAoc3RhcnRQb2ludCkge1xuICAgICAgICAgIHJhaWxQb2x5bGluZS5wdXNoKHN0YXJ0UG9pbnQpXG4gICAgICAgIH1cbiAgICAgICAgaWYgKGVuZFBvaW50KSB7XG4gICAgICAgICAgcmFpbFBvbHlsaW5lLnB1c2goZW5kUG9pbnQpXG4gICAgICAgIH1cbiAgICAgICAgY29udGludWVcbiAgICAgIH1cblxuICAgICAgc2VnbWVudEtleXMuZm9yRWFjaCgoc2VnbWVudEtleSkgPT4ge1xuICAgICAgICBjb25zdCBwb2ludCA9IG5vZGVzQnlLZXkuZ2V0KHNlZ21lbnRLZXkpXG4gICAgICAgIGlmIChwb2ludCkge1xuICAgICAgICAgIHJhaWxQb2x5bGluZS5wdXNoKHBvaW50KVxuICAgICAgICB9XG4gICAgICB9KVxuICAgIH1cblxuICAgIGNvbnN0IGRlZHVwZWRQb2x5bGluZSA9IHNhbXBsZVJvdXRlU3RvcHMocmVtb3ZlQ29uc2VjdXRpdmVEdXBsaWNhdGVDb29yZHMocmFpbFBvbHlsaW5lKSlcbiAgICBpZiAoZGVkdXBlZFBvbHlsaW5lLmxlbmd0aCA8IDIpIHtcbiAgICAgIHRocm93IG5ldyBFcnJvcignUmFpbCBwb2x5bGluZSBnZW5lcmF0aW9uIHJldHVybmVkIGxlc3MgdGhhbiB0d28gcG9pbnRzJylcbiAgICB9XG5cbiAgICByZXR1cm4ge1xuICAgICAgc291cmNlOiAnb3ZlcnBhc3MtcmFpbC1nZW9tZXRyeScsXG4gICAgICBwb2ludHM6IGRlZHVwZWRQb2x5bGluZSxcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiB7XG4gICAgICBzb3VyY2U6ICdmYWxsYmFjay1zdG9wLWxpbmUnLFxuICAgICAgcG9pbnRzLFxuICAgIH1cbiAgfVxufVxuXG5jb25zdCBidWlsZFJvdXRlUG9seWxpbmVPblJvYWQgPSBhc3luYyAoc3RvcFBvaW50cykgPT4ge1xuICBjb25zdCBwb2ludHMgPSBzYW1wbGVSb3V0ZVN0b3BzKHJlbW92ZUNvbnNlY3V0aXZlRHVwbGljYXRlQ29vcmRzKHN0b3BQb2ludHMpKVxuICBjb25zb2xlLmxvZyhgW1JvdXRlXSBCdWlsZGluZyByb2FkIHJvdXRlIHdpdGggJHtwb2ludHMubGVuZ3RofSBzdG9wc2ApXG5cbiAgaWYgKHBvaW50cy5sZW5ndGggPCAyKSB7XG4gICAgY29uc29sZS5sb2coJ1tSb3V0ZV0gUmV0dXJuaW5nIGZhbGxiYWNrIC0gbGVzcyB0aGFuIDIgcG9pbnRzJylcbiAgICByZXR1cm4ge1xuICAgICAgc291cmNlOiAnZmFsbGJhY2stc3RvcC1saW5lJyxcbiAgICAgIHBvaW50cyxcbiAgICB9XG4gIH1cblxuICAvLyBSb3V0ZSBiZXR3ZWVuIGNvbnNlY3V0aXZlIHN0b3BzIHRvIGdldCByZWFsIHN0cmVldCBnZW9tZXRyeVxuICBjb25zdCBmdWxsUG9seWxpbmUgPSBbXVxuICBsZXQgc2VnbWVudHNSb3V0ZWQgPSAwXG4gIGxldCBzZWdtZW50c0ZhaWxlZCA9IDBcblxuICB0cnkge1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgcG9pbnRzLmxlbmd0aCAtIDE7IGkgKz0gMSkge1xuICAgICAgY29uc3Qgc3RhcnQgPSBwb2ludHNbaV1cbiAgICAgIGNvbnN0IGVuZCA9IHBvaW50c1tpICsgMV1cbiAgICAgIFxuICAgICAgLy8gU2tpcCBpZiBzdGFydCBhbmQgZW5kIGFyZSB0aGUgc2FtZVxuICAgICAgaWYgKHN0YXJ0LmxhdCA9PT0gZW5kLmxhdCAmJiBzdGFydC5sbmcgPT09IGVuZC5sbmcpIHtcbiAgICAgICAgZnVsbFBvbHlsaW5lLnB1c2goc3RhcnQpXG4gICAgICAgIGNvbnRpbnVlXG4gICAgICB9XG5cbiAgICAgIGNvbnN0IGNvb3JkaW5hdGVzID0gYCR7c3RhcnQubG5nfSwke3N0YXJ0LmxhdH07JHtlbmQubG5nfSwke2VuZC5sYXR9YFxuICAgICAgY29uc3QgdXJsID0gYCR7T1NSTV9ST1VURV9FTkRQT0lOVH0ke2Nvb3JkaW5hdGVzfT9vdmVydmlldz1mdWxsJmdlb21ldHJpZXM9Z2VvanNvbmBcblxuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgY29udHJvbGxlciA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKVxuICAgICAgICBjb25zdCB0aW1lb3V0SWQgPSBzZXRUaW1lb3V0KCgpID0+IGNvbnRyb2xsZXIuYWJvcnQoKSwgMjAwMClcbiAgICAgICAgY29uc3QgcmVzcG9uc2UgPSBhd2FpdCBmZXRjaCh1cmwsIHsgc2lnbmFsOiBjb250cm9sbGVyLnNpZ25hbCB9KVxuICAgICAgICBjbGVhclRpbWVvdXQodGltZW91dElkKVxuXG4gICAgICAgIGlmICghcmVzcG9uc2Uub2spIHtcbiAgICAgICAgICBjb25zb2xlLndhcm4oYFtSb3V0ZV0gT1NSTSBmYWlsZWQgZm9yIHNlZ21lbnQgJHtpfTogJHtyZXNwb25zZS5zdGF0dXN9YClcbiAgICAgICAgICBzZWdtZW50c0ZhaWxlZCsrXG4gICAgICAgICAgLy8gRGlyZWN0IGxpbmUgZmFsbGJhY2tcbiAgICAgICAgICBpZiAoZnVsbFBvbHlsaW5lLmxlbmd0aCA9PT0gMCB8fCBcbiAgICAgICAgICAgICAgZnVsbFBvbHlsaW5lW2Z1bGxQb2x5bGluZS5sZW5ndGggLSAxXS5sYXQgIT09IHN0YXJ0LmxhdCB8fFxuICAgICAgICAgICAgICBmdWxsUG9seWxpbmVbZnVsbFBvbHlsaW5lLmxlbmd0aCAtIDFdLmxuZyAhPT0gc3RhcnQubG5nKSB7XG4gICAgICAgICAgICBmdWxsUG9seWxpbmUucHVzaChzdGFydClcbiAgICAgICAgICB9XG4gICAgICAgICAgZnVsbFBvbHlsaW5lLnB1c2goZW5kKVxuICAgICAgICAgIGNvbnRpbnVlXG4gICAgICAgIH1cblxuICAgICAgICBjb25zdCBwYXlsb2FkID0gYXdhaXQgcmVzcG9uc2UuanNvbigpXG4gICAgICAgIGNvbnN0IGdlb21ldHJ5Q29vcmRzID0gcGF5bG9hZD8ucm91dGVzPy5bMF0/Lmdlb21ldHJ5Py5jb29yZGluYXRlc1xuXG4gICAgICAgIGlmIChBcnJheS5pc0FycmF5KGdlb21ldHJ5Q29vcmRzKSAmJiBnZW9tZXRyeUNvb3Jkcy5sZW5ndGggPj0gMikge1xuICAgICAgICAgIGNvbnN0IHNlZ21lbnRQb2ludHMgPSBnZW9tZXRyeUNvb3Jkc1xuICAgICAgICAgICAgLmZpbHRlcigoY29vcmQpID0+IEFycmF5LmlzQXJyYXkoY29vcmQpICYmIGNvb3JkLmxlbmd0aCA+PSAyKVxuICAgICAgICAgICAgLm1hcCgoY29vcmQpID0+ICh7IGxhdDogTnVtYmVyKGNvb3JkWzFdKSwgbG5nOiBOdW1iZXIoY29vcmRbMF0pIH0pKVxuICAgICAgICAgICAgLmZpbHRlcigoY29vcmQpID0+IE51bWJlci5pc0Zpbml0ZShjb29yZC5sYXQpICYmIE51bWJlci5pc0Zpbml0ZShjb29yZC5sbmcpKVxuXG4gICAgICAgICAgLy8gQWRkIHNlZ21lbnQgcG9pbnRzLCBhdm9pZGluZyBkdXBsaWNhdGVzIGF0IGJvdW5kYXJpZXNcbiAgICAgICAgICBmb3IgKGxldCBqID0gMDsgaiA8IHNlZ21lbnRQb2ludHMubGVuZ3RoOyBqICs9IDEpIHtcbiAgICAgICAgICAgIGNvbnN0IHBvaW50ID0gc2VnbWVudFBvaW50c1tqXVxuICAgICAgICAgICAgaWYgKGZ1bGxQb2x5bGluZS5sZW5ndGggPT09IDAgfHwgXG4gICAgICAgICAgICAgICAgZnVsbFBvbHlsaW5lW2Z1bGxQb2x5bGluZS5sZW5ndGggLSAxXS5sYXQgIT09IHBvaW50LmxhdCB8fFxuICAgICAgICAgICAgICAgIGZ1bGxQb2x5bGluZVtmdWxsUG9seWxpbmUubGVuZ3RoIC0gMV0ubG5nICE9PSBwb2ludC5sbmcpIHtcbiAgICAgICAgICAgICAgZnVsbFBvbHlsaW5lLnB1c2gocG9pbnQpXG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICAgIHNlZ21lbnRzUm91dGVkKytcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBjb25zb2xlLndhcm4oYFtSb3V0ZV0gTm8gZ2VvbWV0cnkgcmV0dXJuZWQgZm9yIHNlZ21lbnQgJHtpfWApXG4gICAgICAgICAgc2VnbWVudHNGYWlsZWQrK1xuICAgICAgICAgIC8vIERpcmVjdCBsaW5lIGZhbGxiYWNrXG4gICAgICAgICAgaWYgKGZ1bGxQb2x5bGluZS5sZW5ndGggPT09IDAgfHwgXG4gICAgICAgICAgICAgIGZ1bGxQb2x5bGluZVtmdWxsUG9seWxpbmUubGVuZ3RoIC0gMV0ubGF0ICE9PSBzdGFydC5sYXQgfHxcbiAgICAgICAgICAgICAgZnVsbFBvbHlsaW5lW2Z1bGxQb2x5bGluZS5sZW5ndGggLSAxXS5sbmcgIT09IHN0YXJ0LmxuZykge1xuICAgICAgICAgICAgZnVsbFBvbHlsaW5lLnB1c2goc3RhcnQpXG4gICAgICAgICAgfVxuICAgICAgICAgIGZ1bGxQb2x5bGluZS5wdXNoKGVuZClcbiAgICAgICAgfVxuICAgICAgfSBjYXRjaCAoc2VnbWVudEVycm9yKSB7XG4gICAgICAgIGNvbnNvbGUud2FybihgW1JvdXRlXSBFcnJvciByb3V0aW5nIHNlZ21lbnQgJHtpfTpgLCBzZWdtZW50RXJyb3IubWVzc2FnZSlcbiAgICAgICAgc2VnbWVudHNGYWlsZWQrK1xuICAgICAgICAvLyBEaXJlY3QgbGluZSBmYWxsYmFja1xuICAgICAgICBpZiAoZnVsbFBvbHlsaW5lLmxlbmd0aCA9PT0gMCB8fCBcbiAgICAgICAgICAgIGZ1bGxQb2x5bGluZVtmdWxsUG9seWxpbmUubGVuZ3RoIC0gMV0ubGF0ICE9PSBzdGFydC5sYXQgfHxcbiAgICAgICAgICAgIGZ1bGxQb2x5bGluZVtmdWxsUG9seWxpbmUubGVuZ3RoIC0gMV0ubG5nICE9PSBzdGFydC5sbmcpIHtcbiAgICAgICAgICBmdWxsUG9seWxpbmUucHVzaChzdGFydClcbiAgICAgICAgfVxuICAgICAgICBmdWxsUG9seWxpbmUucHVzaChlbmQpXG4gICAgICB9XG4gICAgfVxuXG4gICAgY29uc29sZS5sb2coYFtSb3V0ZV0gUm91dGluZyBjb21wbGV0ZTogJHtzZWdtZW50c1JvdXRlZH0gc3VjY2Vzc2Z1bCwgJHtzZWdtZW50c0ZhaWxlZH0gZmFpbGVkLCAke2Z1bGxQb2x5bGluZS5sZW5ndGh9IHRvdGFsIHBvaW50c2ApXG5cbiAgICBpZiAoZnVsbFBvbHlsaW5lLmxlbmd0aCA8IDIpIHtcbiAgICAgIGNvbnNvbGUubG9nKCdbUm91dGVdIEZhbGxiYWNrOiByb3V0aW5nIGZhaWxlZCBjb21wbGV0ZWx5JylcbiAgICAgIHJldHVybiB7XG4gICAgICAgIHNvdXJjZTogJ2ZhbGxiYWNrLXN0b3AtbGluZScsXG4gICAgICAgIHBvaW50cyxcbiAgICAgIH1cbiAgICB9XG5cbiAgICByZXR1cm4ge1xuICAgICAgc291cmNlOiAnb3NybS1yb2FkLWdlb21ldHJ5JyxcbiAgICAgIHBvaW50czogZnVsbFBvbHlsaW5lLFxuICAgIH1cbiAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICBjb25zb2xlLmVycm9yKCdbUm91dGVdIFVuZXhwZWN0ZWQgZXJyb3IgaW4gYnVpbGRSb3V0ZVBvbHlsaW5lT25Sb2FkOicsIGVycm9yKVxuICAgIHJldHVybiB7XG4gICAgICBzb3VyY2U6ICdmYWxsYmFjay1zdG9wLWxpbmUnLFxuICAgICAgcG9pbnRzLFxuICAgIH1cbiAgfVxufVxuXG5jb25zdCBzZWFyY2hSb3V0ZXMgPSBhc3luYyAocXVlcnksIGxpbWl0ID0gUk9VVEVfU0VBUkNIX0RFRkFVTFRfTElNSVQpID0+IHtcbiAgY29uc3QgeyByb3V0ZXMgfSA9IGF3YWl0IGxvYWRHdGZzUm91dGVTZWFyY2hJbmRleCgpXG4gIGNvbnN0IG5vcm1hbGl6ZWRRdWVyeSA9IFN0cmluZyhxdWVyeSB8fCAnJykudHJpbSgpLnRvTG93ZXJDYXNlKClcblxuICBpZiAoIW5vcm1hbGl6ZWRRdWVyeSkge1xuICAgIHJldHVybiBbXVxuICB9XG5cbiAgY29uc3QgbWF4UmVzdWx0cyA9IE1hdGgubWF4KDEsIE1hdGgubWluKDEwMCwgTnVtYmVyKGxpbWl0KSB8fCBST1VURV9TRUFSQ0hfREVGQVVMVF9MSU1JVCkpXG5cbiAgY29uc3QgZmlsdGVyZWQgPSByb3V0ZXMuZmlsdGVyKChyb3V0ZSkgPT4ge1xuICAgIGNvbnN0IHNob3J0TmFtZSA9IFN0cmluZyhyb3V0ZS5zaG9ydE5hbWUgfHwgJycpLnRvTG93ZXJDYXNlKClcbiAgICBjb25zdCBsb25nTmFtZSA9IFN0cmluZyhyb3V0ZS5sb25nTmFtZSB8fCAnJykudG9Mb3dlckNhc2UoKVxuICAgIGNvbnN0IGRpc3BsYXlOYW1lID0gU3RyaW5nKHJvdXRlLmRpc3BsYXlOYW1lIHx8ICcnKS50b0xvd2VyQ2FzZSgpXG4gICAgY29uc3Qgcm91dGVJZCA9IFN0cmluZyhyb3V0ZS5pZCB8fCAnJykudG9Mb3dlckNhc2UoKVxuXG4gICAgcmV0dXJuIHNob3J0TmFtZS5pbmNsdWRlcyhub3JtYWxpemVkUXVlcnkpXG4gICAgICB8fCBsb25nTmFtZS5pbmNsdWRlcyhub3JtYWxpemVkUXVlcnkpXG4gICAgICB8fCBkaXNwbGF5TmFtZS5pbmNsdWRlcyhub3JtYWxpemVkUXVlcnkpXG4gICAgICB8fCByb3V0ZUlkLmluY2x1ZGVzKG5vcm1hbGl6ZWRRdWVyeSlcbiAgfSlcblxuICByZXR1cm4gZmlsdGVyZWQuc2xpY2UoMCwgbWF4UmVzdWx0cykubWFwKChyb3V0ZSkgPT4gKHtcbiAgICBpZDogcm91dGUuaWQsXG4gICAgc2hvcnROYW1lOiByb3V0ZS5zaG9ydE5hbWUsXG4gICAgbG9uZ05hbWU6IHJvdXRlLmxvbmdOYW1lLFxuICAgIGRpc3BsYXlOYW1lOiByb3V0ZS5kaXNwbGF5TmFtZSxcbiAgICBjb2xvcjogcm91dGUuY29sb3IsXG4gICAgcm91dGVUeXBlOiByb3V0ZS5yb3V0ZVR5cGUsXG4gICAgc3RvcENvdW50OiByb3V0ZS5zdG9wUG9pbnRzLmxlbmd0aCxcbiAgfSkpXG59XG5cbmNvbnN0IGdldFJvdXRlR2VvbWV0cnkgPSBhc3luYyAocm91dGVJZCwgb3B0aW9ucyA9IHt9KSA9PiB7XG4gIGNvbnN0IG5vcm1hbGl6ZWRSb3V0ZUlkID0gU3RyaW5nKHJvdXRlSWQgfHwgJycpLnRyaW0oKVxuICBjb25zb2xlLmxvZyhgW1JvdXRlR2VvbWV0cnldIEdldHRpbmcgZ2VvbWV0cnkgZm9yIHJvdXRlICR7bm9ybWFsaXplZFJvdXRlSWR9YClcbiAgXG4gIGlmICghbm9ybWFsaXplZFJvdXRlSWQpIHtcbiAgICB0aHJvdyBuZXcgRXJyb3IoJ3JvdXRlSWQgaXMgcmVxdWlyZWQnKVxuICB9XG5cbiAgY29uc3Qgcm91dGVDYWNoZUtleSA9IG5vcm1hbGl6ZWRSb3V0ZUlkXG5cbiAgaWYgKHJvdXRlR2VvbWV0cnlDYWNoZS5oYXMocm91dGVDYWNoZUtleSkpIHtcbiAgICBjb25zb2xlLmxvZyhgW1JvdXRlR2VvbWV0cnldIFJldHVybmluZyBjYWNoZWQgZ2VvbWV0cnkgZm9yIHJvdXRlICR7bm9ybWFsaXplZFJvdXRlSWR9YClcbiAgICByZXR1cm4gcm91dGVHZW9tZXRyeUNhY2hlLmdldChyb3V0ZUNhY2hlS2V5KVxuICB9XG5cbiAgY29uc29sZS5sb2coYFtSb3V0ZUdlb21ldHJ5XSBMb2FkaW5nIEdURlMgcm91dGUgc2VhcmNoIGluZGV4Li4uYClcbiAgY29uc3QgaW5kZXhTdGFydFRpbWUgPSBwZXJmb3JtYW5jZS5ub3coKVxuICBjb25zdCB7IHJvdXRlc0J5SWQgfSA9IGF3YWl0IGxvYWRHdGZzUm91dGVTZWFyY2hJbmRleCgpXG4gIGNvbnNvbGUubG9nKGBbUm91dGVHZW9tZXRyeV0gSW5kZXggbG9hZGVkIGluICR7KHBlcmZvcm1hbmNlLm5vdygpIC0gaW5kZXhTdGFydFRpbWUpLnRvRml4ZWQoMCl9bXNgKVxuICBcbiAgY29uc3Qgcm91dGUgPSByb3V0ZXNCeUlkLmdldChub3JtYWxpemVkUm91dGVJZClcblxuICBpZiAoIXJvdXRlKSB7XG4gICAgdGhyb3cgbmV3IEVycm9yKGBSb3V0ZSAke25vcm1hbGl6ZWRSb3V0ZUlkfSBub3QgZm91bmQgaW4gaW5kZXhgKVxuICB9XG5cbiAgY29uc3QgdGFyZ2V0U3RvcFBvaW50cyA9IEFycmF5LmlzQXJyYXkocm91dGU/LnN0b3BQb2ludHMpID8gcm91dGUuc3RvcFBvaW50cyA6IFtdXG4gIGNvbnNvbGUubG9nKGBbUm91dGVHZW9tZXRyeV0gUm91dGUgaGFzICR7dGFyZ2V0U3RvcFBvaW50cy5sZW5ndGh9IHN0b3BzYClcblxuICBpZiAodGFyZ2V0U3RvcFBvaW50cy5sZW5ndGggPCAyKSB7XG4gICAgdGhyb3cgbmV3IEVycm9yKCdSb3V0ZSBub3QgZm91bmQgb3IgbWlzc2luZyByb3V0ZSBnZW9tZXRyeScpXG4gIH1cblxuICBjb25zdCBpc1JhaWxSb3V0ZSA9IGlzUmFpbFJvdXRlVHlwZShyb3V0ZT8ucm91dGVUeXBlKVxuICBjb25zb2xlLmxvZyhgW1JvdXRlR2VvbWV0cnldIFJvdXRlIHR5cGU6ICR7aXNSYWlsUm91dGUgPyAnUkFJTCcgOiAnQlVTJ31gKVxuICBcbiAgY29uc3QgZ2VvbWV0cnlTdGFydFRpbWUgPSBwZXJmb3JtYW5jZS5ub3coKVxuICBjb25zdCBnZW9tZXRyeSA9IGlzUmFpbFJvdXRlXG4gICAgPyBhd2FpdCBidWlsZFJvdXRlUG9seWxpbmVPblJhaWwodGFyZ2V0U3RvcFBvaW50cylcbiAgICA6IGF3YWl0IGJ1aWxkUm91dGVQb2x5bGluZU9uUm9hZCh0YXJnZXRTdG9wUG9pbnRzKVxuICBjb25zb2xlLmxvZyhgW1JvdXRlR2VvbWV0cnldIEdlb21ldHJ5IGJ1aWx0IGluICR7KHBlcmZvcm1hbmNlLm5vdygpIC0gZ2VvbWV0cnlTdGFydFRpbWUpLnRvRml4ZWQoMCl9bXMsIHNvdXJjZTogJHtnZW9tZXRyeS5zb3VyY2V9LCBwb2ludHM6ICR7Z2VvbWV0cnkucG9pbnRzPy5sZW5ndGggfHwgMH1gKVxuXG4gIGNvbnN0IHBheWxvYWQgPSB7XG4gICAgcm91dGVJZDogcm91dGU/LmlkIHx8IG5vcm1hbGl6ZWRSb3V0ZUlkLFxuICAgIGRpc3BsYXlOYW1lOiByb3V0ZT8uZGlzcGxheU5hbWUgfHwgdG9EaXNwbGF5Um91dGVOYW1lKHJvdXRlKSB8fCBub3JtYWxpemVkUm91dGVJZCxcbiAgICBjb2xvcjogcm91dGU/LmNvbG9yIHx8IGdldERldGVybWluaXN0aWNSb3V0ZUNvbG9yKG5vcm1hbGl6ZWRSb3V0ZUlkKSxcbiAgICBzb3VyY2U6IGdlb21ldHJ5LnNvdXJjZSxcbiAgICBwb2ludHM6IGdlb21ldHJ5LnBvaW50cyxcbiAgfVxuXG4gIHJvdXRlR2VvbWV0cnlDYWNoZS5zZXQocm91dGVDYWNoZUtleSwgcGF5bG9hZClcbiAgY29uc29sZS5sb2coYFtSb3V0ZUdlb21ldHJ5XSBHZW9tZXRyeSBjYWNoZWQgZm9yIGZ1dHVyZSByZXF1ZXN0c2ApXG4gIHJldHVybiBwYXlsb2FkXG59XG5cbmxldCBzdG9wUG9pbnRJbmRleE1ldGEgPSB7XG4gIHNvdXJjZVNpemU6IC0xLFxufVxuXG5sZXQgc3RvcFBvaW50SW5kZXggPSB7XG4gIHBvaW50czogW10sXG4gIGJ1Y2tldHM6IG5ldyBNYXAoKSxcbn1cblxubGV0IHN0b3BQb2ludEluZGV4UHJvbWlzZSA9IG51bGxcblxuY29uc3QgcmVzZXRTdG9wUG9pbnRJbmRleCA9ICgpID0+IHtcbiAgc3RvcFBvaW50SW5kZXhNZXRhID0geyBzb3VyY2VTaXplOiAtMSB9XG4gIHN0b3BQb2ludEluZGV4ID0ge1xuICAgIHBvaW50czogW10sXG4gICAgYnVja2V0czogbmV3IE1hcCgpLFxuICB9XG4gIHN0b3BQb2ludEluZGV4UHJvbWlzZSA9IG51bGxcbn1cblxuY29uc3QgZW5zdXJlU3RvcFBvaW50SW5kZXggPSBhc3luYyAoKSA9PiB7XG4gIC8vIFByZXZlbnQgbXVsdGlwbGUgY29uY3VycmVudCBidWlsZHNcbiAgaWYgKHN0b3BQb2ludEluZGV4UHJvbWlzZSkge1xuICAgIGNvbnNvbGUubG9nKCdbSW5kZXhdIEluZGV4IGFscmVhZHkgYnVpbGRpbmcvYnVpbHQsIHJldHVybmluZyBjYWNoZWQgcHJvbWlzZScpXG4gICAgcmV0dXJuIHN0b3BQb2ludEluZGV4UHJvbWlzZVxuICB9XG5cbiAgY29uc29sZS5sb2coJ1tJbmRleF0gU3RhcnRpbmcgc3RvcCBwb2ludCBpbmRleCBidWlsZC4uLicpXG4gIGNvbnN0IGJ1aWxkU3RhcnRUaW1lID0gcGVyZm9ybWFuY2Uubm93KClcbiAgXG4gIHN0b3BQb2ludEluZGV4UHJvbWlzZSA9IChhc3luYyAoKSA9PiB7XG4gICAgY29uc3QgcmVzdWx0ID0gYXdhaXQgYnVpbGRTdG9wUG9pbnRJbmRleCgpXG4gICAgY29uc29sZS5sb2coYFtJbmRleF0gU3RvcCBwb2ludCBpbmRleCBidWlsdCBpbiAkeyhwZXJmb3JtYW5jZS5ub3coKSAtIGJ1aWxkU3RhcnRUaW1lKS50b0ZpeGVkKDApfW1zYClcbiAgICByZXR1cm4gcmVzdWx0XG4gIH0pKClcblxuICByZXR1cm4gc3RvcFBvaW50SW5kZXhQcm9taXNlXG59XG5cbmNvbnN0IGJ1aWxkU3RvcFBvaW50SW5kZXggPSBhc3luYyAoKSA9PiB7XG4gIGNvbnN0IHNvdXJjZVN0b3BzID0gYXdhaXQgZ2V0TG9jYWxTdG9wcygpXG4gIGNvbnN0IHsgc3RvcE1ldGFCeUlkLCBzdG9wTWV0cmljc0J5SWQsIHJvdXRlTWV0YUJ5SWQgfSA9IGF3YWl0IGxvYWRHdGZzU3RvcE1ldHJpY3MoKVxuXG4gIGNvbnN0IHBhcmVudFN0YXRpb25NZW1iZXJDb3VudHMgPSBuZXcgTWFwKClcblxuICBzb3VyY2VTdG9wcy5mb3JFYWNoKChzdG9wLCBpbmRleCkgPT4ge1xuICAgIGNvbnN0IG5vcm1hbGl6ZWRJZCA9IFN0cmluZyhzdG9wLmlkIHx8IGBmYWxsYmFjay0ke2luZGV4fWApXG4gICAgY29uc3QgbWV0YSA9IHN0b3BNZXRhQnlJZC5nZXQobm9ybWFsaXplZElkKVxuICAgIGNvbnN0IHBhcmVudFN0YXRpb25JZCA9IFN0cmluZyhtZXRhPy5wYXJlbnRTdGF0aW9uSWQgfHwgJycpLnRyaW0oKVxuXG4gICAgaWYgKHBhcmVudFN0YXRpb25JZCkge1xuICAgICAgcGFyZW50U3RhdGlvbk1lbWJlckNvdW50cy5zZXQocGFyZW50U3RhdGlvbklkLCAocGFyZW50U3RhdGlvbk1lbWJlckNvdW50cy5nZXQocGFyZW50U3RhdGlvbklkKSB8fCAwKSArIDEpXG4gICAgfVxuICB9KVxuXG4gIGNvbnN0IHN0YXRpb25IdWJzID0gbmV3IE1hcCgpXG5cbiAgc291cmNlU3RvcHMuZm9yRWFjaCgoc3RvcCwgaW5kZXgpID0+IHtcbiAgICBjb25zdCBub3JtYWxpemVkSWQgPSBTdHJpbmcoc3RvcC5pZCB8fCBgZmFsbGJhY2stJHtpbmRleH1gKVxuICAgIGNvbnN0IGxhdCA9IE51bWJlcihzdG9wLmxhdClcbiAgICBjb25zdCBsbmcgPSBOdW1iZXIoc3RvcC5sbmcpXG5cbiAgICBpZiAoIU51bWJlci5pc0Zpbml0ZShsYXQpIHx8ICFOdW1iZXIuaXNGaW5pdGUobG5nKSkge1xuICAgICAgcmV0dXJuXG4gICAgfVxuXG4gICAgY29uc3QgbWV0YSA9IHN0b3BNZXRhQnlJZC5nZXQobm9ybWFsaXplZElkKVxuICAgIGNvbnN0IG1ldHJpY3MgPSBzdG9wTWV0cmljc0J5SWQuZ2V0KG5vcm1hbGl6ZWRJZCkgfHwgeyBidXNUcmlwc1BlckRheTogMCwgcmFpbFRyaXBzUGVyRGF5OiAwIH1cbiAgICBjb25zdCBwYXJlbnRTdGF0aW9uSWQgPSBTdHJpbmcobWV0YT8ucGFyZW50U3RhdGlvbklkIHx8ICcnKS50cmltKClcbiAgICBjb25zdCBsb2NhdGlvblR5cGUgPSBwYXJzZUd0ZnNOdW1iZXIobWV0YT8ubG9jYXRpb25UeXBlLCAwKVxuICAgIGNvbnN0IHBhcmVudE1lbWJlckNvdW50ID0gcGFyZW50U3RhdGlvbklkID8gKHBhcmVudFN0YXRpb25NZW1iZXJDb3VudHMuZ2V0KHBhcmVudFN0YXRpb25JZCkgfHwgMCkgOiAwXG4gICAgY29uc3Qgb3duUGFyZW50TWVtYmVyQ291bnQgPSBwYXJlbnRTdGF0aW9uTWVtYmVyQ291bnRzLmdldChub3JtYWxpemVkSWQpIHx8IDBcblxuICAgIGxldCBodWJLZXkgPSBgc3RvcDoke25vcm1hbGl6ZWRJZH1gXG4gICAgaWYgKHBhcmVudFN0YXRpb25JZCAmJiBwYXJlbnRNZW1iZXJDb3VudCA+PSBDRU5UUkFMX1NUQVRJT05fTUlOX01FTUJFUlMpIHtcbiAgICAgIGh1YktleSA9IGBwYXJlbnQ6JHtwYXJlbnRTdGF0aW9uSWR9YFxuICAgIH0gZWxzZSBpZiAobG9jYXRpb25UeXBlID09PSAxICYmIG93blBhcmVudE1lbWJlckNvdW50ID49IENFTlRSQUxfU1RBVElPTl9NSU5fTUVNQkVSUykge1xuICAgICAgaHViS2V5ID0gYHBhcmVudDoke25vcm1hbGl6ZWRJZH1gXG4gICAgfVxuXG4gICAgaWYgKCFzdGF0aW9uSHVicy5oYXMoaHViS2V5KSkge1xuICAgICAgY29uc3QgaHViU3RvcE1ldGEgPSBodWJLZXkuc3RhcnRzV2l0aCgncGFyZW50OicpID8gc3RvcE1ldGFCeUlkLmdldChwYXJlbnRTdGF0aW9uSWQpIDogbWV0YVxuICAgICAgc3RhdGlvbkh1YnMuc2V0KGh1YktleSwge1xuICAgICAgICBpZDogaHViS2V5LFxuICAgICAgICBuYW1lOiBodWJTdG9wTWV0YT8ubmFtZSB8fCBzdG9wLm5hbWUgfHwgYFN0b3AgJHtub3JtYWxpemVkSWR9YCxcbiAgICAgICAgc3VtTGF0OiAwLFxuICAgICAgICBzdW1Mbmc6IDAsXG4gICAgICAgIG1lbWJlcnM6IDAsXG4gICAgICAgIHN1bUJ1c1RyaXBzUGVyRGF5OiAwLFxuICAgICAgICBzdW1SYWlsVHJpcHNQZXJEYXk6IDAsXG4gICAgICAgIGJ1c1JvdXRlSWRzOiBuZXcgU2V0KCksXG4gICAgICAgIHJhaWxSb3V0ZUlkczogbmV3IFNldCgpLFxuICAgICAgICBtZW1iZXJTdG9wSWRzOiBuZXcgU2V0KCksXG4gICAgICB9KVxuICAgIH1cblxuICAgIGNvbnN0IGh1YiA9IHN0YXRpb25IdWJzLmdldChodWJLZXkpXG4gICAgaHViLnN1bUxhdCArPSBsYXRcbiAgICBodWIuc3VtTG5nICs9IGxuZ1xuICAgIGh1Yi5tZW1iZXJzICs9IDFcbiAgICBodWIubWVtYmVyU3RvcElkcy5hZGQobm9ybWFsaXplZElkKVxuICAgIGh1Yi5zdW1CdXNUcmlwc1BlckRheSArPSBOdW1iZXIobWV0cmljcy5idXNUcmlwc1BlckRheSB8fCAwKVxuICAgIGh1Yi5zdW1SYWlsVHJpcHNQZXJEYXkgKz0gTnVtYmVyKG1ldHJpY3MucmFpbFRyaXBzUGVyRGF5IHx8IDApXG5cbiAgICA7KG1ldHJpY3MuYnVzUm91dGVJZHMgfHwgW10pLmZvckVhY2goKHJvdXRlSWQpID0+IHtcbiAgICAgIGlmIChodWIuYnVzUm91dGVJZHMuc2l6ZSA8IDEyMCkge1xuICAgICAgICBodWIuYnVzUm91dGVJZHMuYWRkKHJvdXRlSWQpXG4gICAgICB9XG4gICAgfSlcblxuICAgIDsobWV0cmljcy5yYWlsUm91dGVJZHMgfHwgW10pLmZvckVhY2goKHJvdXRlSWQpID0+IHtcbiAgICAgIGlmIChodWIucmFpbFJvdXRlSWRzLnNpemUgPCAxMjApIHtcbiAgICAgICAgaHViLnJhaWxSb3V0ZUlkcy5hZGQocm91dGVJZClcbiAgICAgIH1cbiAgICB9KVxuICB9KVxuXG4gIGNvbnN0IG5vcm1hbGl6ZWRTdG9wcyA9IEFycmF5LmZyb20oc3RhdGlvbkh1YnMudmFsdWVzKCkpLm1hcCgoaHViKSA9PiB7XG4gICAgY29uc3QgYnVzZXNQZXJEYXkgPSBOdW1iZXIoaHViLnN1bUJ1c1RyaXBzUGVyRGF5LnRvRml4ZWQoMSkpXG4gICAgY29uc3QgcmFpbFRyaXBzUGVyRGF5ID0gTnVtYmVyKGh1Yi5zdW1SYWlsVHJpcHNQZXJEYXkudG9GaXhlZCgxKSlcbiAgICBjb25zdCBpc1RyYWluU3RhdGlvbiA9IHJhaWxUcmlwc1BlckRheSA+IChidXNlc1BlckRheSAqIDEuMDUpICYmIHJhaWxUcmlwc1BlckRheSA+PSA1XG4gICAgY29uc3QgYnVzUm91dGVFbnRyaWVzID0gQXJyYXkuZnJvbShodWIuYnVzUm91dGVJZHMpXG4gICAgICAubWFwKChyb3V0ZUlkKSA9PiB7XG4gICAgICAgIGNvbnN0IHJvdXRlTWV0YSA9IHJvdXRlTWV0YUJ5SWQuZ2V0KHJvdXRlSWQpXG4gICAgICAgIHJldHVybiB7XG4gICAgICAgICAgaWQ6IHJvdXRlSWQsXG4gICAgICAgICAgbmFtZTogcm91dGVNZXRhPy5kaXNwbGF5TmFtZSB8fCByb3V0ZUlkLFxuICAgICAgICAgIGNvbG9yOiByb3V0ZU1ldGE/LmNvbG9yIHx8IGdldERldGVybWluaXN0aWNSb3V0ZUNvbG9yKHJvdXRlSWQpLFxuICAgICAgICB9XG4gICAgICB9KVxuICAgICAgLnNvcnQoKGEsIGIpID0+IGEubmFtZS5sb2NhbGVDb21wYXJlKGIubmFtZSkpXG4gICAgICAuc2xpY2UoMCwgMjApXG4gICAgY29uc3QgcmFpbFJvdXRlRW50cmllcyA9IEFycmF5LmZyb20oaHViLnJhaWxSb3V0ZUlkcylcbiAgICAgIC5tYXAoKHJvdXRlSWQpID0+IHtcbiAgICAgICAgY29uc3Qgcm91dGVNZXRhID0gcm91dGVNZXRhQnlJZC5nZXQocm91dGVJZClcbiAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICBpZDogcm91dGVJZCxcbiAgICAgICAgICBuYW1lOiByb3V0ZU1ldGE/LmRpc3BsYXlOYW1lIHx8IHJvdXRlSWQsXG4gICAgICAgICAgY29sb3I6IHJvdXRlTWV0YT8uY29sb3IgfHwgZ2V0RGV0ZXJtaW5pc3RpY1JvdXRlQ29sb3Iocm91dGVJZCksXG4gICAgICAgIH1cbiAgICAgIH0pXG4gICAgICAuc29ydCgoYSwgYikgPT4gYS5uYW1lLmxvY2FsZUNvbXBhcmUoYi5uYW1lKSlcbiAgICAgIC5zbGljZSgwLCAyMClcblxuICAgIHJldHVybiB7XG4gICAgICBpZDogaHViLmlkLFxuICAgICAgbGF0OiBodWIuc3VtTGF0IC8gTWF0aC5tYXgoMSwgaHViLm1lbWJlcnMpLFxuICAgICAgbG5nOiBodWIuc3VtTG5nIC8gTWF0aC5tYXgoMSwgaHViLm1lbWJlcnMpLFxuICAgICAgbmFtZTogaHViLm5hbWUsXG4gICAgICBidXNlc1BlckRheSxcbiAgICAgIHJhaWxUcmlwc1BlckRheSxcbiAgICAgIGlzVHJhaW5TdGF0aW9uLFxuICAgICAgc3RhdGlvblN0b3BDb3VudDogaHViLm1lbWJlcnMsXG4gICAgICBidXNSb3V0ZUVudHJpZXMsXG4gICAgICByYWlsUm91dGVFbnRyaWVzLFxuICAgICAgbWVtYmVyU3RvcElkczogQXJyYXkuZnJvbShodWIubWVtYmVyU3RvcElkcyksXG4gICAgfVxuICB9KVxuXG4gIGNvbnN0IGdlcm1hbnlTdG9wcyA9IG5vcm1hbGl6ZWRTdG9wcy5maWx0ZXIoKHN0b3ApID0+IGlzSW5zaWRlR2VybWFueUJvcmRlcihzdG9wLmxhdCwgc3RvcC5sbmcpKVxuXG4gIGlmIChzdG9wUG9pbnRJbmRleE1ldGEuc291cmNlU2l6ZSA9PT0gZ2VybWFueVN0b3BzLmxlbmd0aCkge1xuICAgIHJldHVybiBzdG9wUG9pbnRJbmRleFxuICB9XG5cbiAgY29uc3QgYnVja2V0cyA9IG5ldyBNYXAoKVxuXG4gIGdlcm1hbnlTdG9wcy5mb3JFYWNoKChzdG9wKSA9PiB7XG4gICAgY29uc3QgbGF0QnVja2V0ID0gTWF0aC5mbG9vcihzdG9wLmxhdCAvIFNUT1BfUE9JTlRfQlVDS0VUX0RFR1JFRVMpXG4gICAgY29uc3QgbG5nQnVja2V0ID0gTWF0aC5mbG9vcihzdG9wLmxuZyAvIFNUT1BfUE9JTlRfQlVDS0VUX0RFR1JFRVMpXG4gICAgY29uc3Qga2V5ID0gYCR7bGF0QnVja2V0fToke2xuZ0J1Y2tldH1gXG5cbiAgICBpZiAoIWJ1Y2tldHMuaGFzKGtleSkpIHtcbiAgICAgIGJ1Y2tldHMuc2V0KGtleSwgW10pXG4gICAgfVxuXG4gICAgYnVja2V0cy5nZXQoa2V5KS5wdXNoKHN0b3ApXG4gIH0pXG5cbiAgc3RvcFBvaW50SW5kZXhNZXRhID0ge1xuICAgIHNvdXJjZVNpemU6IGdlcm1hbnlTdG9wcy5sZW5ndGgsXG4gIH1cblxuICBzdG9wUG9pbnRJbmRleCA9IHtcbiAgICBwb2ludHM6IGdlcm1hbnlTdG9wcyxcbiAgICBidWNrZXRzLFxuICB9XG5cbiAgcmV0dXJuIHN0b3BQb2ludEluZGV4XG59XG5cbmNvbnN0IHNhbXBsZVBvaW50cyA9IChwb2ludHMsIG1heFBvaW50cykgPT4ge1xuICBpZiAocG9pbnRzLmxlbmd0aCA8PSBtYXhQb2ludHMpIHtcbiAgICByZXR1cm4gcG9pbnRzXG4gIH1cblxuICBjb25zdCBzdHJpZGUgPSBNYXRoLmNlaWwocG9pbnRzLmxlbmd0aCAvIG1heFBvaW50cylcbiAgY29uc3Qgc2FtcGxlZCA9IFtdXG5cbiAgZm9yIChsZXQgaW5kZXggPSAwOyBpbmRleCA8IHBvaW50cy5sZW5ndGg7IGluZGV4ICs9IHN0cmlkZSkge1xuICAgIHNhbXBsZWQucHVzaChwb2ludHNbaW5kZXhdKVxuICB9XG5cbiAgcmV0dXJuIHNhbXBsZWRcbn1cblxuY29uc3QgZ2V0U3RvcFBvaW50c0luQm91bmRzID0gYXN5bmMgKHsgc291dGgsIHdlc3QsIG5vcnRoLCBlYXN0LCBtYXhQb2ludHMgPSBNQVhfU1RPUF9QT0lOVFNfUkVTUE9OU0UgfSkgPT4ge1xuICAvLyBQcmVmZXIgREItYmFja2VkIGxvb2t1cCB3aGVuIGNvbmZpZ3VyZWRcbiAgaWYgKFVTRV9EQikge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBsaW1pdCA9IE1hdGgubWF4KG1heFBvaW50cyAqIDIsIDEwMDApXG4gICAgICBjb25zdCByb3dzID0gYXdhaXQgZGJRdWVyeShcbiAgICAgICAgJ1NFTEVDVCBzdG9wX2lkIGFzIGlkLCBzdG9wX2xhdCBhcyBsYXQsIHN0b3BfbG9uIGFzIGxuZyBGUk9NIHN0b3BzIFdIRVJFIHN0b3BfbGF0ID49ICQxIEFORCBzdG9wX2xhdCA8PSAkMiBBTkQgc3RvcF9sb24gPj0gJDMgQU5EIHN0b3BfbG9uIDw9ICQ0IExJTUlUICQ1JyxcbiAgICAgICAgW3NvdXRoLCBub3J0aCwgd2VzdCwgZWFzdCwgbGltaXRdXG4gICAgICApXG5cbiAgICAgIGNvbnN0IGNhbmRpZGF0ZXMgPSByb3dzLm1hcCgocikgPT4gKHsgaWQ6IFN0cmluZyhyLmlkKSwgbGF0OiBOdW1iZXIoci5sYXQpLCBsbmc6IE51bWJlcihyLmxuZykgfSkpXG4gICAgICBjb25zdCBpbkJvdW5kcyA9IGNhbmRpZGF0ZXMuZmlsdGVyKChwb2ludCkgPT4gKFxuICAgICAgICBwb2ludC5sYXQgPj0gc291dGhcbiAgICAgICAgJiYgcG9pbnQubGF0IDw9IG5vcnRoXG4gICAgICAgICYmIHBvaW50LmxuZyA+PSB3ZXN0XG4gICAgICAgICYmIHBvaW50LmxuZyA8PSBlYXN0XG4gICAgICAgICYmIGlzSW5zaWRlR2VybWFueUJvcmRlcihwb2ludC5sYXQsIHBvaW50LmxuZylcbiAgICAgICkpXG5cbiAgICAgIGNvbnN0IHNhbXBsZWQgPSBtYXhQb2ludHMgPD0gMCA/IGluQm91bmRzIDogc2FtcGxlUG9pbnRzKGluQm91bmRzLCBtYXhQb2ludHMpXG5cbiAgICAgIHJldHVybiB7XG4gICAgICAgIHBvaW50czogc2FtcGxlZCxcbiAgICAgICAgdG90YWxJblZpZXc6IGluQm91bmRzLmxlbmd0aCxcbiAgICAgICAgc2FtcGxlZENvdW50OiBzYW1wbGVkLmxlbmd0aCxcbiAgICAgIH1cbiAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgIGNvbnNvbGUuZXJyb3IoJ1tEQl0gZ2V0U3RvcFBvaW50c0luQm91bmRzIGZhaWxlZCwgZmFsbGluZyBiYWNrIHRvIGluZGV4IG1ldGhvZCcsIGVycilcbiAgICAgIC8vIGZhbGx0aHJvdWdoIHRvIGluZGV4LWJhc2VkIG1ldGhvZFxuICAgIH1cbiAgfVxuXG4gIGNvbnNvbGUubG9nKCdbSW5kZXhdIEVuc3VyaW5nIHN0b3AgcG9pbnQgaW5kZXguLi4nKVxuICBjb25zdCBpbmRleFRpbWUgPSBwZXJmb3JtYW5jZS5ub3coKVxuICBjb25zdCB7IGJ1Y2tldHMgfSA9IGF3YWl0IGVuc3VyZVN0b3BQb2ludEluZGV4KClcbiAgY29uc29sZS5sb2coYFtJbmRleF0gSW5kZXggcmVhZHkgaW4gJHsocGVyZm9ybWFuY2Uubm93KCkgLSBpbmRleFRpbWUpLnRvRml4ZWQoMCl9bXNgKVxuXG4gIGNvbnN0IG1pbkxhdEJ1Y2tldCA9IE1hdGguZmxvb3Ioc291dGggLyBTVE9QX1BPSU5UX0JVQ0tFVF9ERUdSRUVTKVxuICBjb25zdCBtYXhMYXRCdWNrZXQgPSBNYXRoLmZsb29yKG5vcnRoIC8gU1RPUF9QT0lOVF9CVUNLRVRfREVHUkVFUylcbiAgY29uc3QgbWluTG5nQnVja2V0ID0gTWF0aC5mbG9vcih3ZXN0IC8gU1RPUF9QT0lOVF9CVUNLRVRfREVHUkVFUylcbiAgY29uc3QgbWF4TG5nQnVja2V0ID0gTWF0aC5mbG9vcihlYXN0IC8gU1RPUF9QT0lOVF9CVUNLRVRfREVHUkVFUylcblxuICBjb25zb2xlLmxvZyhgW0luZGV4XSBRdWVyeWluZyBidWNrZXRzIGxhdDpbJHttaW5MYXRCdWNrZXR9LSR7bWF4TGF0QnVja2V0fV0gbG5nOlske21pbkxuZ0J1Y2tldH0tJHttYXhMbmdCdWNrZXR9XWApXG4gIFxuICBjb25zdCBjYW5kaWRhdGVzID0gW11cblxuICBmb3IgKGxldCBsYXRCdWNrZXQgPSBtaW5MYXRCdWNrZXQ7IGxhdEJ1Y2tldCA8PSBtYXhMYXRCdWNrZXQ7IGxhdEJ1Y2tldCArPSAxKSB7XG4gICAgZm9yIChsZXQgbG5nQnVja2V0ID0gbWluTG5nQnVja2V0OyBsbmdCdWNrZXQgPD0gbWF4TG5nQnVja2V0OyBsbmdCdWNrZXQgKz0gMSkge1xuICAgICAgY29uc3QgYnVja2V0UG9pbnRzID0gYnVja2V0cy5nZXQoYCR7bGF0QnVja2V0fToke2xuZ0J1Y2tldH1gKVxuICAgICAgaWYgKGJ1Y2tldFBvaW50cz8ubGVuZ3RoKSB7XG4gICAgICAgIGNhbmRpZGF0ZXMucHVzaCguLi5idWNrZXRQb2ludHMpXG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgY29uc29sZS5sb2coYFtJbmRleF0gRm91bmQgJHtjYW5kaWRhdGVzLmxlbmd0aH0gY2FuZGlkYXRlIHBvaW50cyBpbiBidWNrZXRzYClcblxuICBjb25zdCBmaWx0ZXJUaW1lID0gcGVyZm9ybWFuY2Uubm93KClcbiAgY29uc3QgaW5Cb3VuZHMgPSBjYW5kaWRhdGVzLmZpbHRlcigocG9pbnQpID0+IChcbiAgICBwb2ludC5sYXQgPj0gc291dGhcbiAgICAmJiBwb2ludC5sYXQgPD0gbm9ydGhcbiAgICAmJiBwb2ludC5sbmcgPj0gd2VzdFxuICAgICYmIHBvaW50LmxuZyA8PSBlYXN0XG4gICAgJiYgaXNJbnNpZGVHZXJtYW55Qm9yZGVyKHBvaW50LmxhdCwgcG9pbnQubG5nKVxuICApKVxuICBjb25zb2xlLmxvZyhgW0luZGV4XSBGaWx0ZXJlZCB0byAke2luQm91bmRzLmxlbmd0aH0gcG9pbnRzIGluIGJvdW5kcyAoJHsocGVyZm9ybWFuY2Uubm93KCkgLSBmaWx0ZXJUaW1lKS50b0ZpeGVkKDApfW1zKWApXG5cbiAgY29uc3Qgc2FtcGxlZCA9IG1heFBvaW50cyA8PSAwID8gaW5Cb3VuZHMgOiBzYW1wbGVQb2ludHMoaW5Cb3VuZHMsIG1heFBvaW50cylcbiAgY29uc29sZS5sb2coYFtJbmRleF0gU2FtcGxlZCB0byAke3NhbXBsZWQubGVuZ3RofSBwb2ludHMgZm9yIHJlc3BvbnNlYClcblxuICByZXR1cm4ge1xuICAgIHBvaW50czogc2FtcGxlZCxcbiAgICB0b3RhbEluVmlldzogaW5Cb3VuZHMubGVuZ3RoLFxuICAgIHNhbXBsZWRDb3VudDogc2FtcGxlZC5sZW5ndGgsXG4gIH1cbn1cblxuY29uc3QgRUFSVEhfUkFESVVTX01FVEVSUyA9IDYzNzgxMzdcblxuY29uc3QgcHJvamVjdFRvV2ViTWVyY2F0b3IgPSAobGF0LCBsbmcpID0+IHtcbiAgY29uc3QgeCA9IEVBUlRIX1JBRElVU19NRVRFUlMgKiAobG5nICogTWF0aC5QSSAvIDE4MClcbiAgY29uc3QgeSA9IEVBUlRIX1JBRElVU19NRVRFUlMgKiBNYXRoLmxvZyhNYXRoLnRhbihNYXRoLlBJIC8gNCArIChsYXQgKiBNYXRoLlBJIC8gMzYwKSkpXG4gIHJldHVybiB7IHgsIHkgfVxufVxuXG5jb25zdCB1bnByb2plY3RGcm9tV2ViTWVyY2F0b3IgPSAoeCwgeSkgPT4ge1xuICBjb25zdCBsbmcgPSAoeCAvIEVBUlRIX1JBRElVU19NRVRFUlMpICogKDE4MCAvIE1hdGguUEkpXG4gIGNvbnN0IGxhdCA9ICgyICogTWF0aC5hdGFuKE1hdGguZXhwKHkgLyBFQVJUSF9SQURJVVNfTUVURVJTKSkgLSBNYXRoLlBJIC8gMikgKiAoMTgwIC8gTWF0aC5QSSlcbiAgcmV0dXJuIHsgbGF0LCBsbmcgfVxufVxuXG5jb25zdCBzdW1tYXJpemVTdG9wcyA9IChzdG9wcykgPT4ge1xuICBjb25zdCBncmlkU291dGhXZXN0ID0gcHJvamVjdFRvV2ViTWVyY2F0b3IoR0VSTUFOWV9HUklEX0JPVU5EUy5taW5MYXQsIEdFUk1BTllfR1JJRF9CT1VORFMubWluTG9uKVxuICBjb25zdCBncmlkTm9ydGhFYXN0ID0gcHJvamVjdFRvV2ViTWVyY2F0b3IoR0VSTUFOWV9HUklEX0JPVU5EUy5tYXhMYXQsIEdFUk1BTllfR1JJRF9CT1VORFMubWF4TG9uKVxuXG4gIGNvbnN0IG1pblggPSBNYXRoLm1pbihncmlkU291dGhXZXN0LngsIGdyaWROb3J0aEVhc3QueClcbiAgY29uc3QgbWF4WCA9IE1hdGgubWF4KGdyaWRTb3V0aFdlc3QueCwgZ3JpZE5vcnRoRWFzdC54KVxuICBjb25zdCBtaW5ZID0gTWF0aC5taW4oZ3JpZFNvdXRoV2VzdC55LCBncmlkTm9ydGhFYXN0LnkpXG4gIGNvbnN0IG1heFkgPSBNYXRoLm1heChncmlkU291dGhXZXN0LnksIGdyaWROb3J0aEVhc3QueSlcblxuICBjb25zdCBtaW5YSW5kZXggPSBNYXRoLmZsb29yKG1pblggLyBERU5TSVRZX0NFTExfU0laRV9NRVRFUlMpXG4gIGNvbnN0IG1heFhJbmRleCA9IE1hdGguZmxvb3IoKG1heFggLSAxZS05KSAvIERFTlNJVFlfQ0VMTF9TSVpFX01FVEVSUylcbiAgY29uc3QgbWluWUluZGV4ID0gTWF0aC5mbG9vcihtaW5ZIC8gREVOU0lUWV9DRUxMX1NJWkVfTUVURVJTKVxuICBjb25zdCBtYXhZSW5kZXggPSBNYXRoLmZsb29yKChtYXhZIC0gMWUtOSkgLyBERU5TSVRZX0NFTExfU0laRV9NRVRFUlMpXG5cbiAgY29uc3QgZGVuc2l0eUNvdW50cyA9IG5ldyBNYXAoKVxuXG4gIHN0b3BzLmZvckVhY2goKHN0b3ApID0+IHtcbiAgICBpZiAoIWlzSW5zaWRlR2VybWFueUJvcmRlcihzdG9wLmxhdCwgc3RvcC5sbmcpKSB7XG4gICAgICByZXR1cm5cbiAgICB9XG5cbiAgICBjb25zdCBwcm9qZWN0ZWQgPSBwcm9qZWN0VG9XZWJNZXJjYXRvcihzdG9wLmxhdCwgc3RvcC5sbmcpXG4gICAgY29uc3QgeEluZGV4ID0gTWF0aC5mbG9vcihwcm9qZWN0ZWQueCAvIERFTlNJVFlfQ0VMTF9TSVpFX01FVEVSUylcbiAgICBjb25zdCB5SW5kZXggPSBNYXRoLmZsb29yKHByb2plY3RlZC55IC8gREVOU0lUWV9DRUxMX1NJWkVfTUVURVJTKVxuXG4gICAgaWYgKHhJbmRleCA8IG1pblhJbmRleCB8fCB4SW5kZXggPiBtYXhYSW5kZXggfHwgeUluZGV4IDwgbWluWUluZGV4IHx8IHlJbmRleCA+IG1heFlJbmRleCkge1xuICAgICAgcmV0dXJuXG4gICAgfVxuXG4gICAgY29uc3Qga2V5ID0gYCR7eEluZGV4fToke3lJbmRleH1gXG4gICAgaWYgKCFkZW5zaXR5Q291bnRzLmhhcyhrZXkpKSB7XG4gICAgICBkZW5zaXR5Q291bnRzLnNldChrZXksIHtcbiAgICAgICAgY291bnQ6IDAsXG4gICAgICAgIGJ1c0NvdW50OiAwLFxuICAgICAgICB0cmFpbkNvdW50OiAwLFxuICAgICAgfSlcbiAgICB9XG5cbiAgICBjb25zdCBjb3VudHMgPSBkZW5zaXR5Q291bnRzLmdldChrZXkpXG4gICAgY291bnRzLmNvdW50ICs9IDFcbiAgICBpZiAoc3RvcC5pc1RyYWluU3RhdGlvbikge1xuICAgICAgY291bnRzLnRyYWluQ291bnQgKz0gMVxuICAgIH0gZWxzZSB7XG4gICAgICBjb3VudHMuYnVzQ291bnQgKz0gMVxuICAgIH1cbiAgfSlcblxuICBjb25zdCBwb2ludHMgPSBbXVxuXG4gIGZvciAobGV0IHlJbmRleCA9IG1pbllJbmRleDsgeUluZGV4IDw9IG1heFlJbmRleDsgeUluZGV4ICs9IDEpIHtcbiAgICBmb3IgKGxldCB4SW5kZXggPSBtaW5YSW5kZXg7IHhJbmRleCA8PSBtYXhYSW5kZXg7IHhJbmRleCArPSAxKSB7XG4gICAgICBjb25zdCBrZXkgPSBgJHt4SW5kZXh9OiR7eUluZGV4fWBcbiAgICAgIGNvbnN0IGNvdW50cyA9IGRlbnNpdHlDb3VudHMuZ2V0KGtleSkgfHwgeyBjb3VudDogMCwgYnVzQ291bnQ6IDAsIHRyYWluQ291bnQ6IDAgfVxuXG4gICAgICBjb25zdCB4MCA9IHhJbmRleCAqIERFTlNJVFlfQ0VMTF9TSVpFX01FVEVSU1xuICAgICAgY29uc3QgeDEgPSAoeEluZGV4ICsgMSkgKiBERU5TSVRZX0NFTExfU0laRV9NRVRFUlNcbiAgICAgIGNvbnN0IHkwID0geUluZGV4ICogREVOU0lUWV9DRUxMX1NJWkVfTUVURVJTXG4gICAgICBjb25zdCB5MSA9ICh5SW5kZXggKyAxKSAqIERFTlNJVFlfQ0VMTF9TSVpFX01FVEVSU1xuXG4gICAgICBjb25zdCBjZW50ZXIgPSB1bnByb2plY3RGcm9tV2ViTWVyY2F0b3IoXG4gICAgICAgICh4MCArIHgxKSAvIDIsXG4gICAgICAgICh5MCArIHkxKSAvIDIsXG4gICAgICApXG5cbiAgICAgIGlmICghaXNJbnNpZGVHZXJtYW55Qm9yZGVyKGNlbnRlci5sYXQsIGNlbnRlci5sbmcpKSB7XG4gICAgICAgIGNvbnRpbnVlXG4gICAgICB9XG5cbiAgICAgIGNvbnN0IG5vcnRoV2VzdCA9IHVucHJvamVjdEZyb21XZWJNZXJjYXRvcih4MCwgeTEpXG4gICAgICBjb25zdCBzb3V0aEVhc3QgPSB1bnByb2plY3RGcm9tV2ViTWVyY2F0b3IoeDEsIHkwKVxuXG4gICAgICBwb2ludHMucHVzaCh7XG4gICAgICAgIGxhdDogY2VudGVyLmxhdCxcbiAgICAgICAgbG5nOiBjZW50ZXIubG5nLFxuICAgICAgICBjb3VudDogY291bnRzLmNvdW50LFxuICAgICAgICBidXNDb3VudDogY291bnRzLmJ1c0NvdW50LFxuICAgICAgICB0cmFpbkNvdW50OiBjb3VudHMudHJhaW5Db3VudCxcbiAgICAgICAgbm9ydGhXZXN0TGF0OiBub3J0aFdlc3QubGF0LFxuICAgICAgICBub3J0aFdlc3RMbmc6IG5vcnRoV2VzdC5sbmcsXG4gICAgICAgIHNvdXRoRWFzdExhdDogc291dGhFYXN0LmxhdCxcbiAgICAgICAgc291dGhFYXN0TG5nOiBzb3V0aEVhc3QubG5nLFxuICAgICAgfSlcbiAgICB9XG4gIH1cblxuICBjb25zdCBwZWFrQ291bnQgPSBwb2ludHMucmVkdWNlKChwZWFrLCBwb2ludCkgPT4gTWF0aC5tYXgocGVhaywgcG9pbnQuY291bnQpLCAwKVxuICBjb25zdCB0b3RhbFN0b3BzSW5HcmlkID0gQXJyYXkuZnJvbShkZW5zaXR5Q291bnRzLnZhbHVlcygpKS5yZWR1Y2UoKHN1bSwgdmFsdWUpID0+IHN1bSArIHZhbHVlLmNvdW50LCAwKVxuXG4gIHJldHVybiB7XG4gICAgcG9pbnRzLFxuICAgIHBlYWtDb3VudCxcbiAgICB0b3RhbFN0b3BzOiB0b3RhbFN0b3BzSW5HcmlkLFxuICAgIGNsdXN0ZXJDb3VudDogcG9pbnRzLmxlbmd0aCxcbiAgfVxufVxuXG5jb25zdCBmZXRjaE92ZXJwYXNzVGlsZVBheWxvYWQgPSBhc3luYyAocXVlcnkpID0+IHtcbiAgbGV0IGxhc3RFcnJvciA9IG51bGxcblxuICBmb3IgKGNvbnN0IGVuZHBvaW50IG9mIE9WRVJQQVNTX0VORFBPSU5UUykge1xuICAgIGNvbnN0IGFib3J0Q29udHJvbGxlciA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKVxuICAgIGNvbnN0IHRpbWVvdXRJZCA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgYWJvcnRDb250cm9sbGVyLmFib3J0KClcbiAgICB9LCBPVkVSUEFTU19SRVFVRVNUX1RJTUVPVVRfTVMpXG5cbiAgICB0cnkge1xuICAgICAgY29uc3QgcmVzcG9uc2UgPSBhd2FpdCBmZXRjaChlbmRwb2ludCwge1xuICAgICAgICBtZXRob2Q6ICdQT1NUJyxcbiAgICAgICAgaGVhZGVyczoge1xuICAgICAgICAgICdBY2NlcHQnOiAnYXBwbGljYXRpb24vanNvbicsXG4gICAgICAgICAgJ0NvbnRlbnQtVHlwZSc6ICdhcHBsaWNhdGlvbi94LXd3dy1mb3JtLXVybGVuY29kZWQ7IGNoYXJzZXQ9VVRGLTgnLFxuICAgICAgICAgICdVc2VyLUFnZW50JzogJ0J1c1N0b3BUcmFja2VyLzEuMCcsXG4gICAgICAgIH0sXG4gICAgICAgIGJvZHk6IGBkYXRhPSR7ZW5jb2RlVVJJQ29tcG9uZW50KHF1ZXJ5KX1gLFxuICAgICAgICBzaWduYWw6IGFib3J0Q29udHJvbGxlci5zaWduYWwsXG4gICAgICB9KVxuXG4gICAgICBpZiAoIXJlc3BvbnNlLm9rKSB7XG4gICAgICAgIHRocm93IG5ldyBFcnJvcihgT3ZlcnBhc3MgJHtlbmRwb2ludH0gZmFpbGVkOiAke3Jlc3BvbnNlLnN0YXR1c31gKVxuICAgICAgfVxuXG4gICAgICBjb25zdCBwYXlsb2FkID0gYXdhaXQgcmVzcG9uc2UuanNvbigpXG4gICAgICByZXR1cm4gcGF5bG9hZFxuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICBsYXN0RXJyb3IgPSBlcnJvclxuICAgIH0gZmluYWxseSB7XG4gICAgICBjbGVhclRpbWVvdXQodGltZW91dElkKVxuICAgIH1cbiAgfVxuXG4gIHRocm93IGxhc3RFcnJvciB8fCBuZXcgRXJyb3IoJ0FsbCBPdmVycGFzcyBlbmRwb2ludHMgZmFpbGVkLicpXG59XG5cbmNvbnN0IHJ1bldpdGhDb25jdXJyZW5jeSA9IGFzeW5jIChpdGVtcywgY29uY3VycmVuY3ksIHdvcmtlcikgPT4ge1xuICBjb25zdCBxdWV1ZSA9IFsuLi5pdGVtc11cblxuICBjb25zdCB3b3JrZXJzID0gQXJyYXkuZnJvbSh7IGxlbmd0aDogTWF0aC5taW4oY29uY3VycmVuY3ksIGl0ZW1zLmxlbmd0aCkgfSwgYXN5bmMgKCkgPT4ge1xuICAgIHdoaWxlIChxdWV1ZS5sZW5ndGggPiAwKSB7XG4gICAgICBjb25zdCBpdGVtID0gcXVldWUuc2hpZnQoKVxuICAgICAgaWYgKCFpdGVtKSB7XG4gICAgICAgIGJyZWFrXG4gICAgICB9XG5cbiAgICAgIGF3YWl0IHdvcmtlcihpdGVtKVxuICAgIH1cbiAgfSlcblxuICBhd2FpdCBQcm9taXNlLmFsbCh3b3JrZXJzKVxufVxuXG5jb25zdCBmZXRjaE92ZXJwYXNzU3RvcHNUaWxlZCA9IGFzeW5jICgpID0+IHtcbiAgY29uc3QgdGlsZXMgPSBidWlsZFRpbGVzKERBQ0hfQk9VTkRTKVxuICBjb25zdCBkZWR1cCA9IG5ldyBNYXAoKVxuICBjb25zdCBmYWlsZWRUaWxlcyA9IFtdXG5cbiAgYXdhaXQgcnVuV2l0aENvbmN1cnJlbmN5KHRpbGVzLCBNQVhfQ09OQ1VSUkVOVF9USUxFUywgYXN5bmMgKHRpbGUpID0+IHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgcGF5bG9hZCA9IGF3YWl0IGZldGNoT3ZlcnBhc3NUaWxlUGF5bG9hZChjcmVhdGVPdmVycGFzc1RpbGVRdWVyeSh0aWxlKSlcbiAgICAgIGNvbnN0IG1hcHBlZFN0b3BzID0gbWFwT3ZlcnBhc3NFbGVtZW50cyhwYXlsb2FkLmVsZW1lbnRzKVxuXG4gICAgICBtYXBwZWRTdG9wcy5mb3JFYWNoKChzdG9wKSA9PiB7XG4gICAgICAgIGlmICghZGVkdXAuaGFzKHN0b3AuaWQpKSB7XG4gICAgICAgICAgZGVkdXAuc2V0KHN0b3AuaWQsIHN0b3ApXG4gICAgICAgIH1cbiAgICAgIH0pXG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgIGZhaWxlZFRpbGVzLnB1c2goeyB0aWxlLCBlcnJvciB9KVxuICAgIH1cbiAgfSlcblxuICBpZiAoZGVkdXAuc2l6ZSA9PT0gMCkge1xuICAgIHRocm93IG5ldyBFcnJvcihgT3ZlcnBhc3MgZmFpbGVkIGZvciBhbGwgJHt0aWxlcy5sZW5ndGh9IHRpbGVzLmApXG4gIH1cblxuICByZXR1cm4ge1xuICAgIHN0b3BzOiBBcnJheS5mcm9tKGRlZHVwLnZhbHVlcygpKSxcbiAgICBmYWlsZWRUaWxlQ291bnQ6IGZhaWxlZFRpbGVzLmxlbmd0aCxcbiAgICB0aWxlQ291bnQ6IHRpbGVzLmxlbmd0aCxcbiAgfVxufVxuXG5jb25zdCBzdW1tYXJ5Q2FjaGUgPSB7XG4gIHBheWxvYWQ6IG51bGwsXG4gIGV4cGlyZXNBdDogMCxcbiAgbG9hZGluZzogbnVsbCxcbn1cblxuY29uc3QgZ2V0QnVzU3RvcFN1bW1hcnkgPSBhc3luYyAoZm9yY2VSZWZyZXNoID0gZmFsc2UpID0+IHtcbiAgY29uc3Qgbm93ID0gRGF0ZS5ub3coKVxuXG4gIC8vIFJldHVybiBjYWNoZWQgcmVzdWx0IGlmIHN0aWxsIHZhbGlkIGFuZCBub3QgZm9yY2VkIHJlZnJlc2hcbiAgaWYgKCFmb3JjZVJlZnJlc2ggJiYgc3VtbWFyeUNhY2hlLnBheWxvYWQgJiYgc3VtbWFyeUNhY2hlLmV4cGlyZXNBdCA+IG5vdykge1xuICAgIHJldHVybiBzdW1tYXJ5Q2FjaGUucGF5bG9hZFxuICB9XG5cbiAgLy8gSW1tZWRpYXRlbHkgcmV0dXJuIGxvY2FsIGNhY2hlZCBkYXRhIChEQUNIID4gZXVyb3BlQnVzU3RvcHMpXG4gIGNvbnN0IHsgcG9pbnRzIH0gPSBhd2FpdCBlbnN1cmVTdG9wUG9pbnRJbmRleCgpXG4gIGNvbnN0IHN1bW1hcnkgPSBzdW1tYXJpemVTdG9wcyhwb2ludHMpXG4gIGNvbnN0IGxvY2FsUmVzdWx0ID0ge1xuICAgIHNvdXJjZTogY2FjaGVkRGFjaFN0b3BzLmxlbmd0aCA+IDAgPyAnbG9jYWwtZGF0YXNldC1jYWNoZScgOiAnbG9jYWwtZGF0YXNldC1mYWxsYmFjaycsXG4gICAgdXBkYXRlZEF0OiBuZXcgRGF0ZSgpLnRvSVNPU3RyaW5nKCksXG4gICAgZXJyb3I6ICcnLFxuICAgIHN1bW1hcnksXG4gIH1cblxuICBzdW1tYXJ5Q2FjaGUucGF5bG9hZCA9IGxvY2FsUmVzdWx0XG4gIHN1bW1hcnlDYWNoZS5leHBpcmVzQXQgPSBEYXRlLm5vdygpICsgQ0FDSEVfVFRMX01TXG5cbiAgcmV0dXJuIGxvY2FsUmVzdWx0XG59XG5cbmNvbnN0IGNyZWF0ZUJ1c1N0b3BzQXBpTWlkZGxld2FyZSA9ICgpID0+IGFzeW5jIChyZXEsIHJlcywgbmV4dCkgPT4ge1xuICBpZiAoIXJlcS51cmw/LnN0YXJ0c1dpdGgoJy9hcGkvYnVzLXN0b3BzJykpIHtcbiAgICBuZXh0KClcbiAgICByZXR1cm5cbiAgfVxuXG4gIGlmIChyZXEubWV0aG9kICE9PSAnR0VUJykge1xuICAgIHJlcy5zdGF0dXNDb2RlID0gNDA1XG4gICAgcmVzLnNldEhlYWRlcignQ29udGVudC1UeXBlJywgJ2FwcGxpY2F0aW9uL2pzb24nKVxuICAgIHJlcy5lbmQoSlNPTi5zdHJpbmdpZnkoeyBlcnJvcjogJ01ldGhvZCBub3QgYWxsb3dlZCcgfSkpXG4gICAgcmV0dXJuXG4gIH1cblxuICBjb25zdCB1cmwgPSBuZXcgVVJMKHJlcS51cmwsICdodHRwOi8vbG9jYWxob3N0JylcblxuICBpZiAodXJsLnBhdGhuYW1lID09PSAnL2FwaS9idXMtc3RvcHMvcG9pbnRzJykge1xuICAgIGNvbnN0IHN0YXJ0VGltZSA9IHBlcmZvcm1hbmNlLm5vdygpXG4gICAgY29uc29sZS5sb2coJ1tBUEldIC9hcGkvYnVzLXN0b3BzL3BvaW50cyByZXF1ZXN0IHJlY2VpdmVkJylcbiAgICBcbiAgICB0cnkge1xuICAgICAgY29uc3Qgc291dGggPSBOdW1iZXIodXJsLnNlYXJjaFBhcmFtcy5nZXQoJ3NvdXRoJykpXG4gICAgICBjb25zdCB3ZXN0ID0gTnVtYmVyKHVybC5zZWFyY2hQYXJhbXMuZ2V0KCd3ZXN0JykpXG4gICAgICBjb25zdCBub3J0aCA9IE51bWJlcih1cmwuc2VhcmNoUGFyYW1zLmdldCgnbm9ydGgnKSlcbiAgICAgIGNvbnN0IGVhc3QgPSBOdW1iZXIodXJsLnNlYXJjaFBhcmFtcy5nZXQoJ2Vhc3QnKSlcbiAgICAgIGNvbnN0IG1heFBvaW50c1BhcmFtID0gdXJsLnNlYXJjaFBhcmFtcy5nZXQoJ21heFBvaW50cycpXG4gICAgICBjb25zdCBtYXhQb2ludHNSYXcgPSBtYXhQb2ludHNQYXJhbSA9PT0gbnVsbCA/IE1BWF9TVE9QX1BPSU5UU19SRVNQT05TRSA6IE51bWJlcihtYXhQb2ludHNQYXJhbSlcbiAgICAgIGNvbnN0IG1heFBvaW50cyA9IE51bWJlci5pc0Zpbml0ZShtYXhQb2ludHNSYXcpXG4gICAgICAgID8gTWF0aC5tYXgoMCwgTWF0aC5mbG9vcihtYXhQb2ludHNSYXcpKVxuICAgICAgICA6IE1BWF9TVE9QX1BPSU5UU19SRVNQT05TRVxuXG4gICAgICBjb25zb2xlLmxvZyhgW0FQSV0gUXVlcnkgcGFyYW1zIC0gYm91bmRzOiBbJHtzb3V0aH0sICR7d2VzdH0sICR7bm9ydGh9LCAke2Vhc3R9XSwgbWF4UG9pbnRzOiAke21heFBvaW50c31gKVxuXG4gICAgICBpZiAoXG4gICAgICAgICFOdW1iZXIuaXNGaW5pdGUoc291dGgpXG4gICAgICAgIHx8ICFOdW1iZXIuaXNGaW5pdGUod2VzdClcbiAgICAgICAgfHwgIU51bWJlci5pc0Zpbml0ZShub3J0aClcbiAgICAgICAgfHwgIU51bWJlci5pc0Zpbml0ZShlYXN0KVxuICAgICAgICB8fCBzb3V0aCA+PSBub3J0aFxuICAgICAgICB8fCB3ZXN0ID49IGVhc3RcbiAgICAgICkge1xuICAgICAgICBjb25zb2xlLndhcm4oJ1tBUEldIEludmFsaWQgYm91bmRzIHBhcmFtZXRlcnMnKVxuICAgICAgICByZXMuc3RhdHVzQ29kZSA9IDQwMFxuICAgICAgICByZXMuc2V0SGVhZGVyKCdDb250ZW50LVR5cGUnLCAnYXBwbGljYXRpb24vanNvbicpXG4gICAgICAgIHJlcy5lbmQoSlNPTi5zdHJpbmdpZnkoeyBlcnJvcjogJ0ludmFsaWQgYm91bmRzIGZvciBzdG9wIHBvaW50cyBxdWVyeS4nIH0pKVxuICAgICAgICByZXR1cm5cbiAgICAgIH1cblxuICAgICAgY29uc29sZS5sb2coJ1tBUEldIFN0YXJ0aW5nIGdldFN0b3BQb2ludHNJbkJvdW5kcy4uLicpXG4gICAgICBjb25zdCBpbmRleFN0YXJ0VGltZSA9IHBlcmZvcm1hbmNlLm5vdygpXG4gICAgICBjb25zdCBwYXlsb2FkID0gYXdhaXQgZ2V0U3RvcFBvaW50c0luQm91bmRzKHtcbiAgICAgICAgc291dGgsXG4gICAgICAgIHdlc3QsXG4gICAgICAgIG5vcnRoLFxuICAgICAgICBlYXN0LFxuICAgICAgICBtYXhQb2ludHMsXG4gICAgICB9KVxuICAgICAgY29uc3QgaW5kZXhUaW1lID0gcGVyZm9ybWFuY2Uubm93KCkgLSBpbmRleFN0YXJ0VGltZVxuICAgICAgY29uc29sZS5sb2coYFtBUEldIGdldFN0b3BQb2ludHNJbkJvdW5kcyBjb21wbGV0ZWQgaW4gJHtpbmRleFRpbWUudG9GaXhlZCgwKX1tcywgZm91bmQgJHtwYXlsb2FkLnBvaW50cy5sZW5ndGh9LyR7cGF5bG9hZC50b3RhbEluVmlld30gcG9pbnRzYClcblxuICAgICAgcmVzLnN0YXR1c0NvZGUgPSAyMDBcbiAgICAgIHJlcy5zZXRIZWFkZXIoJ0NvbnRlbnQtVHlwZScsICdhcHBsaWNhdGlvbi9qc29uJylcbiAgICAgIHJlcy5lbmQoSlNPTi5zdHJpbmdpZnkocGF5bG9hZCkpXG4gICAgICBcbiAgICAgIGNvbnN0IHRvdGFsVGltZSA9IHBlcmZvcm1hbmNlLm5vdygpIC0gc3RhcnRUaW1lXG4gICAgICBjb25zb2xlLmxvZyhgW0FQSV0gUmVxdWVzdCBjb21wbGV0ZWQgaW4gJHt0b3RhbFRpbWUudG9GaXhlZCgwKX1tc2ApXG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgIGNvbnNvbGUuZXJyb3IoJ1tBUEldIEVycm9yIGluIC9hcGkvYnVzLXN0b3BzL3BvaW50czonLCBlcnJvcilcbiAgICAgIHJlcy5zdGF0dXNDb2RlID0gNTAwXG4gICAgICByZXMuc2V0SGVhZGVyKCdDb250ZW50LVR5cGUnLCAnYXBwbGljYXRpb24vanNvbicpXG4gICAgICByZXMuZW5kKEpTT04uc3RyaW5naWZ5KHsgZXJyb3I6ICdJbnRlcm5hbCBzZXJ2ZXIgZXJyb3InIH0pKVxuICAgIH1cbiAgICByZXR1cm5cbiAgfVxuXG4gIGlmICh1cmwucGF0aG5hbWUgPT09ICcvYXBpL2J1cy1zdG9wcy9yb3V0ZS1nZW9tZXRyeScpIHtcbiAgICBjb25zdCByb3V0ZUlkID0gU3RyaW5nKHVybC5zZWFyY2hQYXJhbXMuZ2V0KCdyb3V0ZUlkJykgfHwgJycpLnRyaW0oKVxuICAgIGNvbnN0IHN0b3BJZHMgPSB1cmwuc2VhcmNoUGFyYW1zLmdldEFsbCgnc3RvcElkJykubWFwKCh2YWx1ZSkgPT4gU3RyaW5nKHZhbHVlIHx8ICcnKS50cmltKCkpLmZpbHRlcihCb29sZWFuKVxuICAgIGNvbnN0IHN0YXJ0VGltZSA9IHBlcmZvcm1hbmNlLm5vdygpXG5cbiAgICBjb25zb2xlLmxvZyhgW0FQSV0gL2FwaS9idXMtc3RvcHMvcm91dGUtZ2VvbWV0cnkgcmVxdWVzdDogcm91dGVJZD0ke3JvdXRlSWR9LCBzdG9wSWRzPVske3N0b3BJZHMuam9pbignLCcpfV1gKVxuXG4gICAgaWYgKCFyb3V0ZUlkKSB7XG4gICAgICBjb25zb2xlLndhcm4oJ1tBUEldIE1pc3Npbmcgcm91dGVJZCBwYXJhbWV0ZXInKVxuICAgICAgcmVzLnN0YXR1c0NvZGUgPSA0MDBcbiAgICAgIHJlcy5zZXRIZWFkZXIoJ0NvbnRlbnQtVHlwZScsICdhcHBsaWNhdGlvbi9qc29uJylcbiAgICAgIHJlcy5lbmQoSlNPTi5zdHJpbmdpZnkoeyBlcnJvcjogJ3JvdXRlSWQgaXMgcmVxdWlyZWQuJyB9KSlcbiAgICAgIHJldHVyblxuICAgIH1cblxuICAgIHRyeSB7XG4gICAgICBjb25zb2xlLmxvZygnW0FQSV0gQ2FsbGluZyBnZXRSb3V0ZUdlb21ldHJ5Li4uJylcbiAgICAgIGNvbnN0IHBheWxvYWQgPSBhd2FpdCBnZXRSb3V0ZUdlb21ldHJ5KHJvdXRlSWQsIHtcbiAgICAgICAgcHJlZmVycmVkU3RvcElkczogc3RvcElkcyxcbiAgICAgIH0pXG4gICAgICBjb25zdCBkdXJhdGlvbiA9IHBlcmZvcm1hbmNlLm5vdygpIC0gc3RhcnRUaW1lXG4gICAgICBjb25zb2xlLmxvZyhgW0FQSV0gZ2V0Um91dGVHZW9tZXRyeSBjb21wbGV0ZWQgaW4gJHtkdXJhdGlvbi50b0ZpeGVkKDApfW1zLCBzb3VyY2U6ICR7cGF5bG9hZC5zb3VyY2V9YClcbiAgICAgIFxuICAgICAgcmVzLnN0YXR1c0NvZGUgPSAyMDBcbiAgICAgIHJlcy5zZXRIZWFkZXIoJ0NvbnRlbnQtVHlwZScsICdhcHBsaWNhdGlvbi9qc29uJylcbiAgICAgIHJlcy5lbmQoSlNPTi5zdHJpbmdpZnkocGF5bG9hZCkpXG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgIGNvbnN0IGR1cmF0aW9uID0gcGVyZm9ybWFuY2Uubm93KCkgLSBzdGFydFRpbWVcbiAgICAgIGNvbnNvbGUuZXJyb3IoYFtBUEldIEVycm9yIGluIGdldFJvdXRlR2VvbWV0cnkgKCR7ZHVyYXRpb24udG9GaXhlZCgwKX1tcyk6YCwgZXJyb3IpXG4gICAgICByZXMuc3RhdHVzQ29kZSA9IDQwNFxuICAgICAgcmVzLnNldEhlYWRlcignQ29udGVudC1UeXBlJywgJ2FwcGxpY2F0aW9uL2pzb24nKVxuICAgICAgcmVzLmVuZChKU09OLnN0cmluZ2lmeSh7XG4gICAgICAgIGVycm9yOiBlcnJvciBpbnN0YW5jZW9mIEVycm9yID8gZXJyb3IubWVzc2FnZSA6ICdSb3V0ZSBnZW9tZXRyeSBub3QgYXZhaWxhYmxlLicsXG4gICAgICB9KSlcbiAgICB9XG4gICAgcmV0dXJuXG4gIH1cblxuICBjb25zdCBmb3JjZVJlZnJlc2ggPSB1cmwuc2VhcmNoUGFyYW1zLmdldCgncmVmcmVzaCcpID09PSAnMSdcblxuICBjb25zdCBwYXlsb2FkID0gYXdhaXQgZ2V0QnVzU3RvcFN1bW1hcnkoZm9yY2VSZWZyZXNoKVxuXG4gIHJlcy5zdGF0dXNDb2RlID0gMjAwXG4gIHJlcy5zZXRIZWFkZXIoJ0NvbnRlbnQtVHlwZScsICdhcHBsaWNhdGlvbi9qc29uJylcbiAgcmVzLmVuZChKU09OLnN0cmluZ2lmeShwYXlsb2FkKSlcbn1cblxuY29uc3QgYnVzU3RvcHNBcGlQbHVnaW4gPSAoKSA9PiAoe1xuICBuYW1lOiAnYnVzLXN0b3BzLWFwaScsXG4gIGNvbmZpZ3VyZVNlcnZlcihzZXJ2ZXIpIHtcbiAgICBzZXJ2ZXIubWlkZGxld2FyZXMudXNlKGNyZWF0ZUJ1c1N0b3BzQXBpTWlkZGxld2FyZSgpKVxuICAgIC8vIFdhcm0gdXAgaGVhdnkgaW5kaWNlcyBpbiBiYWNrZ3JvdW5kIHRvIGF2b2lkIHNsb3cgZmlyc3QgcmVxdWVzdC9yb3V0ZSBjbGljay5cbiAgICBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIGVuc3VyZVN0b3BQb2ludEluZGV4KCkuY2F0Y2goKGVycikgPT4ge1xuICAgICAgICBjb25zb2xlLndhcm4oJ1tCdXNTdG9wc0FQSV0gRmFpbGVkIHRvIHdhcm0gdXAgc3RvcCBwb2ludCBpbmRleDonLCBlcnIpXG4gICAgICB9KVxuXG4gICAgICBsb2FkR3Rmc1JvdXRlU2VhcmNoSW5kZXgoKS5jYXRjaCgoZXJyKSA9PiB7XG4gICAgICAgIGNvbnNvbGUud2FybignW0J1c1N0b3BzQVBJXSBGYWlsZWQgdG8gd2FybSB1cCByb3V0ZSBzZWFyY2ggaW5kZXg6JywgZXJyKVxuICAgICAgfSlcbiAgICB9LCAxMDAwKVxuICB9LFxuICBjb25maWd1cmVQcmV2aWV3U2VydmVyKHNlcnZlcikge1xuICAgIHNlcnZlci5taWRkbGV3YXJlcy51c2UoY3JlYXRlQnVzU3RvcHNBcGlNaWRkbGV3YXJlKCkpXG4gICAgLy8gV2FybSB1cCBoZWF2eSBpbmRpY2VzIGluIGJhY2tncm91bmQgdG8gYXZvaWQgc2xvdyBmaXJzdCByZXF1ZXN0L3JvdXRlIGNsaWNrLlxuICAgIHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgZW5zdXJlU3RvcFBvaW50SW5kZXgoKS5jYXRjaCgoZXJyKSA9PiB7XG4gICAgICAgIGNvbnNvbGUud2FybignW0J1c1N0b3BzQVBJXSBGYWlsZWQgdG8gd2FybSB1cCBzdG9wIHBvaW50IGluZGV4OicsIGVycilcbiAgICAgIH0pXG5cbiAgICAgIGxvYWRHdGZzUm91dGVTZWFyY2hJbmRleCgpLmNhdGNoKChlcnIpID0+IHtcbiAgICAgICAgY29uc29sZS53YXJuKCdbQnVzU3RvcHNBUEldIEZhaWxlZCB0byB3YXJtIHVwIHJvdXRlIHNlYXJjaCBpbmRleDonLCBlcnIpXG4gICAgICB9KVxuICAgIH0sIDEwMDApXG4gIH1cbn0pXG5cbmV4cG9ydCBkZWZhdWx0IGRlZmluZUNvbmZpZyh7XG4gIHBsdWdpbnM6IFtcbiAgICByZWFjdCgpLFxuICAgIHRhaWx3aW5kY3NzKCksXG4gICAgYnVzU3RvcHNBcGlQbHVnaW4oKSxcbiAgXSxcbn0pIiwgImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCJDOlxcXFxEb2t1bWVudGVcXFxcREhCV1xcXFxTZW1lc3Rlcl82XFxcXERhdGFfU2NpZW5jZVxcXFxCdXNTdG9wVHJhY2tlclxcXFxzcmNcXFxcZGF0YVwiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9maWxlbmFtZSA9IFwiQzpcXFxcRG9rdW1lbnRlXFxcXERIQldcXFxcU2VtZXN0ZXJfNlxcXFxEYXRhX1NjaWVuY2VcXFxcQnVzU3RvcFRyYWNrZXJcXFxcc3JjXFxcXGRhdGFcXFxcZXVyb3BlQnVzU3RvcHMuanNcIjtjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfaW1wb3J0X21ldGFfdXJsID0gXCJmaWxlOi8vL0M6L0Rva3VtZW50ZS9ESEJXL1NlbWVzdGVyXzYvRGF0YV9TY2llbmNlL0J1c1N0b3BUcmFja2VyL3NyYy9kYXRhL2V1cm9wZUJ1c1N0b3BzLmpzXCI7ZXhwb3J0IGNvbnN0IGV1cm9wZUJ1c1N0b3BzID0gW1xyXG4gIHtcclxuICAgIGlkOiBcIkRFLUJFUi1aT0ItMDAxXCIsXHJcbiAgICBuYW1lOiBcIkJlcmxpbiBaZW50cmFsZXIgT21uaWJ1c2JhaG5ob2ZcIixcclxuICAgIGNpdHk6IFwiQmVybGluXCIsXHJcbiAgICBjb3VudHJ5OiBcIkdlcm1hbnlcIixcclxuICAgIGxhdDogNTIuNTA5NixcclxuICAgIGxuZzogMTMuMjgxMixcclxuICAgIHR5cGU6IFwiSU5URVJDSVRZXCIsXHJcbiAgICBvcGVyYXRvcjogXCJCVkdcIixcclxuICAgIGxpbmVzOiBbXCJNNDlcIiwgXCJYMzRcIiwgXCJBMDVcIl0sXHJcbiAgICBhY2Nlc3NpYmlsaXR5OiBcIndoZWVsY2hhaXJcIlxyXG4gIH0sXHJcbiAge1xyXG4gICAgaWQ6IFwiREUtSEFNLUhCRi0wMDFcIixcclxuICAgIG5hbWU6IFwiSGFtYnVyZyBIYXVwdGJhaG5ob2YvWk9CXCIsXHJcbiAgICBjaXR5OiBcIkhhbWJ1cmdcIixcclxuICAgIGNvdW50cnk6IFwiR2VybWFueVwiLFxyXG4gICAgbGF0OiA1My41NTI2LFxyXG4gICAgbG5nOiAxMC4wMDY3LFxyXG4gICAgdHlwZTogXCJJTlRFUkNJVFlcIixcclxuICAgIG9wZXJhdG9yOiBcIkhWVlwiLFxyXG4gICAgbGluZXM6IFtcIjZcIiwgXCIxN1wiLCBcIjEyMFwiXSxcclxuICAgIGFjY2Vzc2liaWxpdHk6IFwid2hlZWxjaGFpclwiXHJcbiAgfSxcclxuICB7XHJcbiAgICBpZDogXCJGUi1QQVItQkVSLTAwMVwiLFxyXG4gICAgbmFtZTogXCJQYXJpcyBCZXJjeSBTZWluZVwiLFxyXG4gICAgY2l0eTogXCJQYXJpc1wiLFxyXG4gICAgY291bnRyeTogXCJGcmFuY2VcIixcclxuICAgIGxhdDogNDguODM4OSxcclxuICAgIGxuZzogMi4zODIzLFxyXG4gICAgdHlwZTogXCJJTlRFUkNJVFlcIixcclxuICAgIG9wZXJhdG9yOiBcIlJBVFBcIixcclxuICAgIGxpbmVzOiBbXCIyNFwiLCBcIjg3XCIsIFwiTjMyXCJdLFxyXG4gICAgYWNjZXNzaWJpbGl0eTogXCJ3aGVlbGNoYWlyXCJcclxuICB9LFxyXG4gIHtcclxuICAgIGlkOiBcIkZSLUxZTy1QRVItMDAxXCIsXHJcbiAgICBuYW1lOiBcIkx5b24gUGVycmFjaGUgQnVzIFN0YXRpb25cIixcclxuICAgIGNpdHk6IFwiTHlvblwiLFxyXG4gICAgY291bnRyeTogXCJGcmFuY2VcIixcclxuICAgIGxhdDogNDUuNzQ4NSxcclxuICAgIGxuZzogNC44MjU2LFxyXG4gICAgdHlwZTogXCJJTlRFUkNJVFlcIixcclxuICAgIG9wZXJhdG9yOiBcIlRDTFwiLFxyXG4gICAgbGluZXM6IFtcIkMyMVwiLCBcIlMxXCIsIFwiMzFcIl0sXHJcbiAgICBhY2Nlc3NpYmlsaXR5OiBcIndoZWVsY2hhaXJcIlxyXG4gIH0sXHJcbiAge1xyXG4gICAgaWQ6IFwiTkwtQU1TLVNMTy0wMDFcIixcclxuICAgIG5hbWU6IFwiQW1zdGVyZGFtIFNsb3RlcmRpamtcIixcclxuICAgIGNpdHk6IFwiQW1zdGVyZGFtXCIsXHJcbiAgICBjb3VudHJ5OiBcIk5ldGhlcmxhbmRzXCIsXHJcbiAgICBsYXQ6IDUyLjM4OTEsXHJcbiAgICBsbmc6IDQuODM4MyxcclxuICAgIHR5cGU6IFwiVVJCQU5cIixcclxuICAgIG9wZXJhdG9yOiBcIkdWQlwiLFxyXG4gICAgbGluZXM6IFtcIjE1XCIsIFwiMjJcIiwgXCIzNjlcIl0sXHJcbiAgICBhY2Nlc3NpYmlsaXR5OiBcIndoZWVsY2hhaXJcIlxyXG4gIH0sXHJcbiAge1xyXG4gICAgaWQ6IFwiQkUtQlJVLU5PTy0wMDFcIixcclxuICAgIG5hbWU6IFwiQnJ1c3NlbHMgTm9ydGggU3RhdGlvblwiLFxyXG4gICAgY2l0eTogXCJCcnVzc2Vsc1wiLFxyXG4gICAgY291bnRyeTogXCJCZWxnaXVtXCIsXHJcbiAgICBsYXQ6IDUwLjg2MDcsXHJcbiAgICBsbmc6IDQuMzYxNyxcclxuICAgIHR5cGU6IFwiVVJCQU5cIixcclxuICAgIG9wZXJhdG9yOiBcIlNUSUJcIixcclxuICAgIGxpbmVzOiBbXCIxNFwiLCBcIjU3XCIsIFwiODhcIl0sXHJcbiAgICBhY2Nlc3NpYmlsaXR5OiBcIndoZWVsY2hhaXJcIlxyXG4gIH0sXHJcbiAge1xyXG4gICAgaWQ6IFwiR0ItTE9OLVZJQy0wMDFcIixcclxuICAgIG5hbWU6IFwiTG9uZG9uIFZpY3RvcmlhIENvYWNoIFN0YXRpb25cIixcclxuICAgIGNpdHk6IFwiTG9uZG9uXCIsXHJcbiAgICBjb3VudHJ5OiBcIlVuaXRlZCBLaW5nZG9tXCIsXHJcbiAgICBsYXQ6IDUxLjQ5MzIsXHJcbiAgICBsbmc6IC0wLjE0ODIsXHJcbiAgICB0eXBlOiBcIklOVEVSQ0lUWVwiLFxyXG4gICAgb3BlcmF0b3I6IFwiVGZMXCIsXHJcbiAgICBsaW5lczogW1wiMTFcIiwgXCIyNFwiLCBcIkMxXCJdLFxyXG4gICAgYWNjZXNzaWJpbGl0eTogXCJ3aGVlbGNoYWlyXCJcclxuICB9LFxyXG4gIHtcclxuICAgIGlkOiBcIklFLURVQi1CVVMtMDAxXCIsXHJcbiAgICBuYW1lOiBcIkR1YmxpbiBCdXNhcmFzXCIsXHJcbiAgICBjaXR5OiBcIkR1YmxpblwiLFxyXG4gICAgY291bnRyeTogXCJJcmVsYW5kXCIsXHJcbiAgICBsYXQ6IDUzLjM1MDcsXHJcbiAgICBsbmc6IC02LjI1MTcsXHJcbiAgICB0eXBlOiBcIklOVEVSQ0lUWVwiLFxyXG4gICAgb3BlcmF0b3I6IFwiRHVibGluIEJ1c1wiLFxyXG4gICAgbGluZXM6IFtcIjFcIiwgXCIxNlwiLCBcIjQxXCJdLFxyXG4gICAgYWNjZXNzaWJpbGl0eTogXCJsaW1pdGVkXCJcclxuICB9LFxyXG4gIHtcclxuICAgIGlkOiBcIkVTLU1BRC1BVkUtMDAxXCIsXHJcbiAgICBuYW1lOiBcIk1hZHJpZCBBdmVuaWRhIGRlIEFtZXJpY2FcIixcclxuICAgIGNpdHk6IFwiTWFkcmlkXCIsXHJcbiAgICBjb3VudHJ5OiBcIlNwYWluXCIsXHJcbiAgICBsYXQ6IDQwLjQzODYsXHJcbiAgICBsbmc6IC0zLjY3NjQsXHJcbiAgICB0eXBlOiBcIlVSQkFOXCIsXHJcbiAgICBvcGVyYXRvcjogXCJFTVQgTWFkcmlkXCIsXHJcbiAgICBsaW5lczogW1wiMjAwXCIsIFwiMTE0XCIsIFwiMTIyXCJdLFxyXG4gICAgYWNjZXNzaWJpbGl0eTogXCJ3aGVlbGNoYWlyXCJcclxuICB9LFxyXG4gIHtcclxuICAgIGlkOiBcIkVTLUJDTi1OT1ItMDAxXCIsXHJcbiAgICBuYW1lOiBcIkJhcmNlbG9uYSBOb3JkXCIsXHJcbiAgICBjaXR5OiBcIkJhcmNlbG9uYVwiLFxyXG4gICAgY291bnRyeTogXCJTcGFpblwiLFxyXG4gICAgbGF0OiA0MS4zOTE1LFxyXG4gICAgbG5nOiAyLjE4MDIsXHJcbiAgICB0eXBlOiBcIklOVEVSQ0lUWVwiLFxyXG4gICAgb3BlcmF0b3I6IFwiVE1CXCIsXHJcbiAgICBsaW5lczogW1wiNTRcIiwgXCI2XCIsIFwiTjdcIl0sXHJcbiAgICBhY2Nlc3NpYmlsaXR5OiBcIndoZWVsY2hhaXJcIlxyXG4gIH0sXHJcbiAge1xyXG4gICAgaWQ6IFwiUFQtTElTLU9SSS0wMDFcIixcclxuICAgIG5hbWU6IFwiTGlzYm9uIE9yaWVudGUgQnVzIFRlcm1pbmFsXCIsXHJcbiAgICBjaXR5OiBcIkxpc2JvblwiLFxyXG4gICAgY291bnRyeTogXCJQb3J0dWdhbFwiLFxyXG4gICAgbGF0OiAzOC43Njc3LFxyXG4gICAgbG5nOiAtOS4wOTkyLFxyXG4gICAgdHlwZTogXCJJTlRFUkNJVFlcIixcclxuICAgIG9wZXJhdG9yOiBcIkNhcnJpc1wiLFxyXG4gICAgbGluZXM6IFtcIjcwNVwiLCBcIjcwOFwiLCBcIjc0NFwiXSxcclxuICAgIGFjY2Vzc2liaWxpdHk6IFwid2hlZWxjaGFpclwiXHJcbiAgfSxcclxuICB7XHJcbiAgICBpZDogXCJJVC1ST00tVElCLTAwMVwiLFxyXG4gICAgbmFtZTogXCJSb21lIFRpYnVydGluYSBCdXMgVGVybWluYWxcIixcclxuICAgIGNpdHk6IFwiUm9tZVwiLFxyXG4gICAgY291bnRyeTogXCJJdGFseVwiLFxyXG4gICAgbGF0OiA0MS45MTA2LFxyXG4gICAgbG5nOiAxMi41MzA3LFxyXG4gICAgdHlwZTogXCJJTlRFUkNJVFlcIixcclxuICAgIG9wZXJhdG9yOiBcIkFUQUNcIixcclxuICAgIGxpbmVzOiBbXCI2MlwiLCBcIjQ5MlwiLCBcIjcxXCJdLFxyXG4gICAgYWNjZXNzaWJpbGl0eTogXCJ3aGVlbGNoYWlyXCJcclxuICB9LFxyXG4gIHtcclxuICAgIGlkOiBcIklULU1JTC1MQU0tMDAxXCIsXHJcbiAgICBuYW1lOiBcIk1pbGFuIExhbXB1Z25hbm9cIixcclxuICAgIGNpdHk6IFwiTWlsYW5cIixcclxuICAgIGNvdW50cnk6IFwiSXRhbHlcIixcclxuICAgIGxhdDogNDUuNTA1MixcclxuICAgIGxuZzogOS4xMzQ3LFxyXG4gICAgdHlwZTogXCJJTlRFUkNJVFlcIixcclxuICAgIG9wZXJhdG9yOiBcIkFUTSBNaWxhbm9cIixcclxuICAgIGxpbmVzOiBbXCI2OFwiLCBcIjkwXCIsIFwiOTFcIl0sXHJcbiAgICBhY2Nlc3NpYmlsaXR5OiBcIndoZWVsY2hhaXJcIlxyXG4gIH0sXHJcbiAge1xyXG4gICAgaWQ6IFwiQ0gtWlJILUNFTi0wMDFcIixcclxuICAgIG5hbWU6IFwiWnVyaWNoIENlbnRyYWwgQnVzIFN0YXRpb25cIixcclxuICAgIGNpdHk6IFwiWnVyaWNoXCIsXHJcbiAgICBjb3VudHJ5OiBcIlN3aXR6ZXJsYW5kXCIsXHJcbiAgICBsYXQ6IDQ3LjM3ODIsXHJcbiAgICBsbmc6IDguNTQwMixcclxuICAgIHR5cGU6IFwiUkVHSU9OQUxcIixcclxuICAgIG9wZXJhdG9yOiBcIlZCWlwiLFxyXG4gICAgbGluZXM6IFtcIjMxXCIsIFwiNDZcIiwgXCJOMVwiXSxcclxuICAgIGFjY2Vzc2liaWxpdHk6IFwid2hlZWxjaGFpclwiXHJcbiAgfSxcclxuICB7XHJcbiAgICBpZDogXCJBVC1WSUUtRUFSLTAwMVwiLFxyXG4gICAgbmFtZTogXCJWaWVubmEgRXJkYmVyZ1wiLFxyXG4gICAgY2l0eTogXCJWaWVubmFcIixcclxuICAgIGNvdW50cnk6IFwiQXVzdHJpYVwiLFxyXG4gICAgbGF0OiA0OC4xODY1LFxyXG4gICAgbG5nOiAxNi40MjA0LFxyXG4gICAgdHlwZTogXCJJTlRFUkNJVFlcIixcclxuICAgIG9wZXJhdG9yOiBcIldpZW5lciBMaW5pZW5cIixcclxuICAgIGxpbmVzOiBbXCI3NEFcIiwgXCI3N0FcIiwgXCJONzVcIl0sXHJcbiAgICBhY2Nlc3NpYmlsaXR5OiBcIndoZWVsY2hhaXJcIlxyXG4gIH0sXHJcbiAge1xyXG4gICAgaWQ6IFwiQ1otUFJBLUZMTy0wMDFcIixcclxuICAgIG5hbWU6IFwiUHJhZ3VlIEZsb3JlbmNcIixcclxuICAgIGNpdHk6IFwiUHJhZ3VlXCIsXHJcbiAgICBjb3VudHJ5OiBcIkN6ZWNoIFJlcHVibGljXCIsXHJcbiAgICBsYXQ6IDUwLjA5MDcsXHJcbiAgICBsbmc6IDE0LjQzOCxcclxuICAgIHR5cGU6IFwiSU5URVJDSVRZXCIsXHJcbiAgICBvcGVyYXRvcjogXCJQSURcIixcclxuICAgIGxpbmVzOiBbXCIxMzNcIiwgXCIxNzVcIiwgXCIyMDdcIl0sXHJcbiAgICBhY2Nlc3NpYmlsaXR5OiBcIndoZWVsY2hhaXJcIlxyXG4gIH0sXHJcbiAge1xyXG4gICAgaWQ6IFwiUEwtV0FXLVpBQy0wMDFcIixcclxuICAgIG5hbWU6IFwiV2Fyc2F3IFphY2hvZG5pYVwiLFxyXG4gICAgY2l0eTogXCJXYXJzYXdcIixcclxuICAgIGNvdW50cnk6IFwiUG9sYW5kXCIsXHJcbiAgICBsYXQ6IDUyLjIxOTksXHJcbiAgICBsbmc6IDIwLjk2NjQsXHJcbiAgICB0eXBlOiBcIklOVEVSQ0lUWVwiLFxyXG4gICAgb3BlcmF0b3I6IFwiWlRNIFdhcnN6YXdhXCIsXHJcbiAgICBsaW5lczogW1wiMTI3XCIsIFwiMTU4XCIsIFwiNTE3XCJdLFxyXG4gICAgYWNjZXNzaWJpbGl0eTogXCJ3aGVlbGNoYWlyXCJcclxuICB9LFxyXG4gIHtcclxuICAgIGlkOiBcIkhVLUJVRC1ORVAtMDAxXCIsXHJcbiAgICBuYW1lOiBcIkJ1ZGFwZXN0IE5lcGxpZ2V0XCIsXHJcbiAgICBjaXR5OiBcIkJ1ZGFwZXN0XCIsXHJcbiAgICBjb3VudHJ5OiBcIkh1bmdhcnlcIixcclxuICAgIGxhdDogNDcuNDc1NyxcclxuICAgIGxuZzogMTkuMDk4MSxcclxuICAgIHR5cGU6IFwiSU5URVJDSVRZXCIsXHJcbiAgICBvcGVyYXRvcjogXCJCS0tcIixcclxuICAgIGxpbmVzOiBbXCIxMDNcIiwgXCIyMDBFXCIsIFwiOTAxXCJdLFxyXG4gICAgYWNjZXNzaWJpbGl0eTogXCJsaW1pdGVkXCJcclxuICB9LFxyXG4gIHtcclxuICAgIGlkOiBcIlJPLUJVQy1GSUwtMDAxXCIsXHJcbiAgICBuYW1lOiBcIkJ1Y2hhcmVzdCBGaWxhcmV0XCIsXHJcbiAgICBjaXR5OiBcIkJ1Y2hhcmVzdFwiLFxyXG4gICAgY291bnRyeTogXCJSb21hbmlhXCIsXHJcbiAgICBsYXQ6IDQ0LjQxNzgsXHJcbiAgICBsbmc6IDI2LjA5NTgsXHJcbiAgICB0eXBlOiBcIlJFR0lPTkFMXCIsXHJcbiAgICBvcGVyYXRvcjogXCJTVEJcIixcclxuICAgIGxpbmVzOiBbXCIxMTZcIiwgXCIxMTdcIiwgXCIzODVcIl0sXHJcbiAgICBhY2Nlc3NpYmlsaXR5OiBcImxpbWl0ZWRcIlxyXG4gIH0sXHJcbiAge1xyXG4gICAgaWQ6IFwiQkctU09GLUNFTi0wMDFcIixcclxuICAgIG5hbWU6IFwiU29maWEgQ2VudHJhbCBCdXMgU3RhdGlvblwiLFxyXG4gICAgY2l0eTogXCJTb2ZpYVwiLFxyXG4gICAgY291bnRyeTogXCJCdWxnYXJpYVwiLFxyXG4gICAgbGF0OiA0Mi43MTA3LFxyXG4gICAgbG5nOiAyMy4zMjM4LFxyXG4gICAgdHlwZTogXCJJTlRFUkNJVFlcIixcclxuICAgIG9wZXJhdG9yOiBcIkNHTSBTb2ZpYVwiLFxyXG4gICAgbGluZXM6IFtcIjc5XCIsIFwiODVcIiwgXCJONFwiXSxcclxuICAgIGFjY2Vzc2liaWxpdHk6IFwid2hlZWxjaGFpclwiXHJcbiAgfSxcclxuICB7XHJcbiAgICBpZDogXCJHUi1BVEgtS0lGLTAwMVwiLFxyXG4gICAgbmFtZTogXCJBdGhlbnMgS2lmaXNvc1wiLFxyXG4gICAgY2l0eTogXCJBdGhlbnNcIixcclxuICAgIGNvdW50cnk6IFwiR3JlZWNlXCIsXHJcbiAgICBsYXQ6IDM3Ljk5NTcsXHJcbiAgICBsbmc6IDIzLjcwODgsXHJcbiAgICB0eXBlOiBcIklOVEVSQ0lUWVwiLFxyXG4gICAgb3BlcmF0b3I6IFwiT0FTQVwiLFxyXG4gICAgbGluZXM6IFtcIjA0OVwiLCBcIjA1MVwiLCBcIkExNlwiXSxcclxuICAgIGFjY2Vzc2liaWxpdHk6IFwibGltaXRlZFwiXHJcbiAgfSxcclxuICB7XHJcbiAgICBpZDogXCJIUi1aQUctQ0VOLTAwMVwiLFxyXG4gICAgbmFtZTogXCJaYWdyZWIgQ2VudHJhbCBCdXMgVGVybWluYWxcIixcclxuICAgIGNpdHk6IFwiWmFncmViXCIsXHJcbiAgICBjb3VudHJ5OiBcIkNyb2F0aWFcIixcclxuICAgIGxhdDogNDUuODA1MixcclxuICAgIGxuZzogMTUuOTkxOSxcclxuICAgIHR5cGU6IFwiSU5URVJDSVRZXCIsXHJcbiAgICBvcGVyYXRvcjogXCJaRVRcIixcclxuICAgIGxpbmVzOiBbXCIyMThcIiwgXCIyMzRcIiwgXCIyNjhcIl0sXHJcbiAgICBhY2Nlc3NpYmlsaXR5OiBcIndoZWVsY2hhaXJcIlxyXG4gIH0sXHJcbiAge1xyXG4gICAgaWQ6IFwiU0ktTEpVLUFVVC0wMDFcIixcclxuICAgIG5hbWU6IFwiTGp1YmxqYW5hIEJ1cyBTdGF0aW9uXCIsXHJcbiAgICBjaXR5OiBcIkxqdWJsamFuYVwiLFxyXG4gICAgY291bnRyeTogXCJTbG92ZW5pYVwiLFxyXG4gICAgbGF0OiA0Ni4wNTgyLFxyXG4gICAgbG5nOiAxNC41MTA3LFxyXG4gICAgdHlwZTogXCJSRUdJT05BTFwiLFxyXG4gICAgb3BlcmF0b3I6IFwiTFBQXCIsXHJcbiAgICBsaW5lczogW1wiMlwiLCBcIjlcIiwgXCIyN1wiXSxcclxuICAgIGFjY2Vzc2liaWxpdHk6IFwid2hlZWxjaGFpclwiXHJcbiAgfSxcclxuICB7XHJcbiAgICBpZDogXCJTSy1CVFMtTU5ZLTAwMVwiLFxyXG4gICAgbmFtZTogXCJCcmF0aXNsYXZhIE1seW5za2UgTml2eVwiLFxyXG4gICAgY2l0eTogXCJCcmF0aXNsYXZhXCIsXHJcbiAgICBjb3VudHJ5OiBcIlNsb3Zha2lhXCIsXHJcbiAgICBsYXQ6IDQ4LjE0NTUsXHJcbiAgICBsbmc6IDE3LjEzMzcsXHJcbiAgICB0eXBlOiBcIklOVEVSQ0lUWVwiLFxyXG4gICAgb3BlcmF0b3I6IFwiRFBCXCIsXHJcbiAgICBsaW5lczogW1wiMjFcIiwgXCI3MFwiLCBcIk43MlwiXSxcclxuICAgIGFjY2Vzc2liaWxpdHk6IFwid2hlZWxjaGFpclwiXHJcbiAgfSxcclxuICB7XHJcbiAgICBpZDogXCJTRS1TVE8tQ0lULTAwMVwiLFxyXG4gICAgbmFtZTogXCJTdG9ja2hvbG0gQ2l0eXRlcm1pbmFsZW5cIixcclxuICAgIGNpdHk6IFwiU3RvY2tob2xtXCIsXHJcbiAgICBjb3VudHJ5OiBcIlN3ZWRlblwiLFxyXG4gICAgbGF0OiA1OS4zMzAzLFxyXG4gICAgbG5nOiAxOC4wNTY4LFxyXG4gICAgdHlwZTogXCJJTlRFUkNJVFlcIixcclxuICAgIG9wZXJhdG9yOiBcIlNMXCIsXHJcbiAgICBsaW5lczogW1wiMVwiLCBcIjNcIiwgXCI0XCJdLFxyXG4gICAgYWNjZXNzaWJpbGl0eTogXCJ3aGVlbGNoYWlyXCJcclxuICB9LFxyXG4gIHtcclxuICAgIGlkOiBcIk5PLU9TTC1CVVMtMDAxXCIsXHJcbiAgICBuYW1lOiBcIk9zbG8gQnVzc3Rlcm1pbmFsXCIsXHJcbiAgICBjaXR5OiBcIk9zbG9cIixcclxuICAgIGNvdW50cnk6IFwiTm9yd2F5XCIsXHJcbiAgICBsYXQ6IDU5LjkxMTIsXHJcbiAgICBsbmc6IDEwLjc2MDIsXHJcbiAgICB0eXBlOiBcIklOVEVSQ0lUWVwiLFxyXG4gICAgb3BlcmF0b3I6IFwiUnV0ZXJcIixcclxuICAgIGxpbmVzOiBbXCIyMFwiLCBcIjM3XCIsIFwiTjU0XCJdLFxyXG4gICAgYWNjZXNzaWJpbGl0eTogXCJ3aGVlbGNoYWlyXCJcclxuICB9LFxyXG4gIHtcclxuICAgIGlkOiBcIkZJLUhFTC1LQU0tMDAxXCIsXHJcbiAgICBuYW1lOiBcIkhlbHNpbmtpIEthbXBwaVwiLFxyXG4gICAgY2l0eTogXCJIZWxzaW5raVwiLFxyXG4gICAgY291bnRyeTogXCJGaW5sYW5kXCIsXHJcbiAgICBsYXQ6IDYwLjE2OTUsXHJcbiAgICBsbmc6IDI0LjkzMTYsXHJcbiAgICB0eXBlOiBcIklOVEVSQ0lUWVwiLFxyXG4gICAgb3BlcmF0b3I6IFwiSFNMXCIsXHJcbiAgICBsaW5lczogW1wiMjBcIiwgXCIzMFwiLCBcIk4yXCJdLFxyXG4gICAgYWNjZXNzaWJpbGl0eTogXCJ3aGVlbGNoYWlyXCJcclxuICB9LFxyXG4gIHtcclxuICAgIGlkOiBcIkRLLUNQSC1JTkUtMDAxXCIsXHJcbiAgICBuYW1lOiBcIkNvcGVuaGFnZW4gSW5nZXJzbGV2c2dhZGVcIixcclxuICAgIGNpdHk6IFwiQ29wZW5oYWdlblwiLFxyXG4gICAgY291bnRyeTogXCJEZW5tYXJrXCIsXHJcbiAgICBsYXQ6IDU1LjY2NjIsXHJcbiAgICBsbmc6IDEyLjU2MjUsXHJcbiAgICB0eXBlOiBcIklOVEVSQ0lUWVwiLFxyXG4gICAgb3BlcmF0b3I6IFwiTW92aWFcIixcclxuICAgIGxpbmVzOiBbXCIxQVwiLCBcIjdBXCIsIFwiNUNcIl0sXHJcbiAgICBhY2Nlc3NpYmlsaXR5OiBcIndoZWVsY2hhaXJcIlxyXG4gIH0sXHJcbiAge1xyXG4gICAgaWQ6IFwiRUUtVExMLUJBTC0wMDFcIixcclxuICAgIG5hbWU6IFwiVGFsbGlubiBCdXMgU3RhdGlvblwiLFxyXG4gICAgY2l0eTogXCJUYWxsaW5uXCIsXHJcbiAgICBjb3VudHJ5OiBcIkVzdG9uaWFcIixcclxuICAgIGxhdDogNTkuNDMwNixcclxuICAgIGxuZzogMjQuNzcyOSxcclxuICAgIHR5cGU6IFwiUkVHSU9OQUxcIixcclxuICAgIG9wZXJhdG9yOiBcIlRMVFwiLFxyXG4gICAgbGluZXM6IFtcIjJcIiwgXCIxNVwiLCBcIjY3XCJdLFxyXG4gICAgYWNjZXNzaWJpbGl0eTogXCJ3aGVlbGNoYWlyXCJcclxuICB9LFxyXG4gIHtcclxuICAgIGlkOiBcIkxWLVJJWC1BVVQtMDAxXCIsXHJcbiAgICBuYW1lOiBcIlJpZ2EgSW50ZXJuYXRpb25hbCBCdXMgU3RhdGlvblwiLFxyXG4gICAgY2l0eTogXCJSaWdhXCIsXHJcbiAgICBjb3VudHJ5OiBcIkxhdHZpYVwiLFxyXG4gICAgbGF0OiA1Ni45NDY3LFxyXG4gICAgbG5nOiAyNC4xMTIsXHJcbiAgICB0eXBlOiBcIklOVEVSQ0lUWVwiLFxyXG4gICAgb3BlcmF0b3I6IFwiUmlnYXMgU2F0aWtzbWVcIixcclxuICAgIGxpbmVzOiBbXCIzXCIsIFwiN1wiLCBcIjIyXCJdLFxyXG4gICAgYWNjZXNzaWJpbGl0eTogXCJsaW1pdGVkXCJcclxuICB9LFxyXG4gIHtcclxuICAgIGlkOiBcIkxULVZOTy1DRU4tMDAxXCIsXHJcbiAgICBuYW1lOiBcIlZpbG5pdXMgQnVzIFN0YXRpb25cIixcclxuICAgIGNpdHk6IFwiVmlsbml1c1wiLFxyXG4gICAgY291bnRyeTogXCJMaXRodWFuaWFcIixcclxuICAgIGxhdDogNTQuNjcwMixcclxuICAgIGxuZzogMjUuMjg0NyxcclxuICAgIHR5cGU6IFwiUkVHSU9OQUxcIixcclxuICAgIG9wZXJhdG9yOiBcIlZpbG5pYXVzIFZpZXNhc2lzIFRyYW5zcG9ydGFzXCIsXHJcbiAgICBsaW5lczogW1wiMVwiLCBcIjJHXCIsIFwiODhcIl0sXHJcbiAgICBhY2Nlc3NpYmlsaXR5OiBcIndoZWVsY2hhaXJcIlxyXG4gIH0sXHJcbiAge1xyXG4gICAgaWQ6IFwiUlMtQkVHLUJBUy0wMDFcIixcclxuICAgIG5hbWU6IFwiQmVsZ3JhZGUgTWFpbiBCdXMgU3RhdGlvblwiLFxyXG4gICAgY2l0eTogXCJCZWxncmFkZVwiLFxyXG4gICAgY291bnRyeTogXCJTZXJiaWFcIixcclxuICAgIGxhdDogNDQuODA2LFxyXG4gICAgbG5nOiAyMC40NTY4LFxyXG4gICAgdHlwZTogXCJJTlRFUkNJVFlcIixcclxuICAgIG9wZXJhdG9yOiBcIkdTUCBCZW9ncmFkXCIsXHJcbiAgICBsaW5lczogW1wiMjdcIiwgXCIzMVwiLCBcIjk1XCJdLFxyXG4gICAgYWNjZXNzaWJpbGl0eTogXCJsaW1pdGVkXCJcclxuICB9LFxyXG4gIHtcclxuICAgIGlkOiBcIlRSLUlTVC1FU0EtMDAxXCIsXHJcbiAgICBuYW1lOiBcIklzdGFuYnVsIEVzZW5sZXIgT3RvZ2FyaVwiLFxyXG4gICAgY2l0eTogXCJJc3RhbmJ1bFwiLFxyXG4gICAgY291bnRyeTogXCJUdXJrZXlcIixcclxuICAgIGxhdDogNDEuMDQ1NSxcclxuICAgIGxuZzogMjguODk2LFxyXG4gICAgdHlwZTogXCJJTlRFUkNJVFlcIixcclxuICAgIG9wZXJhdG9yOiBcIklFVFRcIixcclxuICAgIGxpbmVzOiBbXCIzM0JcIiwgXCI4M09cIiwgXCJNSzFcIl0sXHJcbiAgICBhY2Nlc3NpYmlsaXR5OiBcImxpbWl0ZWRcIlxyXG4gIH1cclxuXTtcclxuIl0sCiAgIm1hcHBpbmdzIjogIjtBQUFzVyxTQUFTLG9CQUFvQjtBQUNuWSxPQUFPLFdBQVc7QUFDbEIsT0FBTyxpQkFBaUI7OztBQ0YwWCxJQUFNLGlCQUFpQjtBQUFBLEVBQ3ZhO0FBQUEsSUFDRSxJQUFJO0FBQUEsSUFDSixNQUFNO0FBQUEsSUFDTixNQUFNO0FBQUEsSUFDTixTQUFTO0FBQUEsSUFDVCxLQUFLO0FBQUEsSUFDTCxLQUFLO0FBQUEsSUFDTCxNQUFNO0FBQUEsSUFDTixVQUFVO0FBQUEsSUFDVixPQUFPLENBQUMsT0FBTyxPQUFPLEtBQUs7QUFBQSxJQUMzQixlQUFlO0FBQUEsRUFDakI7QUFBQSxFQUNBO0FBQUEsSUFDRSxJQUFJO0FBQUEsSUFDSixNQUFNO0FBQUEsSUFDTixNQUFNO0FBQUEsSUFDTixTQUFTO0FBQUEsSUFDVCxLQUFLO0FBQUEsSUFDTCxLQUFLO0FBQUEsSUFDTCxNQUFNO0FBQUEsSUFDTixVQUFVO0FBQUEsSUFDVixPQUFPLENBQUMsS0FBSyxNQUFNLEtBQUs7QUFBQSxJQUN4QixlQUFlO0FBQUEsRUFDakI7QUFBQSxFQUNBO0FBQUEsSUFDRSxJQUFJO0FBQUEsSUFDSixNQUFNO0FBQUEsSUFDTixNQUFNO0FBQUEsSUFDTixTQUFTO0FBQUEsSUFDVCxLQUFLO0FBQUEsSUFDTCxLQUFLO0FBQUEsSUFDTCxNQUFNO0FBQUEsSUFDTixVQUFVO0FBQUEsSUFDVixPQUFPLENBQUMsTUFBTSxNQUFNLEtBQUs7QUFBQSxJQUN6QixlQUFlO0FBQUEsRUFDakI7QUFBQSxFQUNBO0FBQUEsSUFDRSxJQUFJO0FBQUEsSUFDSixNQUFNO0FBQUEsSUFDTixNQUFNO0FBQUEsSUFDTixTQUFTO0FBQUEsSUFDVCxLQUFLO0FBQUEsSUFDTCxLQUFLO0FBQUEsSUFDTCxNQUFNO0FBQUEsSUFDTixVQUFVO0FBQUEsSUFDVixPQUFPLENBQUMsT0FBTyxNQUFNLElBQUk7QUFBQSxJQUN6QixlQUFlO0FBQUEsRUFDakI7QUFBQSxFQUNBO0FBQUEsSUFDRSxJQUFJO0FBQUEsSUFDSixNQUFNO0FBQUEsSUFDTixNQUFNO0FBQUEsSUFDTixTQUFTO0FBQUEsSUFDVCxLQUFLO0FBQUEsSUFDTCxLQUFLO0FBQUEsSUFDTCxNQUFNO0FBQUEsSUFDTixVQUFVO0FBQUEsSUFDVixPQUFPLENBQUMsTUFBTSxNQUFNLEtBQUs7QUFBQSxJQUN6QixlQUFlO0FBQUEsRUFDakI7QUFBQSxFQUNBO0FBQUEsSUFDRSxJQUFJO0FBQUEsSUFDSixNQUFNO0FBQUEsSUFDTixNQUFNO0FBQUEsSUFDTixTQUFTO0FBQUEsSUFDVCxLQUFLO0FBQUEsSUFDTCxLQUFLO0FBQUEsSUFDTCxNQUFNO0FBQUEsSUFDTixVQUFVO0FBQUEsSUFDVixPQUFPLENBQUMsTUFBTSxNQUFNLElBQUk7QUFBQSxJQUN4QixlQUFlO0FBQUEsRUFDakI7QUFBQSxFQUNBO0FBQUEsSUFDRSxJQUFJO0FBQUEsSUFDSixNQUFNO0FBQUEsSUFDTixNQUFNO0FBQUEsSUFDTixTQUFTO0FBQUEsSUFDVCxLQUFLO0FBQUEsSUFDTCxLQUFLO0FBQUEsSUFDTCxNQUFNO0FBQUEsSUFDTixVQUFVO0FBQUEsSUFDVixPQUFPLENBQUMsTUFBTSxNQUFNLElBQUk7QUFBQSxJQUN4QixlQUFlO0FBQUEsRUFDakI7QUFBQSxFQUNBO0FBQUEsSUFDRSxJQUFJO0FBQUEsSUFDSixNQUFNO0FBQUEsSUFDTixNQUFNO0FBQUEsSUFDTixTQUFTO0FBQUEsSUFDVCxLQUFLO0FBQUEsSUFDTCxLQUFLO0FBQUEsSUFDTCxNQUFNO0FBQUEsSUFDTixVQUFVO0FBQUEsSUFDVixPQUFPLENBQUMsS0FBSyxNQUFNLElBQUk7QUFBQSxJQUN2QixlQUFlO0FBQUEsRUFDakI7QUFBQSxFQUNBO0FBQUEsSUFDRSxJQUFJO0FBQUEsSUFDSixNQUFNO0FBQUEsSUFDTixNQUFNO0FBQUEsSUFDTixTQUFTO0FBQUEsSUFDVCxLQUFLO0FBQUEsSUFDTCxLQUFLO0FBQUEsSUFDTCxNQUFNO0FBQUEsSUFDTixVQUFVO0FBQUEsSUFDVixPQUFPLENBQUMsT0FBTyxPQUFPLEtBQUs7QUFBQSxJQUMzQixlQUFlO0FBQUEsRUFDakI7QUFBQSxFQUNBO0FBQUEsSUFDRSxJQUFJO0FBQUEsSUFDSixNQUFNO0FBQUEsSUFDTixNQUFNO0FBQUEsSUFDTixTQUFTO0FBQUEsSUFDVCxLQUFLO0FBQUEsSUFDTCxLQUFLO0FBQUEsSUFDTCxNQUFNO0FBQUEsSUFDTixVQUFVO0FBQUEsSUFDVixPQUFPLENBQUMsTUFBTSxLQUFLLElBQUk7QUFBQSxJQUN2QixlQUFlO0FBQUEsRUFDakI7QUFBQSxFQUNBO0FBQUEsSUFDRSxJQUFJO0FBQUEsSUFDSixNQUFNO0FBQUEsSUFDTixNQUFNO0FBQUEsSUFDTixTQUFTO0FBQUEsSUFDVCxLQUFLO0FBQUEsSUFDTCxLQUFLO0FBQUEsSUFDTCxNQUFNO0FBQUEsSUFDTixVQUFVO0FBQUEsSUFDVixPQUFPLENBQUMsT0FBTyxPQUFPLEtBQUs7QUFBQSxJQUMzQixlQUFlO0FBQUEsRUFDakI7QUFBQSxFQUNBO0FBQUEsSUFDRSxJQUFJO0FBQUEsSUFDSixNQUFNO0FBQUEsSUFDTixNQUFNO0FBQUEsSUFDTixTQUFTO0FBQUEsSUFDVCxLQUFLO0FBQUEsSUFDTCxLQUFLO0FBQUEsSUFDTCxNQUFNO0FBQUEsSUFDTixVQUFVO0FBQUEsSUFDVixPQUFPLENBQUMsTUFBTSxPQUFPLElBQUk7QUFBQSxJQUN6QixlQUFlO0FBQUEsRUFDakI7QUFBQSxFQUNBO0FBQUEsSUFDRSxJQUFJO0FBQUEsSUFDSixNQUFNO0FBQUEsSUFDTixNQUFNO0FBQUEsSUFDTixTQUFTO0FBQUEsSUFDVCxLQUFLO0FBQUEsSUFDTCxLQUFLO0FBQUEsSUFDTCxNQUFNO0FBQUEsSUFDTixVQUFVO0FBQUEsSUFDVixPQUFPLENBQUMsTUFBTSxNQUFNLElBQUk7QUFBQSxJQUN4QixlQUFlO0FBQUEsRUFDakI7QUFBQSxFQUNBO0FBQUEsSUFDRSxJQUFJO0FBQUEsSUFDSixNQUFNO0FBQUEsSUFDTixNQUFNO0FBQUEsSUFDTixTQUFTO0FBQUEsSUFDVCxLQUFLO0FBQUEsSUFDTCxLQUFLO0FBQUEsSUFDTCxNQUFNO0FBQUEsSUFDTixVQUFVO0FBQUEsSUFDVixPQUFPLENBQUMsTUFBTSxNQUFNLElBQUk7QUFBQSxJQUN4QixlQUFlO0FBQUEsRUFDakI7QUFBQSxFQUNBO0FBQUEsSUFDRSxJQUFJO0FBQUEsSUFDSixNQUFNO0FBQUEsSUFDTixNQUFNO0FBQUEsSUFDTixTQUFTO0FBQUEsSUFDVCxLQUFLO0FBQUEsSUFDTCxLQUFLO0FBQUEsSUFDTCxNQUFNO0FBQUEsSUFDTixVQUFVO0FBQUEsSUFDVixPQUFPLENBQUMsT0FBTyxPQUFPLEtBQUs7QUFBQSxJQUMzQixlQUFlO0FBQUEsRUFDakI7QUFBQSxFQUNBO0FBQUEsSUFDRSxJQUFJO0FBQUEsSUFDSixNQUFNO0FBQUEsSUFDTixNQUFNO0FBQUEsSUFDTixTQUFTO0FBQUEsSUFDVCxLQUFLO0FBQUEsSUFDTCxLQUFLO0FBQUEsSUFDTCxNQUFNO0FBQUEsSUFDTixVQUFVO0FBQUEsSUFDVixPQUFPLENBQUMsT0FBTyxPQUFPLEtBQUs7QUFBQSxJQUMzQixlQUFlO0FBQUEsRUFDakI7QUFBQSxFQUNBO0FBQUEsSUFDRSxJQUFJO0FBQUEsSUFDSixNQUFNO0FBQUEsSUFDTixNQUFNO0FBQUEsSUFDTixTQUFTO0FBQUEsSUFDVCxLQUFLO0FBQUEsSUFDTCxLQUFLO0FBQUEsSUFDTCxNQUFNO0FBQUEsSUFDTixVQUFVO0FBQUEsSUFDVixPQUFPLENBQUMsT0FBTyxPQUFPLEtBQUs7QUFBQSxJQUMzQixlQUFlO0FBQUEsRUFDakI7QUFBQSxFQUNBO0FBQUEsSUFDRSxJQUFJO0FBQUEsSUFDSixNQUFNO0FBQUEsSUFDTixNQUFNO0FBQUEsSUFDTixTQUFTO0FBQUEsSUFDVCxLQUFLO0FBQUEsSUFDTCxLQUFLO0FBQUEsSUFDTCxNQUFNO0FBQUEsSUFDTixVQUFVO0FBQUEsSUFDVixPQUFPLENBQUMsT0FBTyxRQUFRLEtBQUs7QUFBQSxJQUM1QixlQUFlO0FBQUEsRUFDakI7QUFBQSxFQUNBO0FBQUEsSUFDRSxJQUFJO0FBQUEsSUFDSixNQUFNO0FBQUEsSUFDTixNQUFNO0FBQUEsSUFDTixTQUFTO0FBQUEsSUFDVCxLQUFLO0FBQUEsSUFDTCxLQUFLO0FBQUEsSUFDTCxNQUFNO0FBQUEsSUFDTixVQUFVO0FBQUEsSUFDVixPQUFPLENBQUMsT0FBTyxPQUFPLEtBQUs7QUFBQSxJQUMzQixlQUFlO0FBQUEsRUFDakI7QUFBQSxFQUNBO0FBQUEsSUFDRSxJQUFJO0FBQUEsSUFDSixNQUFNO0FBQUEsSUFDTixNQUFNO0FBQUEsSUFDTixTQUFTO0FBQUEsSUFDVCxLQUFLO0FBQUEsSUFDTCxLQUFLO0FBQUEsSUFDTCxNQUFNO0FBQUEsSUFDTixVQUFVO0FBQUEsSUFDVixPQUFPLENBQUMsTUFBTSxNQUFNLElBQUk7QUFBQSxJQUN4QixlQUFlO0FBQUEsRUFDakI7QUFBQSxFQUNBO0FBQUEsSUFDRSxJQUFJO0FBQUEsSUFDSixNQUFNO0FBQUEsSUFDTixNQUFNO0FBQUEsSUFDTixTQUFTO0FBQUEsSUFDVCxLQUFLO0FBQUEsSUFDTCxLQUFLO0FBQUEsSUFDTCxNQUFNO0FBQUEsSUFDTixVQUFVO0FBQUEsSUFDVixPQUFPLENBQUMsT0FBTyxPQUFPLEtBQUs7QUFBQSxJQUMzQixlQUFlO0FBQUEsRUFDakI7QUFBQSxFQUNBO0FBQUEsSUFDRSxJQUFJO0FBQUEsSUFDSixNQUFNO0FBQUEsSUFDTixNQUFNO0FBQUEsSUFDTixTQUFTO0FBQUEsSUFDVCxLQUFLO0FBQUEsSUFDTCxLQUFLO0FBQUEsSUFDTCxNQUFNO0FBQUEsSUFDTixVQUFVO0FBQUEsSUFDVixPQUFPLENBQUMsT0FBTyxPQUFPLEtBQUs7QUFBQSxJQUMzQixlQUFlO0FBQUEsRUFDakI7QUFBQSxFQUNBO0FBQUEsSUFDRSxJQUFJO0FBQUEsSUFDSixNQUFNO0FBQUEsSUFDTixNQUFNO0FBQUEsSUFDTixTQUFTO0FBQUEsSUFDVCxLQUFLO0FBQUEsSUFDTCxLQUFLO0FBQUEsSUFDTCxNQUFNO0FBQUEsSUFDTixVQUFVO0FBQUEsSUFDVixPQUFPLENBQUMsS0FBSyxLQUFLLElBQUk7QUFBQSxJQUN0QixlQUFlO0FBQUEsRUFDakI7QUFBQSxFQUNBO0FBQUEsSUFDRSxJQUFJO0FBQUEsSUFDSixNQUFNO0FBQUEsSUFDTixNQUFNO0FBQUEsSUFDTixTQUFTO0FBQUEsSUFDVCxLQUFLO0FBQUEsSUFDTCxLQUFLO0FBQUEsSUFDTCxNQUFNO0FBQUEsSUFDTixVQUFVO0FBQUEsSUFDVixPQUFPLENBQUMsTUFBTSxNQUFNLEtBQUs7QUFBQSxJQUN6QixlQUFlO0FBQUEsRUFDakI7QUFBQSxFQUNBO0FBQUEsSUFDRSxJQUFJO0FBQUEsSUFDSixNQUFNO0FBQUEsSUFDTixNQUFNO0FBQUEsSUFDTixTQUFTO0FBQUEsSUFDVCxLQUFLO0FBQUEsSUFDTCxLQUFLO0FBQUEsSUFDTCxNQUFNO0FBQUEsSUFDTixVQUFVO0FBQUEsSUFDVixPQUFPLENBQUMsS0FBSyxLQUFLLEdBQUc7QUFBQSxJQUNyQixlQUFlO0FBQUEsRUFDakI7QUFBQSxFQUNBO0FBQUEsSUFDRSxJQUFJO0FBQUEsSUFDSixNQUFNO0FBQUEsSUFDTixNQUFNO0FBQUEsSUFDTixTQUFTO0FBQUEsSUFDVCxLQUFLO0FBQUEsSUFDTCxLQUFLO0FBQUEsSUFDTCxNQUFNO0FBQUEsSUFDTixVQUFVO0FBQUEsSUFDVixPQUFPLENBQUMsTUFBTSxNQUFNLEtBQUs7QUFBQSxJQUN6QixlQUFlO0FBQUEsRUFDakI7QUFBQSxFQUNBO0FBQUEsSUFDRSxJQUFJO0FBQUEsSUFDSixNQUFNO0FBQUEsSUFDTixNQUFNO0FBQUEsSUFDTixTQUFTO0FBQUEsSUFDVCxLQUFLO0FBQUEsSUFDTCxLQUFLO0FBQUEsSUFDTCxNQUFNO0FBQUEsSUFDTixVQUFVO0FBQUEsSUFDVixPQUFPLENBQUMsTUFBTSxNQUFNLElBQUk7QUFBQSxJQUN4QixlQUFlO0FBQUEsRUFDakI7QUFBQSxFQUNBO0FBQUEsSUFDRSxJQUFJO0FBQUEsSUFDSixNQUFNO0FBQUEsSUFDTixNQUFNO0FBQUEsSUFDTixTQUFTO0FBQUEsSUFDVCxLQUFLO0FBQUEsSUFDTCxLQUFLO0FBQUEsSUFDTCxNQUFNO0FBQUEsSUFDTixVQUFVO0FBQUEsSUFDVixPQUFPLENBQUMsTUFBTSxNQUFNLElBQUk7QUFBQSxJQUN4QixlQUFlO0FBQUEsRUFDakI7QUFBQSxFQUNBO0FBQUEsSUFDRSxJQUFJO0FBQUEsSUFDSixNQUFNO0FBQUEsSUFDTixNQUFNO0FBQUEsSUFDTixTQUFTO0FBQUEsSUFDVCxLQUFLO0FBQUEsSUFDTCxLQUFLO0FBQUEsSUFDTCxNQUFNO0FBQUEsSUFDTixVQUFVO0FBQUEsSUFDVixPQUFPLENBQUMsS0FBSyxNQUFNLElBQUk7QUFBQSxJQUN2QixlQUFlO0FBQUEsRUFDakI7QUFBQSxFQUNBO0FBQUEsSUFDRSxJQUFJO0FBQUEsSUFDSixNQUFNO0FBQUEsSUFDTixNQUFNO0FBQUEsSUFDTixTQUFTO0FBQUEsSUFDVCxLQUFLO0FBQUEsSUFDTCxLQUFLO0FBQUEsSUFDTCxNQUFNO0FBQUEsSUFDTixVQUFVO0FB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Q0FBQyxRQUFRLEtBQUs7QUFDbEYsVUFBSSxhQUFhO0FBQ2pCLFVBQUksVUFBVSxnQkFBZ0Isa0JBQWtCO0FBQ2hELFVBQUksSUFBSSxLQUFLLFVBQVU7QUFBQSxRQUNyQixPQUFPLGlCQUFpQixRQUFRLE1BQU0sVUFBVTtBQUFBLE1BQ2xELENBQUMsQ0FBQztBQUFBLElBQ0o7QUFDQTtBQUFBLEVBQ0Y7QUFFQSxRQUFNLGVBQWUsSUFBSSxhQUFhLElBQUksU0FBUyxNQUFNO0FBRXpELFFBQU0sVUFBVSxNQUFNLGtCQUFrQixZQUFZO0FBRXBELE1BQUksYUFBYTtBQUNqQixNQUFJLFVBQVUsZ0JBQWdCLGtCQUFrQjtBQUNoRCxNQUFJLElBQUksS0FBSyxVQUFVLE9BQU8sQ0FBQztBQUNqQztBQUVBLElBQU0sb0JBQW9CLE9BQU87QUFBQSxFQUMvQixNQUFNO0FBQUEsRUFDTixnQkFBZ0IsUUFBUTtBQUN0QixXQUFPLFlBQVksSUFBSSw0QkFBNEIsQ0FBQztBQUVwRCxlQUFXLE1BQU07QUFDZiwyQkFBcUIsRUFBRSxNQUFNLENBQUMsUUFBUTtBQUNwQyxnQkFBUSxLQUFLLHFEQUFxRCxHQUFHO0FBQUEsTUFDdkUsQ0FBQztBQUVELCtCQUF5QixFQUFFLE1BQU0sQ0FBQyxRQUFRO0FBQ3hDLGdCQUFRLEtBQUssdURBQXVELEdBQUc7QUFBQSxNQUN6RSxDQUFDO0FBQUEsSUFDSCxHQUFHLEdBQUk7QUFBQSxFQUNUO0FBQUEsRUFDQSx1QkFBdUIsUUFBUTtBQUM3QixXQUFPLFlBQVksSUFBSSw0QkFBNEIsQ0FBQztBQUVwRCxlQUFXLE1BQU07QUFDZiwyQkFBcUIsRUFBRSxNQUFNLENBQUMsUUFBUTtBQUNwQyxnQkFBUSxLQUFLLHFEQUFxRCxHQUFHO0FBQUEsTUFDdkUsQ0FBQztBQUVELCtCQUF5QixFQUFFLE1BQU0sQ0FBQyxRQUFRO0FBQ3hDLGdCQUFRLEtBQUssdURBQXVELEdBQUc7QUFBQSxNQUN6RSxDQUFDO0FBQUEsSUFDSCxHQUFHLEdBQUk7QUFBQSxFQUNUO0FBQ0Y7QUFFQSxJQUFPLHNCQUFRLGFBQWE7QUFBQSxFQUMxQixTQUFTO0FBQUEsSUFDUCxNQUFNO0FBQUEsSUFDTixZQUFZO0FBQUEsSUFDWixrQkFBa0I7QUFBQSxFQUNwQjtBQUNGLENBQUM7IiwKICAibmFtZXMiOiBbInJvdXRlc0J5SWQiLCAicmVwcmVzZW50YXRpdmVUcmlwQnlSb3V0ZSIsICJyb3V0ZXMiLCAicGF0aCIsICJjYW5kaWRhdGVzIiwgImluQm91bmRzIiwgInNhbXBsZWQiLCAicGF5bG9hZCJdCn0K
