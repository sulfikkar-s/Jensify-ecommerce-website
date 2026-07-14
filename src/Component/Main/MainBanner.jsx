import React from "react";
import "./MainBanner.css";

import Bannerweb from "../../assets/webBanner.png";
import catesheo from "../../assets/w-sheoo.png";
import bcatesheo from "../../assets/b-sheo.png";
import Gheadset from "../../assets/G-headset.png";
import mwatch from "../../assets/m-watch.png";
import mperfume from "../../assets/mperfume.png";
import Tshirt from "../../assets/Girltshirt.png";
import { useNavigate, } from "react-router-dom";



const categories = [
  {
    image: catesheo,
    title: "Sneakers",
    subtitle: "Step into Style",
    className: "card-main-1",
    imgClass: "m1-sheo",
  },
  {
    image: Gheadset,
    title: "Headset",
    subtitle: "Feel the Sound",
    className: "card-main-2",
    imgClass: "m2-sheo",
  },
  {
    image: mwatch,
    title: "Watches",
    subtitle: "Time in Style",
    className: "card-main-3",
    imgClass: "m3-sheo",
  },
  {
    image: bcatesheo,
    title: "Men Shoes",
    subtitle: "Walk with Confidence",
    className: "card-main-4",
    imgClass: "m4-sheo",
  },
  {
    image: mperfume,
    title: "Perfume",
    subtitle: "Stay Fresh",
    className: "card-main-5",
    imgClass: "m5-sheo",
  },
  {
    image: Tshirt,
    title: "T-Shirts",
    subtitle: "Fashion Everyday",
    className: "card-main-6",
    imgClass: "m6-Tshirt",
  },
];

function MainBanner() {
  const navigate=useNavigate()
  return (
    <>
      <div className="Top-Banner">
        <img src={Bannerweb} alt="Banner" className="banner" />
        <button className="shop-btn">Shop Now</button>
      </div>

      <div className="main-contain">
        {categories.map((item, index) => (
          <div className={item.className} key={index}>
            <img
              src={item.image}
              alt={item.title}
              className={item.imgClass}
            />

            <div className="card-content">
              <h2 className="card-title">{item.title}</h2>
              <p className="card-subtitle">{item.subtitle}</p>
            </div>
          </div>
        ))}
      </div>

      <button className="explore-btn" onClick={()=>navigate('/collections')}>
        Explore Collections →
      </button>
    </>
  );
}

export default MainBanner;