# BusStopTracker

BusStopTracker visualizes bus stops in Europe on a Leaflet map.

The app can load data from:

1. Overpass / OpenStreetMap via the built-in Vite API
2. Local fallback JSON dataset

## Data Source Setup

No API key is required for the live bus-stop source.

The app first tries the Overpass mirror at https://overpass.osm.ch/api/interpreter.
If that mirror is unavailable, it retries additional public Overpass mirrors.

## Run the app

1. Install dependencies:

```bash
npm install
```

2. Start the app:

```bash
npm run dev
```

## Fallback behavior

If all Overpass mirrors fail, the app falls back automatically to:

1. /api/bus-stops (Vite middleware)
2. /data/europe-bus-stops.json (static fallback)

The Vite API returns grouped heatmap points instead of raw stop markers, so the map stays responsive even with large result sets.
