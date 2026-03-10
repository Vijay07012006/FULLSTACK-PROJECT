import React from "react";
import logo5 from "../assets/images/logo5.png";
import logo6 from "../assets/images/logo6.jpg";
import logo7 from "../assets/images/logo7.jpg";
import logo3 from "../assets/images/logo3.png";
import logo4 from "../assets/images/logo4.png";

const AssociationsSection = () => {
  return (
    <div className="row bg-light">
      <div className="col-sm-8 mx-auto heading text-center py-3">
        <h4 className="text-center">
          <b className="text-maroon">Our </b>
          <b>Associations</b>
        </h4>
        <p className="head pt-2"></p>
      </div>
      <div className="row">
        <div className="col-sm-12">
          <swiper-container
            class="mySwiper"
            pagination="true"
            pagination-clickable="true"
            slides-per-view="6"
            space-between="50"
            free-mode="true"
            autoplay="true"
          >
            <swiper-slide>
              <img
                src={logo3}
                className="card-img-top p-5 img-fluid"
                alt="logo3"
              />
            </swiper-slide>
            <swiper-slide>
              <img
                src={logo4}
                className="card-img-top p-5 img-fluid"
                alt="logo4"
              />
            </swiper-slide>
            <swiper-slide>
              <img
                src={logo5}
                className="card-img-top p-5 img-fluid"
                alt="logo5"
              />
            </swiper-slide>
            <swiper-slide>
              <img
                src={logo6}
                className="card-img-top p-5 img-fluid"
                alt="logo6"
              />
            </swiper-slide>
            <swiper-slide>
              <img
                src={logo7}
                className="card-img-top p-5 img-fluid"
                alt="logo7"
              />
            </swiper-slide>
            <swiper-slide>
              <img
                src={logo3}
                className="card-img-top p-5 img-fluid"
                alt="logo3"
              />
            </swiper-slide>
            <swiper-slide>
              <img
                src={logo4}
                className="card-img-top p-5 img-fluid"
                alt="logo4"
              />
            </swiper-slide>
            <swiper-slide>
              <img
                src={logo6}
                className="card-img-top p-5 img-fluid"
                alt="logo6"
              />
            </swiper-slide>
            <swiper-slide>
              <img
                src={logo7}
                className="card-img-top p-5 img-fluid"
                alt="logo7"
              />
            </swiper-slide>
          </swiper-container>
        </div>
      </div>
    </div>
  );
};

export default AssociationsSection;
