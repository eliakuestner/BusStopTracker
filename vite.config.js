import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { europeBusStops } from './src/data/europeBusStops'

const createBusStopsApiMiddleware = () => (req, res, next) => {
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

  res.statusCode = 200
  res.setHeader('Content-Type', 'application/json')
  res.end(
    JSON.stringify({
      source: 'vite-api',
      updatedAt: new Date().toISOString(),
      total: europeBusStops.length,
      stops: europeBusStops
    })
  )
}

const busStopsApiPlugin = () => ({
  name: 'bus-stops-api',
  configureServer(server) {
    server.middlewares.use(createBusStopsApiMiddleware())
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