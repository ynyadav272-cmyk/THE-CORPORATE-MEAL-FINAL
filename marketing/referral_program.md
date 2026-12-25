# Referral Program — Design & Copy

> The cheapest CAC channel you have. Done right, contributes 25–40% of monthly growth at zero ad spend.

---

## Core Mechanics

### How it works (employee side)
1. Every active subscriber gets a unique referral code: e.g., `PRIYA150`
2. They share it via WhatsApp / email / link
3. New user enters code at signup → gets **₹150 off first weekly plan**
4. Referrer gets **₹150 credited to their wallet** *only after* the new user completes their first week (anti-fraud)

### Caps & rules
- Max 10 successful referrals per user per month (prevents abuse)
- Referrer and new user must be at the same office OR a partner office
- New users must be first-time subscribers (re-signups don't count)
- Both rewards expire 90 days after issuance (drives use)

### Stretch rewards (gamification)
- 5 successful referrals → **1 free week** of meals
- 10 successful referrals → **1 free month** of meals
- Top monthly referrer in each office → **special "Wellness Champion" tee shirt + LinkedIn shoutout from us**

---

## Why this design works

- **Both-sides incentive** — both giver and receiver benefit; psychologically much stickier than one-sided
- **Delayed payout** — receiver pays first, giver gets credit later → eliminates the "create-fake-accounts" fraud loop
- **Caps + same-office rule** — prevents power-users from spamming uninvolved people
- **Wallet credit, not cash** — keeps money in your system; drives next subscription
- **Tee shirt** — costs ₹250, but the LinkedIn shoutout is the actual prize (vanity goes far)

---

## Copy & Touchpoints

### In-app referral page

**Headline:** *"Eat better, together. Earn ₹150 for every friend who joins."*

**Body:**
> Your office has 200 colleagues who are eating the wrong lunch. Help them switch — and you both get ₹150 off.
>
> Your code: **PRIYA150**
> Tap to share via WhatsApp / Email / Copy link

**Below the fold:**
- Your stats: friends invited, signups, credits earned this month
- Leaderboard (opt-in): top 3 referrers in your office this month
- Progress to next reward: "3 more friends → Free week!"

---

### WhatsApp share template (auto-fills when user taps "Share")

```
Hey! I've been using The Corporate Meal — they deliver high-protein lunch to 
our office every working day. Way better than canteen.

Use my code PRIYA150 at signup → you get ₹150 off your first week. I also 
get a small credit, so we both win 😄

Sign up here: [link]
```

---

### Email template (sent when user completes first month)

**Subject:** *"3 friends = 1 free week. Want to try?"*

> Hi Priya,
>
> Quick update: you've eaten 22 high-protein lunches with us. You're in the top 30% for protein intake at Infosys Pune. 💪
>
> Did you know — you can share your code with colleagues and earn rewards?
>
> **Your code: PRIYA150**
> **Reward: ₹150 to you, ₹150 to them**
> **Bonus: 5 friends = free week. 10 friends = free month.**
>
> [Big button: Share via WhatsApp]
>
> Thanks for being part of this,
> Team Corporate Meal

---

### Notification triggers

| Trigger | Notification |
|---|---|
| Subscriber crosses Day 7 | "You've earned us 7 great ratings 🙌 Got friends to invite? You both get ₹150." |
| Subscriber renews Month 2 | "You're officially a power-user. Share your code → unlock the Wellness Champion badge." |
| Friend signs up with code | "Aman just used your code! You'll get ₹150 once they finish their first week." |
| Friend completes first week | "₹150 credited to your wallet 🎉" |
| 5th successful referral | "Boom — 5 referrals! Your free week is unlocked. Activate when you want." |

---

## Anti-fraud measures

### Detection
- Same device fingerprint for referrer + referee → block
- Both accounts on same IP at signup → flag for review
- Referee cancels before week ends → no credit issued
- Referrer's wallet credit only released after referee's *paid* week completes
- Office mismatch → manual review required

### Soft caps
- Suspicious account (e.g., 5 referrals in 24h) → put on review hold
- Newly-created accounts with no order activity → cannot refer
- Bulk-CSV-style identical signups → blocked

### What's acceptable
- A whole team signing up at once with one code (normal! company-wide adoption)
- One user with 8 valid referrals in a quarter (your power-user, treasure them)

---

## Tracking & metrics

### KPIs for the program

| Metric | Formula | Target |
|---|---|---|
| Share rate | (Users who shared code) / (Active users) | ≥25% |
| Code-use rate | (Codes used) / (Codes shared) | ≥15% |
| Referee retention M1 | (Referees still active after 30 days) / Referees | ≥80% |
| Referral-driven % of new subs | (Subs with code) / (Total new subs) | ≥25% by Month 4 |
| CAC for referral channel | (Total rewards paid out) / (Referees converted) | ₹150–₹200 |

### Dashboard view

A weekly internal Slack post:

> 📊 Referral Update (week of June 17)
> • New signups via referrals: 22 (38% of total new)
> • Top referrer: Priya Sharma (Infosys) — 4 successful
> • Highest-converting office: Persistent Systems — 60% via referrals
> • Avg referrer LTV: ₹14,500 vs Avg non-referrer LTV: ₹9,200 → referrers retain 58% better

That last data point is gold for fundraising decks.

---

## Launch checklist

- [ ] Referral code generator (alphanumeric, easy to read, e.g., NAME150)
- [ ] In-app referral page with share buttons
- [ ] WhatsApp deep-link with pre-filled message
- [ ] Wallet credit system live (depends on `wallet_transactions` table)
- [ ] Delayed payout trigger (cron job after each week's end)
- [ ] Email + push notification templates
- [ ] Leaderboard (opt-in flag in user prefs)
- [ ] Anti-fraud rules implemented (device, IP, office, age)
- [ ] First-month tee shirt budget approved
- [ ] Internal Slack KPI bot

---

## Don't launch this in Month 1

A common mistake: launching referrals before retention is proven. If your retention is <70%, **referred users churn at the same rate as anyone else** and you've paid ₹300 (₹150 × 2) for someone who leaves in a month.

**Launch order:**
1. Retention ≥80% (Month 2–3)
2. NPS ≥40
3. *Then* turn on referrals

Otherwise it's just expensive churn.
