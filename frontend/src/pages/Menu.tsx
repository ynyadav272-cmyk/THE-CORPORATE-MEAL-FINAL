import { useQuery } from '@tanstack/react-query'
import { useSearchParams } from 'react-router-dom'
import { api } from '../api/axiosClient'
import MealCard, { type Meal } from '../components/MealCard'
import { UtensilsCrossed, CupSoda, Search, X } from 'lucide-react'

const TIERS = ['ALL', 'LITE', 'PRO', 'ELITE'] as const
type Tier = (typeof TIERS)[number]
type Category = 'FOOD' | 'BEVERAGE'

const TIER_DESC: Record<Tier, string> = {
  ALL:   'Everything on offer',
  LITE:  '25–30g protein · Light & balanced',
  PRO:   '35–45g protein · Performance fuel',
  ELITE: '50–60g protein · Maximum gains',
}

const CATEGORIES: { key: Category; label: string; icon: React.ReactNode }[] = [
  { key: 'FOOD',     label: 'Meals',     icon: <UtensilsCrossed size={16} /> },
  { key: 'BEVERAGE', label: 'Beverages', icon: <CupSoda size={16} /> },
]

function matches(meal: Meal, tokens: string[]): boolean {
  const haystack = [
    meal.name, meal.description, meal.cuisine, meal.dietType,
    meal.tier, meal.category, meal.ingredients, meal.allergens,
  ].filter(Boolean).join(' ').toLowerCase()
  return tokens.every((t) => haystack.includes(t))
}

export default function Menu() {
  const [params, setParams] = useSearchParams()

  const query = params.get('q') ?? ''
  const searching = query.trim().length > 0
  const tokens = query.trim().toLowerCase().split(/\s+/).filter(Boolean)

  const rawCategory = (params.get('category') ?? 'FOOD').toUpperCase()
  const category: Category = rawCategory === 'BEVERAGE' ? 'BEVERAGE' : 'FOOD'

  const rawTier = (params.get('tier') ?? 'ALL').toUpperCase()
  const tier: Tier = (TIERS as readonly string[]).includes(rawTier) ? (rawTier as Tier) : 'ALL'

  function patch(mutate: (p: URLSearchParams) => void) {
    const p = new URLSearchParams(params)
    mutate(p)
    setParams(p, { replace: true })
  }

  const setQuery = (v: string) => patch((p) => (v ? p.set('q', v) : p.delete('q')))
  const setCategory = (c: Category) => patch((p) => (c === 'FOOD' ? p.delete('category') : p.set('category', c)))
  const setTier = (t: Tier) => patch((p) => (t === 'ALL' ? p.delete('tier') : p.set('tier', t)))

  // Fetch the whole catalog once; all filtering happens client-side.
  const catalogQuery = useQuery({
    queryKey: ['meals', 'catalog'],
    queryFn: async () => (await api.get('/meals')).data.data as Meal[],
  })

  const all = catalogQuery.data ?? []

  // Search mode is global (ignores category/tier). Browse mode uses the filters.
  const results = searching
    ? all.filter((m) => matches(m, tokens))
    : all.filter((m) => (m.category ?? 'FOOD') === category && (tier === 'ALL' || m.tier === tier))

  const isBev = category === 'BEVERAGE'

  return (
    <div className="space-y-8">
      {/* Page header */}
      <div className="bg-gradient-to-r from-brand-800 to-brand-600 -mx-4 -mt-8 px-6 py-10 text-white rounded-b-3xl">
        <p className="text-brand-200 text-sm font-semibold uppercase tracking-widest mb-1">This Week's Menu</p>
        <h1 className="text-4xl font-black">
          {searching ? 'Search Results' : isBev ? 'High-Protein Drinks' : 'High-Protein Meals'}
        </h1>
        <p className="text-brand-100 mt-1">
          {searching
            ? `Showing matches for "${query.trim()}" across the full menu.`
            : isBev
            ? 'Shakes, smoothies & cold-pressed refreshers — protein in every sip.'
            : 'Fresh-cooked, macro-balanced. Delivered to your office before lunch.'}
        </p>
      </div>

      {/* Search box */}
      <div className="flex items-center gap-2 bg-white border border-gray-200 focus-within:ring-2 focus-within:ring-brand-400 rounded-xl px-4 py-3 max-w-xl">
        <Search size={18} className="text-gray-400 shrink-0" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by name, ingredient, cuisine, diet…"
          className="bg-transparent text-sm w-full outline-none text-gray-800 placeholder-gray-400"
        />
        {searching && (
          <button
            onClick={() => setQuery('')}
            className="text-gray-400 hover:text-brand-600 shrink-0"
            aria-label="Clear search"
          >
            <X size={18} />
          </button>
        )}
      </div>

      {/* Category toggle + tier filters — dimmed while searching (search is global) */}
      <div className={searching ? 'opacity-40 pointer-events-none' : ''}>
        <div className="flex gap-2 mb-4">
          {CATEGORIES.map((c) => (
            <button
              key={c.key}
              onClick={() => setCategory(c.key)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm transition ${
                category === c.key && !searching
                  ? 'bg-brand-600 text-white shadow-md shadow-brand-900/20'
                  : 'bg-white border border-gray-200 text-gray-600 hover:border-brand-400 hover:text-brand-700'
              }`}
            >
              {c.icon}
              {c.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-2 items-center">
          <span className="text-xs text-gray-500 uppercase tracking-wider mr-1">Protein tier:</span>
          {TIERS.map((t) => (
            <button
              key={t}
              onClick={() => setTier(t)}
              className={`px-4 py-1.5 rounded-full text-sm font-semibold transition ${
                tier === t && !searching
                  ? 'bg-accent-400 text-brand-900 shadow-sm'
                  : 'bg-white border border-gray-200 text-gray-600 hover:border-accent-400 hover:text-accent-600'
              }`}
            >
              {t}
            </button>
          ))}
          <span className="ml-2 text-sm text-gray-500">{TIER_DESC[tier]}</span>
        </div>
      </div>

      {/* Result count */}
      {catalogQuery.data && (
        <p className="text-sm text-gray-500">
          {results.length} {results.length === 1 ? 'item' : 'items'}
          {searching ? ' found' : ''}
        </p>
      )}

      {/* Grid */}
      {catalogQuery.isLoading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="h-80 bg-gray-100 rounded-2xl animate-pulse" />
          ))}
        </div>
      )}

      {catalogQuery.error && (
        <div className="bg-red-50 border border-red-200 rounded-xl px-5 py-4 text-red-700 text-sm">
          Couldn't load menu. Make sure the backend is running on{' '}
          <code className="bg-red-100 px-1 rounded">http://localhost:8080</code>
        </div>
      )}

      {catalogQuery.data && results.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          {searching ? (
            <>
              <p className="font-medium">No matches for "{query.trim()}".</p>
              <button onClick={() => setQuery('')} className="text-brand-600 hover:underline text-sm mt-1">
                Clear search
              </button>
            </>
          ) : (
            <p>No {isBev ? 'beverages' : 'meals'} in the {tier} tier this week.</p>
          )}
        </div>
      )}

      {results.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {results.map((meal) => (
            <MealCard key={meal.id} meal={meal} />
          ))}
        </div>
      )}
    </div>
  )
}
