export function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

export function normalizeText(str) {
  return str ? str.trim().toLowerCase() : '';
}