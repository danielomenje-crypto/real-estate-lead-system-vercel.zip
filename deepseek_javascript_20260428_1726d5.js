import logger from '../config/logger.js';

export class ActivityDetector {
  static detectActivity(lead) {
    let score = 0;
    const indicators = [];

    if (lead.email && this.isRealEstateDomain(lead.email)) {
      score += 2;
      indicators.push('Real estate email domain');
    }

    if (lead.last_activity_date) {
      const daysSince = this.daysSinceDate(lead.last_activity_date);
      if (daysSince <= 7) {
        score += 3;
        indicators.push('Very recent activity (<7 days)');
      } else if (daysSince <= 30) {
        score += 2;
        indicators.push('Recent activity (<30 days)');
      } else if (daysSince <= 90) {
        score += 1;
        indicators.push('Moderate activity (<90 days)');
      }
    }

    const socialLinks = [
      lead.youtube_url,
      lead.linkedin_url,
      lead.instagram_url,
      lead.facebook_url,
      lead.tiktok_url
    ].filter(Boolean).length;

    if (socialLinks >= 3) {
      score += 2;
      indicators.push('Strong social media presence');
    } else if (socialLinks >= 2) {
      score += 1.5;
      indicators.push('Multiple social media presence');
    } else if (socialLinks >= 1) {
      score += 0.5;
      indicators.push('Basic social media presence');
    }

    if (lead.active_listings && lead.active_listings > 0) {
      score += Math.min(lead.active_listings, 2);
      indicators.push(`${lead.active_listings} active listings`);
    }

    if (lead.website) {
      score += 1;
      indicators.push('Active website');
    }

    if (lead.website_last_updated) {
      const daysSince = this.daysSinceDate(lead.website_last_updated);
      if (daysSince <= 30) {
        score += 0.5;
        indicators.push('Recently updated website');
      }
    }

    if (lead.phone_verified) {
      score += 0.5;
      indicators.push('Verified phone');
    }

    if (lead.email_verified) {
      score += 0.5;
      indicators.push('Verified email');
    }

    const finalScore = Math.min(score, 10);
    return {
      score: parseFloat(finalScore.toFixed(1)),
      indicators,
      classification: this.classify(finalScore),
      confidence: (finalScore / 10).toFixed(2)
    };
  }

  static classify(score) {
    if (score >= 8) return 'VERY_ACTIVE';
    if (score >= 6) return 'ACTIVE';
    if (score >= 3) return 'MODERATE';
    return 'INACTIVE';
  }

  static isRealEstateDomain(email) {
    const domain = email.split('@')[1].toLowerCase();
    const rePatterns = [
      'realtor.com', 'realty.com', 'kw.com', 'coldwellbanker.com',
      'sothebys.com', 'realestate', 'remax', 'century21', 'zillow'
    ];
    return rePatterns.some(pattern => domain.includes(pattern));
  }

  static daysSinceDate(dateStr) {
    const date = new Date(dateStr);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }
}