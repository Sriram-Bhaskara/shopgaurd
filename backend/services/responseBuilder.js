const MESSAGES = {
  RED: {
    en: '🔴 SCAM. Do not click, do not approve, do not share any OTP or PIN. Delete this message.',
    hi: '🔴 धोखा। क्लिक न करें, OTP साझा न करें, संदेश हटा दें।',
    te: '🔴 మోసం. క్లిక్ చేయవద్దు, OTP పంచుకోవద్దు.'
  },
  YELLOW: {
    en: '🟡 CAUTION. This looks suspicious. Verify with your bank SMS before any action.',
    hi: '🟡 सावधान। बैंक SMS से पुष्टि करें।',
    te: '🟡 జాగ్రత్త. బ్యాంక్ SMS తో నిర్ధారించండి.'
  },
  GREEN: {
    en: '🟢 SAFE. No scam signs found.',
    hi: '🟢 सुरक्षित। कोई धोखा संकेत नहीं।',
    te: '🟢 సురక్షితం. మోసం సంకేతాలు లేవు.'
  }
};

function build(verdict, evidence, name) {
  const lang = 'en';
  let text = MESSAGES[verdict][lang];
  const reasons = evidence.filter(e => e.score > 20).map(e => e.type).join(', ');
  if (reasons && verdict !== 'GREEN') text += `\n\nReason: ${reasons}.`;
  if (name && verdict === 'RED') text += `\n\n${name}, stay safe — ShopGuard protected you.`;
  return { text, voiceUrl: null };
}

module.exports = { build };
