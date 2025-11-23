import React from "react";
import "./About.css";


export default function About() {
return (
<div className="about-container">
<div className="about-content">
<h1 className="title">About Our Nike Store</h1>
<p className="description">
Welcome to our Nike Shoes Shop! We bring you the latest, most iconic
and high‑performance Nike footwear. Whether you're into running,
training, basketball, or lifestyle sneakers, we offer a wide
selection with guaranteed quality.
</p>
<p className="description">
Our mission is to deliver the best shopping experience by offering
authentic products, fast delivery, and reliable customer support.
Stay fresh, stay active, and stay inspired with Nike.
</p>
</div>
<img
src="https://static.nike.com/a/images/f_auto/dpr_1.3,cs_srgb/w_1920,c_limit/cef2e54d-b951-4a63-bccb-fd5b4506d1cf/nike.jpg"
alt="Nike Banner"
className="about-image"
/>
</div>
);

}