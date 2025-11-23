import React from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Header(){
  const { cart } = useCart()
  const count = cart.reduce((s, i) => s + i.quantity, 0)

  return (
    <header>
      <nav>
        <div className="logo"><h1>Shoe<span>s</span></h1></div>
        <ul>
          <li><Link to="/home">Home</Link></li>
          <li><a href="#Products">Products</a></li>
          <li><Link to="/about">About</Link></li>
          <li><a href="#Review">Review</a></li>
        </ul>

        <div className="icons">
          <Link to="/cart" className="cart-icon">
            <i className="fa-solid fa-cart-shopping"></i>
            <span id="cartCount" style={{display: count>0? 'inline-block':'none'}}>{count}</span>
          </Link>
          <Link to="/auth"><i className="fa-solid fa-user"></i></Link>
        </div>
      </nav>
    </header>
  )
}
