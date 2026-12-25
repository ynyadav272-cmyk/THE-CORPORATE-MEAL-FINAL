# Business Playbook — Validation, Kitchen, MVP, Scale, Vision

This playbook covers everything that happens *outside the code editor*. Read it before you ever open IntelliJ or VS Code. It maps to PDF Phases **1, 2, 3, 15, and 16**.

---

## 1. Market Validation (PDF Phase 1)

### 1.1 Why this exists
You haven't built anything yet. Resist the urge to code. **30 strangers willing to pay** is worth more than 30,000 lines of perfect Spring Boot.

### 1.2 The 3-week validation sprint

| Week | Activity | Output |
|---|---|---|
| 1 | Build & circulate Google Form (see `operations/market_validation_survey.md`). Goal: 200 responses. | 200 raw responses |
| 2 | Run 15–20 phone calls with positive respondents. Validate price, frequency, dietary pref. | Qualitative notes |
| 3 | Build a paid waitlist — collect ₹100 refundable deposit via UPI for "early access". | 30+ deposit-paying users |

### 1.3 Pricing validation method (Van Westendorp)
Ask 4 questions per respondent:
1. At what price would this meal feel **too cheap to be quality**?
2. At what price would it feel **a bargain — great value**?
3. At what price would it start to feel **expensive but still worth it**?
4. At what price would it be **too expensive to buy**?

Plot the curves. The intersection of "too cheap" and "too expensive" gives your **acceptable price range**. The intersection of "bargain" and "expensive" gives your **optimal price**.

For Tier 1 cities targeting protein meals, expect the optimal landing at ₹140–₹180/meal. PDF assumes ₹129 — validate this before committing.

### 1.4 Success gates (don't proceed without these)
- [ ] 200+ survey responses
- [ ] 30+ users with ₹100 deposit paid
- [ ] At least one office HR contact warm-introduced
- [ ] Pricing confirmed within target band
- [ ] Top 3 cuisines/dishes identified

If you fail these gates, **pivot or refine**. Do not start building tech.

---

## 2. Kitchen Partnership (PDF Phase 2)

### 2.1 Sourcing playbook
Don't open your own kitchen. Cap-ex is brutal. Instead, partner with an existing **cloud kitchen** that has spare capacity (most do, especially during 10 AM–12 PM which is your prime slot, between their breakfast rush and dinner prep).

**Where to find them:**
- **Rebel Foods / Curefoods / EatClub** — large players with open partnership programs
- **Local single-brand cloud kitchens** in your city — easier to negotiate, more responsive
- **Tier-2 catering services** with hygiene certifications — surprisingly cheap and flexible
- **Existing restaurants** with a slow lunch service — they'll happily do contract cooking

Filter candidates by:
- FSSAI license (verify on FSSAI website)
- Daily capacity ≥ 200 meals (room to grow)
- Within 8 km of target offices (delivery freshness)
- Willing to do **white-label packaging**

