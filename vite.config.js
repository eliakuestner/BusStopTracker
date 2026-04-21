import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { europeBusStops } from './src/data/europeBusStops'
import fs from 'fs'
import path from 'path'
import readline from 'readline'

// Load cached DACH data on startup
let cachedDachStops = []
const cacheFilePath = path.join(process.cwd(), 'src/data/dachBusStops.json')
try {
  const fileContent = fs.readFileSync(cacheFilePath, 'utf-8')
  cachedDachStops = JSON.parse(fileContent)
  console.log(`[Cache] Loaded ${cachedDachStops.length} stops from dachBusStops.json`)
} catch (err) {
  console.log('[Cache] No cached data available, will fetch from Overpass')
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
const TILE_COLUMNS = 4
const TILE_ROWS = 4
const MAX_CONCURRENT_TILES = 1
const DENSITY_CELL_SIZE_METERS = 3000
const OVERPASS_REQUEST_TIMEOUT_MS = 60000
const STOP_POINT_BUCKET_DEGREES = 0.1
const MAX_STOP_POINTS_RESPONSE = 12000
const CENTRAL_STATION_MIN_MEMBERS = 4
const OVERPASS_ENDPOINTS = [
  'https://overpass.kumi.systems/api/interpreter',
  'https://overpass.private.coffee/api/interpreter',
]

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
  // Prefer cached DACH data; fallback to europeBusStops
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

const GTFS_DATASET_DIR = path.join(process.cwd(), 'src/BusStopDataset')
const BUS_ROUTE_TYPES = new Set([3, 11, 700, 701, 702, 704, 715, 716])
const RAIL_ROUTE_TYPES = new Set([0, 1, 2, 5, 6, 7, 12, 100, 101, 102, 106, 109])

const parseGtfsNumber = (value, fallback = 0) => {
  const parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : fallback
}

const toGtfsDateNumber = (date) => {
  const year = date.getUTCFullYear()
  const month = String(date.getUTCMonth() + 1).padStart(2, '0')
  const day = String(date.getUTCDate()).padStart(2, '0')
  return Number(`${year}${month}${day}`)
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

const loadGtfsStopMetrics = async () => {
  if (gtfsStopMetricsPromise) {
    return gtfsStopMetricsPromise
  }

  gtfsStopMetricsPromise = (async () => {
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

    const routeTypeById = new Map()
    {
      let routeIdIndex = -1
      let routeTypeIndex = -1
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
          headerParsed = true
          continue
        }

        const fields = parseCsvLine(line)
        const routeId = routeIdIndex >= 0 ? String(fields[routeIdIndex] || '').trim() : ''
        if (!routeId) {
          continue
        }

        const routeType = routeTypeIndex >= 0 ? parseGtfsNumber(fields[routeTypeIndex], 3) : 3
        routeTypeById.set(routeId, routeType)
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
        const routeType = routeTypeById.has(routeId) ? routeTypeById.get(routeId) : 3
        const serviceFactor = serviceFactorById.has(serviceId) ? serviceFactorById.get(serviceId) : 1

        tripMetaById.set(tripId, {
          routeType,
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
          })
        }

        const metrics = stopMetricsById.get(stopId)
        const weight = Math.max(0, tripMeta.serviceFactor)

        if (isRailRouteType(tripMeta.routeType)) {
          metrics.railTripsPerDay += weight
        }

        if (isBusRouteType(tripMeta.routeType)) {
          metrics.busTripsPerDay += weight
        }
      }
    }

    console.log(`[GTFS] Loaded stop metrics for ${stopMetricsById.size} stops`)

    return {
      stopMetaById,
      stopMetricsById,
    }
  })()

  return gtfsStopMetricsPromise
}

let stopPointIndexMeta = {
  sourceSize: -1,
}

let stopPointIndex = {
  points: [],
  buckets: new Map(),
}

const resetStopPointIndex = () => {
  stopPointIndexMeta = { sourceSize: -1 }
  stopPointIndex = {
    points: [],
    buckets: new Map(),
  }
}

