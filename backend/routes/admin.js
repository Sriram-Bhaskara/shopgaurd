const express = require('express');
const router = express.Router();

router.get('/stats', (req, res) => {
  res.json({
    totalShops: 52,
    totalClinics: 18,
    scamsBlocked: 143,
    rupeesSaved: 687000,
    activeTowns: 4,
    claimsPaid: 2
  });
});

router.get('/scams/trending', (req, res) => {
  res.json([
    { pattern: 'fake-kyc-update', count: 34, severity: 'high' },
    { pattern: 'upi-collect-scam', count: 28, severity: 'high' },
    { pattern: 'fake-payment-screenshot', count: 21, severity: 'medium' },
    { pattern: 'electricity-bill-overdue', count: 15, severity: 'medium' }
  ]);
});

router.post('/scams/add-pattern', (req, res) => {
  res.json({ ok: true, patternId: 'scam_' + Date.now() });
});

module.exports = router;
