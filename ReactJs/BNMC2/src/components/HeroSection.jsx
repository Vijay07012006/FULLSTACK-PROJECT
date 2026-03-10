import React from "react";

const HeroSection = () => {
  const handleMarqueeOver = (e) => {
    if (e.currentTarget.stop) e.currentTarget.stop();
  };

  const handleMarqueeOut = (e) => {
    if (e.currentTarget.start) e.currentTarget.start();
  };

  return (
    <div className="row">
      <div className="col-sm-9 p-0">
        <div
          id="carouselExampleAutoplaying"
          className="carousel slide"
          data-bs-ride="carousel"
        >
          <div className="carousel-inner">
            <div className="carousel-item active">
              <img src="/images/1.jpg" className="d-block w-100" alt="..." />
            </div>
            <div className="carousel-item">
              <img src="/images/2.png" className="d-block w-100" alt="..." />
            </div>
            <div className="carousel-item">
              <img src="/images/3.png" className="d-block w-100" alt="..." />
            </div>
          </div>
          <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#carouselExampleAutoplaying"
            data-bs-slide="prev"
          >
            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Previous</span>
          </button>
          <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#carouselExampleAutoplaying"
            data-bs-slide="next"
          >
            <span className="carousel-control-next-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Next</span>
          </button>
        </div>
      </div>

      <div
        className="col-sm-3 text-center p-0"
        id="notice"
        style={{ backgroundColor: "rgba(168, 219, 156, 0.552)" }}
      >
        <h5
          className="pb-3 text-white pt-1"
          style={{ background: "#ffa500" }}
        >
          What&apos;s New
        </h5>
        <marquee
          direction="up"
          className="text-maroon p-3"
          onMouseOver={handleMarqueeOver}
          onMouseOut={handleMarqueeOut}
        >
          <a
            href="#"
            className="text-maroon text-decoration-none"
            style={{ fontSize: "13px" }}
          >
            <i
              className="fa-solid fa-angles-right"
              style={{ color: "#c01c28", fontSize: "10px" }}
            ></i>
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            <img src="/images/new.gif" alt="" />
          </a>
          <hr />
          <a
            href="#"
            className="text-maroon text-decoration-none"
            style={{ fontSize: "13px" }}
          >
            <i
              className="fa-solid fa-angles-right"
              style={{ color: "#c01c28", fontSize: "10px" }}
            ></i>
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            <img src="/images/new.gif" alt="" />
          </a>
          <hr />
          <a
            href="#"
            className="text-maroon text-decoration-none"
            style={{ fontSize: "13px" }}
          >
            <i
              className="fa-solid fa-angles-right"
              style={{ color: "#c01c28", fontSize: "10px" }}
            ></i>
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            <img src="/images/new.gif" alt="" />
          </a>
        </marquee>
      </div>
    </div>
  );
};

export default HeroSection;
