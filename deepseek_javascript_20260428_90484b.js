import dotenv from 'dotenv';

dotenv.config();

export default {
  port: process.env.PORT || 3000,
  nodeEnv: process.env.NODE_ENV || 'development',
  host: process.env.HOST || 'localhost',

  database: {
    path: process.env.DB_PATH || './database/leads.db'
  },

  logging: {
    level: process.env.LOG_LEVEL || 'info',
    filePath: process.env.LOG_FILE_PATH || './logs'
  },

  scraping: {
    intervalMinutes: parseInt(process.env.SCRAPE_INTERVAL_MINUTES) || 30,
    maxLeadsPerScrape: parseInt(process.env.MAX_LEADS_PER_SCRAPE) || 100,
    timeoutMs: parseInt(process.env.SCRAPE_TIMEOUT_MS) || 30000,
    delayMin: parseInt(process.env.REQUEST_DELAY_MIN_MS) || 2000,
    delayMax: parseInt(process.env.REQUEST_DELAY_MAX_MS) || 5000
  },

  webhook: {
    url: process.env.WEBHOOK_URL || '',
    enabled: process.env.WEBHOOK_ENABLED === 'true'
  },

  openai: {
    apiKey: process.env.OPENAI_API_KEY || '',
    enabled: process.env.ENABLE_AI_SUMMARY === 'true'
  },

  rateLimit: {
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 900000,
    maxRequests: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 100
  }
};