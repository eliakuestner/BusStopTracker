import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { europeBusStops } from './src/data/europeBusStops'
import fs from 'fs'
import path from 'path'
import readline from 'readline'
import { Pool } from 'pg'
import proj4 from 'proj4'

proj4.defs('EPSG:3035', '+proj=laea +lat_0=52 +lon_0=10 +x_0=4321000 +y_0=3210000 +ellps=GRS80 +units=m +no_defs')

// When true, never contact Overpass/OSM and always use DB/local GTFS datasets
// Set to `false` only if you explicitly want to re-enable live OSM queries.
const FORCE_GTFS_ONLY = true

// Load cached DACH data on startup (skipped when FORCE_GTFS_ONLY)
let cachedDachStops = []
const cacheFilePath = path.join(process.cwd(), 'src/data/dachBusStops.json')
if (!FORCE_GTFS_ONLY) {
  try {
    const fileContent = fs.readFileSync(cacheFilePath, 'utf-8')
    cachedDachStops = JSON.parse(fileContent)
    console.log(`[Cache] Loaded ${cachedDachStops.length} stops from dachBusStops.json`)
  } catch (err) {
    console.log('[Cache] No cached data available; using local GTFS-only fallback')
  }
} else {
  console.log('[Cache] FORCE_GTFS_ONLY enabled - skipping local dachBusStops.json load')
}

// If DB is configured, ignore local cached file and prefer DB as single source of truth
if (USE_DB) {
  cachedDachStops = []
  console.log('[Cache] DB configured - ignoring local cached dachBusStops.json')
  try {
    if (fs.existsSync(cacheFilePath)) {
      fs.unlinkSync(cacheFilePath)
      console.log('[Cache] Deleted local cache file dachBusStops.json')
    }
  } catch (err) {
    console.warn('[Cache] Could not delete cache file:', err)
  }
}

let germanyBoundaryGeometries = []
const germanyBoundaryPath = path.join(process.cwd(), 'src/data/germanyBoundary.geojson')
try {
  const fileContent = fs.readFileSync(germanyBoundaryPath, 'utf-8')
  const parsed = JSON.parse(fileContent)

  if (parsed?.type === 'FeatureCollection' && parsed.features?.length > 0) {
    germanyBoundaryGeometries = parsed.features
      .map((feature) => feature?.geometry)
      .filter((geometry) => geometry?.type === 'Polygon' || geometry?.type === 'MultiPolygon')
  } else if (parsed?.type === 'Feature') {
    if (parsed.geometry?.type === 'Polygon' || parsed.geometry?.type === 'MultiPolygon') {
      germanyBoundaryGeometries = [parsed.geometry]
    }
  } else if (parsed?.type === 'Polygon' || parsed?.type === 'MultiPolygon') {
    germanyBoundaryGeometries = [parsed]
  }

  if (germanyBoundaryGeometries.length > 0) {
    console.log(`[Boundary] Loaded Germany boundary geometry (${germanyBoundaryGeometries.length} parts)`)
  } else {
    console.warn('[Boundary] No usable geometry in germanyBoundary.geojson; falling back to bounding box clipping')
  }
} catch (err) {
  console.warn('[Boundary] Could not load germanyBoundary.geojson; falling back to bounding box clipping')
}

const DACH_BOUNDS = {
  minLon: 5.8,
  minLat: 45.7,
  maxLon: 15.3,
  maxLat: 55.1,
}

const GERMANY_GRID_BOUNDS = {
  minLon: 5.5,
  minLat: 47.0,
  maxLon: 15.6,
  maxLat: 55.2,
}

const pointInRing = (lng, lat, ring) => {
  let inside = false

  for (let i = 0, j = ring.length - 1; i < ring.length; j = i, i += 1) {
    const xi = ring[i][0]
    const yi = ring[i][1]
    const xj = ring[j][0]
    const yj = ring[j][1]

    const intersects = ((yi > lat) !== (yj > lat))
      && (lng < ((xj - xi) * (lat - yi)) / ((yj - yi) || 1e-12) + xi)

    if (intersects) {
      inside = !inside
    }
  }

  return inside
}

const pointInPolygon = (lng, lat, polygonCoordinates) => {
  if (!polygonCoordinates?.length) {
    return false
  }

  const [outerRing, ...holes] = polygonCoordinates

  if (!pointInRing(lng, lat, outerRing)) {
    return false
  }

  for (const hole of holes) {
    if (pointInRing(lng, lat, hole)) {
      return false
    }
  }

  return true
}

const isInsideGermanyBorder = (lat, lng) => {
  if (
    lat < GERMANY_GRID_BOUNDS.minLat
    || lat > GERMANY_GRID_BOUNDS.maxLat
    || lng < GERMANY_GRID_BOUNDS.minLon
    || lng > GERMANY_GRID_BOUNDS.maxLon
  ) {
    return false
  }

  if (!germanyBoundaryGeometries.length) {
    return true
  }

  return germanyBoundaryGeometries.some((geometry) => {
    if (geometry.type === 'Polygon') {
      return pointInPolygon(lng, lat, geometry.coordinates)
    }

    if (geometry.type === 'MultiPolygon') {
      return geometry.coordinates.some((polygonCoordinates) =>
        pointInPolygon(lng, lat, polygonCoordinates)
      )
    }

    return false
  })
}

const CACHE_TTL_MS = 1000 * 60 * 30
const ACTIVE_CONNECTION_SUMMARY_TTL_MS = 1000 * 60 * 10
const TILE_COLUMNS = 4
const TILE_ROWS = 4
const MAX_CONCURRENT_TILES = 1
const DENSITY_CELL_SIZE_METERS = 3000
const OVERPASS_REQUEST_TIMEOUT_MS = 60000
const STOP_POINT_BUCKET_DEGREES = 0.1
const MAX_STOP_POINTS_RESPONSE = 12000
const CENTRAL_STATION_MIN_MEMBERS = 4
const MAX_ROUTE_SHAPE_POINTS = 80
const ROUTE_SEARCH_DEFAULT_LIMIT = 20
const OSRM_ROUTE_ENDPOINT = 'https://router.project-osrm.org/route/v1/driving/'
const RAIL_OVERPASS_TIMEOUT_MS = 7000
const RAIL_STOP_SNAP_MAX_DISTANCE_METERS = 1800
const RAIL_TRACKS_QUERY_PADDING_DEGREES = 0.08
const RAILWAY_TYPES_PATTERN = 'rail|light_rail|subway|tram|narrow_gauge|monorail'
const OVERPASS_ENDPOINTS = [
  'https://overpass.kumi.systems/api/interpreter',
  'https://overpass.private.coffee/api/interpreter',
]

// Overpass endpoints (disabled at runtime when FORCE_GTFS_ONLY is enabled)

const GTFS_WEEKDAY_COLUMNS = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday']
const GTFS_WEEKDAY_LABELS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const ACTIVE_CONNECTION_WINDOW_MINUTES = 60

const buildTiles = (bounds) => {
  const lngSpan = (bounds.maxLon - bounds.minLon) / TILE_COLUMNS
  const latSpan = (bounds.maxLat - bounds.minLat) / TILE_ROWS

  const tiles = []

  for (let row = 0; row < TILE_ROWS; row += 1) {
    for (let column = 0; column < TILE_COLUMNS; column += 1) {
      const minLon = bounds.minLon + column * lngSpan
      const maxLon = column === TILE_COLUMNS - 1 ? bounds.maxLon : minLon + lngSpan
      const minLat = bounds.minLat + row * latSpan
      const maxLat = row === TILE_ROWS - 1 ? bounds.maxLat : minLat + latSpan

      tiles.push({ minLat, minLon, maxLat, maxLon })
    }
  }

  return tiles
}

const createOverpassTileQuery = (tile) => `
[out:json][timeout:180];
(
  node["highway"="bus_stop"](${tile.minLat},${tile.minLon},${tile.maxLat},${tile.maxLon});
  node["public_transport"="platform"]["bus"="yes"](${tile.minLat},${tile.minLon},${tile.maxLat},${tile.maxLon});
  node["public_transport"="stop_position"]["bus"="yes"](${tile.minLat},${tile.minLon},${tile.maxLat},${tile.maxLon});
  node["amenity"="bus_station"](${tile.minLat},${tile.minLon},${tile.maxLat},${tile.maxLon});
  way["highway"="bus_stop"](${tile.minLat},${tile.minLon},${tile.maxLat},${tile.maxLon});
  way["public_transport"="platform"]["bus"="yes"](${tile.minLat},${tile.minLon},${tile.maxLat},${tile.maxLon});
  way["public_transport"="stop_position"]["bus"="yes"](${tile.minLat},${tile.minLon},${tile.maxLat},${tile.maxLon});
  way["amenity"="bus_station"](${tile.minLat},${tile.minLon},${tile.maxLat},${tile.maxLon});
);
out center qt;
`

const mapOverpassElements = (elements = []) => {
  const mapped = []

  elements.forEach((element) => {
    const lat = element.type === 'node' ? element.lat : element.center?.lat
    const lng = element.type === 'node' ? element.lon : element.center?.lon

    if (typeof lat !== 'number' || typeof lng !== 'number') {
      return
    }

    mapped.push({
      id: `${element.type}:${element.id}`,
      lat,
      lng,
    })
  })

  return mapped
}

const mapFallbackStops = (stops) =>
  stops.map((stop, index) => ({
    id: stop.id || `fallback-${index}`,
    lat: Number(stop.lat),
    lng: Number(stop.lng),
  }))

const getLocalStops = () => {
  // When FORCE_GTFS_ONLY is enabled, only DB is allowed as source for stop data.
  if (FORCE_GTFS_ONLY) {
    if (!USE_DB) {
      console.error('[DB] FORCE_GTFS_ONLY is enabled but DB is not configured; returning empty stop list')
      return []
    }

    return (async () => {
      try {
        console.log('[DB] (FORCE_GTFS_ONLY) Fetching all stops from DB')
        const rows = await dbQuery('SELECT stop_id as id, stop_lat as lat, stop_lon as lng FROM stops')
        return rows.map((r) => ({ id: String(r.id), lat: Number(r.lat), lng: Number(r.lng) }))
      } catch (err) {
        console.error('[DB] (FORCE_GTFS_ONLY) Failed to fetch stops from DB', err)
        return []
      }
    })()
  }

  // Prefer DB if configured; otherwise prefer cached DACH data, then europeBusStops
  if (USE_DB) {
    return (async () => {
      try {
        console.log('[DB] Fetching all stops from DB')
        const rows = await dbQuery('SELECT stop_id as id, stop_lat as lat, stop_lon as lng FROM stops')
        return rows.map((r) => ({ id: String(r.id), lat: Number(r.lat), lng: Number(r.lng) }))
      } catch (err) {
        console.error('[DB] Failed to fetch stops, falling back to local cache', err)
        return cachedDachStops && cachedDachStops.length > 0 ? cachedDachStops : europeBusStops
      }
    })()
  }

  if (cachedDachStops && cachedDachStops.length > 0) {
    return cachedDachStops
  }

  return europeBusStops
}

const parseCsvLine = (line) => {
  const fields = []
  let current = ''
  let inQuotes = false

  for (let index = 0; index < line.length; index += 1) {
    const char = line[index]
    const next = line[index + 1]

    if (char === '"') {
      if (inQuotes && next === '"') {
        current += '"'
        index += 1
      } else {
        inQuotes = !inQuotes
      }
    } else if (char === ',' && !inQuotes) {
      fields.push(current)
      current = ''
    } else {
      current += char
    }
  }

  fields.push(current)
  return fields
}

const GTFS_DATASET_CANDIDATES = [
  path.join(process.cwd(), 'src/assets/BusStopDataset'),
  path.join(process.cwd(), 'src/BusStopDataset'),
]
const GTFS_DATASET_DIR = GTFS_DATASET_CANDIDATES.find((candidatePath) => fs.existsSync(candidatePath))
  || GTFS_DATASET_CANDIDATES[0]
const BUS_ROUTE_TYPES = new Set([3, 11, 700, 701, 702, 704, 715, 716])
const RAIL_ROUTE_TYPES = new Set([0, 1, 2, 5, 6, 7, 12, 100, 101, 102, 106, 109])

if (!fs.existsSync(GTFS_DATASET_DIR)) {
  console.warn(`[GTFS] Dataset directory not found at ${GTFS_DATASET_DIR}`)
}

// Database configuration (PostgreSQL). Prefer environment variables; fall back to provided defaults.
const DB_HOST = process.env.DB_HOST || '10.50.15.84'
const DB_PORT = Number(process.env.DB_PORT || 5432)
const DB_USER = process.env.DB_USER || 'on23d2g4'
const DB_NAME = process.env.DB_NAME || 'on23d2g4'
const DB_PASSWORD = process.env.DB_PASSWORD || process.env.PG_PASSWORD || 'on23d2g4password'

const USE_DB = Boolean(DB_HOST && DB_USER && DB_NAME && DB_PASSWORD)

let dbPool = null
const getDbPool = () => {
  if (!dbPool) {
    dbPool = new Pool({ host: DB_HOST, port: DB_PORT, user: DB_USER, database: DB_NAME, password: DB_PASSWORD, max: 10 })
    dbPool.on('error', (err) => console.error('[DB] Unexpected error on idle client', err))
    console.log('[DB] PostgreSQL pool created', USE_DB ? '(enabled)' : '(disabled - missing password)')
  }
  return dbPool
}

const dbQuery = async (text, params = []) => {
  const pool = getDbPool()
  const client = await pool.connect()
  try {
    const res = await client.query(text, params)
    return res.rows
  } finally {
    client.release()
  }
}

const parseGtfsNumber = (value, fallback = 0) => {
  const parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : fallback
}

const toRouteDisplayName = ({ id = '', shortName = '', longName = '' }) => {
  const short = String(shortName || '').trim()
  const long = String(longName || '').trim()

  if (short && long) {
    return `${short} - ${long}`
  }

  if (short) {
    return short
  }

  if (long) {
    return long
  }

  return String(id || '').trim()
}

const toGtfsDateNumber = (date) => {
  const year = date.getUTCFullYear()
  const month = String(date.getUTCMonth() + 1).padStart(2, '0')
  const day = String(date.getUTCDate()).padStart(2, '0')
  return Number(`${year}${month}${day}`)
}

const fromGtfsDateNumber = (value) => {
  const text = String(value || '').trim()

  if (!/^\d{8}$/.test(text)) {
    return null
  }

  const year = Number.parseInt(text.slice(0, 4), 10)
  const month = Number.parseInt(text.slice(4, 6), 10)
  const day = Number.parseInt(text.slice(6, 8), 10)

  if (!Number.isFinite(year) || !Number.isFinite(month) || !Number.isFinite(day)) {
    return null
  }

  return new Date(Date.UTC(year, month - 1, day))
}

const parseGtfsTimeToMinutes = (value) => {
  const parts = String(value || '').trim().split(':')

  if (parts.length < 2) {
    return Number.NaN
  }

  const hours = Number.parseInt(parts[0], 10)
  const minutes = Number.parseInt(parts[1], 10)

  if (!Number.isFinite(hours) || !Number.isFinite(minutes)) {
    return Number.NaN
  }

  return (hours * 60) + minutes
}

const parseBooleanParam = (value, defaultValue = false) => {
  if (value === null || value === undefined || value === '') {
    return defaultValue
  }

  const normalized = String(value).trim().toLowerCase()

  if (['1', 'true', 'yes', 'on'].includes(normalized)) {
    return true
  }

  if (['0', 'false', 'no', 'off'].includes(normalized)) {
    return false
  }

  return defaultValue
}

const getReferenceDateForWeekday = (weekdayIndex, minDateNumber = null, maxDateNumber = null) => {
  const normalizedWeekday = Math.max(0, Math.min(6, Number(weekdayIndex) || 0))

  const rangeStart = fromGtfsDateNumber(minDateNumber)
  const rangeEnd = fromGtfsDateNumber(maxDateNumber)

  if (rangeStart && rangeEnd) {
    const forward = new Date(rangeStart)
    const forwardDelta = (normalizedWeekday - forward.getUTCDay() + 7) % 7
    forward.setUTCDate(forward.getUTCDate() + forwardDelta)

    if (toGtfsDateNumber(forward) <= maxDateNumber) {
      return forward
    }

    const backward = new Date(rangeEnd)
    const backwardDelta = (backward.getUTCDay() - normalizedWeekday + 7) % 7
    backward.setUTCDate(backward.getUTCDate() - backwardDelta)

    if (toGtfsDateNumber(backward) >= minDateNumber) {
      return backward
    }
  }

  const reference = new Date()
  const currentWeekday = reference.getUTCDay()
  const delta = (normalizedWeekday - currentWeekday + 7) % 7
  reference.setUTCDate(reference.getUTCDate() + delta)
  return reference
}

