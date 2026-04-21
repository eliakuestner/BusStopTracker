const INTERNAL_API_URL = '/api/bus-stops'
const LOG_PREFIX = '[BusStopsAPI]'

const logInfo = (...args) => {
  console.info(LOG_PREFIX, ...args)
}

const normalizeSummary = (payload) => {
  const summary = payload?.summary || {}
  return {
    points: Array.isArray(summary.points) ? summary.points : [],
    peakCount: Number(summary.peakCount || 0),
    totalStops: Number(summary.totalStops || 0),
    clusterCount: Number(summary.clusterCount || 0),
  }
}

const fetchInternalSummary = async (refresh = false) => {
  const url = refresh ? `${INTERNAL_API_URL}?refresh=1` : INTERNAL_API_URL
  const response = await fetch(url)

  if (!response.ok) {
    throw new Error(`Internal API failed with status ${response.status}`)
  }

  const payload = await response.json()
  return {
    source: payload.source || 'local-dataset',
    error: payload.error || '',
    summary: normalizeSummary(payload),
  }
}

export const fetchDachBusStops = async ({ forceRefresh = false } = {}) => {
  logInfo('fetchDachBusStops called. Refresh:', forceRefresh)
  return fetchInternalSummary(forceRefresh)
}

export const fetchBusStopDots = async ({ south, west, north, east, maxPoints = 12000 }) => {
  const query = new URLSearchParams({
    south: String(south),
    west: String(west),
    north: String(north),
    east: String(east),
    maxPoints: String(maxPoints),
  })

  const response = await fetch(`/api/bus-stops/points?${query.toString()}`)

  if (!response.ok) {
    throw new Error(`Stop points API failed with status ${response.status}`)
  }

  const payload = await response.json()
  return {
    points: Array.isArray(payload.points) ? payload.points : [],
    totalInView: Number(payload.totalInView || 0),
    sampledCount: Number(payload.sampledCount || 0),
  }
}

export const testDataApiConnection = async () => {
  try {
    const result = await fetchInternalSummary(false)
    return {
      ok: true,
      count: result.summary.totalStops,
      source: result.source,
      message: `Data API reachable (${result.source})`,
    }
  } catch (error) {
    return {
      ok: false,
      count: 0,
      message: error instanceof Error ? error.message : 'Data API request failed.',
    }
  }
}

export const testGeoapifyApiKey = testDataApiConnection
export const fetchEuropeBusStops = fetchDachBusStops
