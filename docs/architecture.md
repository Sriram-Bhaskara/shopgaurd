# ShopGuard Architecture

## High-level flow

```
Shopkeeper's WhatsApp
       │ forwards message/screenshot
       ▼
WhatsApp Business API (Meta Cloud API)
       │ webhook
       ▼
┌────────────────────────────────────────┐
│          BACKEND (Node.js + Express)   │
│                                        │
│  routes/webhook  ──▶  services/        │
│                       messageRouter    │
│                            │           │
│      ┌─────────────────────┼──────────┐│
│      ▼                     ▼          ▼│
│  urlChecker          textRules   paymentImageAnalyzer
│  (GSB + PhishTank)   (regex DB)  (OCR of photo sent via WhatsApp)
│      │                     │          │
│      └─────────────┬───────┴──────────┘
│                    ▼                   │
│              crowdLayer                │
│         (pincode + 24h window)         │
│                    ▼                   │
│              verdict engine            │
│           score → RED/YELLOW/GREEN     │
│                    ▼                   │
│            responseBuilder             │
│         (text + voice, regional)       │
└───────────────────┬────────────────────┘
                    ▼
           whatsappClient → shopkeeper reply

Side channels:
 • PostgreSQL      → shops, reports, claims
 • Razorpay        → ₹99/199/399 subscriptions
 • Insurance API   → Digit/Acko claim relay
 • Admin React UI  → ops team + pilot sponsors
```

## Detection math

```
total_score = max(url_score, text_score, screenshot_score) + crowd_boost

url_score     ∈ [0, 100]   Google Safe Browsing + PhishTank + internal blacklist
text_score    ∈ [0, 100]   200+ regex patterns × weights + urgency multiplier
image_score   ∈ [0, 100]   OCR of photo sent via WhatsApp + rule checks
                           (UTR present? time present? bank logo? amount? edited?)
crowd_boost   ∈ [0, 30]    0 if unseen, +10 if 1 nearby report, +30 if 3+

verdict:
  score ≥ 80 → 🔴 RED   (scam, hard block advice)
  score ≥ 40 → 🟡 YELLOW (caution, verify first)
  else        → 🟢 GREEN (safe, no signs)
```

## Insurance-backed guarantee flow

```
Safe verdict → Shopkeeper acts on it → loss occurs
  → Shop files cybercrime complaint (1930 / cybercrime.gov.in)
  → Shop sends bot "help" + complaint ref no + bank statement
  → Claim stored in /claims/file
  → Ops reviews within 7 days
  → Payout via insurance partner (Digit/Acko) up to plan cap
```

## Security of the service itself

- All webhook calls verified with `WHATSAPP_VERIFY_TOKEN`.
- No PII stored beyond phone number, pincode, plan.
- Shopkeepers only see their own verdicts; admin dashboard is role-gated.
- API keys live in `.env`, never committed; `.env.example` ships names only.
- DPDP Act compliance: data retention 90 days, user-initiated delete via bot command.
