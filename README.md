# 🍱 The Corporate Meal
### Smart Corporate Meal Subscription & Food Ordering Platform

A modern full-stack meal subscription and food ordering platform designed for working professionals who want healthy, protein-rich, calorie-conscious meals delivered to their workplace.

The Corporate Meal provides personalized meal options, nutrition tracking, subscription plans, online ordering, and a seamless food-shopping experience through a responsive web application.

<p align="center">

**🌐 Live Application:** https://corporate-meal-frontend.onrender.com

**⚙️ Backend API:** https://the-corporate-meal-backend.onrender.com/api/v1

</p>

---

## 📸 Application Preview

### 1. Home Page
The landing page introduces the platform, highlights its nutritional benefits, showcases featured meals, and provides navigation to explore the menu and subscription plans.

![Home Page](docs/screenshots/homepage.png)

### 2. High-Protein Meal Catalog
Displays meals with food images, descriptions, prices, nutritional information, and dietary labels.

![Meal Catalog](docs/screenshots/meal-catalog.png)

### 3. Subscription Plans
Users can choose from three subscription levels based on their nutritional goals.

![Subscription Plans](docs/screenshots/subscription-plans.png)

### 4. How It Works
Explains the meal ordering and delivery process.

### 5. User Authentication
Registration, login, and password recovery interfaces.

![Login](docs/screenshots/login.png)

![Signup](docs/screenshots/signup.png)

### 6. Shopping Cart
Users can review selected meals, adjust quantities, remove items, and proceed to checkout.

![Shopping Cart](docs/screenshots/cart.png)

### 7. Wishlist
Allows users to save favorite meals and move them into their shopping cart.

![Wishlist](docs/screenshots/wishlist.png)

### 8. Order Confirmation
Displays successful order placement, order number, selected meals, and total amount.

![Order Confirmation](docs/screenshots/order-confirmation.png)

### 9. Customer Dashboard
Provides an overview of the user's subscription, weekly meals, average ratings, wallet balance, and meal exploration options.

![Dashboard](docs/screenshots/dashboard.png)

---

## ✨ Key Features

### 1. Modern Landing Page
- Responsive and attractive homepage.
- Promotional banners and free-trial messaging.
- Featured high-protein meals.
- Nutritional highlights.
- Quick navigation to menu, login, and subscription plans.

### 2. Advanced Meal Management
- Complete meal catalog.
- Meal categorization.
- Protein-tier-based filtering.
- Vegetarian, non-vegetarian, and vegan labels.
- Individual meal descriptions.
- Food images and pricing.
- Allergen information.
- Nutritional breakdown for each meal.

### 3. Nutrition Tracking

Every meal displays its nutritional information:

| Nutritional Value | Description |
|---|---|
| Protein | Protein content in grams |
| Carbohydrates | Carbohydrate content in grams |
| Fats | Fat content in grams |
| Calories | Total calories per meal |
| Allergens | Ingredients that may cause allergies |

### 4. Subscription Management

Three subscription plans are available:

| Plan | Protein Range | Price |
|---|---:|---:|
| LITE | 25–30g | ₹249/meal |
| PRO | 35–45g | ₹349/meal |
| ELITE | 50–60g | ₹499/meal |

**LITE**
- Five meals per week.
- Vegetarian and vegan options.
- Calorie-counted meals.
- Office delivery.

**PRO**
- Five meals per week.
- All dietary types.
- Macro tracking.
- Priority delivery.
- Two free meal swaps per week.

**ELITE**
- Five meals per week.
- All dietary types.
- Custom macros.
- Chef-curated ingredients.
- Nutrition consultation.

### 5. User Authentication
- User registration.
- Secure login.
- Email-based account identification.
- Password recovery interface.
- JWT-based authentication.
- Protected user sessions.

### 6. Shopping Cart
- Add meals to cart.
- Increase or decrease quantities.
- Remove individual items.
- Automatic subtotal calculation.
- Cart item count.
- Checkout functionality.

### 7. Wishlist Management
- Add meals to wishlist.
- View saved meals.
- Remove meals from wishlist.
- Move saved meals into the shopping cart.

### 8. Order Management
- Place meal orders.
- Generate order confirmation.
- Display order ID.
- Show ordered meal details.
- Calculate total order amount.
- View previous orders.

### 9. Customer Dashboard
- Personalized welcome message.
- Active subscription overview.
- Weekly meal count.
- Average meal rating.
- Wallet balance.
- Quick access to meal browsing.

