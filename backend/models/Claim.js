module.exports = {
  tableName: 'claims',
  schema: {
    id: 'uuid primary key',
    shopId: 'uuid references shops(id)',
    verdictId: 'uuid references reports(id)',
    amountLost: 'int',
    cybercrimeRefNo: 'text not null',
    bankStatementUrl: 'text',
    status: "text check (status in ('under_review','approved','rejected','paid'))",
    payout: 'int',
    createdAt: 'timestamp default now()'
  }
};
