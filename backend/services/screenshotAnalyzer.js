async function analyze(imageId) {
  const ocrText = await mockOcr(imageId);
  let score = 0;
  const details = [];

  const utr = ocrText.match(/\b\d{12}\b/);
  if (!utr) { score += 40; details.push('missing-utr'); }

  const time = ocrText.match(/\d{1,2}:\d{2}\s*(am|pm)?/i);
  if (!time) { score += 20; details.push('missing-timestamp'); }

  const hasBankName = /phonepe|google\s*pay|paytm|bhim|hdfc|sbi|icici/i.test(ocrText);
  if (!hasBankName) { score += 30; details.push('no-bank-logo-text'); }

  const amount = ocrText.match(/₹\s*[\d,]+/);
  if (!amount) { score += 20; details.push('no-amount'); }

  const blurScore = detectBlur(imageId);
  if (blurScore > 0.5) { score += 25; details.push('blurry-or-edited'); }

  const screenGlare = detectScreenGlare(imageId);
  if (screenGlare) { details.push('photo-of-screen-detected'); }

  return { score: Math.min(score, 100), details, ocrText };
}

async function mockOcr(imageId) {
  return 'Payment Successful ₹2,400 to Ramesh Stores UPI Ref 847293018475';
}

function detectBlur(imageId) {
  return 0.1;
}

function detectScreenGlare(imageId) {
  return true;
}

module.exports = { analyze };
