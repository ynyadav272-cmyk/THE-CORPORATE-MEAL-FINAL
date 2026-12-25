# Financial Model — Unit Economics & Projections

Maps to PDF **Phase 11**. Use this with `operations/financial_model_template.csv` for the actual spreadsheet.

---

## 1. Unit Economics (per meal)

Using PDF assumed price ₹129 and Pro-tier ₹199 as two scenarios.

### Scenario A — Lite tier (PDF baseline)

| Line item | Value (₹) | Note |
|---|---|---|
| Selling price | 129 | Lite tier example from PDF |
| **Direct costs** | | |
| Kitchen cost (per Phase 2 negotiation) | 75 | Includes ingredients + cooking + their margin |
| Packaging (bagasse box + label + seal) | 8 | Bulk pricing ~30% of retail packaging |
| Delivery (₹150 trip ÷ 30 meals avg) | 5 | Hub model — this is your USP |
| Payment gateway (Razorpay 2%) | 2.6 | |
| Tech & ops overhead alloc | 4 | At scale |
| **Total COGS** | **94.6** | |
| **Gross profit / meal** | **34.4** | **26.7% gross margin** |

### Scenario B — Pro tier (recommended pricing)

| Line item | Value (₹) | Note |
|---|---|---|
| Selling price | 199 | Pro tier |
| Kitchen cost | 95 | Higher protein → premium ingredients |
| Packaging | 8 | Same |
| Delivery | 5 | Same |
| Payment gateway (2%) | 4 | |
| Tech & ops overhead alloc | 4 | |
| **Total COGS** | **116** | |
| **Gross profit / meal** | **83** | **41.7% gross margin — hits PDF target band** |

### Conclusion
**The PDF target margin of 35–50% is only achievable in Pro/Elite tiers.** Lite at ₹129 will be margin-thin. Either:
- Position Lite as **acquisition product** (low margin, get them in)
- Or raise Lite to ₹149 and rebalance

I recommend the second — your market validation will confirm.

---

## 2. Revenue Build (Customer-side)

### MRR formula
```
MRR = Σ (active subscribers × meals/month × avg meal price)
```

Realistic assumptions for Stage 2 (100 subscribers):
- 70% on Pro tier (₹199 × 22 meals = ₹4,378/mo) → 70 × ₹4,378 = **₹3.06 L**
- 20% on Lite (₹149 × 22 = ₹3,278/mo) → 20 × ₹3,278 = **₹0.66 L**
- 10% on Elite (₹249 × 22 = ₹5,478/mo) → 10 × ₹5,478 = **₹0.55 L**

**Total MRR @ 100 users ≈ ₹4.27 L/month or ~₹51 L ARR**

---

## 3. Cost Structure (Monthly OpEx)

### Stage 2 (100 subscribers) monthly OpEx

| Category | Cost (₹/month) | Notes |
|---|---|---|
| Founder + 1 ops salary | 80,000 | Lean founding team |
| Part-time delivery coordinator | 15,000 | |
| Tech hosting (Render/Vercel + DB) | 5,000 | |
| WhatsApp/SMS/email APIs | 3,000 | |
| Marketing (LinkedIn, content, events) | 25,000 | |
| Misc — legal, accounting, GST filing | 7,000 | |
| Insurance, FSSAI, license fees | 5,000 | |
| **Total fixed OpEx** | **₹1,40,000** | |

### Net contribution @ 100 subscribers

```
Gross profit per month = 100 subs × 22 meals × ~₹60 avg gross/meal = ₹1,32,000
Fixed OpEx                                                          = ₹1,40,000
─────────────────────────────────────────────────────────────────
Net margin                                                          = -₹8,000
```

You break even around **115–120 subscribers**. Beyond that, every new subscriber drops ~₹1,320/month to the bottom line.

### Break-even by stage

| Stage | Subs | Monthly Gross | Fixed OpEx | Net | Status |
|---|---|---|---|---|---|
| 1 | 30 | ₹39,600 | ₹50,000 (lean) | -₹10,400 | Loss, learning |
| 2 | 120 | ₹1.58 L | ₹1.40 L | +₹18,000 | Break-even ✓ |
| 3 | 500 | ₹6.60 L | ₹4.50 L | +₹2.10 L | Profitable |
| 4 | 5000 | ₹66 L | ₹35 L | +₹31 L | Scale economics 🚀 |

---

## 4. Customer Lifetime Value (LTV) & Retention

### LTV formula
```
LTV = Avg monthly gross profit per user × Avg lifetime (months)
    = (22 meals × ₹60 gross/meal) × Avg lifetime
    = ₹1,320 × Avg lifetime
```

### Retention targets (PDF says 85%+)

| Month | Retention | Avg lifetime |
|---|---|---|
| 1 | 85% | — |
| 3 | 70% | — |
| 6 | 55% | — |
| 12 | 40% | — |
| **Implied avg lifetime** | — | **~7 months** |

### LTV at 85% monthly retention
```
LTV = ₹1,320 × 7 ≈ ₹9,240
```

---

## 5. CAC & LTV:CAC

PDF says **CAC < ₹200**. That's *aggressive* — achievable only via referrals and corporate B2B deals. Realistic blended CAC by channel:

| Channel | CAC (₹) | % of acquisition |
|---|---|---|
| HR/B2B partnership (bulk) | 50–150 | 50% (target) |
| Referrals | 100 (2 sides × ₹50) | 25% |
| LinkedIn outreach | 400–800 | 15% |
| Office on-site events | 250–500 | 10% |
| **Blended CAC** | **~₹250** | — |

