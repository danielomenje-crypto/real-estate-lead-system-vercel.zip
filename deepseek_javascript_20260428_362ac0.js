import { runScraper } from './scraper.js';

runScraper().then(() => {
  console.log('Scraping completed');
  process.exit(0);
}).catch(err => {
  console.error('Scraping failed:', err);
  process.exit(1);
});