const shops = [
  { waId: '919000000001', name: "Rajesh Mobile Store", type: 'shop', pincode: '506002', language: 'te', plan: 'guard' },
  { waId: '919000000002', name: "Sneha Children Clinic", type: 'clinic', pincode: '506002', language: 'te', plan: 'clinic' },
  { waId: '919000000003', name: "Warangal General Store", type: 'shop', pincode: '506003', language: 'hi', plan: 'basic' }
];

const scamPatterns = [
  { label: 'fake-kyc', weight: 50, sampleText: 'Dear customer, your KYC expires today. Update at bit.ly/upi-kyc-fix' },
  { label: 'upi-collect-scam', weight: 60, sampleText: 'Please approve this request to cancel wrong payment of ₹5000' }
];

console.log('Seed data (demo):');
console.log(JSON.stringify({ shops, scamPatterns }, null, 2));
