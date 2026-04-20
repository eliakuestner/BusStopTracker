$resp = Invoke-WebRequest -UseBasicParsing -Uri 'http://127.0.0.1:5179/api/bus-stops' -TimeoutSec 5
$json = $resp.Content | ConvertFrom-Json
[PSCustomObject]@{
  source = $json.source
  totalStops = $json.summary.totalStops
  cells = $json.summary.clusterCount
  error = $json.error
} | Format-List
