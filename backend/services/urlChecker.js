const axios = require('axios');

const INTERNAL_BLACKLIST = new Set([
  'bit.ly/upi-kyc-fix',
  'tinyurl.com/upi-verify',
  'paytm-kyc-renewal.xyz'
]);

async function check(url) {
  const normalized = url.toLowerCase().replace(/^https?:\/\//, '');
  if (INTERNAL_BLACKLIST.has(normalized)) return 100;

  if (isSuspiciousShortener(url)) return 60;
  if (hasLookalikeCharacters(url)) return 85;

  try {
    const gsbResult = await googleSafeBrowsing(url);
    if (gsbResult.unsafe) return 100;
  } catch (e) {}

  return 0;
}

function isSuspiciousShortener(url) {
  return /bit\.ly|tinyurl|goo\.gl|t\.co|rb\.gy/i.test(url);
}

function hasLookalikeCharacters(url) {
  return /[а-яА-Я]/.test(url);
}

async function googleSafeBrowsing(url) {
  const key = process.env.GOOGLE_SAFE_BROWSING_API_KEY;
  if (!key) return { unsafe: false };
  const resp = await axios.post(
    `https://safebrowsing.googleapis.com/v4/threatMatches:find?key=${key}`,
    {
      client: { clientId: 'shopguard', clientVersion: '0.1' },
      threatInfo: {
        threatTypes: ['MALWARE', 'SOCIAL_ENGINEERING', 'UNWANTED_SOFTWARE'],
        platformTypes: ['ANY_PLATFORM'],
        threatEntryTypes: ['URL'],
        threatEntries: [{ url }]
      }
    }
  );
  return { unsafe: !!resp.data?.matches?.length };
}

module.exports = { check };
