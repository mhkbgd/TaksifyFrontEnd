'use strict'
// Settings baked into the app at build time. Override any of them with an
// environment variable when you run `npm run dev` or `npm run build`, e.g.
//   ROOT_API=http://localhost:4000/api GOOGLE_MAPS_API_KEY=xxx npm run dev
module.exports = {
  NODE_ENV: '"production"',
  // Taksify backend (Phoenix) REST API and WebSocket
  ROOT_API: JSON.stringify(process.env.ROOT_API || 'http://localhost:4000/api'),
  WEB_SOCKET: JSON.stringify(process.env.WEB_SOCKET || 'ws://localhost:4000/socket'),
  BASE_URL: JSON.stringify(process.env.BASE_URL || 'http://localhost:8080'),
  // Google Maps JavaScript API key (needs the Maps JavaScript, Places and Directions APIs)
  GOOGLE_MAPS_API_KEY: JSON.stringify(process.env.GOOGLE_MAPS_API_KEY || '')
}
