module.exports = {
  tableName: 'shops',
  schema: {
    id: 'uuid primary key',
    waId: 'text unique',
    name: 'text',
    type: "text check (type in ('shop','clinic'))",
    pincode: 'text',
    language: 'text default en',
    plan: "text check (plan in ('basic','guard','clinic'))",
    joinedAt: 'timestamp default now()'
  }
};
