import React from 'react'
export default function Footer(){
  return (
    <footer>
      <div className="footer_main">
        <div className="tag">
          <h1>Contact</h1>
          <a href="#"><i className="fa-solid fa-house"></i>123/Baalbeck/Lebanon</a>
          <a href="#"><i className="fa-solid fa-phone"></i>+961 81 464 134</a>
          <a href="#"><i className="fa-solid fa-envelope"></i>ibraheem@gmail.com</a>
        </div>
        <div className="tag">
          <h1>Get Help</h1>
          <a href="#" className="center">FAQ</a>
          <a href="#" className="center">Shipping</a>
          <a href="#" className="center">Returns</a>
          <a href="#" className="center">Payment Options</a>
        </div>
        <div className="tag">
          <h1>Our Stores</h1>
          <a href="#" className="center">Lebanon</a>
          <a href="#" className="center">KSA</a>
          <a href="#" className="center">USA</a>
          <a href="#" className="center">Japan</a>
        </div>
        <div className="tag">
          <h1>Follw Us</h1>
          <div className="social_link">
            <a href="#"><i className="fa-brands fa-facebook-f"></i></a>
            <a href="#"><i className="fa-brands fa-twitter"></i></a>
            <a href="#"><i className="fa-brands fa-instagram"></i></a>
            <a href="#"><i className="fa-brands fa-linkedin-in"></i></a>
          </div>
        </div>
      </div>
    </footer>
  )
}
