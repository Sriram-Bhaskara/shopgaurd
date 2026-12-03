const SCAM_PATTERNS = [
  { pattern: /kyc\s+(expir|update|renew)/i, weight: 50, lang: 'en', label: 'fake-kyc' },
  { pattern: /block.*upi|upi.*block/i, weight: 50, lang: 'en', label: 'upi-block-threat' },
  { pattern: /approve.*request|cancel.*wrong\s+payment/i, weight: 60, lang: 'en', label: 'collect-request-scam' },
  { pattern: /click\s+(here|link).*verify/i, weight: 40, lang: 'en', label: 'phishing-click' },
  { pattern: /electricity\s+bill.*overdue|disconnect/i, weight: 55, lang: 'en', label: 'fake-electricity' },
  { pattern: /केवाईसी.*समाप्त/i, weight: 50, lang: 'hi', label: 'fake-kyc-hi' },
  { pattern: /ఖాతా.*బ్లాక్/i, weight: 50, lang: 'te', label: 'account-block-te' },
  { pattern: /otp.*share|share.*otp/i, weight: 70, lang: 'en', label: 'otp-request' },
  { pattern: /lottery|winner|congratulat/i, weight: 45, lang: 'en', label: 'lottery-scam' },
  { pattern: /gold.*loan.*agent/i, weight: 40, lang: 'en', label: 'fake-gold-loan' }
];

const URGENCY_WORDS = /urgent|immediately|last\s+day|within\s+\d+\s+(hour|minute)|expir/gi;

function evaluate(text) {
  let score = 0;
  const matches = [];
  for (const rule of SCAM_PATTERNS) {
    if (rule.pattern.test(text)) {
      score += rule.weight;
      matches.push(rule.label);
    }
  }
  const urgencyHits = (text.match(URGENCY_WORDS) || []).length;
  score += urgencyHits * 10;
  return Math.min(score, 100);
}

module.exports = { evaluate, SCAM_PATTERNS };
