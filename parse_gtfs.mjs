import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

function parseCSVLine(line) {
  const fields = []
  let current = ''
  let inQuotes = false

  for (let i = 0; i < line.length; i++) {
    const char = line[i]
    const nextChar = line[i + 1]

    if (char === '"') {
      if (inQuotes && nextChar === '"') {
        current += '"'
        i++ // Skip next quote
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

async function parseStopsGTFS() {
  const stopsPath = path.join(__dirname, 'src/BusStopDataset/stops.txt')
  const outputPath = path.join(__dirname, 'src/data/dachBusStops.json')

  console.log('📖 Reading GTFS stops.txt...')
  const content = fs.readFileSync(stopsPath, 'utf-8')
  const lines = content.trim().split('\n')
  
  const headerLine = lines[0]
  const headers = parseCSVLine(headerLine)

  // Find column indices
  const idIndex = headers.indexOf('stop_id')
  const nameIndex = headers.indexOf('stop_name')
  const latIndex = headers.indexOf('stop_lat')
  const lonIndex = headers.indexOf('stop_lon')
  const typeIndex = headers.indexOf('location_type')

  if (idIndex === -1 || latIndex === -1 || lonIndex === -1) {
    throw new Error('Missing required columns in stops.txt')
  }

  const stops = []
  const seenIds = new Set()

  // Parse data lines
  for (let i = 1; i < lines.length; i++) {
    const fields = parseCSVLine(lines[i])
    
    if (fields.length < Math.max(idIndex, latIndex, lonIndex) + 1) {
      continue
    }

    const stopId = fields[idIndex]?.trim()
    const stopName = fields[nameIndex]?.trim() || 'Bus Stop'
    const lat = parseFloat(fields[latIndex])
    const lon = parseFloat(fields[lonIndex])
    const locationType = fields[typeIndex]?.trim()

    // Skip invalid coordinates and parent stations (only keep actual stops)
    if (!stopId || isNaN(lat) || isNaN(lon) || locationType === '1') {
      continue
    }

    // Filter for DACH region (approximately)
    if (lat < 45 || lat > 56 || lon < 5 || lon > 16) {
      continue
    }

    // Deduplicate by stop_id
    if (seenIds.has(stopId)) {
      continue
    }

    seenIds.add(stopId)
    stops.push({
      id: stopId,
      lat,
      lng: lon,
      name: stopName,
      ref: stopId,
    })
  }

  console.log(`✓ Parsed ${stops.length} unique DACH bus stops from GTFS`)
  
  // Calculate ranges without stack overflow
  let minLat = Infinity, maxLat = -Infinity, minLng = Infinity, maxLng = -Infinity
  stops.forEach(s => {
    minLat = Math.min(minLat, s.lat)
    maxLat = Math.max(maxLat, s.lat)
    minLng = Math.min(minLng, s.lng)
    maxLng = Math.max(maxLng, s.lng)
  })
  
  console.log(`  Lat range: ${minLat.toFixed(2)}° to ${maxLat.toFixed(2)}°`)
  console.log(`  Lon range: ${minLng.toFixed(2)}° to ${maxLng.toFixed(2)}°`)

  fs.writeFileSync(outputPath, JSON.stringify(stops, null, 2), 'utf-8')
  console.log(`✓ Saved to ${outputPath}`)

  return stops
}

await parseStopsGTFS()
