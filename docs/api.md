# ShopGuard API

Base URL: `http://localhost:4000`

## Public

### `GET /health`
Health check. Returns `{ status: 'ok', service: 'ShopGuard' }`.

## WhatsApp webhook

### `GET /webhook`
Meta Cloud API verification handshake. Checks `hub.verify_token` against `WHATSAPP_VERIFY_TOKEN`.

### `POST /webhook`
Receives incoming WhatsApp messages. Routes to `services/messageRouter` which produces a verdict and replies.

## Admin (role-gated in prod)

### `GET /admin/stats`
Returns pilot numbers: shops, clinics, scams blocked, rupees saved, towns, claims.

### `GET /admin/scams/trending`
Top scam patterns in the last 7 days.

### `POST /admin/scams/add-pattern`
Ops team adds a new regex pattern discovered in the wild.

## Subscriptions

### `GET /subscription/plans`
Returns the 3 plans: basic (₹99), guard (₹199), clinic (₹399).

### `POST /subscription/create`
Body: `{ shopId, plan }`. Returns subscription id and next billing date.

### `POST /subscription/webhook/razorpay`
Razorpay payment webhook.

## Claims (insurance guarantee)

### `POST /claims/file`
Body: `{ shopId, verdictId, amountLost, cybercrimeRefNo, bankStatementUrl }`.
Requires a valid cybercrime complaint acknowledgment number. Returns claim id and expected payout.

### `GET /claims/status/:claimId`
Current status: `under_review | approved | rejected | paid`.
