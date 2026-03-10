import React from "react";
import five from "../assets/images/5.jpg";
import six from "../assets/images/6.jpg";
import seven from "../assets/images/7.png";
const TestimonialsSection = () => {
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
              <div className="mx-auto">
                <img
                  src={six}
                  alt="Priyanka"
                  className="img-fluid mx-auto"
                />
                <h5>Priyanka</h5>
                <i>B.Sc.</i>
                <br />
                <i className="fot-text">
                  The faculties have helped me throughout my academic years.The
                  hostel and canteen faculties made it feel like home away from
                  home.
                </i>
              </div>
            </swiper-slide>

            <swiper-slide>
              <div className="mx-auto">
                <img
                  src={five}
                  alt="Anuj"
                  className="img-fluid mx-auto"
                />
                <h5>Anuj</h5>
                <i>B.A.</i>
                <br />
                <i className="fot-text">
                  I feel very grateful to write a review for an institution which
                  has actually been a family to me. After my schooling , like all
                  other students I was also puzzled with many questions about my
                  further studies and college life.
                </i>
              </div>
            </swiper-slide>

            <swiper-slide>
              <div className="mx-auto">
                <img
                  src={seven}
                  alt="Ajay"
                  className="img-fluid mx-auto"
                />
                <h5>Ajay</h5>
                <i>B.A.</i>
                <br />
                <i className="fot-text">
                  Coming to B. N. M. College was definitely a right choice. The
                  learning materials provided by the faculties were easy to
                  understand. I have grown so much here.
                </i>
              </div>
            </swiper-slide>
          </swiper-container>
        </div>
      </div>
    </div>
  );
};

export default TestimonialsSection;
