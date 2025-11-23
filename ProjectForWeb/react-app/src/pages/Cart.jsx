import React from 'react'
import { useCart } from '../context/CartContext'
import '../assets/cart-style.css'

export default function Cart(){
  const { cart, updateQuantity, removeFromCart, calculateTotals } = useCart()
  const { subtotal, discount, total } = calculateTotals()

  return (
    <section>
      <div className="cart-container">
        <h1>Your Shopping Cart</h1>
        <div className="cart-items" id="cartItems">
          {cart.length === 0 ? (
            <div className="empty-cart">
              <i className="fa-solid fa-shopping-cart"></i>
              <p>Your cart is empty</p>
            </div>
          ) : (
            cart.map(item => (
              <div className="cart-item" key={item.productId} data-id={item.productId}>
                <img src={item.image} alt={item.name} />
                <div className="item-details">
                  <div className="item-name">{item.name}</div>
                  <div className="item-price">${item.price.toFixed(2)}</div>
                </div>
                <div className="quantity-controls">
                  <button onClick={() => updateQuantity(item.productId, -1)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.productId, 1)}>+</button>
                </div>
                <button className="remove-item" onClick={() => removeFromCart(item.productId)}>
                  <i className="fa-solid fa-trash"></i>
                </button>
              </div>
            ))
          )}
        </div>

        <div className="cart-summary">
          <div className="subtotal"><span>Subtotal:</span><span id="subtotal">${subtotal.toFixed(2)}</span></div>
          {discount>0 && <div className="discount"><span>Discount (5%):</span><span id="discount">-${discount.toFixed(2)}</span></div>}
          <div className="total"><span>Total:</span><span id="total">${total.toFixed(2)}</span></div>
          <button className="checkout-btn" onClick={() => alert('Checkout coming soon!')}>Proceed to Checkout</button>
        </div>
      </div>
    </section>
  )
}