### LTV:CAC ratio
```
LTV / CAC = ₹9,240 / ₹250 = 37×
```

This is exceptional. Healthy SaaS is 3×; this is consumer-subscription with B2B distribution = best of both. **As long as retention holds.**

---

## 6. 12-Month Projection (sample, Stage 1 → Stage 2)

| Month | New subs | Active subs | MRR (₹) | OpEx (₹) | Net (₹) | Cumulative cash (₹) |
|---|---|---|---|---|---|---|
| 1 | 30 | 30 | 1.18 L | 50,000 | +68,000 | +68,000 |
| 2 | 20 | 46 | 1.81 L | 80,000 | +1.01 L | +1.69 L |
| 3 | 25 | 64 | 2.52 L | 90,000 | +1.62 L | +3.31 L |
| 4 | 30 | 85 | 3.34 L | 1.10 L | +2.24 L | +5.55 L |
| 5 | 35 | 107 | 4.21 L | 1.30 L | +2.91 L | +8.46 L |
| 6 | 40 | 131 | 5.16 L | 1.40 L | +3.76 L | +12.22 L |
| 7 | 50 | 162 | 6.38 L | 1.55 L | +4.83 L | +17.05 L |
| 8 | 60 | 198 | 7.80 L | 1.75 L | +6.05 L | +23.10 L |
| 9 | 70 | 238 | 9.37 L | 2.00 L | +7.37 L | +30.47 L |
| 10 | 80 | 280 | 11.03 L | 2.25 L | +8.78 L | +39.25 L |
| 11 | 90 | 322 | 12.68 L | 2.50 L | +10.18 L | +49.43 L |
| 12 | 100 | 360 | 14.18 L | 2.75 L | +11.43 L | +60.86 L |

> **Assumptions:** 85% monthly retention; 70/20/10 tier split; ramp-up; this is the optimistic case.

**Reality check:** Reduce by 30–40% for realistic case. Even then, you reach ~₹35–40 L cumulative cash in Year 1 on bootstrap.

---

## 7. KPI Dashboard (build into admin panel)

These metrics drive every decision. Build these into your admin dashboard from day 1.

### Daily
| KPI | Definition | Source |
|---|---|---|
| Orders delivered | Count of orders in DELIVERED state | `orders` table |
| Orders picked up | Count in PICKED_UP state | `orders` table |
| Defect count | Negative rating ≤ 2 stars | `meal_ratings` |
| Wallet refund issued | Sum of refund txns today | `wallet_transactions` |

### Weekly
| KPI | Definition | Target |
|---|---|---|
| Weekly Active Users (WAU) | Distinct users with order in week | Trend up |
| Net Promoter Score | Survey: how likely to recommend? | ≥50 |
| Avg meal rating | Mean of week's ratings | ≥4.3 |
| Subscription pause rate | Pauses / active subs | <8% |

### Monthly
| KPI | Definition | Target |
|---|---|---|
| MRR | Sum of active subscription monthly value | Grow 30% MoM |
| Gross margin | (Revenue − COGS) / Revenue | ≥40% |
| Churn rate | (Lost subs) / (Start-of-month subs) | <15% |
| LTV | (Avg monthly profit/user) × (1/churn) | Grow |
| CAC | Marketing spend / new subs | <₹300 |
| LTV:CAC | LTV ÷ CAC | >5× |
| MRR per office | MRR ÷ active offices | Grow |

### Cohort retention table (build this)

|  | M0 | M1 | M2 | M3 | M6 |
|---|---|---|---|---|---|
| Jun cohort | 100% | 85% | 75% | 70% | 55% |
| Jul cohort | 100% | 87% | … | … | … |
| … | | | | | |

Watch the diagonal. If retention curves **degrade over cohorts**, your product is breaking. If they **improve**, you're getting better at onboarding.

---

## 8. Cash & Funding Strategy

### Bootstrapping (Months 1–6)
- ₹3–5L own funds
- Keep founder salary minimal (₹25K)
- Defer all non-essential hires
- Use no-code MVP to avoid tech burn

### Pre-seed (Month 6–9, ~₹15–25 L)
- Trigger: 100+ paying subscribers, 80%+ retention, 1 corporate deal signed
- Use of funds: full-time dev, marketing, kitchen expansion
- Investors: angel networks (Mumbai Angels, Lead Angels), micro-VCs

### Seed (Month 12–18, ~₹1–3 Cr)
- Trigger: 500+ subs, multi-office, repeatable city-launch playbook
- Use of funds: 2nd city launch, mobile app, hire growth lead

### Series A (Month 24+, ~₹15–40 Cr)
- Trigger: ₹1 Cr MRR, 3+ cities, 5000+ subs

---

## 9. Sensitivity table — what if assumptions change?

| Lever | -10% | Base | +10% |
|---|---|---|---|
| Price (₹199 → ₹179 / 219) | -₹4.40 L/mo @ 100 subs | Base | +₹4.40 L/mo |
| Kitchen cost (₹95 → ₹104 / 86) | -₹2.00 L/mo | Base | +₹2.00 L/mo |
| Retention (85% → 76.5% / 93.5%) | LTV drops ~30% | Base | LTV doubles |

The single biggest lever is **retention**. Defend it ferociously.
