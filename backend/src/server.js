import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { createServer } from 'http';
import { Server as SocketIOServer } from 'socket.io';
import { connectDB } from './utils/db.js';
import metrics from './routes/metrics.js';
import leakRadar from './routes/leakRadar.js';
import simulator from './routes/simulator.js';
import reports from './routes/reports.js';
import { notFound, errorHandler } from './utils/errors.js';
import { setupSockets } from './socket.js';

const app = express();
app.use(express.json());
const allowed = (process.env.CORS_ORIGIN||'*').split(',').map(s=>s.trim());
app.use(cors({ origin: (origin, cb)=> cb(null, true) })); // permissive for dev

app.use('/api/metrics', metrics);
app.use('/api/leak-radar', leakRadar);
app.use('/api/simulator', simulator);
app.use('/api/reports', reports);

app.use(notFound);
app.use(errorHandler);

const httpServer = createServer(app);
const io = new SocketIOServer(httpServer, { cors: { origin: '*' } });
setupSockets(io);

const PORT = process.env.PORT || 4000;
connectDB(process.env.MONGODB_URI || 'mongodb://localhost:27017/revenue_guardian')
  .then(()=> httpServer.listen(PORT, ()=> console.log(`🚀 API http://localhost:${PORT}`)))
  .catch(console.error);
