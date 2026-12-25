import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { api } from '../api/axiosClient'
import MealCard, { type Meal } from '../components/MealCard'
import { Beef, Clock, Star, Truck, Check, ChevronRight, Leaf, Zap, Crown } from 'lucide-react'

const PLANS = [
  {
    name: 'LITE',
    price: '₹249',
    protein: '25–30g protein',
    icon: <Leaf size={22} />,
    badge: '',
    featured: false,
    features: ['5 meals / week', 'Veg & Vegan options', 'Calorie-counted', 'Office delivery'],
  },
  {
    name: 'PRO',
    price: '₹349',
    protein: '35–45g protein',
    icon: <Zap size={22} />,
    badge: 'Most Popular',
    featured: true,
    features: ['5 meals / week', 'All diet types', 'Macro tracking', 'Priority delivery', 'Free swaps 2×/week'],
  },
  {
    name: 'ELITE',
    price: '₹499',
    protein: '50–60g protein',
    icon: <Crown size={22} />,
    badge: 'Best Results',
    featured: false,
    features: ['5 meals / week', 'All diet types', 'Custom macros', 'Chef-grade ingredients', 'Nutrition consult'],
  },
]

const HERO_MEALS = [
  { emoji: '🥗', label: 'Quinoa Power Bowl',    kcal: '470 kcal', protein: '28g' },
  { emoji: '🍗', label: 'Chicken Tikka Wrap',   kcal: '480 kcal', protein: '38g' },
  { emoji: '🐟', label: 'Grilled Salmon Plate', kcal: '600 kcal', protein: '60g' },
  { emoji: '🧆', label: 'Paneer Tikka Bowl',    kcal: '530 kcal', protein: '42g' },
]

