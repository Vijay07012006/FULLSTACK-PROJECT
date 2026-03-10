// src/components/Testimonials.jsx
import React from "react";
import testi1 from "../assets/images/6.jpg";
import testi2 from "../assets/images/5.jpg";
import testi3 from "../assets/images/7.png";


const Testimonials = () => {
    return (
        <div className="row backg1 p-3">
            <div className="col-sm-12 mx-auto text-center py-2">
                <h4 className="text-center">
                    <b className="text-ligh">TESTIMONIALS</b>
                </h4>
                <p className="head pt-2"></p>
            </div>
            <div className="col-sm-8 mx-auto">
                <div className="row">
                    <swiper-container
                        class="mySwiper"
                        navigation="true"
                        pagination="true"
                        keyboard="true"
                        mousewheel="true"
                        css-mode="true"
                        autoplay="true"
                    >
                        <swiper-slide>
                            <div className="mx-auto text-center">
                                <img src={testi1} alt="Priyanka" className="img-fluid mx-auto" />
                                {/* baaki text same */}
                            </div>
                        </swiper-slide>

                        <swiper-slide>
                            <div className="mx-auto text-center">
                                <img src={testi2} alt="Anuj" className="img-fluid mx-auto" />
                                {/* baaki text same */}
                            </div>
                        </swiper-slide>

                        <swiper-slide>
                            <div className="mx-auto text-center">
                                <img src={testi3} alt="Ajay" className="img-fluid mx-auto" />
                                {/* baaki text same */}
                            </div>
                        </swiper-slide>

                    </swiper-container>
                </div>
            </div>
        </div>
    );
};

export default Testimonials;