const isBusRouteType = (routeType) => {
  const numericType = parseGtfsNumber(routeType, NaN)

  if (Number.isNaN(numericType)) {
    return true
  }

  if (BUS_ROUTE_TYPES.has(numericType)) {
    return true
  }

  return numericType >= 700 && numericType < 800
}

const isRailRouteType = (routeType) => {
  const numericType = parseGtfsNumber(routeType, NaN)
  if (Number.isNaN(numericType)) {
    return false
  }

  if (RAIL_ROUTE_TYPES.has(numericType)) {
    return true
  }

  return numericType >= 100 && numericType < 200
}

let gtfsStopMetricsPromise = null
let gtfsStopMetricsCache = null  // Cache for loaded metrics

const ensureDbIndexes = async () => {
  if (!USE_DB) return
  try {
    console.log('[DB] Creating indexes...')
    const indexes = [
      'CREATE INDEX IF NOT EXISTS idx_stops_coords ON stops (stop_lat, stop_lon)',
      'CREATE INDEX IF NOT EXISTS idx_stops_id ON stops (stop_id)',
      'CREATE INDEX IF NOT EXISTS idx_routes_id ON routes (route_id)',
      'CREATE INDEX IF NOT EXISTS idx_routes_type ON routes (route_type)',
      'CREATE INDEX IF NOT EXISTS idx_trips_route ON trips (route_id)',
      'CREATE INDEX IF NOT EXISTS idx_trips_service ON trips (service_id)',
      'CREATE INDEX IF NOT EXISTS idx_stop_times_trip ON stop_times (trip_id)',
      'CREATE INDEX IF NOT EXISTS idx_stop_times_stop ON stop_times (stop_id)',
      'CREATE INDEX IF NOT EXISTS idx_stop_times_stop_trip ON stop_times (stop_id, trip_id)',
      'CREATE INDEX IF NOT EXISTS idx_stop_times_trip_stop ON stop_times (trip_id, stop_id)',
      'CREATE INDEX IF NOT EXISTS idx_trips_service_route ON trips (service_id, route_id)',
      'CREATE INDEX IF NOT EXISTS idx_calendar_service ON calendar (service_id)',
      'CREATE INDEX IF NOT EXISTS idx_calendar_range ON calendar (start_date, end_date)',
      'CREATE INDEX IF NOT EXISTS idx_calendar_dates_service ON calendar_dates (service_id)',
      'CREATE INDEX IF NOT EXISTS idx_calendar_dates_date_service_type ON calendar_dates (date, service_id, exception_type)',
      'CREATE INDEX IF NOT EXISTS idx_population_grid_coords ON population_grid (lat, lng)',
    ]
    for (const sql of indexes) {
      await dbQuery(sql)
    }
    console.log('[DB] Indexes created/verified')
  } catch (err) {
    console.warn('[DB] Could not create indexes (they may already exist):', err.message)
  }
}

// EPSG:3035 (ETRS89-LAEA) to WGS84 conversion
const laea2wgs84 = (x, y) => {
  const [lng, lat] = proj4('EPSG:3035', 'WGS84', [Number(x), Number(y)])
  return { lat: Number(lat.toFixed(6)), lng: Number(lng.toFixed(6)) }
}

// Initialize population table and import data
const initializePopulationData = async () => {
  if (!USE_DB) {
    console.log('[Population] DB not configured, skipping population data initialization')
    return
  }
  
  try {
    console.log('[Population] Checking population_grid table...')
    
    // Create table if it doesn't exist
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
    `)
    
    // Check if table is populated
    const checkRows = await dbQuery('SELECT COUNT(*) as cnt FROM population_grid')
    const rowCount = checkRows[0]?.cnt || 0
    
    if (rowCount > 0) {
      console.log(`[Population] Table already populated with ${rowCount} rows`)
      return
    }
    
    console.log('[Population] Table is empty, preparing to import CSV data...')
    
    // Load 1km population CSV
    const populationCsvPath = 'c:\\Dokumente\\DHBW\\Semester_6\\Data_Science\\Datensatz Bevölkerung\\Zensus2022_Bevoelkerungszahl\\Zensus2022_Bevoelkerungszahl_1km-Gitter.csv'
    
    if (!fs.existsSync(populationCsvPath)) {
      console.warn(`[Population] CSV file not found at ${populationCsvPath}`)
      return
    }
    
    const startTime = performance.now()
    let importedCount = 0
    let headerParsed = false
    let gridIdIdx = -1, xIdx = -1, yIdx = -1, populationIdx = -1
    
    const readPopulation = readline.createInterface({
      input: fs.createReadStream(populationCsvPath, { encoding: 'utf-8' }),
      crlfDelay: Infinity,
    })
    
    for await (const line of readPopulation) {
      if (!line.trim()) continue
      
      // Parse semicolon-separated values
      const fields = line.split(';')
      
      if (!headerParsed) {
        gridIdIdx = fields.indexOf('GITTER_ID_1km')
        xIdx = fields.indexOf('x_mp_1km')
        yIdx = fields.indexOf('y_mp_1km')
        populationIdx = fields.indexOf('Einwohner')
        headerParsed = true
        console.log(`[Population] CSV headers parsed: gridId=${gridIdIdx}, x=${xIdx}, y=${yIdx}, pop=${populationIdx}`)
        continue
      }
      
      const gridId = fields[gridIdIdx]?.trim()
      const x = parseInt(fields[xIdx], 10)
      const y = parseInt(fields[yIdx], 10)
      const population = parseInt(fields[populationIdx], 10)
      
      if (!gridId || !Number.isFinite(x) || !Number.isFinite(y) || !Number.isFinite(population)) {
        continue
      }
      
      // Convert EPSG:3035 to WGS84
      const { lat, lng } = laea2wgs84(x, y)
      
      // Insert or update
      try {
        await dbQuery(`
          INSERT INTO population_grid (grid_id, x_epsg3035, y_epsg3035, lat, lng, population_count)
          VALUES ($1, $2, $3, $4, $5, $6)
          ON CONFLICT (grid_id) DO UPDATE SET population_count = $6
        `, [gridId, x, y, lat, lng, population])
        
        importedCount++
        
        if (importedCount % 10000 === 0) {
          console.log(`[Population] Imported ${importedCount} records...`)
        }
      } catch (err) {
        console.warn(`[Population] Failed to import row for grid ${gridId}:`, err.message)
      }
    }
    
    const duration = performance.now() - startTime
    console.log(`[Population] Import complete: ${importedCount} rows imported in ${duration.toFixed(0)}ms`)
  } catch (err) {
    console.error('[Population] Failed to initialize population data:', err)
  }
}

const loadGtfsStopMetrics = async () => {
  if (gtfsStopMetricsPromise) {
    return gtfsStopMetricsPromise
  }

  gtfsStopMetricsPromise = (async () => {
    // If DB is available, load metrics from DB
    if (USE_DB) {
      try {
        console.log('[DB] Loading stop metrics from DB')
        const startTime = performance.now()

        // Load stop metadata
        const stopRows = await dbQuery(`
          SELECT stop_id, stop_name, location_type, parent_station
          FROM stops
        `)
        const stopMetaById = new Map()
        for (const row of stopRows) {
          stopMetaById.set(String(row.stop_id), {
            id: String(row.stop_id),
            name: String(row.stop_name || '').trim(),
            parentStationId: String(row.parent_station || '').trim(),
            locationType: parseGtfsNumber(row.location_type, 0),
          })
        }

        // Load route metadata
        const routeRows = await dbQuery(`
          SELECT route_id, route_type, route_short_name, route_long_name, route_color
          FROM routes
        `)
        const routeMetaById = new Map()
        for (const row of routeRows) {
          const routeType = parseGtfsNumber(row.route_type, 3)
          routeMetaById.set(String(row.route_id), {
            id: String(row.route_id),
            routeType,
            shortName: String(row.route_short_name || '').trim(),
            longName: String(row.route_long_name || '').trim(),
            color: getDeterministicRouteColor(String(row.route_id), row.route_color || ''),
            displayName: '',
          })
        }
        // Set displayNames
        for (const meta of routeMetaById.values()) {
          meta.displayName = toRouteDisplayName(meta)
        }

        // Load service factors from calendar and calendar_dates
        const serviceFactorById = new Map()
        const weekdayKeys = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday']
        const today = new Date()
        const todayNumber = toGtfsDateNumber(today)
        const windowDays = 28
        const windowEnd = new Date(today)
        windowEnd.setUTCDate(windowEnd.getUTCDate() + (windowDays - 1))
        const windowEndNumber = toGtfsDateNumber(windowEnd)

        // Load calendar.txt data
        try {
          const calendarRows = await dbQuery(`
            SELECT service_id, start_date, end_date, monday, tuesday, wednesday, thursday, friday, saturday, sunday
            FROM calendar
          `)
          for (const row of calendarRows) {
            const serviceId = String(row.service_id)
            const startDate = parseGtfsNumber(row.start_date, 0)
            const endDate = parseGtfsNumber(row.end_date, 99991231)
            const isCurrentService = todayNumber >= startDate && todayNumber <= endDate

            const activeWeekdays = weekdayKeys.reduce((sum, key) => {
              return sum + (parseGtfsNumber(row[key], 0) ? 1 : 0)
            }, 0)

            const baseRatio = isCurrentService ? activeWeekdays / 7 : 0
            serviceFactorById.set(serviceId, baseRatio)
          }
        } catch (err) {
          console.warn('[DB] Could not load calendar data:', err.message)
        }

        // Load calendar_dates.txt exceptions
        try {
          const exceptionRows = await dbQuery(`
            SELECT service_id, date, exception_type
            FROM calendar_dates
            WHERE date >= $1 AND date <= $2
          `, [todayNumber.toString(), windowEndNumber.toString()])
          for (const row of exceptionRows) {
            const serviceId = String(row.service_id)
            const exceptionDate = parseGtfsNumber(row.date, 0)
            const exceptionType = parseGtfsNumber(row.exception_type, 0)
            const base = serviceFactorById.get(serviceId) || 0
            const delta = exceptionType === 1 ? (1 / windowDays) : exceptionType === 2 ? (-1 / windowDays) : 0
            serviceFactorById.set(serviceId, Math.max(0, Math.min(1, base + delta)))
          }
        } catch (err) {
          console.warn('[DB] Could not load calendar_dates data:', err.message)
        }

        // Load trip metadata
        const tripMetaById = new Map()
        const tripRows = await dbQuery(`
          SELECT trip_id, route_id, service_id
          FROM trips
        `)
        for (const row of tripRows) {
          const tripId = String(row.trip_id)
          const routeId = String(row.route_id)
          const serviceId = String(row.service_id)
          const routeMeta = routeMetaById.get(routeId) || { routeType: 3 }
          const serviceFactor = serviceFactorById.has(serviceId) ? serviceFactorById.get(serviceId) : 1

          tripMetaById.set(tripId, {
            routeType: routeMeta.routeType,
            routeId,
            serviceFactor,
          })
        }

        // Load stop metrics directly aggregated by database - much more memory efficient
        console.log('[DB] Building stop metrics with DB aggregation...')
        const stopMetricsById = new Map()
        
        // First, get all distinct (stop_id, route_id, route_type) combinations
        const stopRouteTypesRows = await dbQuery(`
          SELECT DISTINCT st.stop_id, t.route_id, r.route_type, t.service_id
          FROM stop_times st
          JOIN trips t ON st.trip_id = t.trip_id
          JOIN routes r ON t.route_id = r.route_id
          ORDER BY st.stop_id
        `)
        
        // Build metrics by grouping and summing service factors
        for (const row of stopRouteTypesRows) {
          const stopId = String(row.stop_id)
          const routeId = String(row.route_id)
          const routeType = parseGtfsNumber(row.route_type, 3)
          const serviceId = String(row.service_id)
          const serviceFactor = serviceFactorById.has(serviceId) ? serviceFactorById.get(serviceId) : 1

          if (!stopMetricsById.has(stopId)) {
            stopMetricsById.set(stopId, { 
              busTripsPerDay: 0, 
              railTripsPerDay: 0,
              busRouteIds: new Set(),
              railRouteIds: new Set(),
            })
          }

          const metrics = stopMetricsById.get(stopId)
          
          if (isBusRouteType(routeType)) {
            metrics.busTripsPerDay += serviceFactor
            metrics.busRouteIds.add(routeId)
          }
          if (isRailRouteType(routeType)) {
            metrics.railTripsPerDay += serviceFactor
            metrics.railRouteIds.add(routeId)
          }
        }

        const duration = performance.now() - startTime
        console.log(`[DB] Stop metrics loaded from DB in ${duration.toFixed(0)}ms: ${stopMetaById.size} stops, ${routeMetaById.size} routes, ${stopMetricsById.size} metrics`)

        return {
          stopMetaById,
          stopMetricsById,
          routeMetaById,
        }
      } catch (err) {
        console.error('[DB] Failed to load stop metrics from DB, falling back to CSV parsing', err)
      }
    }

    // Fallback to CSV parsing if DB is not available
    const stopsPath = path.join(GTFS_DATASET_DIR, 'stops.txt')
    const routesPath = path.join(GTFS_DATASET_DIR, 'routes.txt')
    const tripsPath = path.join(GTFS_DATASET_DIR, 'trips.txt')
    const calendarPath = path.join(GTFS_DATASET_DIR, 'calendar.txt')
    const calendarDatesPath = path.join(GTFS_DATASET_DIR, 'calendar_dates.txt')
    const stopTimesPath = path.join(GTFS_DATASET_DIR, 'stop_times.txt')

    if (!fs.existsSync(stopTimesPath) || !fs.existsSync(tripsPath) || !fs.existsSync(routesPath)) {
      return {
        stopMetaById: new Map(),
        stopMetricsById: new Map(),
        routeMetaById: new Map(),
      }
    }

    const stopMetaById = new Map()
    if (fs.existsSync(stopsPath)) {
      let stopIdIndex = -1
      let stopNameIndex = -1
      let parentStationIndex = -1
      let locationTypeIndex = -1
      let headerParsed = false

      const readStops = readline.createInterface({
        input: fs.createReadStream(stopsPath, { encoding: 'utf-8' }),
        crlfDelay: Infinity,
      })

      for await (const line of readStops) {
        if (!line) {
          continue
        }

        if (!headerParsed) {
          const headers = parseCsvLine(line)
          stopIdIndex = headers.indexOf('stop_id')
          stopNameIndex = headers.indexOf('stop_name')
          parentStationIndex = headers.indexOf('parent_station')
          locationTypeIndex = headers.indexOf('location_type')
          headerParsed = true
          continue
        }

        const fields = parseCsvLine(line)
        const stopId = stopIdIndex >= 0 ? String(fields[stopIdIndex] || '').trim() : ''

        if (!stopId) {
          continue
        }

        stopMetaById.set(stopId, {
          id: stopId,
          name: stopNameIndex >= 0 ? String(fields[stopNameIndex] || '').trim() : '',
          parentStationId: parentStationIndex >= 0 ? String(fields[parentStationIndex] || '').trim() : '',
          locationType: locationTypeIndex >= 0 ? parseGtfsNumber(fields[locationTypeIndex], 0) : 0,
        })
      }
    }

    const routeMetaById = new Map()
    {
      let routeIdIndex = -1
      let routeTypeIndex = -1
      let routeShortNameIndex = -1
      let routeLongNameIndex = -1
      let routeColorIndex = -1
      let headerParsed = false

      const readRoutes = readline.createInterface({
        input: fs.createReadStream(routesPath, { encoding: 'utf-8' }),
        crlfDelay: Infinity,
      })

      for await (const line of readRoutes) {
        if (!line) {
          continue
        }

        if (!headerParsed) {
          const headers = parseCsvLine(line)
          routeIdIndex = headers.indexOf('route_id')
          routeTypeIndex = headers.indexOf('route_type')
          routeShortNameIndex = headers.indexOf('route_short_name')
          routeLongNameIndex = headers.indexOf('route_long_name')
          routeColorIndex = headers.indexOf('route_color')
          headerParsed = true
          continue
        }

        const fields = parseCsvLine(line)
        const routeId = routeIdIndex >= 0 ? String(fields[routeIdIndex] || '').trim() : ''
        if (!routeId) {
          continue
        }

        const routeType = routeTypeIndex >= 0 ? parseGtfsNumber(fields[routeTypeIndex], 3) : 3
        const routeMeta = {
          id: routeId,
          routeType,
          shortName: routeShortNameIndex >= 0 ? String(fields[routeShortNameIndex] || '').trim() : '',
          longName: routeLongNameIndex >= 0 ? String(fields[routeLongNameIndex] || '').trim() : '',
          color: getDeterministicRouteColor(routeId, routeColorIndex >= 0 ? fields[routeColorIndex] : ''),
        }

        routeMetaById.set(routeId, {
          ...routeMeta,
          displayName: toRouteDisplayName(routeMeta),
        })
      }
    }

    const serviceFactorById = new Map()
    const weekdayKeys = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday']
    const today = new Date()
    const todayNumber = toGtfsDateNumber(today)
    const windowDays = 28
    const windowEnd = new Date(today)
    windowEnd.setUTCDate(windowEnd.getUTCDate() + (windowDays - 1))
    const windowEndNumber = toGtfsDateNumber(windowEnd)

    if (fs.existsSync(calendarPath)) {
      let headerParsed = false
      let serviceIdIndex = -1
      let startDateIndex = -1
      let endDateIndex = -1
      const weekdayIndexes = {}

      const readCalendar = readline.createInterface({
        input: fs.createReadStream(calendarPath, { encoding: 'utf-8' }),
        crlfDelay: Infinity,
      })

      for await (const line of readCalendar) {
        if (!line) {
          continue
        }

        if (!headerParsed) {
          const headers = parseCsvLine(line)
          serviceIdIndex = headers.indexOf('service_id')
          startDateIndex = headers.indexOf('start_date')
          endDateIndex = headers.indexOf('end_date')
          weekdayKeys.forEach((key) => {
            weekdayIndexes[key] = headers.indexOf(key)
          })
          headerParsed = true
          continue
        }

        const fields = parseCsvLine(line)
        const serviceId = serviceIdIndex >= 0 ? String(fields[serviceIdIndex] || '').trim() : ''
        if (!serviceId) {
          continue
        }

        const startDate = startDateIndex >= 0 ? parseGtfsNumber(fields[startDateIndex], 0) : 0
        const endDate = endDateIndex >= 0 ? parseGtfsNumber(fields[endDateIndex], 99991231)
          : 99991231
        const isCurrentService = todayNumber >= startDate && todayNumber <= endDate

        const activeWeekdays = weekdayKeys.reduce((sum, key) => {
          const index = weekdayIndexes[key]
          if (index < 0) {
            return sum
          }
          return sum + (parseGtfsNumber(fields[index], 0) ? 1 : 0)
        }, 0)

        const baseRatio = isCurrentService ? activeWeekdays / 7 : 0
        serviceFactorById.set(serviceId, baseRatio)
      }
    }

    if (fs.existsSync(calendarDatesPath)) {
      let headerParsed = false
      let serviceIdIndex = -1
      let dateIndex = -1
      let exceptionTypeIndex = -1

      const readCalendarDates = readline.createInterface({
        input: fs.createReadStream(calendarDatesPath, { encoding: 'utf-8' }),
        crlfDelay: Infinity,
      })

      for await (const line of readCalendarDates) {
        if (!line) {
          continue
        }

        if (!headerParsed) {
          const headers = parseCsvLine(line)
          serviceIdIndex = headers.indexOf('service_id')
          dateIndex = headers.indexOf('date')
          exceptionTypeIndex = headers.indexOf('exception_type')
          headerParsed = true
          continue
        }

        const fields = parseCsvLine(line)
        const serviceId = serviceIdIndex >= 0 ? String(fields[serviceIdIndex] || '').trim() : ''
        if (!serviceId) {
          continue
        }

        const exceptionDate = dateIndex >= 0 ? parseGtfsNumber(fields[dateIndex], 0) : 0
        if (exceptionDate < todayNumber || exceptionDate > windowEndNumber) {
          continue
        }

        const exceptionType = exceptionTypeIndex >= 0 ? parseGtfsNumber(fields[exceptionTypeIndex], 0) : 0
        const base = serviceFactorById.get(serviceId) || 0
        const delta = exceptionType === 1 ? (1 / windowDays) : exceptionType === 2 ? (-1 / windowDays) : 0
        serviceFactorById.set(serviceId, Math.max(0, Math.min(1, base + delta)))
      }
    }

    const tripMetaById = new Map()
    {
      let headerParsed = false
      let tripIdIndex = -1
      let routeIdIndex = -1
      let serviceIdIndex = -1

      const readTrips = readline.createInterface({
        input: fs.createReadStream(tripsPath, { encoding: 'utf-8' }),
        crlfDelay: Infinity,
      })

      for await (const line of readTrips) {
        if (!line) {
          continue
        }

        if (!headerParsed) {
          const headers = parseCsvLine(line)
          tripIdIndex = headers.indexOf('trip_id')
          routeIdIndex = headers.indexOf('route_id')
          serviceIdIndex = headers.indexOf('service_id')
          headerParsed = true
          continue
        }

        const fields = parseCsvLine(line)
        const tripId = tripIdIndex >= 0 ? String(fields[tripIdIndex] || '').trim() : ''
        if (!tripId) {
          continue
        }

        const routeId = routeIdIndex >= 0 ? String(fields[routeIdIndex] || '').trim() : ''
        const serviceId = serviceIdIndex >= 0 ? String(fields[serviceIdIndex] || '').trim() : ''
        const routeMeta = routeMetaById.get(routeId) || { routeType: 3 }
        const serviceFactor = serviceFactorById.has(serviceId) ? serviceFactorById.get(serviceId) : 1

        tripMetaById.set(tripId, {
          routeType: routeMeta.routeType,
          routeId,
          serviceFactor,
        })
      }
    }

    const stopMetricsById = new Map()
    {
      let headerParsed = false
      let tripIdIndex = -1
      let stopIdIndex = -1

      const readStopTimes = readline.createInterface({
        input: fs.createReadStream(stopTimesPath, { encoding: 'utf-8' }),
        crlfDelay: Infinity,
      })

      for await (const line of readStopTimes) {
        if (!line) {
          continue
        }

        if (!headerParsed) {
          const headers = parseCsvLine(line)
          tripIdIndex = headers.indexOf('trip_id')
          stopIdIndex = headers.indexOf('stop_id')
          headerParsed = true
          continue
        }

        const fields = parseCsvLine(line)
        const tripId = tripIdIndex >= 0 ? String(fields[tripIdIndex] || '').trim() : ''
        const stopId = stopIdIndex >= 0 ? String(fields[stopIdIndex] || '').trim() : ''

        if (!tripId || !stopId) {
          continue
        }

        const tripMeta = tripMetaById.get(tripId)
        if (!tripMeta) {
          continue
        }

        if (!stopMetricsById.has(stopId)) {
          stopMetricsById.set(stopId, {
            busTripsPerDay: 0,
            railTripsPerDay: 0,
            busRouteIds: new Set(),
            railRouteIds: new Set(),
          })
        }

        const metrics = stopMetricsById.get(stopId)
        const weight = Math.max(0, tripMeta.serviceFactor)

        if (isRailRouteType(tripMeta.routeType)) {
          metrics.railTripsPerDay += weight
          if (tripMeta.routeId) {
            metrics.railRouteIds.add(tripMeta.routeId)
          }
        }

        if (isBusRouteType(tripMeta.routeType)) {
          metrics.busTripsPerDay += weight
          if (tripMeta.routeId) {
            metrics.busRouteIds.add(tripMeta.routeId)
          }
        }
      }
    }

    console.log(`[GTFS] Loaded stop metrics for ${stopMetricsById.size} stops`)

    return {
      stopMetaById,
      stopMetricsById,
      routeMetaById,
    }
  })()

  return gtfsStopMetricsPromise
}

const getDeterministicRouteColor = (routeId, routeColor = '') => {
  const normalizedColor = String(routeColor || '').trim()
  if (/^[0-9a-fA-F]{6}$/.test(normalizedColor)) {
    return `#${normalizedColor}`
  }

  const key = String(routeId || 'route')
  let hash = 0

  for (let index = 0; index < key.length; index += 1) {
    hash = ((hash << 5) - hash) + key.charCodeAt(index)
    hash |= 0
  }

  const hue = Math.abs(hash) % 360
  return `hsl(${hue} 84% 52%)`
}

