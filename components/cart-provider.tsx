'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import {
  createCartItemId,
  loadStoredCart,
  MAX_CART_LINES,
  MAX_QUANTITY_PER_LINE,
  sameCartSpec,
  saveCart,
  validateCartItem,
  type CartItem,
  type CartItemSpec,
} from '@/lib/cart'
import type { CurrencyCode } from '@/lib/geo'
import { CartDrawer } from '@/components/cart-drawer'

interface CartContextValue {
  items: CartItem[]
  // Total pieces across all lines (what the header badge shows).
  count: number
  addItem: (spec: CartItemSpec, currency: CurrencyCode) => { added: boolean; error?: string }
  updateQuantity: (id: string, quantity: number) => void
  removeItem: (id: string) => void
  clear: () => void
  isCartOpen: boolean
  openCart: () => void
  closeCart: () => void
}

const CartContext = createContext<CartContextValue | null>(null)

// Site-wide cart. The initial state is resolved synchronously in a
// lazy initializer from localStorage, so a returning visitor's cart is
// already correct on the very first client render. Static HTML still
// pre-renders an empty cart; React patches the differing content
// during hydration (same trade-off as the currency provider).
// The drawer is rendered here so any page can open it (e.g. the order
// box opens it right after adding a lid).
export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => loadStoredCart() ?? [])
  const [isCartOpen, setIsCartOpen] = useState(false)

  useEffect(() => {
    saveCart(items)
  }, [items])

  const addItem = useCallback(
    (spec: CartItemSpec, currency: CurrencyCode) => {
      // Re-validate the spec here (the order box validates too, but
      // the provider is the one writing to storage).
      const validated = validateCartItem({ ...spec, currency })
      if (!validated) {
        return {
          added: false,
          error: 'Please enter valid dimensions for length and width.',
        }
      }
      const existing = items.find((item) => sameCartSpec(item, spec))
      if (existing) {
        // Same lid again: merge into the existing line, capped at 20.
        const quantity = Math.min(
          MAX_QUANTITY_PER_LINE,
          existing.quantity + spec.quantity,
        )
        setItems(
          items.map((item) =>
            item.id === existing.id ? { ...item, quantity } : item,
          ),
        )
        return { added: true }
      }
      if (items.length >= MAX_CART_LINES) {
        return {
          added: false,
          error: `The cart holds at most ${MAX_CART_LINES} different lids.`,
        }
      }
      setItems([...items, { ...validated, id: createCartItemId() }])
      return { added: true }
    },
    [items],
  )

  const updateQuantity = useCallback((id: string, quantity: number) => {
    const clamped = Math.min(MAX_QUANTITY_PER_LINE, Math.max(1, Math.floor(quantity)))
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity: clamped } : item)),
    )
  }, [])

  const removeItem = useCallback((id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id))
  }, [])

  const clear = useCallback(() => {
    setItems([])
  }, [])

  const openCart = useCallback(() => setIsCartOpen(true), [])
  const closeCart = useCallback(() => setIsCartOpen(false), [])

  const value = useMemo<CartContextValue>(() => {
    return {
      items,
      count: items.reduce((sum, item) => sum + item.quantity, 0),
      addItem,
      updateQuantity,
      removeItem,
      clear,
      isCartOpen,
      openCart,
      closeCart,
    }
  }, [items, addItem, updateQuantity, removeItem, clear, isCartOpen, openCart, closeCart])

  return (
    <CartContext.Provider value={value}>
      {children}
      <CartDrawer />
    </CartContext.Provider>
  )
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used inside CartProvider')
  return context
}