### 10. Responsive User Interface
- Clean and modern design.
- Reusable interface components.
- Responsive meal cards.
- Consistent navigation.
- Mobile-friendly layouts.

---

## 🛠️ Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React.js |
| Programming Language | TypeScript |
| Build Tool | Vite |
| Styling | Tailwind CSS |
| API Communication | Axios |
| Backend | Java |
| Backend Framework | Spring Boot |
| Database | PostgreSQL |
| Caching | Redis |
| Authentication | JWT |
| Containerization | Docker |
| Deployment | Render |
| Version Control | Git & GitHub |

---

## 🏗️ System Architecture

The application follows a frontend-backend architecture.

```text
             USER
               |
               v
      REACT + TYPESCRIPT
          FRONTEND
               |
               v
          AXIOS API
          REQUESTS
               |
               v
       SPRING BOOT BACKEND
               |
        +------+------+
        |             |
        v             v
    POSTGRESQL       REDIS
     DATABASE        CACHE
        |             |
        +------+------+
               |
               v
       RESPONSE TO USER
```

### Frontend Responsibilities
- User interface and navigation.
- Meal catalog rendering.
- Authentication interfaces.
- Cart and wishlist interactions.
- Dashboard presentation.
- Backend API integration.

### Backend Responsibilities
- REST API endpoints.
- Business logic.
- Authentication and authorization.
- Meal and subscription management.
- Cart and order processing.
- Database operations.

### Database Responsibilities
- Persistent application data.
- User information.
- Meal records.
- Subscription information.
- Cart and wishlist records.
- Order information.

---

## 📂 Project Structure

```text
THE-CORPORATE-MEAL/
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
│   └── screenshots/
│
├── docker-compose.yml
├── README.md
└── .gitignore
```

---

## ⚙️ Installation and Setup

### Prerequisites

Install the following:

- Java (compatible with the backend configuration).
- Maven.
- Node.js and npm.
- PostgreSQL.
- Redis.
- Git.

### Step 1: Clone the Repository

```bash
git clone https://github.com/ynyadav272-cmyk/THE-CORPORATE-MEAL-FINAL.git

cd THE-CORPORATE-MEAL-FINAL
```

### Step 2: Configure the Backend

Navigate to the backend directory:

```bash
cd backend
```

Configure the database, Redis, and authentication settings using your local environment configuration.

Run the backend:

```bash
./mvnw spring-boot:run
```

### Step 3: Configure the Frontend

Open another terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Configure the frontend environment file:

```env
VITE_API_BASE_URL=http://localhost:8080/api/v1
```

Start the development server:

```bash
npm run dev
```

### Step 4: Open the Application

Frontend:

```text
http://localhost:5173
```

Backend:

```text
http://localhost:8080
```

---

## 🌍 Deployment

The application is deployed using Render.

| Component | Deployment |
|---|---|
| Frontend | Render Static Site |
| Backend | Render Web Service |
| Database | PostgreSQL |
| Cache | Redis |

**Live URLs**

- Frontend: https://corporate-meal-frontend.onrender.com
- Backend: https://the-corporate-meal-backend.onrender.com/api/v1

---

## 🔐 Environment Configuration

Keep sensitive configuration in environment variables rather than committing credentials to GitHub.

Example frontend configuration:

```env
VITE_API_BASE_URL=http://localhost:8080/api/v1
```

Backend configuration should include the required database connection, Redis connection, JWT secret, and other application settings.

Never publish database passwords, private keys, JWT secrets, or production credentials.

---

## 🎯 Project Objectives

1. Build a modern corporate meal ordering platform.
2. Provide protein-focused meal recommendations.
3. Simplify meal subscription management.
4. Enable convenient online food ordering.
5. Display nutritional information transparently.
6. Implement secure user authentication.
7. Provide a personalized customer dashboard.
8. Build a scalable full-stack application.

---

## 🚀 Future Enhancements

- Online payment gateway integration.
- Real-time order tracking.
- Delivery partner dashboard.
- Admin analytics dashboard.
- Advanced nutritional recommendations.
- Email and SMS notifications.
- Subscription renewal automation.
- Customer feedback and rating system.

---

## 👨‍💻 Development

**Project:** The Corporate Meal  
**Category:** Full-Stack Web Application  
**Domain:** FoodTech / E-commerce / Health & Nutrition

---

## ⭐ Support

If you find this project interesting, consider giving the repository a star on GitHub.

**The Corporate Meal — Eat Smart. Stay Strong. Work Better.**