export default function Home() {
  const mealsQuery = useQuery({
    queryKey: ['meals', 'ALL'],
    queryFn: async () => (await api.get('/meals')).data.data as Meal[],
  })

  return (
    <div className="-mt-8 -mx-4">

      {/* ── HERO ────────────────────────────────────────────────────────── */}
      <section className="relative bg-gradient-to-br from-brand-900 via-brand-800 to-brand-700 text-white px-6 py-20 overflow-hidden">
        {/* warm + cool glow overlay */}
        <div className="absolute inset-0 bg-hero-glow pointer-events-none" />
        <div className="relative max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="inline-flex items-center gap-2 bg-accent-500/20 text-accent-200 text-sm font-semibold px-4 py-1.5 rounded-full ring-1 ring-accent-400/30">
              🔥 Free delivery on your first week
            </span>
            <h1 className="text-5xl lg:text-6xl font-black leading-tight">
              Fuel Your<br />Workday with<br />
              <span className="bg-gradient-to-r from-accent-400 to-brand-300 bg-clip-text text-transparent">Pure Protein</span>
            </h1>
            <p className="text-brand-100 text-lg max-w-md leading-relaxed">
              Fresh-cooked, macro-balanced meals delivered to your office before lunch.
              28–60 g protein per box.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/menu"
                className="bg-accent-400 hover:bg-accent-500 text-brand-900 font-bold px-6 py-3 rounded-lg flex items-center gap-1 transition shadow-lg shadow-accent-900/40"
              >
                Explore Menu <ChevronRight size={16} />
              </Link>
              <Link
                to="/signup"
                className="border border-white/60 text-white hover:bg-white/10 font-semibold px-6 py-3 rounded-lg transition"
              >
                Start Free Trial
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {HERO_MEALS.map((item) => (
              <div
                key={item.label}
                className="bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-2xl p-5 flex flex-col items-center gap-2 transition cursor-default"
              >
                <span className="text-5xl">{item.emoji}</span>
                <p className="text-sm font-semibold text-center leading-tight">{item.label}</p>
                <div className="flex gap-2 text-xs text-brand-200">
                  <span>{item.kcal}</span>
                  <span>·</span>
                  <span className="font-bold text-accent-300">{item.protein} protein</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── STATS STRIP ─────────────────────────────────────────────────── */}
      <section className="bg-brand-600 text-white px-6 py-6">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { icon: <Beef size={22} />,  value: '28–60g',  label: 'Protein per meal' },
            { icon: <Clock size={22} />, value: 'By 12pm', label: 'Delivered daily' },
            { icon: <Star size={22} />,  value: '4.8 ★',   label: 'Avg meal rating' },
            { icon: <Truck size={22} />, value: '₹0',      label: 'Delivery fee' },
          ].map((s) => (
            <div key={s.label} className="flex flex-col items-center gap-1">
              <span className="text-brand-200">{s.icon}</span>
              <span className="text-2xl font-black">{s.value}</span>
              <span className="text-xs text-brand-200 uppercase tracking-wider">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── THIS WEEK'S MENU ─────────────────────────────────────────────── */}
      <section className="bg-gray-50 px-6 py-16">
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-brand-600 font-semibold uppercase tracking-widest text-sm mb-1">This Week</p>
              <h2 className="text-3xl font-black text-gray-900">High-Protein Meals</h2>
            </div>
            <Link to="/menu" className="text-brand-600 hover:text-brand-700 font-semibold text-sm flex items-center gap-1">
              View all <ChevronRight size={14} />
            </Link>
          </div>

          {mealsQuery.isLoading && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-72 bg-gray-200 rounded-2xl animate-pulse" />
              ))}
            </div>
          )}
          {mealsQuery.data && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {mealsQuery.data.slice(0, 3).map((meal) => (
                <MealCard key={meal.id} meal={meal} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── PLANS ────────────────────────────────────────────────────────── */}
      <section className="bg-white px-6 py-16">
        <div className="max-w-6xl mx-auto space-y-10">
          <div className="text-center">
            <p className="text-brand-600 font-semibold uppercase tracking-widest text-sm mb-1">Subscription Plans</p>
            <h2 className="text-3xl font-black text-gray-900">Pick Your Protein Level</h2>
            <p className="text-gray-500 mt-2 max-w-md mx-auto">
              All plans include daily office delivery, fresh cooking, and full macro breakdown.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch pt-4">
            {PLANS.map((plan) => (
              <div
                key={plan.name}
                className={
                  plan.featured
                    ? 'relative rounded-3xl p-7 space-y-5 bg-gradient-to-b from-brand-600 to-brand-700 text-white shadow-2xl shadow-brand-900/40 ring-1 ring-brand-500 md:-translate-y-4 z-10'
                    : 'relative rounded-3xl p-7 space-y-5 bg-white border border-gray-200 shadow-lg hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-200'
                }
              >
                {plan.badge && (
                  <span
                    className={`absolute -top-3.5 left-1/2 -translate-x-1/2 text-xs font-bold px-4 py-1 rounded-full whitespace-nowrap shadow-md ${
                      plan.featured
                        ? 'bg-accent-400 text-brand-900 shadow-accent-900/30'
                        : 'bg-brand-600 text-white shadow-brand-900/20'
                    }`}
                  >
                    {plan.badge}
                  </span>
                )}

                {/* Icon + name */}
                <div className="flex items-center gap-3">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                      plan.featured ? 'bg-white/15 text-accent-300' : 'bg-brand-50 text-brand-600'
                    }`}
                  >
                    {plan.icon}
                  </div>
                  <div>
                    <h3 className={`text-2xl font-black ${plan.featured ? 'text-white' : 'text-gray-900'}`}>
                      {plan.name}
                    </h3>
                    <p className={`text-sm font-semibold ${plan.featured ? 'text-accent-300' : 'text-brand-600'}`}>
                      {plan.protein}
                    </p>
                  </div>
                </div>

                {/* Price */}
                <div className="flex items-baseline gap-1">
                  <span className={`text-5xl font-black ${plan.featured ? 'text-white' : 'text-gray-900'}`}>
                    {plan.price}
                  </span>
                  <span className={`text-sm ${plan.featured ? 'text-brand-200' : 'text-gray-400'}`}>/ meal</span>
                </div>

                {/* Divider */}
                <div className={`h-px ${plan.featured ? 'bg-white/15' : 'bg-gray-100'}`} />

                {/* Features */}
                <ul className="space-y-2.5">
                  {plan.features.map((f) => (
                    <li
                      key={f}
                      className={`flex items-center gap-2 text-sm ${plan.featured ? 'text-brand-50' : 'text-gray-700'}`}
                    >
                      <span
                        className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                          plan.featured ? 'bg-accent-400 text-brand-900' : 'bg-brand-100 text-brand-600'
                        }`}
                      >
                        <Check size={12} strokeWidth={3} />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>

                <Link
                  to="/signup"
                  className={`block text-center font-bold py-3 rounded-xl transition ${
                    plan.featured
                      ? 'bg-accent-400 hover:bg-accent-500 text-brand-900 shadow-lg shadow-accent-900/30'
                      : 'bg-brand-600 hover:bg-brand-700 text-white'
                  }`}
                >
                  Get Started
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ─────────────────────────────────────────────────── */}
      <section className="bg-brand-900 text-white px-6 py-16">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center">
            <p className="text-brand-300 font-semibold uppercase tracking-widest text-sm mb-1">Simple & Fast</p>
            <h2 className="text-3xl font-black">How It Works</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { step: '01', title: 'Choose Your Plan', desc: 'Pick LITE, PRO, or ELITE based on your protein goals and budget. Cancel anytime.' },
              { step: '02', title: 'Pick Your Meals',  desc: "Browse this week's menu — Indian, Mediterranean, Continental. New meals every week." },
              { step: '03', title: 'We Deliver',       desc: 'Fresh-cooked meals land at your office by noon, every weekday. Zero effort needed.' },
            ].map((s) => (
              <div key={s.step} className="space-y-3">
                <span className="text-7xl font-black text-brand-800 leading-none block">{s.step}</span>
                <h3 className="text-xl font-bold">{s.title}</h3>
                <p className="text-brand-300 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ───────────────────────────────────────────────────── */}
      <section className="relative bg-gradient-to-r from-brand-600 via-brand-500 to-accent-500 px-6 py-16 text-white text-center overflow-hidden">
        <div className="absolute inset-0 bg-hero-glow opacity-60 pointer-events-none" />
        <div className="relative">
          <h2 className="text-3xl lg:text-4xl font-black mb-2">Ready to Hit Your Protein Goals?</h2>
          <p className="text-white/90 mb-6 max-w-md mx-auto">
            Join 500+ professionals eating smarter at work. First week free, cancel anytime.
          </p>
          <Link
            to="/signup"
            className="inline-block bg-white text-brand-700 hover:bg-accent-50 hover:text-accent-700 font-black px-8 py-3 rounded-lg text-lg transition shadow-xl"
          >
            Start Your Free Trial
          </Link>
        </div>
      </section>

    </div>
  )
}
