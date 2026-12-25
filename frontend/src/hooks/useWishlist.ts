import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { api } from '../api/axiosClient'
import { useAuthStore } from '../store/authStore'

export interface WishlistItem {
  mealId: number
  name: string
  description?: string
  imageUrl?: string
  tier?: string
  category?: string
  dietType?: string
  price: number
  proteinG?: number
  isActive: boolean
}

const WISHLIST_KEY = ['wishlist']
const CART_KEY = ['cart']

export function useWishlist() {
  const isLoggedIn = !!useAuthStore((s) => s.user)
  const queryClient = useQueryClient()

  const wishlistQuery = useQuery({
    queryKey: WISHLIST_KEY,
    queryFn: async () => (await api.get('/wishlist')).data.data as WishlistItem[],
    enabled: isLoggedIn,
  })

  const wishlistedIds = new Set((wishlistQuery.data ?? []).map((w) => w.mealId))

  const addToWishlist = useMutation({
    mutationFn: async (mealId: number) => api.post('/wishlist', { mealId }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: WISHLIST_KEY }),
  })

  const removeFromWishlist = useMutation({
    mutationFn: async (mealId: number) => api.delete(`/wishlist/${mealId}`),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: WISHLIST_KEY }),
  })

  const moveToCart = useMutation({
    mutationFn: async (mealId: number) => api.post(`/wishlist/${mealId}/move-to-cart`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: WISHLIST_KEY })
      queryClient.invalidateQueries({ queryKey: CART_KEY })
    },
  })

  return {
    wishlist: wishlistQuery.data ?? [],
    wishlistedIds,
    isLoading: wishlistQuery.isLoading,
    addToWishlist,
    removeFromWishlist,
    moveToCart,
  }
}
