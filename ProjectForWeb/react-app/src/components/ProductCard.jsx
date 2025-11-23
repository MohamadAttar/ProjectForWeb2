import React from 'react'
import { useCart } from '../context/CartContext'

export default function ProductCard({ product }){
  const { addToCart } = useCart()

  return (
    <div className="card">
      <div className="small_card">
        <i className="fa-solid fa-heart"></i>
        <i className="fa-solid fa-share"></i>
      </div>
      <div className="image">
        <img src={product.image} alt={product.name} />
      </div>
      <div className="products_text">
        <h2>{product.name}</h2>
        <p>Premium Quality</p>
        <h3>${product.price}</h3>
        <div className="products_star">
          <i className="fa-solid fa-star"></i>
          <i className="fa-solid fa-star"></i>
          <i className="fa-solid fa-star"></i>
          <i className="fa-solid fa-star"></i>
        </div>
        <button className="btn" onClick={() => addToCart(product.id, product.name, product.price, product.image)}>
          Add To Cart
        </button>
      </div>
    </div>
  )
}

