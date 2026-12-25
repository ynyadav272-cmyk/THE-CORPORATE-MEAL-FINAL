# The Corporate Meal — Complete Startup Package

> A scalable B2B2C high-protein corporate meal subscription platform.
> This package combines **business operations**, **financial planning**, and a **runnable tech starter** (Spring Boot + React) — everything you need to go from idea to launch.

---

## What's Inside

```
the-corporate-meal/
├── README.md                          ← you are here
├── docs/                              ← strategy, operations, financials
│   ├── 00_GAP_ANALYSIS.md             ← PDF requirements ↔ this package
│   ├── 01_MASTER_BUILD_BLUEPRINT.md   ← full tech architecture & APIs
│   ├── 02_BUSINESS_PLAYBOOK.md        ← validation, kitchen, MVP, scaling
│   ├── 03_OPERATIONS_SOP.md           ← kitchen, packaging, delivery SOPs
│   ├── 04_FINANCIAL_MODEL.md          ← unit economics, P&L, KPIs
│   ├── 05_MARKETING_GROWTH.md         ← CAC channels, HR pitch, referrals
│   ├── 06_COMPETITIVE_MOAT.md         ← why you win vs cloud kitchens
│   └── 07_FOUNDERS_CHECKLIST.md       ← pre-launch & post-launch
├── backend/                           ← Spring Boot 3 starter (runnable)
│   ├── pom.xml
│   ├── docker-compose.yml             ← Postgres + Redis
│   ├── .env.example
│   ├── README.md                      ← how to run
│   └── src/...
├── frontend/                          ← React 18 + Vite + Tailwind (runnable)
│   ├── package.json
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   ├── README.md
│   └── src/...
├── operations/                        ← printable templates
│   ├── market_validation_survey.md
│   ├── kitchen_audit_checklist.md
│   ├── packaging_label_template.md
│   └── financial_model_template.csv
└── marketing/
    ├── hr_pitch_outline.md
    ├── linkedin_outreach_templates.md
    └── referral_program.md
```

---

## Quick Start

### Read first (15 minutes)
1. `docs/00_GAP_ANALYSIS.md` — see exactly how each PDF phase is addressed.
2. `docs/07_FOUNDERS_CHECKLIST.md` — your roadmap.

### Validate the business (Weeks 1–4) — NO CODE YET
- `operations/market_validation_survey.md` — copy into Google Forms.
- `operations/kitchen_audit_checklist.md` — use when meeting cloud kitchens.
- `docs/02_BUSINESS_PLAYBOOK.md` Section 3 — run the no-code MVP via WhatsApp + Excel.

### Build the tech (Weeks 5–14)
- `backend/README.md` — `docker-compose up` → `mvn spring-boot:run`
- `frontend/README.md` — `npm install` → `npm run dev`
- `docs/01_MASTER_BUILD_BLUEPRINT.md` — full architecture reference.

### Scale (Weeks 15+)
- `docs/05_MARKETING_GROWTH.md`
- `docs/04_FINANCIAL_MODEL.md` — track CAC, LTV, retention monthly.

---

## Tech Stack at a Glance

| Layer | Choice | Why |
|---|---|---|
| Frontend | React 18 + Vite + TypeScript + Tailwind | Fast, modern, easy to hire for |
| State / data | Zustand + TanStack Query | Light + great for REST |
| Backend | Spring Boot 3.2 (Java 17) | Required by founder; production-grade |
| Database | PostgreSQL 16 | Reliable, JSONB for flex fields |
| Cache / sessions | Redis 7 | OTPs, rate limits, hot menu |
| Payments | Razorpay | India-first, UPI native |
| File storage | AWS S3 (or local in dev) | Meal images, invoices |
| Notifications | SendGrid + FCM + MSG91 | Email + push + SMS/WhatsApp |
| Hosting (MVP) | Render / Railway + Vercel | Free tier viable |
| Hosting (scale) | AWS ECS + RDS + ElastiCache | When 1000+ users |

---

## License
Private — © The Corporate Meal founder. Not for redistribution.
