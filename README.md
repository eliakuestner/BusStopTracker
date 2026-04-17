# BusStopTracker

BusStopTracker visualizes bus stops in Europe on a Leaflet map.

The app can load data from:

1. Geoapify Places API (real live API data)
2. Local Vite API and fallback JSON dataset

## Geoapify Setup (recommended)

1. Open https://myprojects.geoapify.com/
2. Create an account and sign in.
3. Click "Create a project".
4. Open the project and copy the generated API key.
5. In this repository, create a local env file from .env.example:

```bash
cp .env.example .env.local
```

6. Put your key into .env.local:

```env
VITE_GEOAPIFY_API_KEY=YOUR_REAL_KEY
```

7. Start the app:

```bash
npm install
npm run dev
```

## Important Geoapify project settings

In the Geoapify dashboard, open your API key settings and configure restrictions:

1. Allowed HTTP Referrers:
	- http://localhost:5173/*
	- Your production domain once deployed
2. CORS/Origins: allow your frontend origin
3. Optional: set usage limits to protect credits

## API endpoint used by this app

The app queries:

https://api.geoapify.com/v2/places

With category:

public_transport.bus

The app tiles Europe into multiple bounding boxes and paginates results to collect a broad set of stops.

## Fallback behavior

If Geoapify key is missing, invalid, rate-limited, or unavailable, the app falls back automatically to:

1. /api/bus-stops (Vite middleware)
2. /data/europe-bus-stops.json (static fallback)