const sampleRouteStops = (stops) => {
  if (stops.length <= MAX_ROUTE_SHAPE_POINTS) {
    return stops
  }

  const stride = Math.ceil(stops.length / MAX_ROUTE_SHAPE_POINTS)
  const sampled = []

  for (let index = 0; index < stops.length; index += stride) {
    sampled.push(stops[index])
  }

  const last = stops[stops.length - 1]
  if (sampled[sampled.length - 1] !== last) {
    sampled.push(last)
  }

  return sampled
}

const removeConsecutiveDuplicateCoords = (points) => {
  const deduped = []

  points.forEach((point) => {
    const previous = deduped[deduped.length - 1]
    if (!previous || previous.lat !== point.lat || previous.lng !== point.lng) {
      deduped.push(point)
    }
  })

  return deduped
}

const toDisplayRouteName = (route) => {
  const shortName = String(route.shortName || '').trim()
  const longName = String(route.longName || '').trim()

  if (shortName && longName) {
    return `${shortName} - ${longName}`
  }

  if (shortName) {
    return shortName
  }

  if (longName) {
    return longName
  }

  return route.id
}

let gtfsStopCoordsPromise = null

const loadGtfsStopCoords = async () => {
  if (gtfsStopCoordsPromise) {
    return gtfsStopCoordsPromise
  }

  gtfsStopCoordsPromise = (async () => {
    const stopCoordsById = new Map()

    if (USE_DB) {
      try {
        const rows = await dbQuery('SELECT stop_id as stop_id, stop_lat as lat, stop_lon as lng FROM stops')
        rows.forEach((r) => {
          if (r.stop_id && Number.isFinite(Number(r.lat)) && Number.isFinite(Number(r.lng))) {
            stopCoordsById.set(String(r.stop_id), { lat: Number(r.lat), lng: Number(r.lng) })
          }
        })
        return stopCoordsById
      } catch (err) {
        console.error('[DB] loadGtfsStopCoords failed, falling back to CSV parsing', err)
      }
    }

    const stopsPath = path.join(GTFS_DATASET_DIR, 'stops.txt')
    if (!fs.existsSync(stopsPath)) {
      return stopCoordsById
    }

    let headerParsed = false
    let stopIdIndex = -1
    let stopLatIndex = -1
    let stopLonIndex = -1

    const readStops = readline.createInterface({
      input: fs.createReadStream(stopsPath, { encoding: 'utf-8' }),
      crlfDelay: Infinity,
    })

    for await (const line of readStops) {
      if (!line) {
        continue
      }

      if (!headerParsed) {
        const headers = parseCsvLine(line)
        stopIdIndex = headers.indexOf('stop_id')
        stopLatIndex = headers.indexOf('stop_lat')
        stopLonIndex = headers.indexOf('stop_lon')
        headerParsed = true
        continue
      }

      const fields = parseCsvLine(line)
      const stopId = stopIdIndex >= 0 ? String(fields[stopIdIndex] || '').trim() : ''
      const lat = parseGtfsNumber(fields[stopLatIndex], NaN)
      const lng = parseGtfsNumber(fields[stopLonIndex], NaN)

      if (!stopId || !Number.isFinite(lat) || !Number.isFinite(lng)) {
        continue
      }

      stopCoordsById.set(stopId, { lat, lng })
    }

    return stopCoordsById
  })()

  return gtfsStopCoordsPromise
}

let gtfsRouteSearchIndexPromise = null
const routeGeometryCache = new Map()

