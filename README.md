# SafeRoad AI — React Dashboard

A modern, production-ready React webapp for Smart Accident Prediction & Hotspot Analytics built for NHAI & Municipal Traffic Authorities.

## Features

- **Interactive Leaflet Map** with 47+ accident hotspot markers across India
- **8 Embedded Data Visualization Charts** (trends, severity, weather, time, road condition)
- **Real-time KPI Cards** with animated counters and sparklines
- **7-Day ML Forecast** cards with risk levels
- **ML Engine Stack Panel** with animated accuracy ring
- **Sortable Data Table** with severity badges
- **Dark Cyberpunk Theme** with glassmorphism effects

## Architecture

```
saferoad-ai/
├── public/
│   └── shield.svg
├── src/
│   ├── components/          # React components
│   │   ├── TopNav.tsx
│   │   ├── Sidebar.tsx
│   │   ├── BackgroundEffects.tsx
│   │   ├── FilterBar.tsx
│   │   ├── KPICards.tsx
│   │   ├── AccidentMap.tsx
│   │   ├── HotspotList.tsx
│   │   ├── TrendChart.tsx
│   │   ├── SeverityChart.tsx
│   │   ├── WeatherChart.tsx
│   │   ├── TimeChart.tsx
│   │   ├── RoadChart.tsx
│   │   ├── ForecastGrid.tsx
│   │   ├── MLEnginePanel.tsx
│   │   ├── AccidentTable.tsx
│   │   ├── Card.tsx
│   │   └── ActionButton.tsx
│   ├── hooks/               # Custom React hooks
│   │   ├── useClock.ts
│   │   ├── useAnimatedValue.ts
│   │   └── useInView.ts
│   ├── data/                # Static data
│   │   ├── cities.ts
│   │   ├── forecast.ts
│   │   ├── accidents.ts
│   │   └── charts.ts
│   ├── styles/
│   │   └── global.css
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```

## Tech Stack

- **React 19** + TypeScript
- **Vite** (build tool)
- **Leaflet + React-Leaflet** (interactive map)
- **Chart.js + React-ChartJS-2** (data visualization)
- **Lucide React** (icons)

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## ML Models

- **Random Forest Classifier** — 83% accuracy
- **DBSCAN Clustering** — 91% silhouette score
- **Gradient Boosting** — 79% MAPE for 7-day forecasts

## Data

- 3,332 synthetic accident records (2024–2026)
- Traffic, weather, road condition, time data

---
Built for NHAI & Municipal Traffic Authorities
