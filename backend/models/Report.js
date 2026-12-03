module.exports = {
  tableName: 'reports',
  schema: {
    id: 'uuid primary key',
    shopId: 'uuid references shops(id)',
    verdict: "text check (verdict in ('RED','YELLOW','GREEN'))",
    score: 'int',
    evidence: 'jsonb',
    createdAt: 'timestamp default now()'
  }
};
