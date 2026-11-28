# Taksify Frontend

Frontend of **Taksify**, a taxi booking app built as a team project for the *Agile Software
Development* course at the University of Tartu. It's a Vue.js 2 single-page app with two
sides, one for customers and one for drivers, that talk to a Phoenix (Elixir) backend over a
REST API and WebSockets.

## Features

**Customers**
- Register and log in
- Pick a pickup and drop-off address with Google Places autocomplete and see the route on a map
- Book a ride and get live updates when a driver accepts it
- Download an invoice for the ride as a PDF

**Drivers**
- Register and log in
- See incoming ride requests in real time
- Accept a ride, follow the route on the map and mark the ride as finished

## Tech stack

- [Vue.js 2](https://v2.vuejs.org/) and [Vue Router](https://v3.router.vuejs.org/)
- [vue2-google-maps](https://github.com/xkjyeah/vue-google-maps) (Maps JavaScript API, Places, Directions)
- [axios](https://axios-http.com/) for the REST API
- [phoenix](https://www.npmjs.com/package/phoenix) JavaScript client for WebSocket channels
- [jsPDF](https://github.com/parallax/jsPDF) for invoices
- webpack 2 build (from the `vuejs-templates/webpack` template), Docker for serving the build

## Running locally

You need [Node.js](https://nodejs.org/) (tested with Node 22) and npm.

```bash
git clone https://github.com/mhkbgd/TaksifyFrontEnd.git
cd TaksifyFrontEnd
npm install
npm run dev
```

The dev server runs at <http://localhost:8080> with hot reload.

### Backend and Google Maps

The pages load without anything else, but logging in, booking and the maps need two more things:

- **The Taksify backend** (a separate Phoenix project) running on `http://localhost:4000`.
- **A Google Maps API key** with the *Maps JavaScript API*, *Places API* and *Directions API*
  turned on. Create one in the [Google Cloud console](https://console.cloud.google.com/google/maps-apis).

Pass them as environment variables when you start or build the app:

```bash
GOOGLE_MAPS_API_KEY=your_key npm run dev

# backend somewhere else
ROOT_API=http://192.168.1.10:4000/api \
WEB_SOCKET=ws://192.168.1.10:4000/socket \
GOOGLE_MAPS_API_KEY=your_key npm run dev
```

| Variable | Default | What it is |
| --- | --- | --- |
| `ROOT_API` | `http://localhost:4000/api` | Backend REST API |
| `WEB_SOCKET` | `ws://localhost:4000/socket` | Backend Phoenix socket |
| `BASE_URL` | `http://localhost:8080` | Where the frontend runs |
| `GOOGLE_MAPS_API_KEY` | *(empty)* | Google Maps JavaScript API key |

The defaults live in [`config/prod.env.js`](config/prod.env.js). On Windows (PowerShell), set
them first, for example `$env:GOOGLE_MAPS_API_KEY="your_key"; npm run dev`.

## Available scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server with hot reload on port 8080 |
| `npm run build` | Production build in `dist/` |
| `npm run build --report` | Production build plus a bundle size report |
| `npm run lint` | Lints `src/` with ESLint |

## Docker

The `Dockerfile` builds the app and serves `dist/` with `http-server` on port 8080:

```bash
docker build -t taksify-frontend \
  --build-arg ROOT_API=http://your-backend:4000/api \
  --build-arg WEB_SOCKET=ws://your-backend:4000/socket \
  --build-arg GOOGLE_MAPS_API_KEY=your_key .
docker run -p 8080:8080 taksify-frontend
```

## Project structure

```
src/
├── main.js            App setup, routes, Google Maps plugin
├── socket.js          Phoenix socket connection
└── components/
    ├── Index.vue                  Start page: choose customer or driver
    ├── CustomerRegistration.vue, CustomerLogin.vue
    ├── Customer.vue               Map, booking, live ride status, PDF invoice
    ├── DriverRegistration.vue, DriverLogin.vue
    ├── Driver.vue                 Incoming requests, accept a ride
    └── CurrentRide.vue            Route for the accepted ride, finish ride
config/                Build settings and environment variables
build/                 webpack and dev server scripts
```

## License

[MIT](LICENSE)
