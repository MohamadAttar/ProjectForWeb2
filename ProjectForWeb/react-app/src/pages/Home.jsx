import React from 'react'
import ProductCard from '../components/ProductCard'

const PRODUCTS = [
  { id: 'shoes1', name: 'Nike Sports Shoes', price: 100.99, image: '/image/shoes1.png' },
  { id: 'shoes2', name: 'Nike Running Shoes', price: 200.99, image: '/image/shoes2.png' },
  { id: 'shoes3', name: 'Nike Sneakers', price: 175.99, image: '/image/shoes3.png' },
  { id: 'shoes4', name: 'Nike Walking Shoes', price: 120.99, image: '/image/shoes4.png' },
  { id: 'shoes5', name: 'Nike Basketball Shoes', price: 150.99, image: '/image/shoes5.png' },
  { id: 'shoes6', name: 'Nike Training Shoes', price: 130.99, image: '/image/shoes6.png' },
  { id: 'shoes7', name: 'Nike Casual Shoes', price: 110.99, image: '/image/shoes7.png' },
  { id: 'shoes8', name: 'Nike Athletic Shoes', price: 140.99, image: '/image/shoes8.png' }
]

export default function Home(){
  return (
    <div>
      <section className="main" id="Home">
        <div className="main_content">
          <div className="main_text">
            <h1>NIKE<br/><span>Collection</span></h1>
            <p>Discover the latest Nike collection with premium quality shoes for every occasion.</p>
          </div>
          <div className="main_image">
            <img src="/image/shoes.png" alt="hero" />
          </div>
        </div>
      </section>

      <div className="products" id="Products">
        <h1>Products</h1>
        <div className="box">
          {PRODUCTS.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  )
}
