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
  const startTime = performance.now()
  console.log(`[API Client] Fetching heatmap summary from ${url}`)
  const response = await fetch(url)
  console.log(`[API Client] Heatmap summary response status: ${response.status} in ${(performance.now() - startTime).toFixed(0)}ms`)

  if (!response.ok) {
    throw new Error(`Internal API failed with status ${response.status}`)
  }

  const payload = await response.json()
  console.log('[API Client] Heatmap summary payload:', {
    source: payload.source || 'local-dataset',
    totalStops: Number(payload?.summary?.totalStops || 0),
    peakCount: Number(payload?.summary?.peakCount || 0),
    clusterCount: Number(payload?.summary?.clusterCount || 0),
  })
  return {
    source: payload.source || 'local-dataset',
    error: payload.error || '',
    summary: normalizeSummary(payload),
  }
}

export const fetchDachBusStops = async ({ forceRefresh = false } = {}) => {
  logInfo('fetchDachBusStops called. Refresh:', forceRefresh)
  const result = await fetchInternalSummary(forceRefresh)
  logInfo('fetchDachBusStops resolved:', {
    source: result.source,
    totalStops: result.summary.totalStops,
    peakCount: result.summary.peakCount,
    clusterCount: result.summary.clusterCount,
  })
  return result
}

export const fetchBusStopDots = async ({ south, west, north, east, maxPoints = 12000 }) => {
  const query = new URLSearchParams({
    south: String(south),
    west: String(west),
    north: String(north),
    east: String(east),
    maxPoints: String(maxPoints),
  })

  const url = `/api/bus-stops/points?${query.toString()}`
  console.log(`[API Client] Fetching bus stop dots from ${url}`);
  const startTime = performance.now();

  try {
    const response = await fetch(url)
    const fetchTime = performance.now() - startTime;
    console.log(`[API Client] Fetch completed in ${fetchTime.toFixed(0)}ms, status: ${response.status}`);

    if (!response.ok) {
      throw new Error(`Stop points API failed with status ${response.status}`)
    }

    const payload = await response.json()
    const points = Array.isArray(payload.points) ? payload.points : [];
    console.log(`[API Client] Successfully parsed response: ${points.length} points received`);
    
    return {
      points,
      totalInView: Number(payload.totalInView || 0),
      sampledCount: Number(payload.sampledCount || 0),
    }
  } catch (error) {
    console.error(`[API Client] Fetch failed after ${(performance.now() - startTime).toFixed(0)}ms:`, error);
    throw error;
  }
}

export const fetchRouteGeometry = (routeId, { stopIds = [] } = {}) => {
  const query = new URLSearchParams({ routeId: String(routeId || '') })
  ;(Array.isArray(stopIds) ? stopIds : [])
    .map((stopId) => String(stopId || '').trim())
    .filter(Boolean)
    .slice(0, 30)
    .forEach((stopId) => {
      query.append('stopId', stopId)
    })

  return (async () => {
  const url = `/api/bus-stops/route-geometry?${query.toString()}`
  console.log(`[API Client] Fetching route geometry from ${url}`)
  const startTime = performance.now()
  const response = await fetch(url)
  console.log(`[API Client] Route geometry response status: ${response.status} in ${(performance.now() - startTime).toFixed(0)}ms`)

  if (!response.ok) {
    throw new Error(`Route geometry API failed with status ${response.status}`)
  }

  const payload = await response.json()
  console.log('[API Client] Route geometry payload:', {
    routeId: String(payload.routeId || routeId || ''),
    source: String(payload.source || 'unknown'),
    points: Array.isArray(payload.points) ? payload.points.length : 0,
  })
  return {
    routeId: String(payload.routeId || ''),
    displayName: String(payload.displayName || ''),
    color: String(payload.color || '#16a34a'),
    source: String(payload.source || 'unknown'),
    points: Array.isArray(payload.points) ? payload.points : [],
  }
  })()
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
