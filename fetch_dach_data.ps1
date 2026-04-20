$endpoints = @(
  'https://overpass.private.coffee/api/interpreter',
  'https://overpass.kumi.systems/api/interpreter'
)

$berlinQuery = '[out:json][timeout:60];node["highway"="bus_stop"](52.3,13.1,52.7,13.8);out center;'

foreach ($endpoint in $endpoints) {
  Write-Host "Testing $endpoint..."
  
  try {
    $uri = $endpoint + '?data=' + [uri]::EscapeDataString($berlinQuery)
    $resp = Invoke-WebRequest -UseBasicParsing -Uri $uri -TimeoutSec 75
    $json = $resp.Content | ConvertFrom-Json
    
    if ($json.elements -and $json.elements.Count -gt 0) {
      Write-Host "✓ Endpoint working! Found $($json.elements.Count) stops in Berlin"
      
      $stops = @()
      foreach ($element in $json.elements) {
        $stops += @{
          id = "OSM-$($element.id)"
          lat = $element.lat
          lng = $element.lon
          name = if ($element.tags.name) { $element.tags.name } else { "Bus Stop" }
          ref = if ($element.tags.ref) { $element.tags.ref } else { "" }
        }
      }
      
      Write-Host "Converting $($stops.Count) stops to JSON..."
      $json_output = $stops | ConvertTo-Json
      $json_output | Out-File -FilePath "src/data/dachBusStops.json" -Encoding UTF8
      Write-Host "✓ Saved $($stops.Count) stops to src/data/dachBusStops.json"
      exit 0
    }
  } catch {
    Write-Host "✗ Failed: $($_.Exception.Message)"
  }
}

Write-Host "✗ All endpoints failed or returned no data"
exit 1
