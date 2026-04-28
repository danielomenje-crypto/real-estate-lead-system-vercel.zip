import sqlite3 from 'sqlite3';
import path from 'path';
import fs from 'fs';
import config from './config.js';
import logger from './logger.js';

const dbDir = path.dirname(config.database.path);
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}

const db = new sqlite3.Database(config.database.path, (err) => {
  if (err) {
    logger.error('Database connection failed:', err.message);
  } else {
    logger.info('Connected to SQLite database');
    initializeTables();
  }
});

function initializeTables() {
  const createTableSQL = `
    CREATE TABLE IF NOT EXISTS leads (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      email TEXT UNIQUE,
      phone TEXT UNIQUE,
      city TEXT,
      state TEXT,
      website TEXT UNIQUE,
      youtube_url TEXT,
      linkedin_url TEXT,
      instagram_url TEXT,
      facebook_url TEXT,
      tiktok_url TEXT,
      source_url TEXT NOT NULL,
      score REAL DEFAULT 0,
      activity_level TEXT DEFAULT 'INACTIVE',
      summary TEXT,
      active_listings INTEGER DEFAULT 0,
      last_activity_date DATETIME,
      website_last_updated DATETIME,
      phone_verified BOOLEAN DEFAULT 0,
      email_verified BOOLEAN DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `;

  db.run(createTableSQL, (err) => {
    if (err) {
      logger.error('Failed to create leads table:', err.message);
    } else {
      logger.info('Leads table initialized');
      createIndexes();
    }
  });
}

function createIndexes() {
  const indexes = [
    'CREATE UNIQUE INDEX IF NOT EXISTS idx_email ON leads(email) WHERE email IS NOT NULL',
    'CREATE UNIQUE INDEX IF NOT EXISTS idx_phone ON leads(phone) WHERE phone IS NOT NULL',
    'CREATE UNIQUE INDEX IF NOT EXISTS idx_website ON leads(website) WHERE website IS NOT NULL',
    'CREATE INDEX IF NOT EXISTS idx_score ON leads(score)',
    'CREATE INDEX IF NOT EXISTS idx_activity ON leads(activity_level)',
    'CREATE INDEX IF NOT EXISTS idx_city ON leads(city)',
    'CREATE INDEX IF NOT EXISTS idx_state ON leads(state)',
    'CREATE INDEX IF NOT EXISTS idx_created ON leads(created_at)',
    'CREATE INDEX IF NOT EXISTS idx_name ON leads(name)'
  ];

  indexes.forEach(sql => {
    db.run(sql, (err) => {
      if (err) {
        logger.error('Failed to create index:', err.message);
      }
    });
  });
}

export default db;