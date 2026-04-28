import express from 'express';
import db from '../config/database.js';
import logger from '../config/logger.js';

const router = express.Router();

router.get('/', (req, res) => {
  const { search, score, state, limit = 100 } = req.query;
  let sql = `SELECT * FROM leads WHERE 1=1`;
  const params = [];

  if (search) {
    sql += ` AND (name LIKE ? OR email LIKE ? OR city LIKE ?)`;
    params.push(`%${search}%`, `%${search}%`, `%${search}%`);
  }
  if (score) {
    sql += ` AND score >= ?`;
    params.push(score);
  }
  if (state) {
    sql += ` AND state = ?`;
    params.push(state);
  }
  sql += ` ORDER BY score DESC LIMIT ?`;
  params.push(parseInt(limit));

  db.all(sql, params, (err, rows) => {
    if (err) {
      logger.error('Error fetching leads:', err);
      return res.status(500).json({ error: err.message });
    }
    res.json({ data: rows });
  });
});

router.get('/stats', (req, res) => {
  const queries = {
    total: `SELECT COUNT(*) as count FROM leads`,
    avgScore: `SELECT AVG(score) as avg FROM leads`,
    cities: `SELECT COUNT(DISTINCT city) as count FROM leads WHERE city IS NOT NULL`,
    last24Hours: `SELECT COUNT(*) as count FROM leads WHERE created_at > datetime('now', '-1 day')`
  };

  Promise.all(Object.entries(queries).map(([key, sql]) => {
    return new Promise((resolve) => {
      db.get(sql, (err, row) => {
        resolve({ key, value: row ? Object.values(row)[0] : 0 });
      });
    });
  })).then(results => {
    const stats = {};
    results.forEach(r => { stats[r.key] = r.value; });
    res.json({ data: stats });
  });
});

export default router;