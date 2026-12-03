module.exports = {
  thresholds: { red: 80, yellow: 40 },
  supportedLanguages: (process.env.SUPPORTED_LANGUAGES || 'en,hi,te,ta,mr').split(','),
  guaranteeCaps: { basic: 0, guard: 5000, clinic: 10000 }
};
