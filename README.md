# 🍱 THE CORPORATE MEAL

### Smart Corporate Meal Subscription & Food Ordering Platform

<p align="center">
  <b>Eat Smart. Stay Strong. Work Better.</b>
  <br/>
  A modern full-stack food ordering platform focused on healthy meals, high-protein nutrition, and corporate meal subscriptions.
</p>

<p align="center">
  <a href="https://corporate-meal-frontend.onrender.com">
    <img src="https://img.shields.io/badge/🌐_VISIT_LIVE_WEBSITE-FFB800?style=for-the-badge&logoColor=white" alt="Live Website"/>
  </a>
  <a href="https://github.com/ynyadav272-cmyk/THE-CORPORATE-MEAL-FINAL">
    <img src="https://img.shields.io/badge/GITHUB-REPOSITORY-181717?style=for-the-badge&logo=github" alt="GitHub"/>
  </a>
</p>

<p align="center">
  <a href="https://corporate-meal-frontend.onrender.com">Live Application</a> •
  <a href="https://the-corporate-meal-backend.onrender.com/api/v1">Backend API</a> •
  <a href="https://github.com/ynyadav272-cmyk/THE-CORPORATE-MEAL-FINAL">Source Code</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Frontend-React-61DAFB?style=flat-square&logo=react&logoColor=black"/>
  <img src="https://img.shields.io/badge/Language-TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white"/>
  <img src="https://img.shields.io/badge/Backend-Java-ED8B00?style=flat-square&logo=openjdk&logoColor=white"/>
  <img src="https://img.shields.io/badge/Framework-Spring_Boot-6DB33F?style=flat-square&logo=springboot&logoColor=white"/>
  <img src="https://img.shields.io/badge/Database-PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white"/>
  <img src="https://img.shields.io/badge/Deployment-Render-46E3B7?style=flat-square&logo=render&logoColor=black"/>
</p>

---

## 🌐 Live Project

<blockquote>
  <h3>Experience The Corporate Meal</h3>
  Explore the deployed application and experience its meal catalog, nutrition information, subscription plans, shopping cart, wishlist, customer dashboard, and ordering interface.
  <br/><br/>
  <b>Website:</b> https://corporate-meal-frontend.onrender.com
  <br/>
  <b>Backend:</b> https://the-corporate-meal-backend.onrender.com/api/v1
</blockquote>

---

## 📖 Overview

**The Corporate Meal** is a full-stack corporate food ordering and meal subscription platform designed for working professionals who want convenient access to healthy, protein-rich, and calorie-conscious meals.

The platform provides a modern food-shopping experience where customers can:

- Explore a variety of healthy meals and beverages.
- Filter meals based on protein categories.
- Compare nutritional values and meal prices.
- Explore subscription plans.
- Create and manage customer accounts.
- Add products to their shopping cart.
- Save favorite meals in their wishlist.
- Place food orders and view order details.
- Access a personalized customer dashboard.

The application combines a React and TypeScript frontend with a Java Spring Boot backend and a PostgreSQL database.

## ✨ Core Features

| Feature | Description |
|---|---|
| Modern Homepage | Promotional banners, featured meals and navigation |
| Meal Catalog | Browse meals with descriptions, images and prices |
| Protein Filtering | LITE, PRO and ELITE categories |
| Nutrition Details | Protein, carbs, fats and calories |
| Beverage Catalog | Juices, smoothies and protein drinks |
| Subscription Plans | Three nutrition-focused subscription tiers |
| Authentication | Registration, login and password recovery |
| Shopping Cart | Add, remove and update meal quantities |
| Wishlist | Save favorite meals and move them to cart |
| Order Management | Place orders and review order details |
| Customer Dashboard | Account overview and meal statistics |
| Responsive UI | Modern and responsive application interface |

## 🥗 Meal Categories

The application organizes its food catalog into three protein tiers.

| Plan | Protein Range | Price |
|---|---:|---:|
| LITE | 25–30g | ₹249/meal |
| PRO | 35–45g | ₹349/meal |
| ELITE | 50–60g | ₹499/meal |

### Nutrition Information

Every meal can display:

- Protein content.
- Carbohydrate content.
- Fat content.
- Total calories.
- Allergen information.

## 🧩 Application Modules

