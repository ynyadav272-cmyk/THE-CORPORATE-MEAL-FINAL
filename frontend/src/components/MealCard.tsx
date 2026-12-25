import { Flame, Beef, Wheat, Droplet, Heart, ShoppingCart, Check } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'
import { useCart } from '../hooks/useCart'
import { useWishlist } from '../hooks/useWishlist'

export interface Meal {
  id: number
  name: string
  description?: string
  imageUrl?: string
  dietType?: string
  cuisine?: string
  proteinG?: number
  carbsG?: number
  fatsG?: number
  calories?: number
  allergens?: string
  ingredients?: string
  tier?: string
  category?: string
  price?: number
  avgRating?: number
}

const dietColors: Record<string, string> = {
  VEG:        'bg-green-100 text-green-700',
  NON_VEG:    'bg-red-100   text-red-700',
  EGGETARIAN: 'bg-yellow-100 text-yellow-700',
  VEGAN:      'bg-emerald-100 text-emerald-800',
  JAIN:       'bg-orange-100 text-orange-700',
}

const DIET_EMOJI: Record<string, string> = {
  VEG: '🌱', NON_VEG: '🍗', EGGETARIAN: '🥚', VEGAN: '🌿', JAIN: '🪷',
}

const CUISINE_EMOJI: Record<string, string> = {
  INDIAN: '🇮🇳', MEDITERRANEAN: '🫙', CONTINENTAL: '🍽️', ASIAN: '🥢',
  JUICE: '🥤', COFFEE: '☕', SMOOTHIE: '🥤',
}

function placeholderEmoji(meal: Meal): string {
  if (meal.category === 'BEVERAGE') return CUISINE_EMOJI[meal.cuisine ?? ''] ?? '🥤'
  return CUISINE_EMOJI[meal.cuisine ?? ''] ?? '🍱'
}

export default function MealCard({ meal }: { meal: Meal }) {
  const [imgFailed, setImgFailed] = useState(false)
  const showImage = meal.imageUrl && !imgFailed
  const navigate = useNavigate()
  const isLoggedIn = !!useAuthStore((s) => s.user)

  const { addToCart } = useCart()
  const { wishlistedIds, addToWishlist, removeFromWishlist } = useWishlist()
  const isWishlisted = wishlistedIds.has(meal.id)
  const [justAdded, setJustAdded] = useState(false)
  const [actionError, setActionError] = useState<string | null>(null)

  function requireLogin() {
    navigate('/login')
  }

  function describeError(err: any): string {
    return err?.response?.data?.message ?? 'Something went wrong. Please try again.'
  }

  function handleAddToCart() {
    if (!isLoggedIn) return requireLogin()
    setActionError(null)
    addToCart.mutate(
      { mealId: meal.id },
      {
        onSuccess: () => {
          setJustAdded(true)
          setTimeout(() => setJustAdded(false), 1500)
        },
        onError: (err) => setActionError(describeError(err)),
      }
    )
  }

  function handleToggleWishlist() {
    if (!isLoggedIn) return requireLogin()
    setActionError(null)
    const mutation = isWishlisted ? removeFromWishlist : addToWishlist
    mutation.mutate(meal.id, { onError: (err) => setActionError(describeError(err)) })
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-shadow overflow-hidden group">
      {/* Image / placeholder */}
      <div className="relative aspect-[4/3] bg-gradient-to-br from-brand-50 via-brand-100 to-brand-200 flex items-center justify-center overflow-hidden">
        {showImage ? (
          <img
            src={meal.imageUrl}
            alt={meal.name}
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <span className="text-7xl select-none">
            {placeholderEmoji(meal)}
          </span>
        )}

        {/* Tier badge */}
        {meal.tier && (
          <span className="absolute top-3 left-3 bg-brand-600 text-white text-[10px] font-black tracking-widest uppercase px-2.5 py-1 rounded-full">
            {meal.tier}
          </span>
        )}

        {/* Wishlist heart */}
        <button
          onClick={handleToggleWishlist}
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          className={`absolute bottom-3 right-3 w-8 h-8 rounded-full flex items-center justify-center shadow-sm transition ${
            isWishlisted ? 'bg-brand-600 text-white' : 'bg-white/90 text-gray-500 hover:text-brand-600'
          }`}
        >
          <Heart size={15} fill={isWishlisted ? 'currentColor' : 'none'} />
        </button>

        {/* Diet badge */}
        {meal.dietType && (
          <span className={`absolute top-3 right-3 text-xs font-semibold px-2 py-0.5 rounded-full ${dietColors[meal.dietType] ?? 'bg-gray-100 text-gray-600'}`}>
            {DIET_EMOJI[meal.dietType]} {meal.dietType.replace('_', ' ')}
          </span>
        )}
      </div>

      <div className="p-5 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-bold text-gray-900 text-base leading-tight">{meal.name}</h3>
            {meal.description && (
              <p className="text-sm text-gray-500 mt-1 line-clamp-2">{meal.description}</p>
            )}
          </div>
          {meal.price != null && (
            <span className="shrink-0 text-lg font-black text-gray-900">₹{meal.price}</span>
          )}
        </div>

        {/* Macro grid */}
        <div className="grid grid-cols-4 gap-2">
          <MacroStat icon={<Beef size={13} />}   label="Protein" value={`${meal.proteinG ?? '–'}g`}   highlight />
          <MacroStat icon={<Wheat size={13} />}  label="Carbs"   value={`${meal.carbsG ?? '–'}g`} />
          <MacroStat icon={<Droplet size={13} />} label="Fats"   value={`${meal.fatsG ?? '–'}g`} />
          <MacroStat icon={<Flame size={13} />}  label="Cal"     value={`${meal.calories ?? '–'}`} />
        </div>

        {meal.allergens && (
          <p className="text-xs text-amber-600 bg-amber-50 rounded px-2 py-1">
            ⚠ Allergens: {meal.allergens}
          </p>
        )}

        {actionError && (
          <p className="text-xs text-red-600 bg-red-50 rounded px-2 py-1">{actionError}</p>
        )}

        <button
          onClick={handleAddToCart}
          disabled={addToCart.isPending}
          className={`w-full flex items-center justify-center gap-2 font-bold py-2.5 rounded-xl text-sm transition ${
            justAdded
              ? 'bg-green-600 text-white'
              : 'bg-brand-600 hover:bg-brand-700 disabled:bg-brand-300 text-white'
          }`}
        >
          {justAdded ? (
            <>
              <Check size={16} /> Added
            </>
          ) : (
            <>
              <ShoppingCart size={16} /> Add to Cart
            </>
          )}
        </button>
      </div>
    </div>
  )
}

function MacroStat({
  icon, label, value, highlight,
}: { icon: React.ReactNode; label: string; value: string; highlight?: boolean }) {
  return (
    <div className={`flex flex-col items-center gap-0.5 rounded-xl py-2 ${highlight ? 'bg-accent-50 ring-1 ring-accent-100' : 'bg-gray-50'}`}>
      <span className={highlight ? 'text-accent-500' : 'text-gray-400'}>{icon}</span>
      <span className={`text-[13px] font-bold ${highlight ? 'text-accent-600' : 'text-gray-800'}`}>{value}</span>
      <span className="text-[9px] uppercase tracking-wider text-gray-400">{label}</span>
    </div>
  )
}
