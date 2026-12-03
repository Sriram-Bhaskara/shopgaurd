const recentReports = [];

async function check(evidence, shopId) {
  const shop = await getShop(shopId);
  if (!shop) return 0;

  const now = Date.now();
  const windowMs = 24 * 60 * 60 * 1000;
  const key = evidence.map(e => e.value || '').join('|');

  const nearby = recentReports.filter(r =>
    r.pincode === shop.pincode &&
    r.key === key &&
    (now - r.ts) < windowMs
  );

  if (nearby.length >= 3) return 30;
  if (nearby.length >= 1) return 10;
  return 0;
}

async function report(evidence, shopId) {
  const shop = await getShop(shopId);
  if (!shop) return;
  const key = evidence.map(e => e.value || '').join('|');
  recentReports.push({ pincode: shop.pincode, key, ts: Date.now() });
}

async function getShop(shopId) {
  return { pincode: '506002', name: 'demo-shop' };
}

module.exports = { check, report };
