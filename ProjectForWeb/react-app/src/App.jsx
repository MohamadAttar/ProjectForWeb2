import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Cart from './pages/Cart'
import Auth from './pages/Auth'
import About from './pages/about'

export default function App(){
  return (
    <div>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Navigate to="/auth" replace />} />
          <Route path="/auth" element={<Auth/>} />
          <Route path="/home" element={<Home/>} />
          <Route path="/cart" element={<Cart/>} />
           <Route path="/about" element={<About/>} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
