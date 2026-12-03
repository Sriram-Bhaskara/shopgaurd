require('dotenv').config();
const express = require('express');
const webhookRoutes = require('./routes/webhook');
const adminRoutes = require('./routes/admin');
const subscriptionRoutes = require('./routes/subscription');
const claimsRoutes = require('./routes/claims');

const app = express();
app.use(express.json());

app.get('/health', (req, res) => res.json({ status: 'ok', service: 'ShopGuard' }));

app.use('/webhook', webhookRoutes);
app.use('/admin', adminRoutes);
app.use('/subscription', subscriptionRoutes);
app.use('/claims', claimsRoutes);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`ShopGuard backend running on port ${PORT}`);
});