const ensureStopPointIndex = async () => {
  const sourceStops = getLocalStops()
  const { stopMetaById, stopMetricsById } = await loadGtfsStopMetrics()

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
      })
    }

    const hub = stationHubs.get(hubKey)
    hub.sumLat += lat
    hub.sumLng += lng
    hub.members += 1
    hub.sumBusTripsPerDay += Number(metrics.busTripsPerDay || 0)
    hub.sumRailTripsPerDay += Number(metrics.railTripsPerDay || 0)
  })

  const normalizedStops = Array.from(stationHubs.values()).map((hub) => {
    const busesPerDay = Number(hub.sumBusTripsPerDay.toFixed(1))
    const railTripsPerDay = Number(hub.sumRailTripsPerDay.toFixed(1))
    const isTrainStation = railTripsPerDay > (busesPerDay * 1.05) && railTripsPerDay >= 5

    return {
      id: hub.id,
      lat: hub.sumLat / Math.max(1, hub.members),
      lng: hub.sumLng / Math.max(1, hub.members),
      name: hub.name,
      busesPerDay,
      railTripsPerDay,
      isTrainStation,
      stationStopCount: hub.members,
    }
  })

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

const samplePoints = (points, maxPoints) => {
  if (points.length <= maxPoints) {
    return points
  }

  const stride = Math.ceil(points.length / maxPoints)
  const sampled = []

  for (let index = 0; index < points.length; index += stride) {
    sampled.push(points[index])
  }

  return sampled
}

const getStopPointsInBounds = async ({ south, west, north, east, maxPoints = MAX_STOP_POINTS_RESPONSE }) => {
  const { buckets } = await ensureStopPointIndex()

  const minLatBucket = Math.floor(south / STOP_POINT_BUCKET_DEGREES)
  const maxLatBucket = Math.floor(north / STOP_POINT_BUCKET_DEGREES)
  const minLngBucket = Math.floor(west / STOP_POINT_BUCKET_DEGREES)
  const maxLngBucket = Math.floor(east / STOP_POINT_BUCKET_DEGREES)

  const candidates = []

  for (let latBucket = minLatBucket; latBucket <= maxLatBucket; latBucket += 1) {
    for (let lngBucket = minLngBucket; lngBucket <= maxLngBucket; lngBucket += 1) {
      const bucketPoints = buckets.get(`${latBucket}:${lngBucket}`)
      if (bucketPoints?.length) {
        candidates.push(...bucketPoints)
      }
    }
  }

  const inBounds = candidates.filter((point) => (
    point.lat >= south
    && point.lat <= north
    && point.lng >= west
    && point.lng <= east
    && isInsideGermanyBorder(point.lat, point.lng)
  ))

  const sampled = maxPoints <= 0 ? inBounds : samplePoints(inBounds, maxPoints)

  return {
    points: sampled,
    totalInView: inBounds.length,
    sampledCount: sampled.length,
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
    densityCounts.set(key, (densityCounts.get(key) || 0) + 1)
  })

  const points = []

  for (let yIndex = minYIndex; yIndex <= maxYIndex; yIndex += 1) {
    for (let xIndex = minXIndex; xIndex <= maxXIndex; xIndex += 1) {
      const key = `${xIndex}:${yIndex}`
      const count = densityCounts.get(key) || 0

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
        count,
        northWestLat: northWest.lat,
        northWestLng: northWest.lng,
        southEastLat: southEast.lat,
        southEastLng: southEast.lng,
      })
    }
  }

  const peakCount = points.reduce((peak, point) => Math.max(peak, point.count), 0)
  const totalStopsInGrid = Array.from(densityCounts.values()).reduce((sum, value) => sum + value, 0)

  return {
    points,
    peakCount,
    totalStops: totalStopsInGrid,
    clusterCount: points.length,
  }
}