const loadGtfsRouteSearchIndex = async () => {
  if (gtfsRouteSearchIndexPromise) {
    return gtfsRouteSearchIndexPromise
  }

  gtfsRouteSearchIndexPromise = (async () => {
    const startTime = performance.now()
    // If DB is available, build index from DB tables instead of CSV files
    if (USE_DB) {
      try {
        console.log('[DB] Loading route search index from DB')
        const routesById = new Map()
        const busTypes = Array.from(BUS_ROUTE_TYPES).join(',')
        const railTypes = Array.from(RAIL_ROUTE_TYPES).join(',')
        const allTypes = Array.from(new Set([...BUS_ROUTE_TYPES, ...RAIL_ROUTE_TYPES])).join(',')
        const rows = await dbQuery(`
          SELECT
            r.route_id,
            r.route_type,
            r.route_short_name,
            r.route_long_name,
            r.route_color,
            COUNT(DISTINCT st.stop_id) AS stop_count
          FROM routes r
          JOIN trips t ON t.route_id = r.route_id
          JOIN stop_times st ON st.trip_id = t.trip_id
          WHERE r.route_type IN (${allTypes})
          GROUP BY r.route_id, r.route_type, r.route_short_name, r.route_long_name, r.route_color
          ORDER BY COALESCE(NULLIF(r.route_short_name, ''), r.route_long_name, r.route_id)
        `)

        console.log(`[DB] Route search source rows: ${rows.length}`)

        const routes = []

        for (const row of rows) {
          const routeId = String(row.route_id)
          const routeType = parseInt(row.route_type, 10) || 3

          if (!isBusRouteType(routeType) && !isRailRouteType(routeType)) {
            continue
          }

          const route = {
            id: routeId,
            shortName: String(row.route_short_name || '').trim(),
            longName: String(row.route_long_name || '').trim(),
            color: getDeterministicRouteColor(routeId, row.route_color || ''),
            routeType,
            stopPoints: [],
            stopCount: Number(row.stop_count || 0),
          }

          route.displayName = toDisplayRouteName(route)
          routes.push(route)
          routesById.set(routeId, route)
        }

        console.log(`[DB] Loaded ${routes.length} searchable bus/rail routes from DB in ${(performance.now() - startTime).toFixed(0)}ms`)
        return { routes, routesById }
      } catch (err) {
        console.error('[DB] Failed to build route search index from DB:', err)
      }
    }

    // Fallback: original CSV-based loader (unchanged)
    const stopsPath = path.join(GTFS_DATASET_DIR, 'stops.txt')
    const routesPath = path.join(GTFS_DATASET_DIR, 'routes.txt')
    const tripsPath = path.join(GTFS_DATASET_DIR, 'trips.txt')
    const stopTimesPath = path.join(GTFS_DATASET_DIR, 'stop_times.txt')

    if (!fs.existsSync(stopsPath) || !fs.existsSync(routesPath) || !fs.existsSync(tripsPath) || !fs.existsSync(stopTimesPath)) {
      return {
        routes: [],
        routesById: new Map(),
      }
    }

    // --- original CSV parsing logic follows (unchanged) ---
    const stopCoordsById = new Map()
    {
      let headerParsed = false
      let stopIdIndex = -1
      let stopLatIndex = -1
      let stopLonIndex = -1

      const readStops = readline.createInterface({
        input: fs.createReadStream(stopsPath, { encoding: 'utf-8' }),
        crlfDelay: Infinity,
      })

      for await (const line of readStops) {
        if (!line) {
          continue
        }

        if (!headerParsed) {
          const headers = parseCsvLine(line)
          stopIdIndex = headers.indexOf('stop_id')
          stopLatIndex = headers.indexOf('stop_lat')
          stopLonIndex = headers.indexOf('stop_lon')
          headerParsed = true
          continue
        }

        const fields = parseCsvLine(line)
        const stopId = stopIdIndex >= 0 ? String(fields[stopIdIndex] || '').trim() : ''
        if (!stopId) {
          continue
        }

        const lat = parseGtfsNumber(fields[stopLatIndex], NaN)
        const lng = parseGtfsNumber(fields[stopLonIndex], NaN)
        if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
          continue
        }

        stopCoordsById.set(stopId, { lat, lng })
      }
    }

    const routesById = new Map()
    {
      let headerParsed = false
      let routeIdIndex = -1
      let routeShortNameIndex = -1
      let routeLongNameIndex = -1
      let routeTypeIndex = -1
      let routeColorIndex = -1

      const readRoutes = readline.createInterface({
        input: fs.createReadStream(routesPath, { encoding: 'utf-8' }),
        crlfDelay: Infinity,
      })

      for await (const line of readRoutes) {
        if (!line) {
          continue
        }

        if (!headerParsed) {
          const headers = parseCsvLine(line)
          routeIdIndex = headers.indexOf('route_id')
          routeShortNameIndex = headers.indexOf('route_short_name')
          routeLongNameIndex = headers.indexOf('route_long_name')
          routeTypeIndex = headers.indexOf('route_type')
          routeColorIndex = headers.indexOf('route_color')
          headerParsed = true
          continue
        }

        const fields = parseCsvLine(line)
        const routeId = routeIdIndex >= 0 ? String(fields[routeIdIndex] || '').trim() : ''
        if (!routeId) {
          continue
        }

        const routeType = parseGtfsNumber(fields[routeTypeIndex], 3)

        if (!isBusRouteType(routeType) && !isRailRouteType(routeType)) {
          continue
        }

        const shortName = routeShortNameIndex >= 0 ? String(fields[routeShortNameIndex] || '').trim() : ''
        const longName = routeLongNameIndex >= 0 ? String(fields[routeLongNameIndex] || '').trim() : ''
        const color = getDeterministicRouteColor(routeId, routeColorIndex >= 0 ? fields[routeColorIndex] : '')

        routesById.set(routeId, {
          id: routeId,
          shortName,
          longName,
          color,
          routeType,
          stopPoints: [],
        })
      }
    }

    const tripRouteById = new Map()
    {
      let headerParsed = false
      let tripIdIndex = -1
      let routeIdIndex = -1

      const readTrips = readline.createInterface({
        input: fs.createReadStream(tripsPath, { encoding: 'utf-8' }),
        crlfDelay: Infinity,
      })

      for await (const line of readTrips) {
        if (!line) {
          continue
        }

        if (!headerParsed) {
          const headers = parseCsvLine(line)
          tripIdIndex = headers.indexOf('trip_id')
          routeIdIndex = headers.indexOf('route_id')
          headerParsed = true
          continue
        }

        const fields = parseCsvLine(line)
        const tripId = tripIdIndex >= 0 ? String(fields[tripIdIndex] || '').trim() : ''
        const routeId = routeIdIndex >= 0 ? String(fields[routeIdIndex] || '').trim() : ''

        if (!tripId || !routesById.has(routeId)) {
          continue
        }

        tripRouteById.set(tripId, routeId)
      }
    }

    const tripStopCounts = new Map()
    {
      let headerParsed = false
      let tripIdIndex = -1

      const readStopTimes = readline.createInterface({
        input: fs.createReadStream(stopTimesPath, { encoding: 'utf-8' }),
        crlfDelay: Infinity,
      })

      for await (const line of readStopTimes) {
        if (!line) {
          continue
        }

        if (!headerParsed) {
          const headers = parseCsvLine(line)
          tripIdIndex = headers.indexOf('trip_id')
          headerParsed = true
          continue
        }

        const fields = parseCsvLine(line)
        const tripId = tripIdIndex >= 0 ? String(fields[tripIdIndex] || '').trim() : ''
        const routeId = tripRouteById.get(tripId)

        if (!tripId || !routeId) {
          continue
        }

        tripStopCounts.set(tripId, (tripStopCounts.get(tripId) || 0) + 1)
      }
    }

    const representativeTripByRoute = new Map()
    tripStopCounts.forEach((count, tripId) => {
      const routeId = tripRouteById.get(tripId)
      if (!routeId) {
        return
      }

      const existing = representativeTripByRoute.get(routeId)
      if (!existing || count > existing.count) {
        representativeTripByRoute.set(routeId, { tripId, count })
      }
    })

    const representativeTripSet = new Set(Array.from(representativeTripByRoute.values()).map((entry) => entry.tripId))
    const stopEntriesByTrip = new Map()

    {
      let headerParsed = false
      let tripIdIndex = -1
      let stopIdIndex = -1
      let stopSequenceIndex = -1

      const readStopTimes = readline.createInterface({
        input: fs.createReadStream(stopTimesPath, { encoding: 'utf-8' }),
        crlfDelay: Infinity,
      })

      for await (const line of readStopTimes) {
        if (!line) {
          continue
        }

        if (!headerParsed) {
          const headers = parseCsvLine(line)
          tripIdIndex = headers.indexOf('trip_id')
          stopIdIndex = headers.indexOf('stop_id')
          stopSequenceIndex = headers.indexOf('stop_sequence')
          headerParsed = true
          continue
        }

        const fields = parseCsvLine(line)
        const tripId = tripIdIndex >= 0 ? String(fields[tripIdIndex] || '').trim() : ''

        if (!tripId || !representativeTripSet.has(tripId)) {
          continue
        }

        const stopId = stopIdIndex >= 0 ? String(fields[stopIdIndex] || '').trim() : ''
        const sequence = parseGtfsNumber(fields[stopSequenceIndex], 0)
        const stopPoint = stopCoordsById.get(stopId)

        if (!stopId || !stopPoint) {
          continue
        }

        if (!stopEntriesByTrip.has(tripId)) {
          stopEntriesByTrip.set(tripId, [])
        }

        stopEntriesByTrip.get(tripId).push({
          sequence,
          lat: stopPoint.lat,
          lng: stopPoint.lng,
        })
      }
    }

    const routes = []

    routesById.forEach((route, routeId) => {
      const representativeTrip = representativeTripByRoute.get(routeId)
      if (!representativeTrip) {
        return
      }

      const entries = stopEntriesByTrip.get(representativeTrip.tripId) || []
      entries.sort((a, b) => a.sequence - b.sequence)

      const stops = removeConsecutiveDuplicateCoords(entries.map((entry) => ({ lat: entry.lat, lng: entry.lng })))
      if (stops.length < 2) {
        return
      }

      route.stopPoints = sampleRouteStops(stops)
      route.displayName = toDisplayRouteName(route)
      routes.push(route)
    })

    routes.sort((a, b) => a.displayName.localeCompare(b.displayName))
    console.log(`[GTFS] Loaded ${routes.length} searchable bus/rail routes`)

    return {
      routes,
      routesById,
    }
  })()

  return gtfsRouteSearchIndexPromise
}

const distanceMeters = (pointA, pointB) => {
  const dLat = (pointA.lat - pointB.lat) * 111320
  const avgLatRad = ((pointA.lat + pointB.lat) / 2) * (Math.PI / 180)
  const metersPerLon = 111320 * Math.cos(avgLatRad)
  const dLng = (pointA.lng - pointB.lng) * metersPerLon
  return Math.sqrt((dLat * dLat) + (dLng * dLng))
}

const buildRailwayRouteQuery = ({ south, west, north, east }) => `
[out:json][timeout:25];
(
  way["railway"~"${RAILWAY_TYPES_PATTERN}"](${south},${west},${north},${east});
);
out geom;
`

const fetchOverpassRailwayPayload = async (query) => {
  // If the app is forced to use GTFS/DB only, return an empty payload so
  // callers will fall back to GTFS/DB-derived geometries or no-op.
  if (FORCE_GTFS_ONLY) {
    return { elements: [] }
  }

  let lastError = null

  for (const endpoint of OVERPASS_ENDPOINTS) {
    const abortController = new AbortController()
    const timeoutId = setTimeout(() => {
      abortController.abort()
    }, RAIL_OVERPASS_TIMEOUT_MS)

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
          'User-Agent': 'BusStopTracker/1.0',
        },
        body: `data=${encodeURIComponent(query)}`,
        signal: abortController.signal,
      })

      if (!response.ok) {
        throw new Error(`Overpass ${endpoint} failed: ${response.status}`)
      }

      return await response.json()
    } catch (error) {
      lastError = error
    } finally {
      clearTimeout(timeoutId)
    }
  }

  throw lastError || new Error('All Overpass railway endpoints failed.')
}

const toRailGraphNodeKey = (lat, lng) => `${lat.toFixed(6)}:${lng.toFixed(6)}`

const buildRailGraphFromWays = (elements = []) => {
  const nodesByKey = new Map()
  const adjacency = new Map()

  const ensureNode = (lat, lng) => {
    const key = toRailGraphNodeKey(lat, lng)
    if (!nodesByKey.has(key)) {
      nodesByKey.set(key, { lat, lng })
      adjacency.set(key, [])
    }
    return key
  }

  const linkNodes = (keyA, keyB) => {
    if (!keyA || !keyB || keyA === keyB) {
      return
    }

    const pointA = nodesByKey.get(keyA)
    const pointB = nodesByKey.get(keyB)

    if (!pointA || !pointB) {
      return
    }

    const weight = distanceMeters(pointA, pointB)
    adjacency.get(keyA).push({ key: keyB, weight })
    adjacency.get(keyB).push({ key: keyA, weight })
  }

  elements.forEach((element) => {
    if (element?.type !== 'way' || !Array.isArray(element.geometry) || element.geometry.length < 2) {
      return
    }

    let previousKey = ''
    element.geometry.forEach((coord) => {
      const lat = Number(coord?.lat)
      const lng = Number(coord?.lon)

      if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
        return
      }

      const currentKey = ensureNode(lat, lng)
      if (previousKey) {
        linkNodes(previousKey, currentKey)
      }

      previousKey = currentKey
    })
  })

  return {
    nodesByKey,
    adjacency,
  }
}

const findNearestRailGraphNode = (nodesByKey, point, maxDistanceMeters = RAIL_STOP_SNAP_MAX_DISTANCE_METERS) => {
  let nearestKey = ''
  let nearestDistance = Number.POSITIVE_INFINITY

  nodesByKey.forEach((candidate, key) => {
    const distance = distanceMeters(candidate, point)
    if (distance < nearestDistance) {
      nearestDistance = distance
      nearestKey = key
    }
  })

  if (!nearestKey || nearestDistance > maxDistanceMeters) {
    return ''
  }

  return nearestKey
}

const findShortestPathOnRailGraph = (adjacency, startKey, endKey) => {
  if (!adjacency.has(startKey) || !adjacency.has(endKey)) {
    return []
  }

  const distances = new Map()
  const previous = new Map()
  const queue = new Set()

  adjacency.forEach((_, key) => {
    distances.set(key, Number.POSITIVE_INFINITY)
    queue.add(key)
  })

  distances.set(startKey, 0)

  while (queue.size > 0) {
    let currentKey = ''
    let currentDistance = Number.POSITIVE_INFINITY

    queue.forEach((key) => {
      const distance = distances.get(key) || Number.POSITIVE_INFINITY
      if (distance < currentDistance) {
        currentDistance = distance
        currentKey = key
      }
    })

    if (!currentKey || currentDistance === Number.POSITIVE_INFINITY) {
      break
    }

    queue.delete(currentKey)

    if (currentKey === endKey) {
      break
    }

    const neighbors = adjacency.get(currentKey) || []
    neighbors.forEach((neighbor) => {
      if (!queue.has(neighbor.key)) {
        return
      }

      const altDistance = currentDistance + neighbor.weight
      if (altDistance < (distances.get(neighbor.key) || Number.POSITIVE_INFINITY)) {
        distances.set(neighbor.key, altDistance)
        previous.set(neighbor.key, currentKey)
      }
    })
  }

  if ((distances.get(endKey) || Number.POSITIVE_INFINITY) === Number.POSITIVE_INFINITY) {
    return []
  }

  const path = []
  let current = endKey

  while (current) {
    path.push(current)
    if (current === startKey) {
      break
    }
    current = previous.get(current)
  }

  if (path[path.length - 1] !== startKey) {
    return []
  }

  return path.reverse()
}

const buildRoutePolylineOnRail = async (stopPoints) => {
  const points = sampleRouteStops(removeConsecutiveDuplicateCoords(stopPoints))

  if (points.length < 2) {
    return {
      source: 'fallback-stop-line',
      points,
    }
  }

  const bounds = points.reduce((acc, point) => ({
    south: Math.min(acc.south, point.lat),
    west: Math.min(acc.west, point.lng),
    north: Math.max(acc.north, point.lat),
    east: Math.max(acc.east, point.lng),
  }), {
    south: Number.POSITIVE_INFINITY,
    west: Number.POSITIVE_INFINITY,
    north: Number.NEGATIVE_INFINITY,
    east: Number.NEGATIVE_INFINITY,
  })

  const paddedBounds = {
    south: bounds.south - RAIL_TRACKS_QUERY_PADDING_DEGREES,
    west: bounds.west - RAIL_TRACKS_QUERY_PADDING_DEGREES,
    north: bounds.north + RAIL_TRACKS_QUERY_PADDING_DEGREES,
    east: bounds.east + RAIL_TRACKS_QUERY_PADDING_DEGREES,
  }

  try {
    const overpassPayload = await fetchOverpassRailwayPayload(buildRailwayRouteQuery(paddedBounds))
    const { nodesByKey, adjacency } = buildRailGraphFromWays(overpassPayload?.elements || [])

    if (nodesByKey.size < 2) {
      throw new Error('No usable rail network in queried bounds')
    }

    const snappedNodeKeys = points
      .map((point) => findNearestRailGraphNode(nodesByKey, point))
      .filter(Boolean)

    if (snappedNodeKeys.length < 2) {
      throw new Error('Could not snap stops to rail network')
    }

    const railPolyline = []

    for (let index = 0; index < snappedNodeKeys.length - 1; index += 1) {
      const startKey = snappedNodeKeys[index]
      const endKey = snappedNodeKeys[index + 1]

      if (!startKey || !endKey) {
        continue
      }

      if (startKey === endKey) {
        const point = nodesByKey.get(startKey)
        if (point) {
          railPolyline.push(point)
        }
        continue
      }

      const segmentKeys = findShortestPathOnRailGraph(adjacency, startKey, endKey)

      if (segmentKeys.length < 2) {
        const startPoint = nodesByKey.get(startKey)
        const endPoint = nodesByKey.get(endKey)
        if (startPoint) {
          railPolyline.push(startPoint)
        }
        if (endPoint) {
          railPolyline.push(endPoint)
        }
        continue
      }

      segmentKeys.forEach((segmentKey) => {
        const point = nodesByKey.get(segmentKey)
        if (point) {
          railPolyline.push(point)
        }
      })
    }

    const dedupedPolyline = sampleRouteStops(removeConsecutiveDuplicateCoords(railPolyline))
    if (dedupedPolyline.length < 2) {
      throw new Error('Rail polyline generation returned less than two points')
    }

    return {
      source: 'overpass-rail-geometry',
      points: dedupedPolyline,
    }
  } catch {
    return {
      source: 'fallback-stop-line',
      points,
    }
  }
}

