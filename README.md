# Revenue Guardian (MERN) — v1.2 (Proxy + Fresh UI)

Sales analytics with **Leak Radar** (anomaly + contribution) and **What‑If Simulator**.
This version includes Vite proxy + relative API base and visible error banners.

## Run

### 0) MongoDB
- Local: `docker compose up -d` (starts mongo:6 at mongodb://localhost:27017)
- Atlas: put your connection string in `backend/.env`

### 1) Backend
```bash
cd backend
cp .env.example .env
# edit MONGODB_URI as needed
npm i
npm run seed   # populate 2 years of data
npm run dev    # http://localhost:4000
```

### 2) Frontend
```bash
cd ../frontend
npm i
npm start      # http://localhost:5173
```
Vite proxies `/api/*` to `http://localhost:4000` automatically.

## API (examples)
- `/api/metrics/summary?start=2025-08-19&end=2025-09-18`
- `/api/metrics/timeseries?metric=revenue&start=2025-08-19&end=2025-09-18`
- `/api/metrics/top-products?start=...&end=...&limit=5`
- `/api/leak-radar/scan?start=...&end=...&metric=revenue`
- `/api/leak-radar/contributions?date=YYYY-MM-DD`
- `POST /api/simulator/run`

## Notes
- Dev CORS is permissive in `server.js`.
- Frontend uses relative `/api` base so you avoid CORS headaches.