const fetchOverpassTilePayload = async (query) => {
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

  if (dedup.size === 0) {
    throw new Error(`Overpass failed for all ${tiles.length} tiles.`)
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
    return summaryCache.payload
  }

  // If already fetching and not forced refresh, return that loading promise
  if (summaryCache.loading && !forceRefresh) {
    return summaryCache.loading
  }

  // Immediately return local cached data (DACH > europeBusStops)
  const localStops = getLocalStops()
  const summary = summarizeStops(mapFallbackStops(localStops))
  const localResult = {
    source: cachedDachStops.length > 0 ? 'dach-cached' : 'fallback-dataset',
    updatedAt: new Date().toISOString(),
    error: '',
    summary,
  }

  summaryCache.payload = localResult
  summaryCache.expiresAt = Date.now() + CACHE_TTL_MS

  // Fire-and-forget: try to fetch fresh Overpass data and update cache
  summaryCache.loading = (async () => {
    try {
      console.log('[Overpass] Starting async fetch to update cache...')
      const { stops, failedTileCount, tileCount } = await Promise.race([
        fetchOverpassStopsTiled(),
        new Promise((_, reject) =>
          setTimeout(() => reject(new Error('Overpass timeout (70s)')), 70000)
        ),
      ])

      // Map to local format and update cache file
      const mappedStops = stops.map((stop) => ({
        id: stop.id,
        lat: stop.lat,
        lng: stop.lng,
        name: stop.name || 'Bus Stop',
        ref: stop.ref || '',
      }))

      fs.writeFileSync(cacheFilePath, JSON.stringify(mappedStops, null, 2), 'utf-8')
      cachedDachStops = mappedStops
      resetStopPointIndex()
      console.log(`[Overpass] ✓ Updated cache with ${mappedStops.length} stops`)

      const summary = summarizeStops(mapFallbackStops(mappedStops))
      const partial = failedTileCount > 0

      const result = {
        source: partial ? 'overpass-api-tiled-partial' : 'overpass-api-tiled',
        updatedAt: new Date().toISOString(),
        error: partial ? `Partial result: ${failedTileCount}/${tileCount} tiles failed.` : '',
        summary,
      }

      summaryCache.payload = result
      summaryCache.expiresAt = Date.now() + CACHE_TTL_MS
    } catch (error) {
      console.warn(
        '[Overpass] Failed to update cache:',
        error instanceof Error ? error.message : error
      )
      // Keep existing local cache; don't update
    } finally {
      summaryCache.loading = null
    }
  })()

  return localResult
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
    const south = Number(url.searchParams.get('south'))
    const west = Number(url.searchParams.get('west'))
    const north = Number(url.searchParams.get('north'))
    const east = Number(url.searchParams.get('east'))
    const maxPointsParam = url.searchParams.get('maxPoints')
    const maxPointsRaw = maxPointsParam === null ? MAX_STOP_POINTS_RESPONSE : Number(maxPointsParam)
    const maxPoints = Number.isFinite(maxPointsRaw)
      ? Math.max(0, Math.floor(maxPointsRaw))
      : MAX_STOP_POINTS_RESPONSE

    if (
      !Number.isFinite(south)
      || !Number.isFinite(west)
      || !Number.isFinite(north)
      || !Number.isFinite(east)
      || south >= north
      || west >= east
    ) {
      res.statusCode = 400
      res.setHeader('Content-Type', 'application/json')
      res.end(JSON.stringify({ error: 'Invalid bounds for stop points query.' }))
      return
    }

    const payload = await getStopPointsInBounds({
      south,
      west,
      north,
      east,
      maxPoints,
    })

    res.statusCode = 200
    res.setHeader('Content-Type', 'application/json')
    res.end(JSON.stringify(payload))
    return
  }

  const forceRefresh = url.searchParams.get('refresh') === '1'

  const payload = await getBusStopSummary(forceRefresh)

  res.statusCode = 200
  res.setHeader('Content-Type', 'application/json')
  res.end(JSON.stringify(payload))
}

const busStopsApiPlugin = () => ({
  name: 'bus-stops-api',
  configureServer(server) {
    server.middlewares.use(createBusStopsApiMiddleware())

    // On server startup, try to update cache from Overpass in background
    setImmediate(() => {
      console.log('[Server] Attempting to fetch fresh DACH data from Overpass...')
      getBusStopSummary(true).catch((err) => {
        console.warn('[Server] Initial Overpass fetch failed:', err?.message)
      })
    })
  },
  configurePreviewServer(server) {
    server.middlewares.use(createBusStopsApiMiddleware())
  }
})

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    busStopsApiPlugin(),
  ],
})