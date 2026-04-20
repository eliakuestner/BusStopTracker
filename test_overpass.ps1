$query = @'
[out:json][timeout:60];
(
  node["highway"="bus_stop"](47.0,8.0,53.5,13.5);
);
out count;
'@

$endpoint = 'https://overpass.kumi.systems/api/interpreter'

try {
  Write-Host "Testing Overpass endpoint: $endpoint"
  $resp = Invoke-WebRequest -UseBasicParsing -Uri ($endpoint + '?data=' + [uri]::EscapeDataString($query)) -TimeoutSec 90
  $json = $resp.Content | ConvertFrom-Json
  if ($json.elements -and $json.elements.Count -gt 0) {
    $count = $json.elements[0].tags.nodes
    Write-Host "✓ 200 OK - $count bus stops found in DACH region"
  } else {
    Write-Host "✓ 200 OK - No elements in response"
  }
} catch {
  $status = if ($_.Exception.Response) { $_.Exception.Response.StatusCode.value__ } else { 'NO_RESPONSE' }
  Write-Host "✗ Failed - Status: $status"
  Write-Host "Message: $($_.Exception.Message)"
}
