const express = require('express');
const router = express.Router();

router.post('/file', (req, res) => {
  const { shopId, verdictId, amountLost, cybercrimeRefNo, bankStatementUrl } = req.body;
  if (!cybercrimeRefNo) {
    return res.status(400).json({ error: 'Cybercrime complaint acknowledgment number required' });
  }
  res.json({
    ok: true,
    claimId: 'clm_' + Date.now(),
    status: 'under_review',
    expectedPayout: Math.min(amountLost, 10000),
    reviewDeadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
  });
});

router.get('/status/:claimId', (req, res) => {
  res.json({ claimId: req.params.claimId, status: 'under_review' });
});

module.exports = router;