### 2.2 First meeting — the 5 questions
1. What's your spare lunch-window capacity?
2. Can you do **macro-balanced** meals (we'll provide spec)?
3. What's your per-meal cost at 100 / 500 / 2000 meals/day?
4. Are you FSSAI-certified? Can I see the hygiene SOP?
5. Are you willing to do exclusive corporate volume in exchange for guaranteed monthly minimums?

### 2.3 Sample cost-sheet target
Aim to land per-meal procurement cost at **₹70–₹85** all-inclusive (ingredients + cooking + their margin).

| Component | Cost (₹) | Notes |
|---|---|---|
| Raw ingredients (high-protein) | 45–55 | Paneer, chicken, eggs, lentils, oats |
| Cooking + utilities | 12–15 | Their kitchen overhead share |
| Their margin | 10–15 | They need profit too |
| **Per-meal kitchen cost** | **₹70–₹85** | **Negotiate hard** |

### 2.4 SLA template (sign before payment)
- **Uptime:** Kitchen delivers 100% of confirmed orders, ≥99% per month
- **Defect rate:** <0.5% (foreign object, spoiled, wrong meal)
- **On-time readiness:** Meals packed and ready for pickup by **11:30 AM ±15 min**
- **Hygiene audit:** Right to monthly inspection
- **Late penalty:** 10% deduction on any day kitchen misses 11:45 AM cutoff
- **Termination:** 30 days written notice; protected recipe IP if you co-developed dishes
- **Pricing lock:** Per-meal price fixed for 6 months, revisited quarterly with inflation cap of 5%

---

## 3. No-Code MVP (PDF Phase 3)

> **Goal:** Get to 20–30 paying customers without writing a single line of code. Test the whole loop — order, cook, deliver, refund — before tech investment.

### 3.1 The no-code stack

| Function | Tool | Why |
|---|---|---|
| Landing page | Notion or Carrd ($9) | Live in 1 hour |
| Signup / Plan selection | Google Form | Free, instant |
| Payment | Razorpay Payment Link (or just UPI QR) | No integration |
| Order tracking | Google Sheet | Shared with kitchen |
| Customer comms | WhatsApp Business (free) | 100% open rate |
| Daily ops list | Print Google Sheet → kitchen | Tactile, simple |
| Feedback | Google Form again | Send every Friday |

### 3.2 Daily run loop (manual)

```
 Evening (8 PM):
   ├─ Send WhatsApp poll to subscribers: "Tomorrow's meal — Paneer Bowl or Chicken Wrap?"
   ├─ Tally responses by 10 PM
   ├─ Add up by meal type → message kitchen the count
   └─ Confirm via WhatsApp to kitchen partner

 Morning (9 AM):
   ├─ Kitchen begins prep
   ├─ You arrive by 11:30 AM for QC spot-check
   └─ Verify labels (employee name, meal, "The Corporate Meal" brand sticker)

 Lunch (12 PM):
   ├─ Local rider (Borzo/Porter/personal Swiggy Genie account) picks up
   ├─ Drops to office front desk / receptionist
   └─ You message subscribers: "Your meal is at reception. Pickup before 1:30 PM."

 Evening (6 PM):
   ├─ Send rating link via WhatsApp (Google Form)
   └─ Log into master sheet
```

### 3.3 WhatsApp message templates

**Daily meal confirmation (8 PM):**
```
Hi [Name]! 🍱 Tomorrow's lunch:

Option A: Paneer Tikka Bowl (40g protein, 520 kcal)
Option B: Chicken Wrap (38g protein, 480 kcal)

Reply A or B by 10 PM. Default = A.

— Team Corporate Meal
```

**Delivery confirmation (12 PM):**
```
Your meal has arrived at your office reception. 🎉
Tag: [QR / sticker number]
Please collect before 1:30 PM.

How was yesterday's meal? Rate here: [Form link]
```

**Subscription renewal (3 days before expiry):**
```
Hi [Name]! Your weekly plan expires on Friday.
Continue next week? Pay ₹645 here: [Razorpay link]

P.S. Refer a colleague & both get ₹100 off! Just share this number with them.
```

### 3.4 Excel/Sheets schema (single master sheet)

Columns:
```
SubscriberID | Name | Phone | Office | PlanType | StartDate | EndDate | 
Meal_Mon | Meal_Tue | Meal_Wed | Meal_Thu | Meal_Fri | 
PaymentStatus | PaymentDate | AmountPaid | Rating_Avg | Notes
```

This becomes your **import script** when you migrate to the real DB later — keep it clean.

### 3.5 Graduation criteria — when to start coding

Switch from no-code to real software when **any two** of these hit:
- 50+ active subscribers
- More than 2 offices to coordinate
- WhatsApp polling takes you more than 1 hour/day
- Kitchen demanding automated daily order spec
- A customer complains about a manual error you'd have caught with a system

Until then — **stay manual**. Real product-market fit is found in spreadsheets, not in code.

---

## 4. Subscription Mechanics (PDF Phase 4)

Subscription is your revenue heart. Three core principles:

1. **Front-load payment.** Charge for the whole period upfront (weekly/monthly/quarterly). Yields cash flow and reduces dropoff.
2. **Predictable but flexible.** Default to "you eat", let users skip with 24h notice. Default-yes wins more meals than default-no.
3. **Friction-free pause.** A user who tries to pause and can't will cancel. Make pause one tap.

### Plan structure
| Tier | Protein/meal | Weekly (5 meals) | Monthly (22 meals) | Quarterly (66 meals) |
|---|---|---|---|---|
| Lite | 25 g | ₹745 (₹149/meal) | ₹3,278 (₹149) | ₹9,240 (₹140, save 6%) |
| Pro ⭐ | 40 g | ₹995 (₹199/meal) | ₹4,378 (₹199) | ₹12,540 (₹190, save 5%) |
| Elite | 60 g | ₹1,245 (₹249/meal) | ₹5,478 (₹249) | ₹15,840 (₹240, save 4%) |

> ⭐ Default selection at signup — drives ~70% of users into Pro.

---

## 5. Scaling Stages (PDF Phase 15)

What changes at each stage. Don't skip stages.

### Stage 1 — 30 users (Months 1–3)
- **Org:** Just you + 1 ops person
- **Kitchen:** 1 partner, 1 cuisine bucket
- **Offices:** 1 building
- **Tech:** Google Sheets + WhatsApp
- **Cash:** ₹50K–₹1L bootstrap
- **Focus:** Loop the manual ops until it's boring

### Stage 2 — 100 users (Months 4–6)
- **Org:** + 1 kitchen QC, + 1 part-time delivery
- **Kitchen:** Same partner, increased capacity
- **Offices:** 2–4 buildings
- **Tech:** Launch MVP web app (auth + plans + payments + order list)
- **Cash:** Re-invest 100% margin; consider angel of ₹15–₹25L
- **Focus:** Retention. Track WAU and churn weekly.

### Stage 3 — 500 users (Months 7–12)
- **Org:** 5–7 people (ops, growth, full-stack dev, customer success)
- **Kitchen:** 2 partners for redundancy; consider micro-kitchen for prep
- **Offices:** 8–15 buildings across the city
- **Tech:** Full app — corporate portal, ratings, push, wallet, mobile PWA
- **Cash:** Seed round ₹1–₹3 Cr; pre-seed if disciplined
- **Focus:** Unit economics — get gross margin to 45%+

### Stage 4 — 5000+ users (Year 2+)
- **Org:** 25+; first VP-level hires (Ops, Tech, Growth)
- **Kitchen:** Multi-city hub-and-spoke; own central kitchen for IP recipes
- **Offices:** 100+ buildings across 3–5 cities
- **Tech:** Native mobile apps, AI recommendations, HRMS integrations, inventory automation
- **Cash:** Series A ₹15–₹40 Cr
- **Focus:** Repeatable city playbook — launch a new city in <30 days

---

## 6. Long-term Vision (PDF Phase 16)

> **Mission:** Make every Indian office worker eat the right protein every working day.

### 5-year vision
Become India's **default corporate nutrition platform** — what Zomato is to delivery, we become to *workplace wellness*. The meal is the wedge; the platform is the moat.

### Future product lines (Year 2–3)
| Product | What it is | Revenue model |
|---|---|---|
| **Dietitian-on-call** | Video consults with certified nutritionists, ₹299/session | Commission |
| **Wellness Analytics** | HR dashboard: % employees hitting protein goals, satisfaction, etc. | SaaS — ₹50/employee/month |
| **AI Meal Coach** | Chatbot that adjusts meals to your fitness ring data | Premium tier upsell |
| **Corporate Health Reports** | Quarterly health-score per employee (opt-in, anonymized aggregate to HR) | Add-on bundle |
| **Fitness Integrations** | Sync with HealthifyMe, cult.fit, Apple Health, Google Fit | Free — drives stickiness |

### Why this defensible mission matters
- Multiple revenue lines from one customer → improves LTV by 3–5×
- Aggregated wellness data → unique B2B asset to insurers, pharma, fitness brands
- Becomes part of HR procurement — exit candidates: Zomato, Swiggy, large QSRs, or PE roll-up

---

## 7. What's next

1. Print `docs/07_FOUNDERS_CHECKLIST.md`. Tape to wall.
2. Open `operations/market_validation_survey.md`. Build the Google Form today.
3. Schedule 3 cloud-kitchen meetings this week.
4. Set a hard deadline: **30 paying users in 30 days, or pivot.**

Build the business first, the tech second. The tech is in `backend/` and `frontend/` ready when you are.
