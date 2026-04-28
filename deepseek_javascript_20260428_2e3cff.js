export class DuplicateDetector {
  static async findDuplicate(newLead, existingLeads = []) {
    const exact = this.findExactMatch(newLead, existingLeads);
    if (exact) {
      return { duplicate: exact, similarity: 1.0, method: 'exact' };
    }

    const fuzzy = this.findFuzzyMatch(newLead, existingLeads);
    if (fuzzy) {
      return fuzzy;
    }
    return null;
  }

  static findExactMatch(newLead, existingLeads) {
    return existingLeads.find(existing => {
      if (newLead.email && existing.email && newLead.email.toLowerCase() === existing.email.toLowerCase()) {
        return true;
      }
      if (newLead.website && existing.website && this.normalizeUrl(newLead.website) === this.normalizeUrl(existing.website)) {
        return true;
      }
      if (newLead.phone && existing.phone && this.normalizePhone(newLead.phone) === this.normalizePhone(existing.phone)) {
        return true;
      }
      return false;
    });
  }

  static findFuzzyMatch(newLead, existingLeads) {
    const matches = existingLeads
      .map(existing => ({
        lead: existing,
        score: this.calculateSimilarity(newLead, existing)
      }))
      .filter(m => m.score > 0.75)
      .sort((a, b) => b.score - a.score);

    if (matches.length > 0) {
      return {
        duplicate: matches[0].lead,
        similarity: matches[0].score,
        method: 'fuzzy'
      };
    }
    return null;
  }

  static calculateSimilarity(lead1, lead2) {
    let matchScore = 0;
    let totalCriteria = 0;

    if (lead1.name && lead2.name) {
      totalCriteria++;
      matchScore += this.stringSimilarity(lead1.name.toLowerCase(), lead2.name.toLowerCase());
    }

    if (lead1.city && lead2.city && lead1.state && lead2.state) {
      totalCriteria++;
      if (lead1.city.toLowerCase() === lead2.city.toLowerCase() && lead1.state === lead2.state) {
        matchScore += 1;
      }
    }

    if (lead1.email && lead2.email) {
      totalCriteria++;
      const d1 = lead1.email.split('@')[1];
      const d2 = lead2.email.split('@')[1];
      if (d1 === d2) matchScore += 0.7;
    }

    if (lead1.phone && lead2.phone) {
      totalCriteria++;
      const p1 = this.normalizePhone(lead1.phone).substring(0, 6);
      const p2 = this.normalizePhone(lead2.phone).substring(0, 6);
      if (p1 === p2) matchScore += 0.6;
    }

    if (lead1.website && lead2.website) {
      totalCriteria++;
      const w1 = this.extractDomain(lead1.website);
      const w2 = this.extractDomain(lead2.website);
      if (w1 && w2 && w1 === w2) matchScore += 1;
    }

    return totalCriteria > 0 ? matchScore / totalCriteria : 0;
  }

  static stringSimilarity(s1, s2) {
    const longer = s1.length > s2.length ? s1 : s2;
    const shorter = s1.length > s2.length ? s2 : s1;
    const editDistance = this.levenshteinDistance(longer, shorter);
    return (longer.length - editDistance) / longer.length;
  }

  static levenshteinDistance(s1, s2) {
    const m = s1.length, n = s2.length;
    const dp = Array(m + 1).fill().map(() => Array(n + 1).fill(0));
    for (let i = 0; i <= m; i++) dp[i][0] = i;
    for (let j = 0; j <= n; j++) dp[0][j] = j;
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        if (s1[i - 1] === s2[j - 1]) {
          dp[i][j] = dp[i - 1][j - 1];
        } else {
          dp[i][j] = Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]) + 1;
        }
      }
    }
    return dp[m][n];
  }

  static normalizeUrl(url) {
    try {
      const urlObj = new URL(url.startsWith('http') ? url : `https://${url}`);
      return urlObj.hostname;
    } catch {
      return url.toLowerCase();
    }
  }

  static extractDomain(url) {
    try {
      const urlObj = new URL(url.startsWith('http') ? url : `https://${url}`);
      return urlObj.hostname.replace(/^www\./, '');
    } catch {
      return null;
    }
  }

  static normalizePhone(phone) {
    return phone.replace(/\D/g, '');
  }
}