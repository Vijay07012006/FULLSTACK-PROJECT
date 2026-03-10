// src/components/Associations.jsx
import React from "react";
import logo3 from "../assets/images/logo3.png";
import logo4 from "../assets/images/logo4.png";
import logo5 from "../assets/images/logo5.png";
import logo6 from "../assets/images/logo6.jpg";
import logo7 from "../assets/images/logo7.jpg";


const Associations = () => {
  const logos = [
    logo3,
    logo4,
    logo5,
    logo6,
    logo7,
    logo3,
    logo4,
    logo6,
    logo7,
  ];

  return (
    <div className="row bg-light">
      {/* ... */}
      <swiper-container
        class="mySwiper"
        pagination="true"
        pagination-clickable="true"
        slides-per-view="6"
        space-between="50"
        free-mode="true"
        autoplay="true"
      >
        {logos.map((img, i) => (
          <swiper-slide key={i}>
            <img src={img} className="card-img-top p-5 img-fluid" alt="logo" />
          </swiper-slide>
        ))}
      </swiper-container>
    </div>
  );
};

export default Associations;
