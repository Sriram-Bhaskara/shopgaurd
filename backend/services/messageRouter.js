const urlChecker = require('./urlChecker');
const textRules = require('./textRules');
const paymentImageAnalyzer = require('./screenshotAnalyzer');
const crowdLayer = require('./crowdLayer');
const responseBuilder = require('./responseBuilder');
const whatsappClient = require('./whatsappClient');

async function handle(message, contact) {
  const shopId = contact?.wa_id;
  let scores = { url: 0, text: 0, image: 0 };
  let evidence = [];

  if (message.type === 'text') {
    const text = message.text.body;
    const urls = extractUrls(text);
    if (urls.length) {
      scores.url = await urlChecker.check(urls[0]);
      evidence.push({ type: 'url', value: urls[0], score: scores.url });
    }
    scores.text = textRules.evaluate(text);
    evidence.push({ type: 'text', score: scores.text });
  } else if (message.type === 'image') {
    const result = await paymentImageAnalyzer.analyze(message.image.id);
    scores.image = result.score;
    evidence.push({ type: 'payment-image', score: result.score, details: result.details });
  }

  const crowdBoost = await crowdLayer.check(evidence, shopId);
  const totalScore = Math.max(scores.url, scores.text, scores.image) + crowdBoost;

  const verdict = verdictFromScore(totalScore);
  const reply = responseBuilder.build(verdict, evidence, contact?.profile?.name);

  await whatsappClient.sendText(shopId, reply.text);
  if (reply.voiceUrl) await whatsappClient.sendVoice(shopId, reply.voiceUrl);
}

function verdictFromScore(score) {
  if (score >= 80) return 'RED';
  if (score >= 40) return 'YELLOW';
  return 'GREEN';
}

function extractUrls(text) {
  const re = /(https?:\/\/[^\s]+|bit\.ly\/[^\s]+|tinyurl\.com\/[^\s]+)/gi;
  return text.match(re) || [];
}

module.exports = { handle };
