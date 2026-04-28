import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import config from './src/config/config.js';
import logger from './src/config/logger.js';
import './src/config/database.js';
import leadsRoutes from './src/routes/leads.js';
import scrapeRoutes from './src/routes/scrape.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.get('/health', (req, res) => {
  res.json({ status: 'healthy', timestamp: new Date().toISOString() });
});

app.use('/api/leads', leadsRoutes);
app.use('/api/scrape', scrapeRoutes);

app.listen(config.port, () => {
  logger.info(`Server running on http://${config.host}:${config.port}`);
});