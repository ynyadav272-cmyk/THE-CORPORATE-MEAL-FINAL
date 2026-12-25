# The Corporate Meal — Frontend (React + Vite + Tailwind)

React 18, Vite, TypeScript, Tailwind CSS, Zustand (state), TanStack Query (data), React Router.

---

## Quick Start

### Prerequisites
- Node.js 18+ ([install](https://nodejs.org))
- npm 9+

### 1. Install

```bash
npm install
```

### 2. Configure

```bash
cp .env.example .env
# default API URL = http://localhost:8080
```

### 3. Run

```bash
npm run dev
```

Open `http://localhost:5173`.

### 4. Demo credentials

Once backend is also running, you can:
- Sign up as a new user from `/signup`, OR
- Login as the seeded admin: `admin@corporatemeal.test` / `admin123`

---

## What's built

- ✅ Vite + React 18 + TypeScript
- ✅ Tailwind CSS configured
- ✅ React Router with public + protected routes
- ✅ Zustand auth store (persists JWT in localStorage)
- ✅ Axios client with auto-attached Authorization header
- ✅ TanStack Query for server state
- ✅ Pages: Login, Signup, Dashboard, Menu
- ✅ Reusable MealCard component
- ✅ Razorpay checkout hook (stubbed — wire up keys when ready)
- ✅ Loading + error states baked into pages

What you'll add:
- 🔨 Subscription plan picker page (uses `/api/v1/plans`)
- 🔨 Razorpay full checkout flow with backend order creation
- 🔨 Pause / skip subscription UI
- 🔨 Rating modal on order pickup
- 🔨 Profile / preferences page
- 🔨 Corporate portal (HR dashboard)
- 🔨 Admin views

---

## Project Structure

```
frontend/
├── package.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
├── tsconfig.json
├── tsconfig.node.json
├── index.html
├── .env.example
├── README.md
└── src/
    ├── main.tsx              ← entry; sets up router + QueryClient
    ├── App.tsx               ← top-level routes
    ├── index.css             ← tailwind imports
    ├── api/
    │   └── axiosClient.ts    ← axios + interceptors
    ├── store/
    │   └── authStore.ts      ← Zustand auth (with persist)
    ├── pages/
    │   ├── Login.tsx
    │   ├── Signup.tsx
    │   ├── Dashboard.tsx
    │   └── Menu.tsx
    ├── components/
    │   ├── MealCard.tsx
    │   └── ProtectedRoute.tsx
    └── hooks/
        └── useRazorpay.ts
```

---

## Build for production

```bash
npm run build
npm run preview   # serve build locally to verify
```

Output goes to `dist/`. Deploy that to:

- **Vercel** — connect repo, set `VITE_API_BASE_URL`, done
- **Netlify** — same
- **Render** — pick "Static Site"

Free on all three for MVP traffic.

---

## Notes

- The Razorpay hook is a placeholder. To use it, add `<script src="https://checkout.razorpay.com/v1/checkout.js">` to `index.html` and supply `VITE_RAZORPAY_KEY_ID` in `.env`.
- Tailwind is set up with default content paths. Customize colors in `tailwind.config.js` to match your brand.
