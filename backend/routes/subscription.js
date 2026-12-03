const express = require('express');
const router = express.Router();

const PLANS = {
  basic: { price: 99, name: 'Shop Basic', coverage: 0 },
  guard: { price: 199, name: 'Shop Guard', coverage: 5000 },
  clinic: { price: 399, name: 'Clinic Guard', coverage: 10000 }
};

router.get('/plans', (req, res) => res.json(PLANS));

router.post('/create', (req, res) => {
  const { shopId, plan } = req.body;
  if (!PLANS[plan]) return res.status(400).json({ error: 'Invalid plan' });
  res.json({
    ok: true,
    subscriptionId: 'sub_' + Date.now(),
    shopId,
    plan: PLANS[plan],
    nextBilling: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
  });
});

router.post('/webhook/razorpay', (req, res) => {
  res.sendStatus(200);
});

module.exports = router;