const buildRoutePolylineOnRoad = async (stopPoints) => {
  const points = sampleRouteStops(removeConsecutiveDuplicateCoords(stopPoints))
  console.log(`[Route] Building road route with ${points.length} stops`)

  if (points.length < 2) {
    console.log('[Route] Returning fallback - less than 2 points')
    return {
      source: 'fallback-stop-line',
      points,
    }
  }

  // Route between consecutive stops to get real street geometry
  const fullPolyline = []
  let segmentsRouted = 0
  let segmentsFailed = 0

  try {
    for (let i = 0; i < points.length - 1; i += 1) {
      const start = points[i]
      const end = points[i + 1]
      
      // Skip if start and end are the same
      if (start.lat === end.lat && start.lng === end.lng) {
        fullPolyline.push(start)
        continue
      }

      const coordinates = `${start.lng},${start.lat};${end.lng},${end.lat}`
      const url = `${OSRM_ROUTE_ENDPOINT}${coordinates}?overview=full&geometries=geojson`

      try {
        const controller = new AbortController()
        const timeoutId = setTimeout(() => controller.abort(), 2000)
        const response = await fetch(url, { signal: controller.signal })
        clearTimeout(timeoutId)

        if (!response.ok) {
          console.warn(`[Route] OSRM failed for segment ${i}: ${response.status}`)
          segmentsFailed++
          // Direct line fallback
          if (fullPolyline.length === 0 || 
              fullPolyline[fullPolyline.length - 1].lat !== start.lat ||
              fullPolyline[fullPolyline.length - 1].lng !== start.lng) {
            fullPolyline.push(start)
          }
          fullPolyline.push(end)
          continue
        }

        const payload = await response.json()
        const geometryCoords = payload?.routes?.[0]?.geometry?.coordinates

        if (Array.isArray(geometryCoords) && geometryCoords.length >= 2) {
          const segmentPoints = geometryCoords
            .filter((coord) => Array.isArray(coord) && coord.length >= 2)
            .map((coord) => ({ lat: Number(coord[1]), lng: Number(coord[0]) }))
            .filter((coord) => Number.isFinite(coord.lat) && Number.isFinite(coord.lng))

          // Add segment points, avoiding duplicates at boundaries
          for (let j = 0; j < segmentPoints.length; j += 1) {
            const point = segmentPoints[j]
            if (fullPolyline.length === 0 || 
                fullPolyline[fullPolyline.length - 1].lat !== point.lat ||
                fullPolyline[fullPolyline.length - 1].lng !== point.lng) {
              fullPolyline.push(point)
            }
          }
          segmentsRouted++
        } else {
          console.warn(`[Route] No geometry returned for segment ${i}`)
          segmentsFailed++
          // Direct line fallback
          if (fullPolyline.length === 0 || 
              fullPolyline[fullPolyline.length - 1].lat !== start.lat ||
              fullPolyline[fullPolyline.length - 1].lng !== start.lng) {
            fullPolyline.push(start)
          }
          fullPolyline.push(end)
        }
      } catch (segmentError) {
        console.warn(`[Route] Error routing segment ${i}:`, segmentError.message)
        segmentsFailed++
        // Direct line fallback
        if (fullPolyline.length === 0 || 
            fullPolyline[fullPolyline.length - 1].lat !== start.lat ||
            fullPolyline[fullPolyline.length - 1].lng !== start.lng) {
          fullPolyline.push(start)
        }
        fullPolyline.push(end)
      }
    }

    console.log(`[Route] Routing complete: ${segmentsRouted} successful, ${segmentsFailed} failed, ${fullPolyline.length} total points`)

    if (fullPolyline.length < 2) {
      console.log('[Route] Fallback: routing failed completely')
      return {
        source: 'fallback-stop-line',
        points,
      }
    }

    return {
      source: 'osrm-road-geometry',
      points: fullPolyline,
    }
  } catch (error) {
    console.error('[Route] Unexpected error in buildRoutePolylineOnRoad:', error)
    return {
      source: 'fallback-stop-line',
      points,
    }
  }
}

const searchRoutes = async (query, limit = ROUTE_SEARCH_DEFAULT_LIMIT) => {
  const { routes } = await loadGtfsRouteSearchIndex()
  const normalizedQuery = String(query || '').trim().toLowerCase()

  if (!normalizedQuery) {
    return []
  }

  const maxResults = Math.max(1, Math.min(100, Number(limit) || ROUTE_SEARCH_DEFAULT_LIMIT))

  const filtered = routes.filter((route) => {
    const shortName = String(route.shortName || '').toLowerCase()
    const longName = String(route.longName || '').toLowerCase()
    const displayName = String(route.displayName || '').toLowerCase()
    const routeId = String(route.id || '').toLowerCase()

    return shortName.includes(normalizedQuery)
      || longName.includes(normalizedQuery)
      || displayName.includes(normalizedQuery)
      || routeId.includes(normalizedQuery)
  })

  return filtered.slice(0, maxResults).map((route) => ({
    id: route.id,
    shortName: route.shortName,
    longName: route.longName,
    displayName: route.displayName,
    color: route.color,
    routeType: route.routeType,
    stopCount: Number(route.stopCount || route.stopPoints?.length || 0),
  }))
}

const getRouteGeometry = async (routeId, options = {}) => {
  const normalizedRouteId = String(routeId || '').trim()
  console.log(`[RouteGeometry] Getting geometry for route ${normalizedRouteId}`)
  
  if (!normalizedRouteId) {
    throw new Error('routeId is required')
  }

  const routeCacheKey = normalizedRouteId

  if (routeGeometryCache.has(routeCacheKey)) {
    console.log(`[RouteGeometry] Returning cached geometry for route ${normalizedRouteId}`)
    return routeGeometryCache.get(routeCacheKey)
  }

  console.log(`[RouteGeometry] Loading route metadata and stop points from DB...`)
  const metadataRows = await dbQuery(
    'SELECT route_id, route_type, route_short_name, route_long_name, route_color FROM routes WHERE route_id = $1 LIMIT 1',
    [normalizedRouteId]
  )

  const routeRow = metadataRows[0]
  if (!routeRow) {
    throw new Error(`Route ${normalizedRouteId} not found in database`)
  }

  const routeType = parseInt(routeRow.route_type, 10) || 3
  const route = {
    id: normalizedRouteId,
    shortName: String(routeRow.route_short_name || '').trim(),
    longName: String(routeRow.route_long_name || '').trim(),
    color: getDeterministicRouteColor(normalizedRouteId, routeRow.route_color || ''),
    routeType,
  }
  route.displayName = toDisplayRouteName(route)

  const representativeTripRows = await dbQuery(
    `SELECT t.trip_id, COUNT(*) AS stop_count
     FROM trips t
     JOIN stop_times st ON st.trip_id = t.trip_id
     WHERE t.route_id = $1
     GROUP BY t.trip_id
     ORDER BY stop_count DESC, t.trip_id ASC
     LIMIT 1`,
    [normalizedRouteId]
  )

  const representativeTripId = representativeTripRows[0]?.trip_id
  if (!representativeTripId) {
    throw new Error('Route not found or missing route geometry')
  }

  const stopRows = await dbQuery(
    `SELECT st.stop_sequence, st.stop_id, s.stop_lat, s.stop_lon
     FROM stop_times st
     JOIN stops s ON s.stop_id = st.stop_id
     WHERE st.trip_id = $1
     ORDER BY st.stop_sequence ASC`,
    [representativeTripId]
  )

  const targetStopPoints = removeConsecutiveDuplicateCoords(
    stopRows
      .map((row) => ({ lat: Number(row.stop_lat), lng: Number(row.stop_lon) }))
      .filter((point) => Number.isFinite(point.lat) && Number.isFinite(point.lng))
  )
  console.log(`[RouteGeometry] Route has ${targetStopPoints.length} stops`)

  if (targetStopPoints.length < 2) {
    throw new Error('Route not found or missing route geometry')
  }

  const isRailRoute = isRailRouteType(routeType)
  console.log(`[RouteGeometry] Route type: ${isRailRoute ? 'RAIL' : 'BUS'}`)

  const geometryStartTime = performance.now()
  const geometry = isRailRoute
    ? await buildRoutePolylineOnRail(targetStopPoints)
    : await buildRoutePolylineOnRoad(targetStopPoints)
  console.log(`[RouteGeometry] Geometry built in ${(performance.now() - geometryStartTime).toFixed(0)}ms, source: ${geometry.source}, points: ${geometry.points?.length || 0}`)

  const payload = {
    routeId: route.id || normalizedRouteId,
    displayName: route.displayName || normalizedRouteId,
    color: route.color || getDeterministicRouteColor(normalizedRouteId),
    source: geometry.source,
    points: geometry.points,
  }

  routeGeometryCache.set(routeCacheKey, payload)
  console.log(`[RouteGeometry] Geometry cached for future requests`)
  return payload
}

let stopPointIndexMeta = {
  sourceSize: -1,
}

let stopPointIndex = {
  points: [],
  buckets: new Map(),
}

let stopPointIndexPromise = null

const resetStopPointIndex = () => {
  stopPointIndexMeta = { sourceSize: -1 }
  stopPointIndex = {
    points: [],
    buckets: new Map(),
  }
  stopPointIndexPromise = null
}

const ensureStopPointIndex = async () => {
  // DISABLED: Index building causes OOM with 434k+ stops
  // API now loads metrics on-demand per bounds query instead
  return {
    points: [],
    buckets: new Map(),
  }
}

const buildStopPointIndex = async () => {
  const sourceStops = await getLocalStops()
  const { stopMetaById, stopMetricsById, routeMetaById } = await loadGtfsStopMetrics()

  const parentStationMemberCounts = new Map()

  sourceStops.forEach((stop, index) => {
    const normalizedId = String(stop.id || `fallback-${index}`)
    const meta = stopMetaById.get(normalizedId)
    const parentStationId = String(meta?.parentStationId || '').trim()

    if (parentStationId) {
      parentStationMemberCounts.set(parentStationId, (parentStationMemberCounts.get(parentStationId) || 0) + 1)
    }
  })

  const stationHubs = new Map()

  sourceStops.forEach((stop, index) => {
    const normalizedId = String(stop.id || `fallback-${index}`)
    const lat = Number(stop.lat)
    const lng = Number(stop.lng)

    if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
      return
    }

    const meta = stopMetaById.get(normalizedId)
    const metrics = stopMetricsById.get(normalizedId) || { busTripsPerDay: 0, railTripsPerDay: 0 }
    const parentStationId = String(meta?.parentStationId || '').trim()
    const locationType = parseGtfsNumber(meta?.locationType, 0)
    const parentMemberCount = parentStationId ? (parentStationMemberCounts.get(parentStationId) || 0) : 0
    const ownParentMemberCount = parentStationMemberCounts.get(normalizedId) || 0

    let hubKey = `stop:${normalizedId}`
    if (parentStationId && parentMemberCount >= CENTRAL_STATION_MIN_MEMBERS) {
      hubKey = `parent:${parentStationId}`
    } else if (locationType === 1 && ownParentMemberCount >= CENTRAL_STATION_MIN_MEMBERS) {
      hubKey = `parent:${normalizedId}`
    }

    if (!stationHubs.has(hubKey)) {
      const hubStopMeta = hubKey.startsWith('parent:') ? stopMetaById.get(parentStationId) : meta
      stationHubs.set(hubKey, {
        id: hubKey,
        name: hubStopMeta?.name || stop.name || `Stop ${normalizedId}`,
        sumLat: 0,
        sumLng: 0,
        members: 0,
        sumBusTripsPerDay: 0,
        sumRailTripsPerDay: 0,
        busRouteIds: new Set(),
        railRouteIds: new Set(),
        memberStopIds: new Set(),
      })
    }

    const hub = stationHubs.get(hubKey)
    hub.sumLat += lat
    hub.sumLng += lng
    hub.members += 1
    hub.memberStopIds.add(normalizedId)
    hub.sumBusTripsPerDay += Number(metrics.busTripsPerDay || 0)
    hub.sumRailTripsPerDay += Number(metrics.railTripsPerDay || 0)

    ;(metrics.busRouteIds || []).forEach((routeId) => {
      if (hub.busRouteIds.size < 120) {
        hub.busRouteIds.add(routeId)
      }
    })

    ;(metrics.railRouteIds || []).forEach((routeId) => {
      if (hub.railRouteIds.size < 120) {
        hub.railRouteIds.add(routeId)
      }
    })
  })

  const normalizedStops = Array.from(stationHubs.values())
    .map((hub) => {
      const busesPerDay = Number(hub.sumBusTripsPerDay.toFixed(1))
      const railTripsPerDay = Number(hub.sumRailTripsPerDay.toFixed(1))
      const isTrainStation = railTripsPerDay > (busesPerDay * 1.05) && railTripsPerDay >= 5
      const busRouteEntries = Array.from(hub.busRouteIds)
        .map((routeId) => {
          const routeMeta = routeMetaById.get(routeId)
          return {
            id: routeId,
            name: routeMeta?.displayName || routeId,
            color: routeMeta?.color || getDeterministicRouteColor(routeId),
          }
        })
        .sort((a, b) => a.name.localeCompare(b.name))
        .slice(0, 20)
      const railRouteEntries = Array.from(hub.railRouteIds)
        .map((routeId) => {
          const routeMeta = routeMetaById.get(routeId)
          return {
            id: routeId,
            name: routeMeta?.displayName || routeId,
            color: routeMeta?.color || getDeterministicRouteColor(routeId),
          }
        })
        .sort((a, b) => a.name.localeCompare(b.name))
        .slice(0, 20)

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
        memberStopIds: Array.from(hub.memberStopIds),
      }
    })
    .filter((stop) => stop.busesPerDay > 0 || stop.railTripsPerDay > 0)

  const germanyStops = normalizedStops.filter((stop) => isInsideGermanyBorder(stop.lat, stop.lng))

  if (stopPointIndexMeta.sourceSize === germanyStops.length) {
    return stopPointIndex
  }

  const buckets = new Map()

  germanyStops.forEach((stop) => {
    const latBucket = Math.floor(stop.lat / STOP_POINT_BUCKET_DEGREES)
    const lngBucket = Math.floor(stop.lng / STOP_POINT_BUCKET_DEGREES)
    const key = `${latBucket}:${lngBucket}`

    if (!buckets.has(key)) {
      buckets.set(key, [])
    }

    buckets.get(key).push(stop)
  })

  stopPointIndexMeta = {
    sourceSize: germanyStops.length,
  }

  stopPointIndex = {
    points: germanyStops,
    buckets,
  }

  return stopPointIndex
}

const STOP_POINT_CLUSTER_BASE_METERS = 120
const STOP_POINT_CLUSTER_MAX_METERS = 2500

const getStopPointClusterGridSize = (pointCount, maxPoints) => {
  const safeMaxPoints = Math.max(1, Math.floor(Number(maxPoints) || 0))
  const ratio = Math.max(1, pointCount / safeMaxPoints)
  const gridSize = Math.round(STOP_POINT_CLUSTER_BASE_METERS * Math.sqrt(ratio))
  return Math.max(75, Math.min(STOP_POINT_CLUSTER_MAX_METERS, gridSize))
}

