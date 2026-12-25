/**
 * useRazorpay — opens Razorpay checkout for a subscription payment.
 *
 * Wiring steps:
 * 1. Add <script src="https://checkout.razorpay.com/v1/checkout.js"></script> to index.html
 * 2. Create a backend endpoint POST /api/v1/payments/order that creates a Razorpay order
 *    and returns its id + amount
 * 3. Call openCheckout({ orderId, amount, ... }) from the Plan selection page
 * 4. Verify signature on backend webhook + activate the subscription
 */

import { useCallback } from 'react'
import { api } from '../api/axiosClient'
import { useAuthStore } from '../store/authStore'

declare global {
  interface Window {
    Razorpay?: any
  }
}

export interface CheckoutOptions {
  planId: number
  description: string
  onSuccess?: (paymentId: string) => void
  onFailure?: (error: any) => void
}

export function useRazorpay() {
  const user = useAuthStore((s) => s.user)

  const openCheckout = useCallback(
    async (opts: CheckoutOptions) => {
      if (typeof window === 'undefined' || !window.Razorpay) {
        alert(
          'Razorpay SDK not loaded. Uncomment the script tag in index.html and set VITE_RAZORPAY_KEY_ID in .env.'
        )
        return
      }

      try {
        // 1. Create order on backend (endpoint TBD)
        const { data } = await api.post('/payments/order', { planId: opts.planId })
        const order = data.data

        // 2. Open Razorpay checkout
        const rzp = new window.Razorpay({
          key: import.meta.env.VITE_RAZORPAY_KEY_ID,
          amount: order.amount,
          currency: order.currency ?? 'INR',
          name: 'The Corporate Meal',
          description: opts.description,
          order_id: order.razorpayOrderId,
          prefill: {
            name: user?.fullName,
            email: user?.email,
          },
          theme: { color: '#16a34a' },
          handler: (resp: any) => opts.onSuccess?.(resp.razorpay_payment_id),
          modal: {
            ondismiss: () => opts.onFailure?.({ reason: 'User closed checkout' }),
          },
        })
        rzp.open()
      } catch (err) {
        opts.onFailure?.(err)
      }
    },
    [user]
  )

  return { openCheckout }
}
