// src/components/HeroSection.jsx
import React from "react";
import slide1 from "../assets/images/1.jpg";
import slide2 from "../assets/images/2.png";
import slide3 from "../assets/images/3.png";
import newGif from "../assets/images/new.gif";


const HeroSection = () => {
    return (
        <div className="row">
            {/* Left Carousel */}
            <div className="col-sm-9 p-0">
                <div
                    id="carouselExampleAutoplaying"
                    className="carousel slide"
                    data-bs-ride="carousel"
                >
                    <div className="carousel-inner">
                        <div className="carousel-item active">
                            <img src={slide1} className="d-block w-100" alt="Slide 1" />
                        </div>
                        <div className="carousel-item">
                            <img src={slide2} className="d-block w-100" alt="Slide 2" />
                        </div>
                        <div className="carousel-item">
                            <img src={slide3} className="d-block w-100" alt="Slide 3" />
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

            {/* What's New */}
            <div
                className="col-sm-3 text-center p-0"
                id="notice"
                style={{ backgroundColor: "rgba(168, 219, 156, 0.552)" }}
            >
                <h5
                    className="pb-3 text-white pt-1"
                    style={{ background: "#ffa500" }}
                >
                    What's New
                </h5>
                <marquee
                    behavior=""
                    direction="up"
                    className="text-maroon p-3"
                    onMouseOver={(e) => e.target.stop()}
                    onMouseOut={(e) => e.target.start()}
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
                        <img src="/images/new.gif" alt="new" />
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
                        <img src="/images/new.gif" alt="new" />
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
                        <img src={newGif} alt="new" />
                    </a>
                </marquee>
            </div>
        </div>
    );
};

export default HeroSection;