const clusterStopPoints = (points, maxPoints) => {
  if (!Array.isArray(points) || points.length <= maxPoints) {
    return points
  }

  const projectPoint = (lat, lng) => {
    const x = EARTH_RADIUS_METERS * (lng * Math.PI / 180)
    const y = EARTH_RADIUS_METERS * Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI / 360)))
    return { x, y }
  }

  let gridSizeMeters = getStopPointClusterGridSize(points.length, maxPoints)
  let clusteredPoints = points

  for (let attempt = 0; attempt < 5; attempt += 1) {
    const clustersByKey = new Map()

    clusteredPoints.forEach((point) => {
      const lat = Number(point?.lat)
      const lng = Number(point?.lng)

      if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
        return
      }

      const projected = projectPoint(lat, lng)
      const xIndex = Math.floor(projected.x / gridSizeMeters)
      const yIndex = Math.floor(projected.y / gridSizeMeters)
      const key = `${xIndex}:${yIndex}`

      if (!clustersByKey.has(key)) {
        clustersByKey.set(key, {
          key,
          count: 0,
          sumLat: 0,
          sumLng: 0,
          sumBusesPerDay: 0,
          sumRailTripsPerDay: 0,
          trainCount: 0,
          bestScore: -1,
          representativeId: String(point?.id || ''),
          representativeName: String(point?.name || ''),
          busRouteEntriesById: new Map(),
          railRouteEntriesById: new Map(),
          memberStopIds: new Set(),
        })
      }

      const cluster = clustersByKey.get(key)
      const busesPerDay = Number(point?.busesPerDay || 0)
      const railTripsPerDay = Number(point?.railTripsPerDay || 0)
      const combinedScore = busesPerDay + railTripsPerDay

      cluster.count += 1
      cluster.sumLat += lat
      cluster.sumLng += lng
      cluster.sumBusesPerDay += busesPerDay
      cluster.sumRailTripsPerDay += railTripsPerDay

      if (point?.isTrainStation) {
        cluster.trainCount += 1
      }

      if (combinedScore >= cluster.bestScore) {
        cluster.bestScore = combinedScore
        cluster.representativeId = String(point?.id || cluster.representativeId || '')
        cluster.representativeName = String(point?.name || cluster.representativeName || '')
      }

      ;(Array.isArray(point?.memberStopIds) ? point.memberStopIds : []).forEach((memberStopId) => {
        const normalizedStopId = String(memberStopId || '').trim()
        if (normalizedStopId && cluster.memberStopIds.size < 120) {
          cluster.memberStopIds.add(normalizedStopId)
        }
      })

      ;(Array.isArray(point?.busRouteEntries) ? point.busRouteEntries : []).forEach((routeEntry) => {
        const routeId = String(routeEntry?.id || '').trim()
        if (routeId && !cluster.busRouteEntriesById.has(routeId) && cluster.busRouteEntriesById.size < 60) {
          cluster.busRouteEntriesById.set(routeId, {
            id: routeId,
            name: String(routeEntry?.name || routeId),
            color: String(routeEntry?.color || '#2563eb'),
          })
        }
      })

      ;(Array.isArray(point?.railRouteEntries) ? point.railRouteEntries : []).forEach((routeEntry) => {
        const routeId = String(routeEntry?.id || '').trim()
        if (routeId && !cluster.railRouteEntriesById.has(routeId) && cluster.railRouteEntriesById.size < 60) {
          cluster.railRouteEntriesById.set(routeId, {
            id: routeId,
            name: String(routeEntry?.name || routeId),
            color: String(routeEntry?.color || '#dc2626'),
          })
        }
      })
    })

    clusteredPoints = Array.from(clustersByKey.values()).map((cluster) => {
      const totalBusesPerDay = Number(cluster.sumBusesPerDay.toFixed(1))
      const totalRailTripsPerDay = Number(cluster.sumRailTripsPerDay.toFixed(1))
      const totalTrips = totalBusesPerDay + totalRailTripsPerDay
      const isTrainStation = totalRailTripsPerDay > (totalBusesPerDay * 1.05) && totalRailTripsPerDay >= 5

      return {
        id: cluster.count === 1 ? cluster.representativeId : `cluster-${cluster.key}`,
        lat: cluster.sumLat / cluster.count,
        lng: cluster.sumLng / cluster.count,
        name: cluster.representativeName,
        busesPerDay: totalBusesPerDay,
        railTripsPerDay: totalRailTripsPerDay,
        isTrainStation,
        groupCount: cluster.count,
        trainCount: cluster.trainCount,
        stationStopCount: cluster.count,
        memberStopIds: Array.from(cluster.memberStopIds).slice(0, 60),
        busRouteEntries: Array.from(cluster.busRouteEntriesById.values())
          .sort((a, b) => a.name.localeCompare(b.name))
          .slice(0, 20),
        railRouteEntries: Array.from(cluster.railRouteEntriesById.values())
          .sort((a, b) => a.name.localeCompare(b.name))
          .slice(0, 20),
        combinedTrips: totalTrips,
      }
    })

    if (clusteredPoints.length <= maxPoints || gridSizeMeters >= STOP_POINT_CLUSTER_MAX_METERS) {
      break
    }

    gridSizeMeters = Math.min(STOP_POINT_CLUSTER_MAX_METERS, Math.round(gridSizeMeters * 1.45))
  }

  if (clusteredPoints.length > maxPoints) {
    return clusteredPoints
      .sort((left, right) => {
        const rightScore = Number(right?.combinedTrips || 0)
        const leftScore = Number(left?.combinedTrips || 0)

        if (rightScore !== leftScore) {
          return rightScore - leftScore
        }

        const rightCount = Number(right?.groupCount || 0)
        const leftCount = Number(left?.groupCount || 0)

        if (rightCount !== leftCount) {
          return rightCount - leftCount
        }

        return String(left?.id || '').localeCompare(String(right?.id || ''))
      })
      .slice(0, maxPoints)
  }

  return clusteredPoints
}

const getStopPointsInBounds = async ({
  south,
  west,
  north,
  east,
  maxPoints = MAX_STOP_POINTS_RESPONSE,
  weekdayIndex = 1,
  timeMinutes = 8 * 60,
  windowMinutes = ACTIVE_CONNECTION_WINDOW_MINUTES,
  timeFilterEnabled = true,
} = {}) => {
  // Prefer DB-backed lookup when configured
  if (USE_DB) {
    try {
      const startTime = performance.now()
      const limit = maxPoints > 0 ? Math.max(maxPoints * 2, 2000) : null
      console.log(`[DB] getStopPointsInBounds start bounds=[${south}, ${west}, ${north}, ${east}] maxPoints=${maxPoints} limit=${limit === null ? 'none' : limit}`)
      const normalizedWeekday = Math.max(0, Math.min(6, Number(weekdayIndex) || 0))
      const normalizedTimeMinutes = Math.max(0, Math.floor(Number(timeMinutes) || 0))
      const normalizedWindowMinutes = Math.max(15, Math.floor(Number(windowMinutes) || ACTIVE_CONNECTION_WINDOW_MINUTES))
      const timeExpr = `((split_part(COALESCE(NULLIF(st.departure_time, ''), NULLIF(st.arrival_time, '')), ':', 1)::int * 60) + split_part(COALESCE(NULLIF(st.departure_time, ''), NULLIF(st.arrival_time, '')), ':', 2)::int)`

      let referenceDateNumber = null
      if (timeFilterEnabled) {
        const calendarBoundsRows = await dbQuery(`
          SELECT
            MIN(start_date) AS min_start_date,
            MAX(end_date) AS max_end_date
          FROM calendar
        `)
        const calendarBounds = calendarBoundsRows[0] || {}
        const referenceDate = getReferenceDateForWeekday(
          normalizedWeekday,
          calendarBounds.min_start_date,
          calendarBounds.max_end_date,
        )
        referenceDateNumber = toGtfsDateNumber(referenceDate)
      }
      
      // STEP 1: Get all stops in viewport bounds with complete data
      const stopsRows = await dbQuery(
        limit === null
          ? `SELECT DISTINCT s.stop_id, s.stop_lat, s.stop_lon, s.stop_name 
             FROM stops s 
             WHERE s.stop_lat >= $1 AND s.stop_lat <= $2 
               AND s.stop_lon >= $3 AND s.stop_lon <= $4`
          : `SELECT DISTINCT s.stop_id, s.stop_lat, s.stop_lon, s.stop_name 
             FROM stops s 
             WHERE s.stop_lat >= $1 AND s.stop_lat <= $2 
               AND s.stop_lon >= $3 AND s.stop_lon <= $4 
             LIMIT $5`,
        limit === null
          ? [south, north, west, east]
          : [south, north, west, east, limit]
      )
      console.log(`[DB] getStopPointsInBounds stop rows: ${stopsRows.length}`)

      if (stopsRows.length === 0) {
        console.log('[DB] getStopPointsInBounds no stops found in bounds')
        return { points: [], totalInView: 0, sampledCount: 0 }
      }

      const { stopMetaById, stopMetricsById, routeMetaById } = await loadGtfsStopMetrics()

      const parentStationMemberCounts = new Map()

      stopsRows.forEach((row, index) => {
        const normalizedId = String(row.stop_id || `stop-${index}`)
        const meta = stopMetaById.get(normalizedId)
        const parentStationId = String(meta?.parentStationId || '').trim()

        if (parentStationId) {
          parentStationMemberCounts.set(parentStationId, (parentStationMemberCounts.get(parentStationId) || 0) + 1)
        }
      })

      const stationHubs = new Map()

      stopsRows.forEach((row, index) => {
        const normalizedId = String(row.stop_id || `stop-${index}`)
        const lat = Number(row.stop_lat)
        const lng = Number(row.stop_lon)

        if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
          return
        }

        const meta = stopMetaById.get(normalizedId)
        const metrics = stopMetricsById.get(normalizedId) || {
          busTripsPerDay: 0,
          railTripsPerDay: 0,
          busRouteIds: new Set(),
          railRouteIds: new Set(),
        }
        const parentStationId = String(meta?.parentStationId || '').trim()
        const locationType = parseGtfsNumber(meta?.locationType, 0)
        const parentMemberCount = parentStationId ? (parentStationMemberCounts.get(parentStationId) || 0) : 0
        const ownParentMemberCount = parentStationMemberCounts.get(normalizedId) || 0

        let hubKey = `stop:${normalizedId}`
        if (parentStationId && parentMemberCount >= CENTRAL_STATION_MIN_MEMBERS) {
          hubKey = `parent:${parentStationId}`
        } else if (locationType === 1 && ownParentMemberCount >= CENTRAL_STATION_MIN_MEMBERS) {
          hubKey = `parent:${normalizedId}`
        }

        if (!stationHubs.has(hubKey)) {
          const hubStopMeta = hubKey.startsWith('parent:') ? stopMetaById.get(parentStationId) : meta
          stationHubs.set(hubKey, {
            id: hubKey,
            name: hubStopMeta?.name || String(row.stop_name || '').trim() || `Stop ${normalizedId}`,
            sumLat: 0,
            sumLng: 0,
            members: 0,
            sumBusTripsPerDay: 0,
            sumRailTripsPerDay: 0,
            busRouteIds: new Set(),
            railRouteIds: new Set(),
            memberStopIds: new Set(),
          })
        }

        const hub = stationHubs.get(hubKey)
        hub.sumLat += lat
        hub.sumLng += lng
        hub.members += 1
        hub.memberStopIds.add(normalizedId)
        hub.sumBusTripsPerDay += Number(metrics.busTripsPerDay || 0)
        hub.sumRailTripsPerDay += Number(metrics.railTripsPerDay || 0)

        ;(metrics.busRouteIds || []).forEach((routeId) => {
          if (hub.busRouteIds.size < 120) {
            hub.busRouteIds.add(routeId)
          }
        })

        ;(metrics.railRouteIds || []).forEach((routeId) => {
          if (hub.railRouteIds.size < 120) {
            hub.railRouteIds.add(routeId)
          }
        })
      })

      const normalizedStops = Array.from(stationHubs.values())
        .map((hub) => {
          const busesPerDay = Number(hub.sumBusTripsPerDay.toFixed(1))
          const railTripsPerDay = Number(hub.sumRailTripsPerDay.toFixed(1))
          const isTrainStation = railTripsPerDay > (busesPerDay * 1.05) && railTripsPerDay >= 5
          const busRouteEntries = Array.from(hub.busRouteIds)
            .map((routeId) => {
              const routeMeta = routeMetaById.get(routeId)
              return {
                id: routeId,
                name: routeMeta?.displayName || routeId,
                color: routeMeta?.color || getDeterministicRouteColor(routeId),
              }
            })
            .sort((a, b) => a.name.localeCompare(b.name))
            .slice(0, 20)
          const railRouteEntries = Array.from(hub.railRouteIds)
            .map((routeId) => {
              const routeMeta = routeMetaById.get(routeId)
              return {
                id: routeId,
                name: routeMeta?.displayName || routeId,
                color: routeMeta?.color || getDeterministicRouteColor(routeId),
              }
            })
            .sort((a, b) => a.name.localeCompare(b.name))
            .slice(0, 20)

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
            memberStopIds: Array.from(hub.memberStopIds),
          }
        })
        .filter((stop) => stop.busesPerDay > 0 || stop.railTripsPerDay > 0)

      const inBounds = normalizedStops.filter((point) => (
        point.lat >= south
        && point.lat <= north
        && point.lng >= west
        && point.lng <= east
      ))

      const sampled = maxPoints <= 0 ? inBounds : clusterStopPoints(inBounds, maxPoints)

      console.log(`[DB] getStopPointsInBounds finished in ${(performance.now() - startTime).toFixed(0)}ms: inBounds=${inBounds.length}, sampled=${sampled.length}, hubs=${stationHubs.size}`)

      return {
        points: sampled,
        totalInView: inBounds.length,
        sampledCount: sampled.length,
      }
    } catch (err) {
      console.error('[DB] getStopPointsInBounds failed:', err)
      return {
        points: [],
        totalInView: 0,
        sampledCount: 0,
      }
    }
  }

  return {
    points: [],
    totalInView: 0,
    sampledCount: 0,
  }
}

const EARTH_RADIUS_METERS = 6378137

const projectToWebMercator = (lat, lng) => {
  const x = EARTH_RADIUS_METERS * (lng * Math.PI / 180)
  const y = EARTH_RADIUS_METERS * Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI / 360)))
  return { x, y }
}

const unprojectFromWebMercator = (x, y) => {
  const lng = (x / EARTH_RADIUS_METERS) * (180 / Math.PI)
  const lat = (2 * Math.atan(Math.exp(y / EARTH_RADIUS_METERS)) - Math.PI / 2) * (180 / Math.PI)
  return { lat, lng }
}

const summarizeStops = (stops) => {
  const gridSouthWest = projectToWebMercator(GERMANY_GRID_BOUNDS.minLat, GERMANY_GRID_BOUNDS.minLon)
  const gridNorthEast = projectToWebMercator(GERMANY_GRID_BOUNDS.maxLat, GERMANY_GRID_BOUNDS.maxLon)

  const minX = Math.min(gridSouthWest.x, gridNorthEast.x)
  const maxX = Math.max(gridSouthWest.x, gridNorthEast.x)
  const minY = Math.min(gridSouthWest.y, gridNorthEast.y)
  const maxY = Math.max(gridSouthWest.y, gridNorthEast.y)

  const minXIndex = Math.floor(minX / DENSITY_CELL_SIZE_METERS)
  const maxXIndex = Math.floor((maxX - 1e-9) / DENSITY_CELL_SIZE_METERS)
  const minYIndex = Math.floor(minY / DENSITY_CELL_SIZE_METERS)
  const maxYIndex = Math.floor((maxY - 1e-9) / DENSITY_CELL_SIZE_METERS)

  const densityCounts = new Map()

  stops.forEach((stop) => {
    if (!isInsideGermanyBorder(stop.lat, stop.lng)) {
      return
    }

    const projected = projectToWebMercator(stop.lat, stop.lng)
    const xIndex = Math.floor(projected.x / DENSITY_CELL_SIZE_METERS)
    const yIndex = Math.floor(projected.y / DENSITY_CELL_SIZE_METERS)

    if (xIndex < minXIndex || xIndex > maxXIndex || yIndex < minYIndex || yIndex > maxYIndex) {
      return
    }

    const key = `${xIndex}:${yIndex}`
    if (!densityCounts.has(key)) {
      densityCounts.set(key, {
        count: 0,
        busCount: 0,
        trainCount: 0,
      })
    }

    const counts = densityCounts.get(key)
    counts.count += 1
    if (stop.isTrainStation) {
      counts.trainCount += 1
    } else {
      counts.busCount += 1
    }
  })

  const points = []

  for (let yIndex = minYIndex; yIndex <= maxYIndex; yIndex += 1) {
    for (let xIndex = minXIndex; xIndex <= maxXIndex; xIndex += 1) {
      const key = `${xIndex}:${yIndex}`
      const counts = densityCounts.get(key) || { count: 0, busCount: 0, trainCount: 0 }

      const x0 = xIndex * DENSITY_CELL_SIZE_METERS
      const x1 = (xIndex + 1) * DENSITY_CELL_SIZE_METERS
      const y0 = yIndex * DENSITY_CELL_SIZE_METERS
      const y1 = (yIndex + 1) * DENSITY_CELL_SIZE_METERS

      const center = unprojectFromWebMercator(
        (x0 + x1) / 2,
        (y0 + y1) / 2,
      )

      if (!isInsideGermanyBorder(center.lat, center.lng)) {
        continue
      }

      const northWest = unprojectFromWebMercator(x0, y1)
      const southEast = unprojectFromWebMercator(x1, y0)

      points.push({
        lat: center.lat,
        lng: center.lng,
        count: counts.count,
        busCount: counts.busCount,
        trainCount: counts.trainCount,
        northWestLat: northWest.lat,
        northWestLng: northWest.lng,
        southEastLat: southEast.lat,
        southEastLng: southEast.lng,
      })
    }
  }

  const peakCount = points.reduce((peak, point) => Math.max(peak, point.count), 0)
  const totalStopsInGrid = Array.from(densityCounts.values()).reduce((sum, value) => sum + value.count, 0)

  return {
    points,
    peakCount,
    totalStops: totalStopsInGrid,
    clusterCount: points.length,
  }
}

