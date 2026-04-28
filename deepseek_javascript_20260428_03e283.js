import axios from 'axios';
import cheerio from 'cheerio';
import { processNewLead } from '../services/leadProcessor.js';
import logger from '../config/logger.js';
import config from '../config/config.js';

// Mock scraper for demonstration - replace with actual source
export async function runScraper() {
  logger.info('Starting lead scrape...');
  const mockLeads = [
    {
      name: 'John Smith Realty',
      email: 'john@smithrealty.com',
      phone: '555-123-4567',
      city: 'Austin',
      state: 'TX',
      website: 'smithrealty.com',
      source_url: 'https://example.com/lead1',
      active_listings: 12,
      last_activity_date: new Date().toISOString()
    },
    {
      name: 'Maria Garcia Homes',
      email: 'maria@garciahomes.com',
      phone: '555-987-6543',
      city: 'Miami',
      state: 'FL',
      website: 'garciahomes.com',
      source_url: 'https://example.com/lead2',
      active_listings: 5
    }
  ];

  const saved = [];
  for (const lead of mockLeads.slice(0, config.scraping.maxLeadsPerScrape)) {
    try {
      const result = await processNewLead(lead);
      if (result.status === 'new') saved.push(result.lead);
      await new Promise(r => setTimeout(r, Math.random() * 2000 + 1000));
    } catch (err) {
      logger.error(`Failed to process lead ${lead.email}:`, err);
    }
  }
  logger.info(`Scrape completed: ${saved.length} new leads saved`);
  return { saved: saved.length, total: saved.length };
}