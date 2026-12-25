# Packaging & Label Specification

> Every meal box must follow this spec exactly. The label is the customer's first physical touchpoint — get it right.

---

## Container Spec

### Primary container
- **Material:** Bagasse (sugarcane fiber) — biodegradable
- **Shape:** 3-compartment rectangular, 1100 ml total capacity
- **Compartment split:**
  - Main (700 ml): protein + grain
  - Side 1 (250 ml): vegetable
  - Side 2 (150 ml): condiment / dessert / fruit
- **Lid:** Snap-fit transparent PLA (compostable bio-plastic)
- **Tamper seal:** Across the lid, branded sticker (one-time-use)
- **Estimated cost:** ₹6.5 per unit (bulk order >5000)

### Outer pouch
- **Material:** Insulated reusable cooler bag (foil-lined)
- **Sized for:** 1 meal each
- **Returned & sanitized** by employee → collected next day → cycled
- **Estimated cost:** ₹120/pouch one-time; ₹0.50/use amortized

---

## Label Layout (110mm × 75mm)

```
┌───────────────────────────────────────────────┐
│   [LOGO: The Corporate Meal]      [QR Code]   │
│                                               │
│   PRIYA SHARMA  ·  Infosys Pune  ·  T:Lunch   │
│   ───────────────────────────────────────     │
│   PANEER TIKKA BOWL                  [V]      │
│                                               │
│   Protein: 42g  |  Carbs: 55g                 │
│   Fats: 14g     |  Calories: 530              │
│                                               │
│   ⚠ Allergens: DAIRY                          │
│   ⏱ Best before: TODAY 5:00 PM                │
│                                               │
│   Issues? WhatsApp +91-XXXXX-XXXXX            │
└───────────────────────────────────────────────┘
```

---

## Required fields (in order)

| Field | Source | Example |
|---|---|---|
| Logo | Brand asset | top-left |
| QR code | Generated from `order_id` | top-right, 25×25 mm |
| Employee name | User profile | "PRIYA SHARMA" |
| Company name | User's company | "Infosys Pune" |
| Slot tag | Order slot | "T:Lunch" (T = today, L/D = lunch/dinner) |
| Meal name | Meal table | "PANEER TIKKA BOWL" |
| Diet badge | meal.diet_type | [V] green, [E] yellow, [NV] red, [VG] dark green |
| Macros | meal table | "Protein: 42g | Carbs: 55g | Fats: 14g | Cal: 530" |
| Allergens | meal.allergens | "⚠ Allergens: DAIRY, NUTS" — RED text, bold |
| Best-before | Today's date + 5pm | "⏱ Best before: TODAY 5:00 PM" |
| Support contact | Constant | WhatsApp number |

---

## QR Code Specification

**Encoded payload:** A signed JWT with this payload:

```json
{
  "order_id": 12345,
  "user_id": 678,
  "meal_id": 42,
  "issued_at": "2026-06-22T11:45:00+05:30",
  "expires_at": "2026-06-22T17:00:00+05:30"
}
```

**On scan from app:**
1. Verifies JWT signature
2. Checks `order_id` belongs to scanning user
3. Marks order PICKED_UP, timestamps it
4. Triggers 1-tap rating prompt

**Error cases:**
- Wrong user scanning → "This meal belongs to someone else"
- Already picked up → "Already collected at 12:34 PM"
- Expired → "Best-before passed — contact support"

---

## Printing & sticking

- **Printer:** Thermal label printer (TVS LP-46 or equivalent), ₹8,000 one-time
- **Label roll:** Adhesive thermal paper, 110×75 mm, ~₹0.40 per label
- **Print timing:** At 11:00 AM during packing
- **Placement:** Centered on lid, smooth pressed
- **QC:** Random 5% verified by packing lead

---

## Failure modes & remedies

| What goes wrong | Why | Fix |
|---|---|---|
| Wrong name on label | Sort order mismatch | Print labels in delivery-route order, not subscriber order |
| Allergen missed | Recipe change not synced | All recipe changes require allergen re-review in admin |
| QR not scannable | Lid wrinkled, low ink | Re-print + apply over wrinkle |
| Label peels off in transit | Cold humidity | Use freezer-grade adhesive |
| Bilingual employee complains | English-only label | Add Hindi/regional translation for top regions |

---

## Sustainability footnote

Print on the side of every box:

> 🌱 100% biodegradable. Compost in 90 days.
> ♻️ Outer pouch is reusable — please return at reception.
> 🌍 Each meal saves ~50g plastic vs typical food delivery.

This is brand-builder copy. Don't skip.

---

## Sample dummy data for first print test

```
Employee: TEST SUBSCRIBER
Company: Acme IT Solutions
Meal: Test Paneer Bowl
Macros: 40g / 50g / 12g / 500 kcal
Allergens: DAIRY
QR: encoded with order_id=999 (sandbox)
```

Print 50 of these. Verify everything before going live.
