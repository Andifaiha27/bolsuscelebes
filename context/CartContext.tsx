import React, { useState, createContext, useContext } from 'react'
interface CartItem {
  id: string
  name: string
  price: number
  quantity: number
  variant: string
  image: string
}
interface CartContextType {
  items: CartItem[]
  addToCart: (
    item: Omit<CartItem, 'quantity'> & {
      quantity?: number
    },
  ) => void
  removeFromCart: (id: string) => void
  updateQuantity: (id: string, quantity: number) => void
  clearCart: () => void
  total: number
}
const CartContext = createContext<CartContextType | undefined>(undefined)
export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const addToCart = (
    item: Omit<CartItem, 'quantity'> & {
      quantity?: number
    },
  ) => {
    setItems((prev) => {
      const existing = prev.find(
        (i) => i.id === item.id && i.variant === item.variant,
      )
      if (existing) {
        return prev.map((i) =>
          i.id === item.id && i.variant === item.variant
            ? {
                ...i,
                quantity: i.quantity + (item.quantity || 1),
              }
            : i,
        )
      }
      return [
        ...prev,
        {
          ...item,
          quantity: item.quantity || 1,
        },
      ]
    })
  }
  const removeFromCart = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id))
  }
  const updateQuantity = (id: string, quantity: number) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity,
            }
          : item,
      ),
    )
  }
  const clearCart = () => {
    setItems([])
  }
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        total,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}
export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used within CartProvider')
  return context
}
