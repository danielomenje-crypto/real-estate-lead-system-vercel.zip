import express from 'express';
import { runScraper } from '../jobs/scraper.js';
import logger from '../config/logger.js';

const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const result = await runScraper();
    res.json({ success: true, results: result });
  } catch (error) {
    logger.error('Scrape failed:', error);
    res.status(500).json({ error: error.message });
  }
});

export default router;