1. **Home Module** – Landing page, promotions and featured meals.
2. **Meal Management Module** – Meal browsing, categorization and filtering.
3. **Beverage Module** – Protein drinks, juices and smoothies.
4. **Subscription Module** – LITE, PRO and ELITE subscription options.
5. **Authentication Module** – Registration, login and password recovery.
6. **Cart Module** – Product selection and quantity management.
7. **Wishlist Module** – Saved meal management.
8. **Order Module** – Order placement and order history.
9. **Dashboard Module** – Personalized customer information.

## 🛠️ Technology Stack

### Frontend
- React.js
- TypeScript
- Vite
- Tailwind CSS
- Axios

### Backend
- Java
- Spring Boot
- Maven
- REST API
- JWT Authentication

### Database & Infrastructure
- PostgreSQL
- Redis
- Docker
- Git
- GitHub
- Render

## 🏗️ System Architecture

The application follows a client-server architecture with separate frontend and backend responsibilities.

```text
                 CUSTOMER
                    |
                    v
        +-------------------------+
        |     REACT FRONTEND      |
        |    TYPESCRIPT + VITE    |
        +-------------------------+
                    |
                    v
        +-------------------------+
        |      AXIOS CLIENT       |
        |       REST APIs         |
        +-------------------------+
                    |
                    v
        +-------------------------+
        |     SPRING BOOT         |
        |       BACKEND           |
        +-------------------------+
                    |
          +---------+---------+
          |                   |
          v                   v
   +-------------+      +-------------+
   | POSTGRESQL  |      |    REDIS    |
   |  DATABASE   |      |    CACHE    |
   +-------------+      +-------------+
          |                   |
          +---------+---------+
                    |
                    v
             API RESPONSE
                    |
                    v
             REACT FRONTEND
                    |
                    v
                CUSTOMER
```

## 📂 Project Structure

```text
THE-CORPORATE-MEAL-FINAL/
│
├── backend/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/
│   │   │   └── resources/
│   │   │       ├── db/
│   │   │       │   └── migration/
│   │   │       └── application.yml
│   │   └── test/
│   ├── pom.xml
│   └── Dockerfile
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── store/
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── package.json
│   └── vite.config.ts
│
├── docs/
├── docker-compose.yml
├── .gitignore
└── README.md
```

## ⚙️ Getting Started

### Prerequisites

- Java JDK
- Maven
- Node.js and npm
- PostgreSQL
- Redis
- Git

### 1. Clone Repository

```bash
git clone https://github.com/ynyadav272-cmyk/THE-CORPORATE-MEAL-FINAL.git

cd THE-CORPORATE-MEAL-FINAL
```

### 2. Start Backend

```bash
cd backend
./mvnw spring-boot:run
```

Backend URL:

```text
http://localhost:8080
```

### 3. Start Frontend

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file:

```env
VITE_API_BASE_URL=http://localhost:8080/api/v1
```

Start the development server:

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

### 4. Production Build

```bash
npm run build
```

## 🔐 Security

Security-related implementation includes:

- JWT-based authentication.
- Protected user sessions.
- Backend authorization.
- Environment-based configuration.
- Separation of frontend and backend services.

Sensitive credentials and production secrets should always be stored outside the public repository.

## ☁️ Deployment

The application is deployed on Render.

| Service | Platform |
|---|---|
| Frontend | Render Static Site |
| Backend | Render Web Service |
| Database | PostgreSQL |
| Cache | Redis |

### Production Environment

**Live Website:**  
https://corporate-meal-frontend.onrender.com

**Backend API:**  
https://the-corporate-meal-backend.onrender.com/api/v1

## 🚀 Future Enhancements

- Payment gateway integration.
- Real-time order tracking.
- Delivery partner dashboard.
- Advanced admin analytics.
- Personalized meal recommendations.
- Email and SMS notifications.
- Automated subscription renewal.
- Customer reviews and ratings.

## 🎓 Key Learning Outcomes

This project demonstrates practical knowledge of:

- Full-stack web application development.
- Component-based frontend architecture.
- Java and Spring Boot development.
- RESTful API integration.
- Database design and management.
- Authentication and authorization.
- Application deployment.
- Git and GitHub version control.

## 👨‍💻 Developer

**Akhilesh Kumar Yadav**

Master of Computer Applications (MCA)

**Project:** The Corporate Meal

**Domain:** Full-Stack Development | FoodTech | E-commerce

**GitHub:** [ynyadav272-cmyk](https://github.com/ynyadav272-cmyk)

---

<p align="center">
  <b>⭐ If you like this project, consider giving it a star!</b>
  <br/><br/>
  <b>THE CORPORATE MEAL</b>
  <br/>
  Eat Smart. Stay Strong. Work Better.
</p>
