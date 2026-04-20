import fs from 'fs'

const endpoints = [
  'https://overpass.private.coffee/api/interpreter',
  'https://overpass.kumi.systems/api/interpreter',
]

// Berlin area query (faster than all DACH)
const query = `[out:json][timeout:60];
node["highway"="bus_stop"](52.3,13.1,52.7,13.8);
out center;`

async function fetchFromEndpoint(endpoint) {
  console.log(`Testing ${endpoint}...`)
  try {
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 75000)

    const response = await fetch(endpoint + '?data=' + encodeURIComponent(query), {
      signal: controller.signal,
      headers: { 'Accept': 'application/json' },
    })

    clearTimeout(timeoutId)

    if (!response.ok) {
      console.log(`✗ Status ${response.status}`)
      return null
    }

    const data = await response.json()

    if (!data.elements || data.elements.length === 0) {
      console.log('✗ No elements returned')
      return null
    }

    console.log(`✓ Found ${data.elements.length} stops in Berlin`)
    return data.elements
  } catch (err) {
    console.log(`✗ Failed: ${err.message}`)
    return null
  }
}

async function main() {
  let elements = null

  for (const endpoint of endpoints) {
    elements = await fetchFromEndpoint(endpoint)
    if (elements) break
  }

  if (!elements) {
    console.error('✗ All endpoints failed')
    process.exit(1)
  }

  const stops = elements.map((el) => ({
    id: `OSM-${el.id}`,
    lat: el.lat,
    lng: el.lon,
    name: el.tags?.name || 'Bus Stop',
    ref: el.tags?.ref || '',
  }))

  console.log(`Converting ${stops.length} stops to JSON...`)
  fs.writeFileSync('src/data/dachBusStops.json', JSON.stringify(stops, null, 2), 'utf8')
  console.log(`✓ Saved ${stops.length} stops to src/data/dachBusStops.json`)
}

main()
