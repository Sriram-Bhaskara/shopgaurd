const axios = require('axios');

const API = 'https://graph.facebook.com/v18.0';

async function sendText(to, body) {
  const phoneId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  const token = process.env.WHATSAPP_ACCESS_TOKEN;
  if (!phoneId || !token) {
    console.log(`[mock-whatsapp] to ${to}: ${body}`);
    return;
  }
  await axios.post(
    `${API}/${phoneId}/messages`,
    { messaging_product: 'whatsapp', to, type: 'text', text: { body } },
    { headers: { Authorization: `Bearer ${token}` } }
  );
}

async function sendVoice(to, url) {
  console.log(`[mock-whatsapp-voice] to ${to}: ${url}`);
}

module.exports = { sendText, sendVoice };
