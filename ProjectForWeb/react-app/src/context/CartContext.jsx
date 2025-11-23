import React, { createContext, useContext, useEffect, useState } from 'react'

const CartContext = createContext()

export function useCart(){
  return useContext(CartContext)
}

export function CartProvider({ children }){
  const [cart, setCart] = useState(() => {
    try{
      return JSON.parse(localStorage.getItem('cart')) || []
    }catch(e){
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart))
  }, [cart])

  function addToCart(productId, name, price, image){
    setCart(prev => {
      const existing = prev.find(p => p.productId === productId)
      if(existing){
        return prev.map(p => p.productId === productId ? { ...p, quantity: p.quantity + 1 } : p)
      }
      return [...prev, { productId, name, price: Number(price), image, quantity: 1 }]
    })
  }

  function removeFromCart(productId){
    setCart(prev => prev.filter(p => p.productId !== productId))
  }

  function updateQuantity(productId, change){
    setCart(prev => {
      return prev.map(p => {
        if(p.productId !== productId) return p
        const q = p.quantity + change
        return q <= 0 ? null : { ...p, quantity: q }
      }).filter(Boolean)
    })
  }

  function calculateTotals(){
    const subtotal = cart.reduce((s, i) => s + i.price * i.quantity, 0)
    const discount = subtotal > 300 ? subtotal * 0.05 : 0
    const total = subtotal - discount
    return { subtotal, discount, total }
  }

  const value = { cart, addToCart, removeFromCart, updateQuantity, calculateTotals }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
