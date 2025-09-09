## Waterless PV Panel Cleaning Optimization Dashboard

An end-to-end, demo-ready platform for monitoring and optimizing waterless solar panel cleaning operations across multiple farms. The app uses a 2D map (Leaflet), rich analytics (Recharts), mock realtime feeds, AI-style insights (mock model), and a 3D digital-twin scaffold (React Three Fiber). All external data is mocked so you can evaluate UX and flows without API keys.

### Quick Start

```bash
# Install dependencies (Node 20.19+ or 22.12+ recommended)
cd web-cleaning-dashboard
npm i

# Dev server (uses the local Vite binary)
npm run dev

# If you are on WSL and want to bind to all interfaces using the system node:
bash -lc "cd web-cleaning-dashboard && /usr/bin/node -v && /usr/bin/node ./node_modules/vite/bin/vite.js --port 5173 --host 0.0.0.0"
```

### Technology Stack
- React 18 with functional components and hooks
- Vite 7 for fast dev/build
- Tailwind CSS for styling + custom utility classes
- Leaflet + React-Leaflet for maps and interactions
- Recharts for analytics and mini charts
- React Icons for UI icons
- React Three Fiber (r3f) + drei (scaffolded 3D view)

---

## Features Overview (Phases)

### Phase 1 – Satellite & Realtime
- Satellite Layer (`src/components/Satellite/SatelliteLayer.jsx`)
  - Toggleable overlays (Sentinel-2 mock tiles, MODIS AOD heat overlay, Dust Index placeholder)
  - Opacity sliders per layer
  - Time slider (historical playback demo)
  - AOD is rendered as a map-aligned grid with a smooth green→yellow→red scale

- Dust Forecast Widget (`src/components/Weather/DustForecastWidget.jsx`)
  - Compact sparkline of a 7‑day hourly dust severity forecast
  - Gradient legend indicating severity

- Realtime Simulation (`src/services/realtimeData.js`)
  - Simulates websocket-style updates using intervals:
    - Efficiency updates (5s)
    - Weather updates (30s)
    - Robot positions (2s)
    - Alerts (random)
  - Updates surface in the UI (e.g., subtle KPI nudges for the selected farm)

- Satellite Data Panel (`src/components/Satellite/SatelliteDataPanel.jsx`)
  - Current AOD, NDVI, cloud cover, surface temperature anomaly
  - Sparkline mini charts for quick trends

Notes on satellites (mocked):
- Sentinel‑2 – high-resolution multispectral imagery (we demo with public basemap tiles as a stand‑in).
- MODIS AOD – Aerosol Optical Depth proxy for dust/haze (we generate a synthetic AOD grid).
- Dust Index – simplified severity indication derived from the synthetic forecast.

### Phase 2 – AI/ML & Vision (Mocked)
- Soiling Predictor (`src/services/ai/SoilingPredictor.js`)
  - Deterministic mock model that uses recent efficiency, weather, and dust signals to produce:
    - 7‑day efficiency prediction
    - Confidence score
    - Optimal cleaning day
    - Estimated energy loss if not cleaned

- Predictive Dashboard (`src/components/AI/PredictiveDashboard.jsx`)
  - Displays predicted efficiency curve
  - Simple cleaning ROI calculator and recommendation
  - Basic failure risk placeholders

- Panel Inspector (`src/components/AI/PanelInspector.jsx`)
  - Drag & drop image
  - Simulated processing + random detections (soiling patches/cracks/hotspots/bird droppings)
  - Overlays rectangles/markers with confidence and recommendations

- Insights Generator (`src/components/AI/InsightsGenerator.jsx`)
  - Template‑based natural‑language insights with severity and actions

### Phase 3 – 3D Digital Twin (Scaffold)
- Solar Farm 3D (`src/components/DigitalTwin/SolarFarm3D.jsx`)
  - React Three Fiber scene with instanced-like panel meshes (limited count for demo)
  - Orbit controls, basic lighting

- Heatmap Overlay (`src/components/DigitalTwin/HeatmapOverlay.jsx`)
  - Colorizes panels by efficiency/temperature/soiling/power (demo renderers)

- Cleaning Robots (`src/components/DigitalTwin/CleaningRobots.jsx`)
  - Simple animated robots traversing row paths

- Environment Effects (`src/components/DigitalTwin/EnvironmentEffects.jsx`)
  - Animated directional “sun” for day cycle visualization

- Twin Dashboard (`src/components/DigitalTwin/TwinDashboard.jsx`)
  - 3D viewport + side controls scaffold

---

## Data & Mock Services

### Per‑Farm Unique Data
`src/data/farmsData.js` uses seeded generators so each farm has distinct:
- Performance time‑series (efficiency, dust, weather, irradiance)
- KPIs (current efficiency, soiling loss, last cleaning)
- Cleaning logs and alerts

### Mock Generators
`src/utils/mockDataGenerator.js` provides utilities for:
- AOD grid generation with spatial correlation
- 7‑day dust forecast (hourly) with spikes
- NDVI trends and efficiency series
- 3D scene layout (panel grid + robot paths)

### Mock API Wrapper
`src/services/mockAPI.js` returns synthetic datasets with realistic delays to mimic remote calls.

---

## UI Structure

```
src/
├─ components/
│  ├─ Layout/Sidebar.jsx, MainContent.jsx
│  ├─ Map/FarmMap.jsx, FarmMarker.jsx
│  ├─ Dashboard/ (Performance, Cleaning, AI, Environment tabs)
│  ├─ Satellite/ (SatelliteLayer, SatelliteDataPanel)
│  ├─ Weather/DustForecastWidget.jsx
│  ├─ AI/ (PanelInspector, PredictiveDashboard, InsightsGenerator)
│  └─ DigitalTwin/ (SolarFarm3D, HeatmapOverlay, CleaningRobots, EnvironmentEffects, TwinDashboard)
├─ services/ (realtimeData.js, mockAPI.js, ai/SoilingPredictor.js)
├─ data/farmsData.js
└─ utils/mockDataGenerator.js
```

---

## Controls & Interactions
- Map
  - Click a marker to open the dashboard modal
  - Satellite controls: toggle layers, adjust opacities, scrub time
- Dashboard
  - Tabs: Performance (KPIs + multi‑line chart), Cleaning Log (sortable, export), AI (alerts & ROI), Environment (4 charts)
- Realtime
  - Subtle KPI changes for selected farm; random alerts; mock robot movements
- 3D (scaffold)
  - Orbit camera, preset buttons (non‑persisted demo)

---

## Styling & Theming
- Tailwind CSS + custom utilities (added through the Tailwind plugin hook):
  - `.satellite-overlay` – multiply blend + opacity for tiles
  - `.heatmap-gradient` – green → amber → red gradient bar
  - `.glass-effect` – subtle blurred panels for overlays

---

## Troubleshooting
- Blank page / console errors
  - Ensure Node is 20.19+ or 22.12+ (Vite 7 requirement)
  - If WSL has multiple Node installations, prefer the system `/usr/bin/node` for dev
  - Clear caches: `rm -rf node_modules .vite` then reinstall
- Map overlays misaligned
  - Pan/zoom once to trigger grid recompute; ensure MODIS AOD is enabled

---

## License
This project is intended for demo/prototyping purposes. Replace mock data and services with real integrations as needed.

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
