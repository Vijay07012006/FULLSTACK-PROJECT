// src/components/StatsSection.jsx
import React from "react";

const StatsSection = () => {
  return (
    <div className="row bg-light pb-5">
      <div className="col-sm-12 mx-auto heading text-center pb-3 py-3">
        <h4 className="text-center">
          <b className="text-maroon">STATISTICS </b>
          <b>OF EDUCATION</b>
        </h4>
        <p className="head pt-2"></p>
      </div>
      <div className="row">
        <div className="col-sm-8 mx-auto ps-5">
          <div className="row">
            <div className="col-sm-3 mx-auto">
              <div className="fa-2x stat">
                <i
                  className="fa-solid fa-book-open-reader fa-xl"
                  style={{ color: "#c01c28" }}
                ></i>
              </div>
              <div className="pt-3 ps-4">
                <span className="fa-2x text-dark">1</span>
                <span className="text-dark" style={{ fontSize: "22px" }}>
                  7 <sup>+</sup>
                </span>
                <br />
                <span className="text-maroon">Our Courses</span>
              </div>
            </div>

            <div className="col-sm-3">
              <div className="fa-2x stat">
                <i
                  className="fa-solid fa-user fa-xl"
                  style={{ color: "#c01c28" }}
                ></i>
              </div>
              <div className="pt-3 ps-4">
                <span className="fa-2x text-dark">2</span>
                <span className="text-dark" style={{ fontSize: "22px" }}>
                  0 <sup>+</sup>
                </span>
                <br />
                <span className="text-maroon">Our Staff</span>
              </div>
            </div>

            <div className="col-sm-3">
              <div className="fa-2x stat">
                <i
                  className="fa-solid fa-building-columns fa-xl"
                  style={{ color: "#c01c28" }}
                ></i>
              </div>
              <div className="pt-3 ps-4">
                <span className="fa-2x text-dark">6</span>
                <span className="text-dark" style={{ fontSize: "22px" }}>
                  0 <sup>+</sup>
                </span>
                <br />
                <span className="text-maroon">Years Of Established</span>
              </div>
            </div>

            <div className="col-sm-3">
              <div className="fa-2x stat">
                <i
                  className="fa-solid fa-graduation-cap fa-xl"
                  style={{ color: "#c01c28" }}
                ></i>
              </div>
              <div className="pt-3 ps-4">
                <span className="fa-2x text-dark">5</span>
                <span className="text-dark" style={{ fontSize: "22px" }}>
                  000 <sup>+</sup>
                </span>
                <br />
                <span className="text-maroon">Graduates</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsSection;
