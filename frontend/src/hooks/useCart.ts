import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { api } from '../api/axiosClient'
import { useAuthStore } from '../store/authStore'

export interface CartItem {
  mealId: number
  name: string
  imageUrl?: string
  tier?: string
  category?: string
  unitPrice: number
  quantity: number
  lineTotal: number
  isActive: boolean
}

export interface CartResponse {
  items: CartItem[]
  itemCount: number
  subtotal: number
}

const CART_KEY = ['cart']

export function useCart() {
  const isLoggedIn = !!useAuthStore((s) => s.user)
  const queryClient = useQueryClient()

  const cartQuery = useQuery({
    queryKey: CART_KEY,
    queryFn: async () => (await api.get('/cart')).data.data as CartResponse,
    enabled: isLoggedIn,
  })

  function invalidate(data: CartResponse) {
    queryClient.setQueryData(CART_KEY, data)
  }

  const addToCart = useMutation({
    mutationFn: async ({ mealId, quantity = 1 }: { mealId: number; quantity?: number }) =>
      (await api.post('/cart', { mealId, quantity })).data.data as CartResponse,
    onSuccess: invalidate,
  })

  const updateQuantity = useMutation({
    mutationFn: async ({ mealId, quantity }: { mealId: number; quantity: number }) =>
      (await api.patch(`/cart/${mealId}`, { quantity })).data.data as CartResponse,
    onSuccess: invalidate,
  })

  const removeFromCart = useMutation({
    mutationFn: async (mealId: number) => (await api.delete(`/cart/${mealId}`)).data.data as CartResponse,
    onSuccess: invalidate,
  })

  const clearCart = useMutation({
    mutationFn: async () => (await api.delete('/cart')).data.data as CartResponse,
    onSuccess: invalidate,
  })

  return {
    cart: cartQuery.data,
    isLoading: cartQuery.isLoading,
    error: cartQuery.error,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
  }
}
