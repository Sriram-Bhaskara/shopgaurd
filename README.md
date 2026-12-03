# ShopGuard

**India's first fraud shield for small clinics and shops — with a money-back safety promise.**

A WhatsApp-based protection service that helps small merchants in tier-2 towns detect phishing, UPI fraud, fake payment screenshots, and collect-request scams. Every "safe" verdict is backed by an insurance-backed refund guarantee.

---

## The problem

Small shops and clinics in tier-2 towns lose money daily to phishing and UPI fraud. They have no IT staff, no fraud team, and no one to call. India lost ₹11,000+ crore to cyber fraud in 2023–24, and small merchants are the fastest-growing victim group.

## The solution

A WhatsApp bot that:
- Checks suspicious links, SMS, and **photos of payment screens** in 5 seconds.
- At the counter, the shopkeeper simply snaps a photo of the customer's phone showing the payment, sends it on WhatsApp — the bot confirms or rejects it instantly.
- Replies in the local language, with voice notes for low-literacy owners.
- Broadcasts scam alerts across shops in the same pincode.
- Refunds up to ₹10,000 if a "safe" verdict turns out to be wrong.

## Who it's for

- Small shops (kirana, mobile, general stores) — ₹99–₹199/month
- Small clinics, pharmacies, labs — ₹399/month

## Tech stack

| Layer | Tech |
|---|---|
| Messaging | WhatsApp Business API (Meta Cloud API) |
| Backend | Node.js + Express |
| Database | PostgreSQL |
| Detection | Google Safe Browsing API, PhishTank, Tesseract OCR, custom rules |
| Payments | Razorpay subscriptions |
| Insurance | Digit / Acko cyber micro-insurance partner |
| Admin UI | React (frontend/) |

## Repo structure

```
ShopGuard/
├── frontend/              Admin dashboard (React mock)
├── backend/
│   ├── routes/            API endpoints (WhatsApp webhook, admin, subscriptions)
│   ├── services/          Detection engine (URL, text, OCR, crowd)
│   ├── models/            Data models (Shop, Report, Scam, Subscription)
│   └── config/            Env, feeds, language packs
├── docs/                  Architecture diagram, pitch PPT, API spec
├── scripts/               Seed data, pilot onboarding helpers
├── .env.example           API key names (no real values)
└── .gitignore
```

## Setup (demo)

```bash
# Backend
cd backend
npm install
cp ../.env.example .env   # fill in your API keys
npm run dev

# Frontend
cd frontend
npm install
npm start
```

Backend runs on `localhost:4000`, admin dashboard on `localhost:3000`.

## ₹1 lakh prototype budget

| Category | ₹ | What it covers |
|---|---:|---|
| Software development | 25,000 | WhatsApp Business API setup, backend development, OCR integration, admin dashboard, Razorpay billing |
| Cloud and hosting | 12,000 | 6 months of cloud compute, PostgreSQL, file storage, backups |
| Security tools and testing | 15,000 | Google Safe Browsing API, PhishTank feed, URL reputation data, pentest, monitoring tools |
| Legal and compliance | 10,000 | DPDP Act review, insurance partner paperwork, terms of service, shop subscription agreement |
| Marketing | 15,000 | QR trust stickers, posters for shop doors, regional-language voice recordings, onboarding leaflets |
| Customer support | 13,000 | 3 months of a part-time field support rep, WhatsApp support in Hindi/Telugu, 1930 escalation helpdesk |
| Devices for pilot shops (optional) | 10,000 | Low-cost IoT counter buzzer for town-wide alerts, backup basic phones for testing |
| **Total** | **1,00,000** | |

## Team

_Add your team names here._

## License

MIT-