const fetchOverpassTilePayload = async (query) => {
  // When Overpass is explicitly disabled, return an empty payload so callers
  // will use local GTFS/DB fallbacks instead of contacting OSM.
  if (FORCE_GTFS_ONLY) {
    return { elements: [] }
  }

  let lastError = null

  for (const endpoint of OVERPASS_ENDPOINTS) {
    const abortController = new AbortController()
    const timeoutId = setTimeout(() => {
      abortController.abort()
    }, OVERPASS_REQUEST_TIMEOUT_MS)

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
          'User-Agent': 'BusStopTracker/1.0',
        },
        body: `data=${encodeURIComponent(query)}`,
        signal: abortController.signal,
      })

      if (!response.ok) {
        throw new Error(`Overpass ${endpoint} failed: ${response.status}`)
      }

      const payload = await response.json()
      return payload
    } catch (error) {
      lastError = error
    } finally {
      clearTimeout(timeoutId)
    }
  }

  throw lastError || new Error('All Overpass endpoints failed.')
}

const runWithConcurrency = async (items, concurrency, worker) => {
  const queue = [...items]

  const workers = Array.from({ length: Math.min(concurrency, items.length) }, async () => {
    while (queue.length > 0) {
      const item = queue.shift()
      if (!item) {
        break
      }

      await worker(item)
    }
  })

  await Promise.all(workers)
}

const fetchOverpassStopsTiled = async () => {
  const tiles = buildTiles(DACH_BOUNDS)
  const dedup = new Map()
  const failedTiles = []

  await runWithConcurrency(tiles, MAX_CONCURRENT_TILES, async (tile) => {
    try {
      const payload = await fetchOverpassTilePayload(createOverpassTileQuery(tile))
      const mappedStops = mapOverpassElements(payload.elements)

      mappedStops.forEach((stop) => {
        if (!dedup.has(stop.id)) {
          dedup.set(stop.id, stop)
        }
      })
    } catch (error) {
      failedTiles.push({ tile, error })
    }
  })

  // If Overpass was disabled or all tiles failed, fall back to the local GTFS/DB
  // dataset rather than throwing an error. This enforces the requirement that
  // OPnv data come from the DB/local dataset only.
  if (dedup.size === 0) {
    const localStops = await getLocalStops()
    const fallback = mapFallbackStops(localStops)
    return {
      stops: fallback,
      failedTileCount: tiles.length,
      tileCount: tiles.length,
    }
  }

  return {
    stops: Array.from(dedup.values()),
    failedTileCount: failedTiles.length,
    tileCount: tiles.length,
  }
}

const summaryCache = {
  payload: null,
  expiresAt: 0,
  loading: null,
}

