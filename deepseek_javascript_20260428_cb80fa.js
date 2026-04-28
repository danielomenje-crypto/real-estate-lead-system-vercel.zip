import db from '../config/database.js';
import logger from '../config/logger.js';
import { ActivityDetector } from './activityDetector.js';
import { DuplicateDetector } from './duplicateDetector.js';

export async function processNewLead(leadData) {
  return new Promise((resolve, reject) => {
    // Check for duplicates
    db.all(`SELECT * FROM leads WHERE email = ? OR phone = ? OR website = ?`,
      [leadData.email, leadData.phone, leadData.website], async (err, existing) => {
        if (err) return reject(err);
        
        const duplicate = await DuplicateDetector.findDuplicate(leadData, existing);
        if (duplicate) {
          logger.info(`Duplicate lead found: ${duplicate.method} match`);
          return resolve({ status: 'duplicate', existing: duplicate.duplicate });
        }

        const activity = ActivityDetector.detectActivity(leadData);
        const finalLead = {
          ...leadData,
          score: activity.score,
          activity_level: activity.classification,
          summary: activity.indicators.join(', ')
        };

        const columns = Object.keys(finalLead);
        const placeholders = columns.map(() => '?').join(',');
        const values = columns.map(k => finalLead[k]);

        db.run(`INSERT INTO leads (${columns.join(',')}) VALUES (${placeholders})`, values, function(err) {
          if (err) return reject(err);
          resolve({ status: 'new', id: this.lastID, lead: finalLead });
        });
      });
  });
}