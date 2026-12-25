# The Corporate Meal — Backend (Spring Boot 3)

Java 17, Spring Boot 3.2, PostgreSQL, JPA, JWT auth, Razorpay-ready.

---

## Quick Start

### Prerequisites
- Java 17+ ([install](https://adoptium.net))
- Maven 3.9+
- Docker (for Postgres + Redis)

### 1. Boot infrastructure

```bash
docker compose up -d
```

This starts PostgreSQL (port 5432) and Redis (port 6379).

### 2. Set environment variables

Copy `.env.example` to `.env` and fill in:

```bash
cp .env.example .env
# edit .env with your local values
```

For the demo, defaults already work for local Postgres.

### 3. Run the app

```bash
./mvnw spring-boot:run
```

Or from your IDE: run `CorporateMealApplication.java`.

App will start on `http://localhost:8080`.

### 4. Try it

```bash
# Health check
curl http://localhost:8080/api/v1/health

# Signup
curl -X POST http://localhost:8080/api/v1/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"secret123","fullName":"Test User"}'

# Login
curl -X POST http://localhost:8080/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"secret123"}'

# List meals (no auth required for menu browsing)
curl http://localhost:8080/api/v1/meals
```

### 5. API documentation

Swagger UI: `http://localhost:8080/swagger-ui.html`

---

## What's built

This is a **runnable starter**, not a finished product. It includes:

- ✅ Spring Boot 3 app boot
- ✅ Health check endpoint
- ✅ PostgreSQL via Docker
- ✅ Flyway migrations (V1 schema)
- ✅ JPA entities for User, Meal, Plan, Subscription
- ✅ JWT auth (signup + login + protected endpoints)
- ✅ Spring Security configured
- ✅ Global exception handler
- ✅ CORS for frontend
- ✅ Swagger / OpenAPI docs
- ✅ Demand forecast service stub

What you'll add (see `docs/01_MASTER_BUILD_BLUEPRINT.md`):
- 🔨 Razorpay payment integration (interface stubbed)
- 🔨 Order generation + delivery flow
- 🔨 Wallet & refund logic
- 🔨 Corporate portal endpoints
- 🔨 Admin dashboard endpoints
- 🔨 Notifications (email/SMS/push)

---

## Project Structure

```
backend/
├── pom.xml                                  ← Maven dependencies
├── docker-compose.yml                       ← Postgres + Redis
├── .env.example
├── src/main/java/com/corporatemeal/
│   ├── CorporateMealApplication.java        ← Main entry
│   ├── config/
│   │   ├── SecurityConfig.java              ← Spring Security + JWT chain
│   │   ├── JwtAuthFilter.java               ← Reads Authorization header
│   │   └── CorsConfig.java                  ← CORS for frontend
│   ├── common/
│   │   ├── ApiResponse.java                 ← Standard response envelope
│   │   └── GlobalExceptionHandler.java
│   ├── auth/
│   │   ├── AuthController.java              ← /api/v1/auth/*
│   │   ├── AuthService.java                 ← Signup, login, token issuance
│   │   ├── JwtService.java                  ← Token generation & parsing
│   │   └── dto/                             ← LoginRequest, SignupRequest, TokenResponse
│   ├── user/
│   │   ├── User.java                        ← JPA entity
│   │   ├── UserRepository.java
│   │   ├── UserController.java              ← /api/v1/users/me
│   │   └── Role.java
│   ├── meal/
│   │   ├── Meal.java
│   │   ├── MealRepository.java
│   │   └── MealController.java              ← /api/v1/meals
│   └── subscription/
│       ├── Plan.java
│       ├── Subscription.java
│       ├── PlanRepository.java
│       ├── DemandForecastService.java       ← Nightly cron stub
│       └── ...
└── src/main/resources/
    ├── application.yml                      ← Main config
    └── db/migration/
        └── V1__init.sql                     ← Initial schema + seed data
```

---

## Running tests

```bash
./mvnw test
```

---

## Build for production

```bash
./mvnw clean package
java -jar target/corporate-meal-0.1.0.jar
```

---

## Deploying to Render / Railway

1. Push to GitHub
2. Create a new Web Service on Render/Railway
3. Connect repo, choose **Java** environment
4. Build command: `./mvnw clean package -DskipTests`
5. Start command: `java -jar target/corporate-meal-0.1.0.jar`
6. Add a managed PostgreSQL addon (free tier on both)
7. Set env vars: `DATABASE_URL`, `JWT_SECRET`, `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`

Total cost: ₹0/month at MVP scale.