const getBusStopSummary = async (forceRefresh = false) => {
  const now = Date.now()

  // Return cached result if still valid and not forced refresh
  if (!forceRefresh && summaryCache.payload && summaryCache.expiresAt > now) {
    console.log(`[DB] Returning cached heatmap summary from ${summaryCache.payload.source || 'unknown'} (ttl=${Math.max(0, summaryCache.expiresAt - now)}ms)`)
    return summaryCache.payload
  }

  // Load heatmap from DB
  if (USE_DB) {
    try {
      const startTime = performance.now()
      console.log(`[DB] Loading all stops for heatmap summary... forceRefresh=${forceRefresh}`)
      // Load all stops with their route metrics for heatmap
      const stopsRows = await dbQuery(
        'SELECT stop_id, stop_lat, stop_lon FROM stops'
      )
      console.log(`[DB] Heatmap summary stops rows: ${stopsRows.length}`)

      const stopIds = stopsRows.map(r => String(r.stop_id))

      // Load route metrics to determine if train station
      const busTypes = Array.from(BUS_ROUTE_TYPES).join(',')
      const railTypes = Array.from(RAIL_ROUTE_TYPES).join(',')
      const allTypes = Array.from(new Set([...BUS_ROUTE_TYPES, ...RAIL_ROUTE_TYPES])).join(',')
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
      `, [stopIds])
      console.log(`[DB] Heatmap summary metric rows: ${metricsRows.length}`)

      const metricsById = new Map()
      for (const row of metricsRows) {
        metricsById.set(String(row.stop_id), {
          busRouteCount: Number(row.bus_route_count || 0),
          railRouteCount: Number(row.rail_route_count || 0),
        })
      }

      // Build stop array with isTrainStation flag for heatmap
      const stopsWithMetrics = stopsRows.map(r => {
        const stopId = String(r.stop_id)
        const metrics = metricsById.get(stopId) || { busRouteCount: 0, railRouteCount: 0 }
        const isTrainStation = metrics.railRouteCount > (metrics.busRouteCount * 1.05) && metrics.railRouteCount >= 5
        return {
          lat: Number(r.stop_lat),
          lng: Number(r.stop_lon),
          isTrainStation,
        }
      })

      const summary = summarizeStops(stopsWithMetrics)
      const dbResult = {
        source: 'database',
        updatedAt: new Date().toISOString(),
        error: '',
        summary,
      }

      console.log(`[DB] Heatmap summary ready in ${(performance.now() - startTime).toFixed(0)}ms: totalStops=${summary.totalStops}, peakCount=${summary.peakCount}, clusterCount=${summary.clusterCount}`)

      summaryCache.payload = dbResult
      summaryCache.expiresAt = Date.now() + CACHE_TTL_MS
      return dbResult
    } catch (err) {
      console.error('[DB] Failed to load summary from DB:', err)
    }
  }

  // Fallback behavior if DB fails
  if (FORCE_GTFS_ONLY) {
    // When FORCE_GTFS_ONLY is enabled we must not use local cached files.
    const emptySummary = { points: [], peakCount: 0, totalStops: 0, clusterCount: 0 }
    const errorResult = {
      source: 'database-required',
      updatedAt: new Date().toISOString(),
      error: 'Database required when FORCE_GTFS_ONLY is enabled',
      summary: emptySummary,
    }

    console.error('[DB] FORCE_GTFS_ONLY enabled and DB not available; returning empty heatmap summary')
    summaryCache.payload = errorResult
    summaryCache.expiresAt = Date.now() + CACHE_TTL_MS
    return errorResult
  }

  // Fallback to local cache if DB fails (legacy behavior)
  const sourceStops = cachedDachStops && cachedDachStops.length > 0 ? cachedDachStops : europeBusStops
  const summary = summarizeStops(sourceStops)
  const localResult = {
    source: cachedDachStops.length > 0 ? 'local-dataset-cache' : 'local-dataset-fallback',
    updatedAt: new Date().toISOString(),
    error: '',
    summary,
  }

  console.log(`[DB] Heatmap summary fallback used: source=${localResult.source}, totalStops=${summary.totalStops}, peakCount=${summary.peakCount}, clusterCount=${summary.clusterCount}`)

  summaryCache.payload = localResult
  summaryCache.expiresAt = Date.now() + CACHE_TTL_MS

  return localResult
}

// Population-specific heatmap summary
const POPULATION_SUMMARY_VERSION = 3
const populationSummaryCache = {
  payload: null,
  expiresAt: 0,
  version: POPULATION_SUMMARY_VERSION,
}

const getPopulationSummary = async (forceRefresh = false) => {
  const now = Date.now()

  // Return cached result if still valid and not forced refresh
  if (!forceRefresh && populationSummaryCache.payload && populationSummaryCache.expiresAt > now && populationSummaryCache.version === POPULATION_SUMMARY_VERSION) {
    console.log(`[Population] Returning cached population heatmap summary (ttl=${Math.max(0, populationSummaryCache.expiresAt - now)}ms)`)
    return populationSummaryCache.payload
  }

  // Load heatmap from DB
  if (USE_DB) {
    try {
      const startTime = performance.now()
      console.log(`[Population] Loading population grid for heatmap summary... forceRefresh=${forceRefresh}`)
      
      // Load all population grid cells and recompute WGS84 from the stored EPSG:3035 coordinates.
      // This keeps existing rows valid after transform fixes without requiring a full reimport.
      const gridRows = await dbQuery('SELECT x_epsg3035, y_epsg3035, population_count FROM population_grid WHERE population_count > 0')
      console.log(`[Population] Population grid rows: ${gridRows.length}`)

      // Convert to format compatible with existing heatmap summarizer
      const populationPoints = gridRows.map(r => ({
        ...laea2wgs84(Number(r.x_epsg3035), Number(r.y_epsg3035)),
        isTrainStation: false, // Not applicable for population
        count: Number(r.population_count || 0)
      }))

      // Use a custom summarization that respects the population grid cell boundaries
      const summary = summarizePopulation(populationPoints)
      const dbResult = {
        summaryVersion: POPULATION_SUMMARY_VERSION,
        source: 'population-database',
        updatedAt: new Date().toISOString(),
        error: '',
        summary,
      }

      console.log(`[Population] Heatmap summary ready in ${(performance.now() - startTime).toFixed(0)}ms: totalPopulation=${summary.totalStops}, peakDensity=${summary.peakCount}, clusterCount=${summary.clusterCount}`)

      populationSummaryCache.payload = dbResult
      populationSummaryCache.expiresAt = Date.now() + CACHE_TTL_MS
      populationSummaryCache.version = POPULATION_SUMMARY_VERSION
      return dbResult
    } catch (err) {
      console.error('[Population] Failed to load summary from DB:', err)
    }
  }

  // Fallback: empty population heatmap
  const fallbackResult = {
    summaryVersion: POPULATION_SUMMARY_VERSION,
    source: 'population-fallback',
    updatedAt: new Date().toISOString(),
    error: 'Population data not available',
    summary: {
      points: [],
      peakCount: 0,
      totalStops: 0,
      clusterCount: 0,
    },
  }

  console.log('[Population] Heatmap summary fallback used')

  populationSummaryCache.payload = fallbackResult
  populationSummaryCache.expiresAt = Date.now() + CACHE_TTL_MS
  populationSummaryCache.version = POPULATION_SUMMARY_VERSION

  return fallbackResult
}

// Custom population summarizer - similar to summarizeStops but for population density
const summarizePopulation = (populationCells) => {
  const gridSouthWest = projectToWebMercator(GERMANY_GRID_BOUNDS.minLat, GERMANY_GRID_BOUNDS.minLon)
  const gridNorthEast = projectToWebMercator(GERMANY_GRID_BOUNDS.maxLat, GERMANY_GRID_BOUNDS.maxLon)

  const minX = Math.min(gridSouthWest.x, gridNorthEast.x)
  const maxX = Math.max(gridSouthWest.x, gridNorthEast.x)
  const minY = Math.min(gridSouthWest.y, gridNorthEast.y)
  const maxY = Math.max(gridSouthWest.y, gridNorthEast.y)

  const minXIndex = Math.floor(minX / DENSITY_CELL_SIZE_METERS)
  const maxXIndex = Math.floor((maxX - 1e-9) / DENSITY_CELL_SIZE_METERS)
  const minYIndex = Math.floor(minY / DENSITY_CELL_SIZE_METERS)
  const maxYIndex = Math.floor((maxY - 1e-9) / DENSITY_CELL_SIZE_METERS)

  const densityCounts = new Map()

  populationCells.forEach((cell) => {
    if (!isInsideGermanyBorder(cell.lat, cell.lng)) {
      return
    }

    const projected = projectToWebMercator(cell.lat, cell.lng)
    const xIndex = Math.floor(projected.x / DENSITY_CELL_SIZE_METERS)
    const yIndex = Math.floor(projected.y / DENSITY_CELL_SIZE_METERS)

    if (xIndex < minXIndex || xIndex > maxXIndex || yIndex < minYIndex || yIndex > maxYIndex) {
      return
    }

    const key = `${xIndex}:${yIndex}`
    if (!densityCounts.has(key)) {
      densityCounts.set(key, { count: 0 })
    }

    const counts = densityCounts.get(key)
    counts.count += cell.count // Sum population in this density cell
  })

  const points = []

  for (let yIndex = minYIndex; yIndex <= maxYIndex; yIndex += 1) {
    for (let xIndex = minXIndex; xIndex <= maxXIndex; xIndex += 1) {
      const key = `${xIndex}:${yIndex}`
      const counts = densityCounts.get(key) || { count: 0 }

      const x0 = xIndex * DENSITY_CELL_SIZE_METERS
      const x1 = (xIndex + 1) * DENSITY_CELL_SIZE_METERS
      const y0 = yIndex * DENSITY_CELL_SIZE_METERS
      const y1 = (yIndex + 1) * DENSITY_CELL_SIZE_METERS

      const center = unprojectFromWebMercator(
        (x0 + x1) / 2,
        (y0 + y1) / 2,
      )

      if (!isInsideGermanyBorder(center.lat, center.lng)) {
        continue
      }

      const northWest = unprojectFromWebMercator(x0, y1)
      const southEast = unprojectFromWebMercator(x1, y0)

      points.push({
        lat: center.lat,
        lng: center.lng,
        count: counts.count,
        busCount: 0, // Not applicable
        trainCount: 0, // Not applicable
        northWestLat: northWest.lat,
        northWestLng: northWest.lng,
        southEastLat: southEast.lat,
        southEastLng: southEast.lng,
      })
    }
  }

  const peakCount = points.reduce((peak, point) => Math.max(peak, point.count), 0)
  const totalPopulation = Array.from(densityCounts.values()).reduce((sum, value) => sum + value.count, 0)

  return {
    points,
    peakCount,
    totalStops: totalPopulation,
    clusterCount: points.length,
  }
}

const activeConnectionsSummaryCache = new Map()

const getActiveConnectionsCacheKey = ({ weekdayIndex, timeMinutes, windowMinutes, timeFilterEnabled }) => `${weekdayIndex}:${timeMinutes}:${windowMinutes}:${timeFilterEnabled ? '1' : '0'}`

const getActiveConnectionsSummary = async ({ weekdayIndex = 1, timeMinutes = 8 * 60, windowMinutes = ACTIVE_CONNECTION_WINDOW_MINUTES, timeFilterEnabled = true, forceRefresh = false } = {}) => {
  const normalizedWeekday = Math.max(0, Math.min(6, Number(weekdayIndex) || 0))
  const normalizedTimeMinutes = Math.max(0, Math.floor(Number(timeMinutes) || 0))
  const normalizedWindowMinutes = Math.max(15, Math.floor(Number(windowMinutes) || ACTIVE_CONNECTION_WINDOW_MINUTES))
  const normalizedTimeFilterEnabled = Boolean(timeFilterEnabled)
  const cacheKey = getActiveConnectionsCacheKey({
    weekdayIndex: normalizedWeekday,
    timeMinutes: normalizedTimeMinutes,
    windowMinutes: normalizedWindowMinutes,
    timeFilterEnabled: normalizedTimeFilterEnabled,
  })
  const now = Date.now()

  if (!forceRefresh) {
    const cachedEntry = activeConnectionsSummaryCache.get(cacheKey)
    if (cachedEntry && cachedEntry.expiresAt > now) {
      console.log(`[ActiveConnections] Returning cached summary for ${cacheKey} (ttl=${Math.max(0, cachedEntry.expiresAt - now)}ms)`)
      return cachedEntry.payload
    }
  }

  if (!USE_DB) {
    const emptyResult = {
      source: 'active-connections-fallback',
      updatedAt: new Date().toISOString(),
      error: 'Active connections require the GTFS database.',
      weekdayIndex: normalizedWeekday,
      weekdayLabel: GTFS_WEEKDAY_LABELS[normalizedWeekday],
      timeMinutes: normalizedTimeMinutes,
      windowMinutes: normalizedWindowMinutes,
      summary: {
        points: [],
        peakCount: 0,
        totalStops: 0,
        clusterCount: 0,
      },
    }

    activeConnectionsSummaryCache.set(cacheKey, {
      payload: emptyResult,
      expiresAt: now + ACTIVE_CONNECTION_SUMMARY_TTL_MS,
    })

    return emptyResult
  }

  const calendarBoundsRows = await dbQuery(`
    SELECT
      MIN(start_date) AS min_start_date,
      MAX(end_date) AS max_end_date
    FROM calendar
  `)
  const calendarBounds = calendarBoundsRows[0] || {}
  const timeExpr = `((split_part(COALESCE(NULLIF(st.departure_time, ''), NULLIF(st.arrival_time, '')), ':', 1)::int * 60) + split_part(COALESCE(NULLIF(st.departure_time, ''), NULLIF(st.arrival_time, '')), ':', 2)::int)`

  try {
    const startTime = performance.now()
    const referenceDate = normalizedTimeFilterEnabled
      ? getReferenceDateForWeekday(normalizedWeekday, calendarBounds.min_start_date, calendarBounds.max_end_date)
      : null
    const referenceDateNumber = referenceDate ? toGtfsDateNumber(referenceDate) : null
    const windowEndMinutes = normalizedTimeMinutes + normalizedWindowMinutes
    const weekdayColumn = GTFS_WEEKDAY_COLUMNS[normalizedWeekday] || 'monday'
    const rows = await dbQuery(normalizedTimeFilterEnabled ? `
      WITH calendar_active AS (
        SELECT service_id
        FROM calendar
        WHERE start_date <= $1
          AND end_date >= $1
          AND ${weekdayColumn} = 1
      ),
      calendar_added AS (
        SELECT service_id
        FROM calendar_dates
        WHERE date = $1
          AND exception_type = 1
      ),
      calendar_removed AS (
        SELECT service_id
        FROM calendar_dates
        WHERE date = $1
          AND exception_type = 2
      ),
      active_services AS (
        SELECT service_id FROM calendar_active
        UNION
        SELECT service_id FROM calendar_added
        EXCEPT
        SELECT service_id FROM calendar_removed
      ),
      stop_counts AS (
        SELECT
          s.stop_id,
          COUNT(*)::int AS connection_count
        FROM stops s
        JOIN stop_times st ON st.stop_id = s.stop_id
        JOIN trips t ON t.trip_id = st.trip_id
        JOIN active_services a ON a.service_id = t.service_id
        WHERE s.stop_lat BETWEEN $4 AND $5
          AND s.stop_lon BETWEEN $6 AND $7
          AND ${timeExpr} >= $2
          AND ${timeExpr} < $3
        GROUP BY s.stop_id
      )
      SELECT
        s.stop_id,
        s.stop_lat,
        s.stop_lon,
        COALESCE(sc.connection_count, 0) AS connection_count
      FROM stops s
      LEFT JOIN stop_counts sc ON sc.stop_id = s.stop_id
      WHERE s.stop_lat BETWEEN $4 AND $5
        AND s.stop_lon BETWEEN $6 AND $7
    ` : `
      SELECT
        s.stop_id,
        s.stop_lat,
        s.stop_lon,
        COUNT(st.trip_id)::int AS connection_count
      FROM stops s
      LEFT JOIN stop_times st ON st.stop_id = s.stop_id
      LEFT JOIN trips t ON t.trip_id = st.trip_id
      WHERE s.stop_lat BETWEEN $1 AND $2
        AND s.stop_lon BETWEEN $3 AND $4
      GROUP BY s.stop_id, s.stop_lat, s.stop_lon
    `, normalizedTimeFilterEnabled
      ? [referenceDateNumber, normalizedTimeMinutes, windowEndMinutes, DACH_BOUNDS.minLat, DACH_BOUNDS.maxLat, DACH_BOUNDS.minLon, DACH_BOUNDS.maxLon]
      : [DACH_BOUNDS.minLat, DACH_BOUNDS.maxLat, DACH_BOUNDS.minLon, DACH_BOUNDS.maxLon])

    const connectionPoints = rows.map((row) => ({
      lat: Number(row.stop_lat),
      lng: Number(row.stop_lon),
      isTrainStation: false,
      count: Number(row.connection_count || 0),
    }))

    const summary = summarizePopulation(connectionPoints)
    const result = {
      source: 'active-connections-database',
      updatedAt: new Date().toISOString(),
      error: '',
      weekdayIndex: normalizedWeekday,
      weekdayLabel: GTFS_WEEKDAY_LABELS[normalizedWeekday],
      timeMinutes: normalizedTimeMinutes,
      windowMinutes: normalizedWindowMinutes,
      timeFilterEnabled: normalizedTimeFilterEnabled,
      summary,
    }

    console.log(`[ActiveConnections] Summary ready in ${(performance.now() - startTime).toFixed(0)}ms: totalConnections=${summary.totalStops}, peakCount=${summary.peakCount}, clusterCount=${summary.clusterCount}, weekday=${result.weekdayLabel}, time=${normalizedTimeMinutes}`)

    activeConnectionsSummaryCache.set(cacheKey, {
      payload: result,
      expiresAt: now + ACTIVE_CONNECTION_SUMMARY_TTL_MS,
    })

    return result
  } catch (error) {
    console.error('[ActiveConnections] Failed to build summary:', error)
    const fallback = {
      source: 'active-connections-error',
      updatedAt: new Date().toISOString(),
      error: error instanceof Error ? error.message : 'Failed to load active connections heatmap',
      weekdayIndex: normalizedWeekday,
      weekdayLabel: GTFS_WEEKDAY_LABELS[normalizedWeekday],
      timeMinutes: normalizedTimeMinutes,
      windowMinutes: normalizedWindowMinutes,
      timeFilterEnabled: normalizedTimeFilterEnabled,
      summary: {
        points: [],
        peakCount: 0,
        totalStops: 0,
        clusterCount: 0,
      },
    }

    activeConnectionsSummaryCache.set(cacheKey, {
      payload: fallback,
      expiresAt: now + Math.min(ACTIVE_CONNECTION_SUMMARY_TTL_MS, 1000 * 60 * 2),
    })

    return fallback
  }
}

const createBusStopsApiMiddleware = () => async (req, res, next) => {
  if (!req.url?.startsWith('/api/bus-stops')) {
    next()
    return
  }

  if (req.method !== 'GET') {
    res.statusCode = 405
    res.setHeader('Content-Type', 'application/json')
    res.end(JSON.stringify({ error: 'Method not allowed' }))
    return
  }

  const url = new URL(req.url, 'http://localhost')

  if (url.pathname === '/api/bus-stops/points') {
    const startTime = performance.now()
    console.log('[API] /api/bus-stops/points request received')
    
    try {
      const south = Number(url.searchParams.get('south'))
      const west = Number(url.searchParams.get('west'))
      const north = Number(url.searchParams.get('north'))
      const east = Number(url.searchParams.get('east'))
      const maxPointsParam = url.searchParams.get('maxPoints')
      const maxPointsRaw = maxPointsParam === null ? MAX_STOP_POINTS_RESPONSE : Number(maxPointsParam)
      const maxPoints = Number.isFinite(maxPointsRaw)
        ? Math.max(0, Math.floor(maxPointsRaw))
        : MAX_STOP_POINTS_RESPONSE
      const weekdayParam = Number.parseInt(url.searchParams.get('weekday') || '1', 10)
      const timeParam = String(url.searchParams.get('time') || '08:00')
      const windowParam = Number.parseInt(url.searchParams.get('windowMinutes') || String(ACTIVE_CONNECTION_WINDOW_MINUTES), 10)
      const timeEnabled = parseBooleanParam(url.searchParams.get('timeEnabled'), true)
      const timeMinutes = parseGtfsTimeToMinutes(timeParam)

      console.log(`[API] Query params - bounds: [${south}, ${west}, ${north}, ${east}], maxPoints: ${maxPoints}, weekday: ${weekdayParam}, time: ${timeParam}, timeEnabled: ${timeEnabled}`)

      if (
        !Number.isFinite(south)
        || !Number.isFinite(west)
        || !Number.isFinite(north)
        || !Number.isFinite(east)
        || south >= north
        || west >= east
      ) {
        console.warn('[API] Invalid bounds parameters')
        res.statusCode = 400
        res.setHeader('Content-Type', 'application/json')
        res.end(JSON.stringify({ error: 'Invalid bounds for stop points query.' }))
        return
      }

      console.log('[API] Starting getStopPointsInBounds...')
      const indexStartTime = performance.now()
      const payload = await getStopPointsInBounds({
        south,
        west,
        north,
        east,
        maxPoints,
        weekdayIndex: Number.isFinite(weekdayParam) ? weekdayParam : 1,
        timeMinutes: Number.isFinite(timeMinutes) ? timeMinutes : 8 * 60,
        windowMinutes: Number.isFinite(windowParam) ? windowParam : ACTIVE_CONNECTION_WINDOW_MINUTES,
        timeFilterEnabled: timeEnabled,
      })
      const indexTime = performance.now() - indexStartTime
      console.log(`[API] getStopPointsInBounds completed in ${indexTime.toFixed(0)}ms, found ${payload.points.length}/${payload.totalInView} points`)

      res.statusCode = 200
      res.setHeader('Content-Type', 'application/json')
      res.end(JSON.stringify(payload))
      
      const totalTime = performance.now() - startTime
      console.log(`[API] Request completed in ${totalTime.toFixed(0)}ms`)
    } catch (error) {
      console.error('[API] Error in /api/bus-stops/points:', error)
      res.statusCode = 500
      res.setHeader('Content-Type', 'application/json')
      res.end(JSON.stringify({ error: 'Internal server error' }))
    }
    return
  }

  if (url.pathname === '/api/bus-stops/route-geometry') {
    const routeId = String(url.searchParams.get('routeId') || '').trim()
    const stopIds = url.searchParams.getAll('stopId').map((value) => String(value || '').trim()).filter(Boolean)
    const startTime = performance.now()

    console.log(`[API] /api/bus-stops/route-geometry request: routeId=${routeId}, stopIds=[${stopIds.join(',')}]`)

    if (!routeId) {
      console.warn('[API] Missing routeId parameter')
      res.statusCode = 400
      res.setHeader('Content-Type', 'application/json')
      res.end(JSON.stringify({ error: 'routeId is required.' }))
      return
    }

    try {
      console.log('[API] Calling getRouteGeometry...')
      const payload = await getRouteGeometry(routeId, {
        preferredStopIds: stopIds,
      })
      const duration = performance.now() - startTime
      console.log(`[API] getRouteGeometry completed in ${duration.toFixed(0)}ms, source: ${payload.source}`)
      
      res.statusCode = 200
      res.setHeader('Content-Type', 'application/json')
      res.end(JSON.stringify(payload))
    } catch (error) {
      const duration = performance.now() - startTime
      console.error(`[API] Error in getRouteGeometry (${duration.toFixed(0)}ms):`, error)
      res.statusCode = 404
      res.setHeader('Content-Type', 'application/json')
      res.end(JSON.stringify({
        error: error instanceof Error ? error.message : 'Route geometry not available.',
      }))
    }
    return
  }

  const forceRefresh = url.searchParams.get('refresh') === '1'

  const payload = await getBusStopSummary(forceRefresh)

  console.log(`[API] /api/bus-stops response source=${payload.source}, totalStops=${payload.summary?.totalStops || 0}, peakCount=${payload.summary?.peakCount || 0}, clusterCount=${payload.summary?.clusterCount || 0}`)

  res.statusCode = 200
  res.setHeader('Content-Type', 'application/json')
  res.end(JSON.stringify(payload))
}

// Population heatmap middleware
const createPopulationHeatmapMiddleware = () => async (req, res, next) => {
  if (!req.url?.startsWith('/api/population-heatmap')) {
    next()
    return
  }

  if (req.method !== 'GET') {
    res.statusCode = 405
    res.setHeader('Content-Type', 'application/json')
    res.end(JSON.stringify({ error: 'Method not allowed' }))
    return
  }

  const url = new URL(req.url, 'http://localhost')
  const forceRefresh = url.searchParams.get('refresh') === '1'

  try {
    const payload = await getPopulationSummary(forceRefresh)

    console.log(`[API] /api/population-heatmap response source=${payload.source}, totalPopulation=${payload.summary?.totalStops || 0}, peakDensity=${payload.summary?.peakCount || 0}, clusterCount=${payload.summary?.clusterCount || 0}`)

    res.statusCode = 200
    res.setHeader('Content-Type', 'application/json')
    res.end(JSON.stringify(payload))
  } catch (error) {
    console.error('[API] /api/population-heatmap error:', error)
    res.statusCode = 500
    res.setHeader('Content-Type', 'application/json')
    res.end(JSON.stringify({
      error: error instanceof Error ? error.message : 'Failed to load population heatmap',
    }))
  }
}

const createActiveConnectionsHeatmapMiddleware = () => async (req, res, next) => {
  if (!req.url?.startsWith('/api/active-connections-heatmap')) {
    next()
    return
  }

  if (req.method !== 'GET') {
    res.statusCode = 405
    res.setHeader('Content-Type', 'application/json')
    res.end(JSON.stringify({ error: 'Method not allowed' }))
    return
  }

  const url = new URL(req.url, 'http://localhost')
  const forceRefresh = url.searchParams.get('refresh') === '1'
  const weekdayParam = Number.parseInt(url.searchParams.get('weekday') || '1', 10)
  const timeParam = String(url.searchParams.get('time') || '08:00')
  const windowParam = Number.parseInt(url.searchParams.get('windowMinutes') || String(ACTIVE_CONNECTION_WINDOW_MINUTES), 10)
  const timeEnabled = parseBooleanParam(url.searchParams.get('timeEnabled'), true)
  const timeMinutes = parseGtfsTimeToMinutes(timeParam)

  if (!Number.isFinite(timeMinutes)) {
    res.statusCode = 400
    res.setHeader('Content-Type', 'application/json')
    res.end(JSON.stringify({ error: 'Invalid time parameter. Expected HH:MM or HH:MM:SS.' }))
    return
  }

  try {
    const payload = await getActiveConnectionsSummary({
      weekdayIndex: Number.isFinite(weekdayParam) ? weekdayParam : 1,
      timeMinutes,
      windowMinutes: Number.isFinite(windowParam) ? windowParam : ACTIVE_CONNECTION_WINDOW_MINUTES,
      timeFilterEnabled: timeEnabled,
      forceRefresh,
    })

    console.log(`[API] /api/active-connections-heatmap response source=${payload.source}, totalConnections=${payload.summary?.totalStops || 0}, peakCount=${payload.summary?.peakCount || 0}, clusterCount=${payload.summary?.clusterCount || 0}, weekday=${payload.weekdayLabel}, time=${timeParam}`)

    res.statusCode = 200
    res.setHeader('Content-Type', 'application/json')
    res.end(JSON.stringify(payload))
  } catch (error) {
    console.error('[API] /api/active-connections-heatmap error:', error)
    res.statusCode = 500
    res.setHeader('Content-Type', 'application/json')
    res.end(JSON.stringify({
      error: error instanceof Error ? error.message : 'Failed to load active connections heatmap',
    }))
  }
}

const busStopsApiPlugin = () => ({
  name: 'bus-stops-api',
  configureServer(server) {
    server.middlewares.use(createBusStopsApiMiddleware())
    server.middlewares.use(createPopulationHeatmapMiddleware())
    server.middlewares.use(createActiveConnectionsHeatmapMiddleware())
    // Warm up heavy indices in background to avoid slow first request/route click.
    setTimeout(async () => {
      try {
        await ensureDbIndexes()
        await initializePopulationData()
      } catch (err) {
        console.warn('[BusStopsAPI] Failed to ensure DB indexes or initialize population data:', err)
      }

      // Don't preload all metrics - load on-demand per query to avoid OOM
      console.log('[BusStopsAPI] Ready (metrics loaded on-demand)')

      // TODO: buildStopPointIndex causes OOM with 434k+ stops. Enable on-demand loading instead.
      // ensureStopPointIndex().catch((err) => {
      //   console.warn('[BusStopsAPI] Failed to warm up stop point index:', err)
      // })

      // TODO: loadGtfsRouteSearchIndex also causes OOM - load on-demand instead
      // loadGtfsRouteSearchIndex().catch((err) => {
      //   console.warn('[BusStopsAPI] Failed to warm up route search index:', err)
      // })
    }, 1000)
  },
  configurePreviewServer(server) {
    server.middlewares.use(createBusStopsApiMiddleware())
    server.middlewares.use(createPopulationHeatmapMiddleware())
    server.middlewares.use(createActiveConnectionsHeatmapMiddleware())
    // Don't warm up indices - load on-demand to avoid OOM
    // setTimeout(() => {
    //   ensureStopPointIndex().catch((err) => {
    //     console.warn('[BusStopsAPI] Failed to warm up stop point index:', err)
    //   })

    //   loadGtfsRouteSearchIndex().catch((err) => {
    //     console.warn('[BusStopsAPI] Failed to warm up route search index:', err)
    //   })
    // }, 1000)
  }
})

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    busStopsApiPlugin(),
  ],
})