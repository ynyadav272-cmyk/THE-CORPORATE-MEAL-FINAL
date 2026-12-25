# The Corporate Meal — Complete Build Blueprint

> A startup blueprint for a B2B2C high-protein corporate meal subscription platform.
> **Stack:** Spring Boot (Java 17+) · React 18 (Vite or Next.js) · PostgreSQL · Razorpay · Redis · AWS S3
> **Inspiration:** Zomato / Swiggy (delivery UX) + HelloFresh (subscription model) + Cult.fit Eats (corporate angle)

---

## Table of Contents

1. [System Architecture](#1-system-architecture)
2. [User Roles & Personas](#2-user-roles--personas)
3. [Complete Feature List](#3-complete-feature-list-mvp--phase-2--phase-3)
4. [Database Schema (PostgreSQL)](#4-database-schema-postgresql)
5. [REST API Specification](#5-rest-api-specification)
6. [Backend Folder Structure (Spring Boot)](#6-backend-folder-structure-spring-boot)
7. [Frontend Folder Structure (React)](#7-frontend-folder-structure-react)
8. [Starter Code](#8-starter-code-key-modules)
9. [Security & DevOps](#9-security--devops)
10. [Development Roadmap (5 Phases)](#10-development-roadmap)
11. [Cost & Unit Economics Notes](#11-cost--unit-economics)

---

## 1. System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                     CLIENT LAYER                                │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────────┐   │
│  │ Employee     │  │ Corporate HR │  │ Admin / Kitchen /    │   │
│  │ Web + PWA    │  │ Portal       │  │ Delivery Dashboards  │   │
│  └──────┬───────┘  └──────┬───────┘  └──────────┬───────────┘   │
└─────────┼─────────────────┼─────────────────────┼───────────────┘
          │                 │                     │
          └─────────────────┴─────────────────────┘
                            │ HTTPS / JWT
┌───────────────────────────▼─────────────────────────────────────┐
│              API GATEWAY (Spring Cloud Gateway, optional)       │
└───────────────────────────┬─────────────────────────────────────┘
                            │
┌───────────────────────────▼─────────────────────────────────────┐
│                    SPRING BOOT BACKEND                          │
│   Auth │ User │ Subscription │ Meal │ Order │ Delivery │ Pay   │
│   Notifications │ Corporate │ Analytics │ Admin                 │
└───────┬───────────────┬──────────────┬──────────────┬───────────┘
        │               │              │              │
   ┌────▼────┐   ┌──────▼─────┐  ┌────▼─────┐  ┌────▼──────┐
   │Postgres │   │ Redis      │  │ S3       │  │ Razorpay  │
   │(primary)│   │(cache/sess)│  │(images)  │  │ Webhooks  │
   └─────────┘   └────────────┘  └──────────┘  └───────────┘
                       │
                  ┌────▼────────┐
                  │ Firebase /  │
                  │ Twilio /    │
                  │ SendGrid    │
                  │ (notif)     │
                  └─────────────┘
```

**Why monolith first, not microservices:** Until you cross ~10,000 active subscribers, a well-structured modular monolith is faster to ship, cheaper to host, and easier to debug. Split into services later once specific modules (Notifications, Delivery) need independent scaling.

---

## 2. User Roles & Personas

| Role | Description | Primary Surface |
|---|---|---|
| **Employee (Subscriber)** | The end user — IT pro, startup employee, etc. Subscribes, eats, rates meals. | Web app / PWA |
| **Corporate HR Admin** | Company representative who onboards their office, manages subsidies, sees aggregate wellness data. | Corporate portal |
| **Kitchen / Chef Admin** | Plans the weekly menu, sees aggregated order counts per slot, updates inventory. | Kitchen dashboard |
| **Delivery Partner** | Person dropping bulk orders to office hubs. Marks delivery slots complete. | Mobile-first dashboard |
| **Super Admin** | Internal Corporate Meal team — manages users, pricing, partnerships, financials. | Admin dashboard |

---

## 3. Complete Feature List (MVP / Phase 2 / Phase 3)

### 3.1 Authentication & Onboarding
- **MVP**
  - Email/password signup + login
  - Email OTP verification
  - Password reset flow
  - JWT auth (access + refresh token)
  - Office building selection during onboarding (dropdown of partner offices)
- **Phase 2**
  - Google / Microsoft SSO (office emails)
  - Phone OTP login (Twilio/MSG91)
  - Corporate domain-based auto-verification (`@company.com` → auto-link to that company)
- **Phase 3**
  - Biometric login on mobile PWA
  - SAML/SSO for enterprise customers

### 3.2 User Profile & Preferences
- **MVP**
  - Name, phone, photo, office address, designation
  - Dietary preference: Veg / Non-Veg / Vegan / Eggetarian
  - Allergens to avoid (checkboxes: nuts, dairy, gluten, soy, shellfish)
  - Daily protein goal (auto-calculated from age, weight, activity level)
- **Phase 2**
  - Body metrics (height, weight, BMI, activity level)
  - Fitness goals (lose weight / maintain / gain muscle)
  - Health conditions (diabetic, hypertension) — used by AI to filter meals

### 3.3 Subscription Plans
- **MVP**
  - Weekly (5 working days), Monthly (~22 days), Quarterly plans
  - Plan tiers: **Lite (₹149/meal)**, **Pro (₹199/meal)**, **Elite (₹249/meal)** — different protein levels (25g / 40g / 60g)
  - Pause/Skip days (mark holidays, leaves; refund or credit forward)
  - Auto-renewal toggle
  - Plan upgrade/downgrade mid-cycle (pro-rated)
- **Phase 2**
  - Family/Combo plans (subscriber + spouse meal)
  - Gift subscriptions
  - Trial week at 50% off
- **Phase 3**
  - Dynamic pricing based on demand & ingredient costs

### 3.4 Meal Catalog & Weekly Menu
- **MVP**
  - Browse current week's menu (Mon–Fri, breakfast/lunch/dinner)
  - Each meal card shows: image, name, protein/carbs/fat/calories, ingredients, allergens, veg/non-veg badge
  - Filter by: dietary pref, protein content, allergens, cuisine
  - Search meals
  - Weekly menu locked 48 hrs in advance — users pick or get default
- **Phase 2**
  - "Chef's recommendations" personalized section
  - Combo builder (pick main + side + drink)
  - Rate past meals (1–5 stars + emoji + text feedback)
  - Repeat-order favourites
- **Phase 3**
  - AI meal recommendations based on past ratings + macro goals
  - Photo recognition: user uploads pic of their goal physique → AI suggests macro split

### 3.5 Order & Delivery
- **MVP**
  - View today's meal + tomorrow's confirmed meal
  - Single delivery slot per office (e.g., 12:30 PM lunch drop at front desk)
  - Delivery status: Preparing → Out for delivery → Delivered
  - QR-code pickup at office hub (employee scans to confirm they got their meal — prevents theft/mix-ups)
- **Phase 2**
  - Multiple slots per office (breakfast 9 AM, lunch 1 PM, snack 4 PM)
  - Live delivery tracking on map (Google Maps/Mapbox)
  - ETA notifications via push/SMS
  - Locker integration (smart office lockers with one-time codes)
- **Phase 3**
  - Drone/robot delivery in select campuses (pilot)
  - Voice notifications via office Slack/Teams bot

### 3.6 Payments
- **MVP**
  - Razorpay integration (UPI, cards, wallets, netbanking)
  - One-time payment at subscription start
  - Invoice generation (PDF, GST-compliant)
  - Refund flow for skipped/cancelled meals (auto-credit to wallet)
- **Phase 2**
  - In-app wallet with top-up
  - Auto-debit (Razorpay subscriptions / UPI Mandate)
  - Corporate billing — single invoice to employer at month-end
  - Promo codes & discounts
- **Phase 3**
  - Salary deduction integration with HR/payroll systems
  - Crypto / international cards for global expansion

### 3.7 Corporate Portal (B2B Side)
- **MVP**
  - HR admin signup with company verification (GST / domain check)
  - Add employees in bulk (CSV upload or email invite)
  - Set subsidy: e.g., company pays ₹100/meal, employee pays balance
  - View signups & monthly bill
- **Phase 2**
  - Aggregated wellness dashboard (avg protein intake, satisfaction, top-rated meals)
  - Custom branding (company logo on employee app)
  - Slack/Teams app integration
- **Phase 3**
  - Wellness challenges (departments compete on protein goals)
  - Integration with HRMS (Workday, Zoho People, Darwinbox)

### 3.8 Notifications
- **MVP**
  - Email: subscription confirmation, payment receipt, weekly menu drop, delivery confirmation
  - In-app banner: today's meal status
- **Phase 2**
  - Push notifications (FCM) — meal ready, delivered, low wallet, menu live
  - SMS for delivery slot reminders
- **Phase 3**
  - WhatsApp Business API integration (most India users prefer this)
  - Custom notification rules per user

### 3.9 Analytics & Reporting
- **MVP**
  - Employee: protein/calorie intake graph, meals consumed, streak, satisfaction
  - Admin: daily orders, revenue, top meals, churn rate
- **Phase 2**
  - Cohort analysis, retention curves
  - Predictive demand forecasting (next week's order volume)
- **Phase 3**
  - ML-driven churn prediction → automatic retention offers

### 3.10 Admin Dashboard (Super Admin)
- **MVP**
  - User CRUD, plan CRUD, meal CRUD, office CRUD
  - Today's order list (printable for kitchen)
  - Delivery assignment to partners
  - Revenue & subscription metrics
- **Phase 2**
  - Inventory management (ingredient stock, supplier orders)
  - Kitchen capacity planning
- **Phase 3**
  - AI inventory forecasting, automated supplier reordering

### 3.11 Gamification & Engagement (Phase 2+)
- Streak counter (X days of hitting protein goal)
- Badges (First Month, Plant-Powered, Iron Streak)
- Refer-a-friend: ₹200 wallet credit for both sides
- Leaderboard within office (opt-in)
- "Healthy team" certificate for offices crossing engagement thresholds

---

## 4. Database Schema (PostgreSQL)

Below is the core schema — about 18 tables. Use Flyway or Liquibase for migrations.

```sql
-- ====== USERS & AUTH ======
CREATE TABLE users ( 
    id              BIGSERIAL PRIMARY KEY,
    email           VARCHAR(255) UNIQUE NOT NULL,
    phone           VARCHAR(20) UNIQUE,
    password_hash   VARCHAR(255) NOT NULL,
    full_name       VARCHAR(150) NOT NULL,
    role            VARCHAR(30) NOT NULL DEFAULT 'EMPLOYEE',  -- EMPLOYEE, HR_ADMIN, KITCHEN, DELIVERY, SUPER_ADMIN
    photo_url       TEXT,
    email_verified  BOOLEAN DEFAULT FALSE,
    phone_verified  BOOLEAN DEFAULT FALSE,
    is_active       BOOLEAN DEFAULT TRUE,
    company_id      BIGINT REFERENCES companies(id),
    office_id       BIGINT REFERENCES offices(id),
    created_at      TIMESTAMPTZ DEFAULT NOW(),
    updated_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE user_preferences (
    user_id         BIGINT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    diet_type       VARCHAR(20),         -- VEG, NON_VEG, VEGAN, EGGETARIAN
    allergens       TEXT[],              -- ['nuts','dairy']
    protein_goal_g  INT,
    calorie_goal    INT,
    activity_level  VARCHAR(20),         -- SEDENTARY, LIGHT, MODERATE, ACTIVE
    height_cm       INT,
    weight_kg       NUMERIC(5,2),
    fitness_goal    VARCHAR(30)          -- LOSE_FAT, MAINTAIN, BUILD_MUSCLE
);

CREATE TABLE refresh_tokens (
    id            BIGSERIAL PRIMARY KEY,
    user_id       BIGINT REFERENCES users(id) ON DELETE CASCADE,
    token_hash    VARCHAR(255) UNIQUE NOT NULL,
    expires_at    TIMESTAMPTZ NOT NULL,
    revoked       BOOLEAN DEFAULT FALSE,
    created_at    TIMESTAMPTZ DEFAULT NOW()
);

-- ====== COMPANIES & OFFICES ======
CREATE TABLE companies (
    id             BIGSERIAL PRIMARY KEY,
    name           VARCHAR(200) NOT NULL,
    gst_number     VARCHAR(50),
    email_domain   VARCHAR(100),        -- e.g. infosys.com
    subsidy_amount NUMERIC(10,2) DEFAULT 0,  -- per meal subsidy
    billing_email  VARCHAR(255),
    created_at     TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE offices (
    id             BIGSERIAL PRIMARY KEY,
    company_id     BIGINT REFERENCES companies(id),
    name           VARCHAR(200),       -- e.g. "Infosys Pune Hinjewadi P3"
    address        TEXT,
    city           VARCHAR(100),
    pincode        VARCHAR(10),
    lat            NUMERIC(9,6),
    lng            NUMERIC(9,6),
    delivery_slot  TIME,                -- e.g. 12:30:00
    contact_person VARCHAR(150),
    contact_phone  VARCHAR(20),
    is_active      BOOLEAN DEFAULT TRUE
);

-- ====== MEALS ======
CREATE TABLE meals (
    id             BIGSERIAL PRIMARY KEY,
    name           VARCHAR(200) NOT NULL,
    description    TEXT,
    image_url      TEXT,
    diet_type      VARCHAR(20),         -- VEG / NON_VEG / VEGAN / EGGETARIAN
    cuisine        VARCHAR(50),          -- INDIAN, MEDITERRANEAN, CONTINENTAL
    protein_g      NUMERIC(5,2),
    carbs_g        NUMERIC(5,2),
    fats_g         NUMERIC(5,2),
    calories       INT,
    allergens      TEXT[],
    ingredients    TEXT[],
    tier           VARCHAR(10),         -- LITE, PRO, ELITE
    is_active      BOOLEAN DEFAULT TRUE,
    avg_rating     NUMERIC(3,2) DEFAULT 0,
    rating_count   INT DEFAULT 0
);

CREATE TABLE meal_schedule (              -- which meal is served on which date
    id            BIGSERIAL PRIMARY KEY,
    meal_id       BIGINT REFERENCES meals(id),
    serve_date    DATE NOT NULL,
    slot          VARCHAR(20),           -- BREAKFAST, LUNCH, DINNER
    tier          VARCHAR(10),
    UNIQUE(serve_date, slot, tier, meal_id)
);

-- ====== SUBSCRIPTIONS ======
CREATE TABLE plans (
    id              BIGSERIAL PRIMARY KEY,
    name            VARCHAR(100),         -- "Lite Weekly", "Pro Monthly"
    tier            VARCHAR(10),          -- LITE, PRO, ELITE
    duration_days   INT,                  -- 5, 22, 66
    meals_per_day   INT DEFAULT 1,        -- in MVP, 1 lunch
    price           NUMERIC(10,2),
    description     TEXT,
    is_active       BOOLEAN DEFAULT TRUE
);

CREATE TABLE subscriptions (
    id                BIGSERIAL PRIMARY KEY,
    user_id           BIGINT REFERENCES users(id),
    plan_id           BIGINT REFERENCES plans(id),
    start_date        DATE NOT NULL,
    end_date          DATE NOT NULL,
    status            VARCHAR(20),          -- ACTIVE, PAUSED, CANCELLED, EXPIRED
    auto_renew        BOOLEAN DEFAULT TRUE,
    total_paid        NUMERIC(10,2),
    razorpay_sub_id   VARCHAR(100),
    created_at        TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE subscription_skips (
    id              BIGSERIAL PRIMARY KEY,
    subscription_id BIGINT REFERENCES subscriptions(id) ON DELETE CASCADE,
    skip_date       DATE NOT NULL,
    reason          VARCHAR(255),
    refund_credited BOOLEAN DEFAULT FALSE,
    created_at      TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(subscription_id, skip_date)
);

-- ====== ORDERS & DELIVERY ======
CREATE TABLE orders (
    id                BIGSERIAL PRIMARY KEY,
    user_id           BIGINT REFERENCES users(id),
    subscription_id   BIGINT REFERENCES subscriptions(id),
    meal_id           BIGINT REFERENCES meals(id),
    office_id         BIGINT REFERENCES offices(id),
    serve_date        DATE NOT NULL,
    slot              VARCHAR(20),
    status            VARCHAR(20),  -- PENDING, PREPARING, OUT_FOR_DELIVERY, DELIVERED, PICKED_UP, CANCELLED
    delivery_id       BIGINT REFERENCES deliveries(id),
    qr_code           VARCHAR(255),
    picked_up_at      TIMESTAMPTZ,
    created_at        TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE deliveries (
    id              BIGSERIAL PRIMARY KEY,
    office_id       BIGINT REFERENCES offices(id),
    delivery_date   DATE NOT NULL,
    slot            VARCHAR(20),
    partner_id      BIGINT REFERENCES users(id),  -- delivery partner
    status          VARCHAR(20),  -- ASSIGNED, IN_TRANSIT, DELIVERED
    total_meals     INT,
    departed_at     TIMESTAMPTZ,
    delivered_at    TIMESTAMPTZ
);

CREATE TABLE meal_ratings (
    id          BIGSERIAL PRIMARY KEY,
    order_id    BIGINT UNIQUE REFERENCES orders(id),
    user_id     BIGINT REFERENCES users(id),
    meal_id     BIGINT REFERENCES meals(id),
    rating      INT CHECK (rating BETWEEN 1 AND 5),
    feedback    TEXT,
    created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- ====== PAYMENTS ======
CREATE TABLE payments (
    id                BIGSERIAL PRIMARY KEY,
    user_id           BIGINT REFERENCES users(id),
    subscription_id   BIGINT REFERENCES subscriptions(id),
    amount            NUMERIC(10,2),
    currency          VARCHAR(5) DEFAULT 'INR',
    razorpay_order_id VARCHAR(100),
    razorpay_payment_id VARCHAR(100),
    status            VARCHAR(20),   -- INITIATED, PAID, FAILED, REFUNDED
    invoice_url       TEXT,
    created_at        TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE wallets (
    user_id     BIGINT PRIMARY KEY REFERENCES users(id),
    balance     NUMERIC(10,2) DEFAULT 0,
    updated_at  TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE wallet_transactions (
    id          BIGSERIAL PRIMARY KEY,
    user_id     BIGINT REFERENCES users(id),
    amount      NUMERIC(10,2),  -- positive = credit, negative = debit
    type        VARCHAR(30),    -- TOPUP, REFUND, SUBSCRIPTION_DEDUCT, REFERRAL_BONUS
    reference   VARCHAR(100),
    created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- ====== NOTIFICATIONS ======
CREATE TABLE notifications (
    id          BIGSERIAL PRIMARY KEY,
    user_id     BIGINT REFERENCES users(id),
    title       VARCHAR(200),
    body        TEXT,
    type        VARCHAR(30),    -- ORDER, PAYMENT, MENU, GENERAL
    is_read     BOOLEAN DEFAULT FALSE,
    created_at  TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_users_company ON users(company_id);
CREATE INDEX idx_orders_user_date ON orders(user_id, serve_date);
CREATE INDEX idx_orders_office_date ON orders(office_id, serve_date);
CREATE INDEX idx_sub_user_status ON subscriptions(user_id, status);
```

---

## 5. REST API Specification

Base URL: `/api/v1`. All endpoints (except auth) require `Authorization: Bearer <jwt>`.

### 5.1 Auth
| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/signup` | Register new employee |
| POST | `/auth/login` | Login → access + refresh token |
| POST | `/auth/refresh` | Refresh access token |
| POST | `/auth/logout` | Revoke refresh token |
| POST | `/auth/verify-email` | Verify email OTP |
| POST | `/auth/forgot-password` | Send reset link |
| POST | `/auth/reset-password` | Reset password |

### 5.2 User Profile
| Method | Endpoint | Description |
|---|---|---|
| GET | `/users/me` | Current user profile |
| PATCH | `/users/me` | Update profile |
| GET | `/users/me/preferences` | Get diet preferences |
| PUT | `/users/me/preferences` | Update preferences |
| POST | `/users/me/photo` | Upload profile photo |

### 5.3 Plans & Subscriptions
| Method | Endpoint | Description |
|---|---|---|
| GET | `/plans` | List all plans |
| GET | `/plans/{id}` | Plan details |
| POST | `/subscriptions` | Subscribe to a plan (creates Razorpay order) |
| GET | `/subscriptions/me` | Current user's subscriptions |
| GET | `/subscriptions/{id}` | Subscription detail |
| POST | `/subscriptions/{id}/pause` | Pause subscription |
| POST | `/subscriptions/{id}/resume` | Resume |
| POST | `/subscriptions/{id}/cancel` | Cancel |
| POST | `/subscriptions/{id}/skip` | Skip specific date |
| DELETE | `/subscriptions/{id}/skip/{date}` | Unskip |

### 5.4 Meals & Menu
| Method | Endpoint | Description |
|---|---|---|
| GET | `/meals` | List all meals (admin) |
| GET | `/meals/{id}` | Meal detail |
| GET | `/menu/weekly?from=YYYY-MM-DD` | Weekly menu (employee view) |
| GET | `/menu/today` | Today's meal for current user |
| POST | `/menu/{date}/select` | Pick a meal variant for a date |

### 5.5 Orders & Delivery
| Method | Endpoint | Description |
|---|---|---|
| GET | `/orders/me` | My order history |
| GET | `/orders/me/upcoming` | Next 7 days |
| GET | `/orders/{id}` | Order detail |
| POST | `/orders/{id}/pickup` | Scan QR & confirm pickup |
| POST | `/orders/{id}/rate` | Rate the meal |

### 5.6 Payments
| Method | Endpoint | Description |
|---|---|---|
| POST | `/payments/create-order` | Razorpay order id |
| POST | `/payments/verify` | Verify signature post-payment |
| POST | `/payments/webhook` | Razorpay webhook receiver |
| GET | `/payments/me` | Payment history |
| GET | `/payments/{id}/invoice` | Download invoice PDF |
| GET | `/wallet/me` | Wallet balance |
| POST | `/wallet/topup` | Top up wallet |
| GET | `/wallet/transactions` | Wallet ledger |

### 5.7 Corporate Portal (HR Admin)
| Method | Endpoint | Description |
|---|---|---|
| GET | `/corporate/company` | My company profile |
| PATCH | `/corporate/company` | Update company |
| POST | `/corporate/employees/invite` | Bulk invite via CSV |
| GET | `/corporate/employees` | List employees |
| GET | `/corporate/billing` | Monthly invoice |
| GET | `/corporate/analytics` | Wellness aggregates |

### 5.8 Admin
| Method | Endpoint | Description |
|---|---|---|
| GET | `/admin/users` | List users (paginated, searchable) |
| POST | `/admin/meals` | Create meal |
| PUT | `/admin/meals/{id}` | Update meal |
| POST | `/admin/menu/schedule` | Schedule meals for a week |
| GET | `/admin/orders/today` | Today's orders grouped by office |
| POST | `/admin/deliveries/assign` | Assign delivery partner |
| GET | `/admin/analytics/revenue` | Revenue analytics |
| GET | `/admin/analytics/orders` | Order analytics |

---

## 6. Backend Folder Structure (Spring Boot)

```
corporate-meal-backend/
├── pom.xml
├── docker-compose.yml
├── src/main/java/com/corporatemeal/
│   ├── CorporateMealApplication.java
│   ├── config/
│   │   ├── SecurityConfig.java
│   │   ├── JwtAuthFilter.java
│   │   ├── CorsConfig.java
│   │   ├── RedisConfig.java
│   │   ├── OpenApiConfig.java
│   │   └── RazorpayConfig.java
│   ├── common/
│   │   ├── exception/
│   │   │   ├── GlobalExceptionHandler.java
│   │   │   ├── ResourceNotFoundException.java
│   │   │   ├── BadRequestException.java
│   │   │   └── UnauthorizedException.java
│   │   ├── dto/ApiResponse.java
│   │   └── util/
│   ├── auth/
│   │   ├── controller/AuthController.java
│   │   ├── service/AuthService.java, JwtService.java
│   │   ├── dto/{LoginRequest, SignupRequest, TokenResponse}.java
│   │   └── repository/RefreshTokenRepository.java
│   ├── user/
│   │   ├── controller/UserController.java
│   │   ├── service/UserService.java
│   │   ├── model/User.java, UserPreference.java
│   │   ├── repository/UserRepository.java
│   │   └── dto/
│   ├── company/        # companies + offices
│   ├── meal/           # meals + scheduling
│   ├── subscription/   # plans + subscriptions + skips
│   ├── order/          # orders + ratings
│   ├── delivery/
│   ├── payment/        # razorpay integration + wallet
│   ├── corporate/      # HR portal
│   ├── notification/   # email/sms/push abstractions
│   ├── analytics/
│   └── admin/
├── src/main/resources/
│   ├── application.yml
│   ├── application-dev.yml
│   ├── application-prod.yml
│   └── db/migration/   # Flyway sql files V1__init.sql, V2__add_wallet.sql ...
└── src/test/java/...
```

**Key dependencies (`pom.xml`):**

- `spring-boot-starter-web`, `spring-boot-starter-security`, `spring-boot-starter-data-jpa`, `spring-boot-starter-validation`
- `spring-boot-starter-data-redis`
- `postgresql`, `flywaydb-core`
- `io.jsonwebtoken:jjwt`
- `com.razorpay:razorpay-java`
- `org.springdoc:springdoc-openapi-starter-webmvc-ui` (Swagger UI)
- `org.mapstruct:mapstruct` + `lombok`

---

## 7. Frontend Folder Structure (React)

Pick **Vite + React** for a SPA, or **Next.js** if you also want SEO landing pages + better corporate marketing site. For an MVP I'd recommend **Vite + React** for the app and a tiny separate Next.js marketing site later.

```
corporate-meal-frontend/
├── package.json
├── vite.config.ts
├── tailwind.config.js
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── routes/
│   │   ├── PublicRoutes.tsx
│   │   ├── PrivateRoutes.tsx
│   │   └── RoleGuard.tsx
│   ├── pages/
│   │   ├── public/          # Landing, Login, Signup, ForgotPassword
│   │   ├── employee/        # Dashboard, Menu, Subscription, Orders, Wallet, Profile
│   │   ├── corporate/       # HR dashboard pages
│   │   ├── admin/           # Super-admin dashboard
│   │   └── delivery/        # Delivery partner mobile dashboard
│   ├── components/
│   │   ├── common/          # Button, Modal, Toast, Skeleton
│   │   ├── layout/          # Navbar, Sidebar, Footer
│   │   ├── meal/            # MealCard, MealDetail, NutrientPill
│   │   ├── subscription/    # PlanCard, SkipCalendar
│   │   ├── order/           # OrderTimeline, QRScanner
│   │   └── charts/          # ProteinChart, RevenueChart
│   ├── features/            # Redux Toolkit slices OR Zustand stores
│   │   ├── auth/
│   │   ├── meals/
│   │   ├── subscription/
│   │   ├── orders/
│   │   └── wallet/
│   ├── api/                 # Axios instance + endpoint wrappers
│   │   ├── axiosClient.ts
│   │   ├── auth.api.ts
│   │   ├── meal.api.ts
│   │   ├── subscription.api.ts
│   │   └── ...
│   ├── hooks/               # useAuth, useDebounce, useToast, useRazorpay
│   ├── utils/
│   ├── constants/
│   ├── types/               # TypeScript interfaces shared with backend DTOs
│   └── styles/
└── public/
```

**Recommended libraries:**
- **State:** Redux Toolkit *or* Zustand (lighter)
- **Data fetching:** TanStack Query (React Query) — pairs beautifully with REST
- **Forms:** react-hook-form + zod
- **UI:** Tailwind CSS + shadcn/ui (copy-paste components, no bloat)
- **Icons:** lucide-react
- **Charts:** Recharts
- **Animations:** Framer Motion
- **Routing:** React Router v6
- **Payments:** Razorpay Checkout JS

---

## 8. Starter Code (Key Modules)

### 8.1 Spring Boot — JWT Security Config

```java
// config/SecurityConfig.java
@Configuration
@EnableWebSecurity
@EnableMethodSecurity
@RequiredArgsConstructor
public class SecurityConfig {

    private final JwtAuthFilter jwtAuthFilter;
    private final AuthenticationProvider authProvider;

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
            .csrf(AbstractHttpConfigurer::disable)
            .cors(Customizer.withDefaults())
            .authorizeHttpRequests(req -> req
                .requestMatchers("/api/v1/auth/**", "/api/v1/payments/webhook",
                                 "/swagger-ui/**", "/v3/api-docs/**").permitAll()
                .requestMatchers("/api/v1/admin/**").hasRole("SUPER_ADMIN")
                .requestMatchers("/api/v1/corporate/**").hasAnyRole("HR_ADMIN","SUPER_ADMIN")
                .anyRequest().authenticated())
            .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authenticationProvider(authProvider)
            .addFilterBefore(jwtAuthFilter, UsernamePasswordAuthenticationFilter.class);
        return http.build();
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}
```

### 8.2 Spring Boot — User entity & repository

```java
// user/model/User.java
@Entity
@Table(name = "users")
@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class User {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, nullable = false)
    private String email;

    @Column(unique = true)
    private String phone;

    @JsonIgnore
    private String passwordHash;

    private String fullName;

    @Enumerated(EnumType.STRING)
    private Role role;          // EMPLOYEE, HR_ADMIN, KITCHEN, DELIVERY, SUPER_ADMIN

    private String photoUrl;
    private boolean emailVerified;
    private boolean phoneVerified;
    private boolean isActive = true;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "company_id")
    private Company company;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "office_id")
    private Office office;

    @CreationTimestamp private OffsetDateTime createdAt;
    @UpdateTimestamp   private OffsetDateTime updatedAt;
}

// user/repository/UserRepository.java
public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);
    boolean existsByEmail(String email);
    Page<User> findByCompanyId(Long companyId, Pageable pageable);
}
```

### 8.3 Spring Boot — Subscription service (core logic snippet)

```java
// subscription/service/SubscriptionService.java
@Service
@RequiredArgsConstructor
public class SubscriptionService {

    private final SubscriptionRepository subRepo;
    private final PlanRepository planRepo;
    private final UserRepository userRepo;
    private final PaymentService paymentService;
    private final OrderGenerator orderGenerator;

    @Transactional
    public SubscriptionResponse subscribe(Long userId, SubscribeRequest req) {
        User user = userRepo.findById(userId)
            .orElseThrow(() -> new ResourceNotFoundException("User"));
        Plan plan = planRepo.findById(req.getPlanId())
            .orElseThrow(() -> new ResourceNotFoundException("Plan"));

        LocalDate start = req.getStartDate() != null ? req.getStartDate()
                                                     : nextWorkingDay(LocalDate.now());
        LocalDate end = addWorkingDays(start, plan.getDurationDays());

        Subscription sub = Subscription.builder()
            .user(user).plan(plan)
            .startDate(start).endDate(end)
            .status(SubscriptionStatus.PENDING_PAYMENT)
            .autoRenew(req.isAutoRenew())
            .totalPaid(plan.getPrice())
            .build();
        sub = subRepo.save(sub);

        // create Razorpay order
        PaymentInitResponse pay = paymentService.createRazorpayOrder(sub);

        // orders will be generated AFTER payment success via webhook
        return SubscriptionResponse.from(sub, pay);
    }

    @Transactional
    public void activateAfterPayment(Long subId) {
        Subscription sub = subRepo.findById(subId).orElseThrow();
        sub.setStatus(SubscriptionStatus.ACTIVE);
        orderGenerator.generateOrdersForSubscription(sub);  // pre-creates per-day orders
    }

    @Transactional
    public void skip(Long userId, Long subId, LocalDate date, String reason) {
        Subscription sub = ownedSub(userId, subId);
        if (date.isBefore(LocalDate.now().plusDays(1)))
            throw new BadRequestException("Skip cutoff is 24 hrs in advance");
        // mark skip, cancel that day's order, credit wallet
        // ...
    }
}
```

### 8.4 Spring Boot — Razorpay payment integration

```java
// payment/service/PaymentService.java
@Service
@RequiredArgsConstructor
public class PaymentService {

    @Value("${razorpay.key.id}")        private String keyId;
    @Value("${razorpay.key.secret}")    private String keySecret;
    @Value("${razorpay.webhook.secret}") private String webhookSecret;

    private final PaymentRepository paymentRepo;
    private final SubscriptionService subscriptionService;

    public PaymentInitResponse createRazorpayOrder(Subscription sub) {
        try {
            RazorpayClient client = new RazorpayClient(keyId, keySecret);
            JSONObject body = new JSONObject();
            body.put("amount", sub.getTotalPaid().multiply(BigDecimal.valueOf(100)).intValue());
            body.put("currency", "INR");
            body.put("receipt", "sub_" + sub.getId());
            Order order = client.orders.create(body);

            Payment p = Payment.builder()
                .user(sub.getUser()).subscription(sub)
                .amount(sub.getTotalPaid())
                .razorpayOrderId(order.get("id"))
                .status(PaymentStatus.INITIATED).build();
            paymentRepo.save(p);

            return new PaymentInitResponse(order.get("id"), keyId, sub.getTotalPaid());
        } catch (RazorpayException e) {
            throw new RuntimeException("Razorpay error", e);
        }
    }

    public void handleWebhook(String payload, String signature) {
        if (!Utils.verifyWebhookSignature(payload, signature, webhookSecret))
            throw new UnauthorizedException("Invalid webhook signature");

        JSONObject event = new JSONObject(payload);
        if ("payment.captured".equals(event.getString("event"))) {
            JSONObject paymentEntity = event.getJSONObject("payload")
                .getJSONObject("payment").getJSONObject("entity");
            String orderId = paymentEntity.getString("order_id");
            String paymentId = paymentEntity.getString("id");

            Payment p = paymentRepo.findByRazorpayOrderId(orderId)
                .orElseThrow(() -> new ResourceNotFoundException("Payment"));
            p.setRazorpayPaymentId(paymentId);
            p.setStatus(PaymentStatus.PAID);
            paymentRepo.save(p);

            subscriptionService.activateAfterPayment(p.getSubscription().getId());
        }
    }
}
```

### 8.5 React — Axios client with interceptors

```typescript
// src/api/axiosClient.ts
import axios from 'axios';
import { useAuthStore } from '@/features/auth/authStore';

const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,   // http://localhost:8080/api/v1
  timeout: 15000,
});

axiosClient.interceptors.request.use((config) => {
  const token = useAuthStore.getState().accessToken;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

axiosClient.interceptors.response.use(
  (res) => res,
  async (error) => {
    const original = error.config;
    if (error.response?.status === 401 && !original._retry) {
      original._retry = true;
      const newToken = await useAuthStore.getState().refresh();
      if (newToken) {
        original.headers.Authorization = `Bearer ${newToken}`;
        return axiosClient(original);
      }
      useAuthStore.getState().logout();
    }
    return Promise.reject(error);
  }
);

export default axiosClient;
```

### 8.6 React — Razorpay checkout hook

```typescript
// src/hooks/useRazorpay.ts
import { useCallback } from 'react';
import axiosClient from '@/api/axiosClient';

export const useRazorpay = () => {
  const loadScript = () =>
    new Promise<boolean>((resolve) => {
      if (document.getElementById('razorpay-sdk')) return resolve(true);
      const script = document.createElement('script');
      script.id = 'razorpay-sdk';
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });

  const pay = useCallback(async (planId: number) => {
    const ok = await loadScript();
    if (!ok) throw new Error('Razorpay SDK failed to load');

    const { data } = await axiosClient.post('/subscriptions', { planId });

    return new Promise((resolve, reject) => {
      const rzp = new (window as any).Razorpay({
        key: data.payment.keyId,
        amount: data.payment.amount * 100,
        currency: 'INR',
        name: 'The Corporate Meal',
        description: data.plan.name,
        order_id: data.payment.orderId,
        handler: (resp: any) => resolve(resp),
        modal: { ondismiss: () => reject(new Error('Cancelled')) },
        theme: { color: '#16a34a' },
      });
      rzp.open();
    });
  }, []);

  return { pay };
};
```

### 8.7 React — Sample MealCard component (Tailwind)

```tsx
// src/components/meal/MealCard.tsx
import { Flame, Drumstick, Wheat } from 'lucide-react';

type Props = {
  name: string; image: string; protein: number; calories: number;
  carbs: number; dietType: 'VEG'|'NON_VEG'|'VEGAN'|'EGGETARIAN';
  onSelect?: () => void; selected?: boolean;
};

export const MealCard = ({ name, image, protein, calories, carbs, dietType, onSelect, selected }: Props) => (
  <button
    onClick={onSelect}
    className={`group text-left bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md
      transition-all border-2 ${selected ? 'border-green-600' : 'border-transparent'}`}
  >
    <div className="relative aspect-[4/3] overflow-hidden">
      <img src={image} alt={name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
      <span className={`absolute top-2 left-2 px-2 py-0.5 text-xs font-semibold rounded-full
        ${dietType === 'VEG' ? 'bg-green-100 text-green-800' :
          dietType === 'VEGAN' ? 'bg-emerald-100 text-emerald-800' :
          'bg-red-100 text-red-800'}`}>
        {dietType.replace('_',' ')}
      </span>
    </div>
    <div className="p-4">
      <h3 className="font-semibold text-gray-900">{name}</h3>
      <div className="flex gap-3 mt-2 text-xs text-gray-600">
        <span className="flex items-center gap-1"><Drumstick size={14}/>{protein}g protein</span>
        <span className="flex items-center gap-1"><Flame size={14}/>{calories} kcal</span>
        <span className="flex items-center gap-1"><Wheat size={14}/>{carbs}g carbs</span>
      </div>
    </div>
  </button>
);
```

---

## 9. Security & DevOps

### Security checklist
- BCrypt password hashing (cost factor 12)
- JWT with short access token (15 min) + long refresh token (30 days, rotated)
- HTTPS everywhere (Let's Encrypt)
- CORS strictly whitelisted to frontend domains
- Razorpay webhook signature verification
- SQL injection — prevented by JPA / parameterized queries
- XSS — React escapes by default; sanitize any `dangerouslySetInnerHTML`
- Rate limiting on auth endpoints (bucket4j or Spring Cloud Gateway)
- Secrets via environment variables / AWS Secrets Manager — **never** in git
- Email/phone verification before allowing subscription
- Role-based access via `@PreAuthorize("hasRole('SUPER_ADMIN')")`
- Audit log table for sensitive admin actions
- PII encryption at rest if storing health/body data
- GDPR/DPDP-ready: user data export & delete endpoints

### Deployment
- **MVP:** Render or Railway for backend (free tier OK), Vercel/Netlify for frontend, Supabase or Neon for Postgres, Upstash for Redis. Total cost ~$0–20/month at small scale.
- **Scale-up:** AWS — EC2/ECS + RDS Postgres + ElastiCache Redis + S3 + CloudFront + Route53.
- **CI/CD:** GitHub Actions — build, test, dockerize, deploy. Separate dev/staging/prod.
- **Monitoring:** Sentry (errors), UptimeRobot (uptime), Grafana + Prometheus (metrics, later).

---

## 10. Development Roadmap

### Phase 1 — MVP (8–10 weeks)
Goal: One office, 20–30 users, single lunch slot, manual menu planning.
- Auth (email/password), user profile, office onboarding (you do it manually)
- 3 plans (weekly/monthly × 3 tiers)
- Weekly menu admin CRUD, employee viewing
- Subscription + Razorpay payment + auto order generation
- Bulk delivery dashboard for the partner
- Daily QR pickup
- Basic admin dashboard

### Phase 2 — Polish & Multi-Office (6–8 weeks)
- Multiple offices, multiple delivery slots
- Skip/pause/refund flow + wallet
- Meal ratings + favorites
- Push notifications (FCM)
- HR portal v1 with subsidy & bulk invite
- Analytics dashboard

### Phase 3 — Growth (8–10 weeks)
- Mobile-installable PWA
- AI meal recommendations (start with collaborative filtering)
- Referral program, promo codes
- WhatsApp notifications
- Corporate billing & GST invoices

### Phase 4 — Scale (10–12 weeks)
- Native mobile apps (React Native — reuse components)
- Inventory & kitchen capacity planning
- Multi-city rollout
- Microservice split (Notifications, Delivery first candidates)
- SLA-grade monitoring & 99.9% uptime

### Phase 5 — Wellness Ecosystem
- Fitness tracker integrations (Google Fit, Apple Health)
- Corporate wellness challenges
- HRMS integrations (Workday, Darwinbox, Zoho People)
- AI nutritionist chatbot
- B2C expansion: home delivery on weekends

---

## 11. Cost & Unit Economics

Some back-of-envelope figures to validate as you build — fill in your real numbers from kitchen tests:

| Item | Per meal (₹) |
|---|---|
| Raw ingredients (high-protein) | 60–80 |
| Kitchen labour + utilities | 25–35 |
| Packaging (eco-friendly) | 10–15 |
| Bulk delivery (split across ~30 meals) | 5–10 |
| Tech + payment gateway | 3–5 |
| **Total COGS** | **~103–145** |
| Price (Pro tier) | 199 |
| **Gross margin** | **~30–48%** |

Bulk-to-one-office is the critical lever — keep meals-per-drop above 20 to make unit economics work.

---

## Final Notes — Where to Start Tomorrow

1. **Day 1–3:** Set up the repo. `pom.xml`, `vite + react`, Postgres in Docker, base folder structure, hello-world endpoint hitting hello-world page.
2. **Day 4–10:** Build Auth end-to-end (signup, login, JWT, refresh). Most apps die because auth is shaky — get it right.
3. **Day 11–20:** Meals + Menu CRUD admin + employee weekly menu view.
4. **Day 21–35:** Plans, Subscriptions, Razorpay, order generation.
5. **Day 36–50:** Delivery dashboard + QR pickup + ratings.
6. **Week 8–10:** Polish, deploy, onboard the first office.

Pick one module above, ask me for deeper code (e.g. "give me the full SubscriptionService with skip + refund logic" or "build me the React weekly menu page with React Query"), and we'll go module by module.

Good luck. This is a solid problem to solve.
