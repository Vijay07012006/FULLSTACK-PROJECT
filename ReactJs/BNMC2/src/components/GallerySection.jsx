import React from "react";
import gallery1 from "../assets/images/gallery1.jpg";
import gallery2 from "../assets/images/gallery2.jpg";
import gallery3 from "../assets/images/gallery3.jpg";
const GallerySection = () => {
  return (
    <div className="row pb-5" style={{ backgroundColor: "rgb(231, 240, 237)" }}>
      <div className="col-sm-8 mx-auto text-center pb-3 py-3">
        <h4 className="text-center">
          <b className="text-maroon">OUR </b>
          <b>GALLERY</b>
        </h4>
        <p className="head pt-2"></p>
      </div>
      <div className="col-sm-8 mx-auto">
        <div className="row">
          <div className="col-sm-4">
            <div className="box">
              <img src={gallery1} alt="gallery1" />
              <div className="box-inner">
                <i className="fa fa-plus"></i>
                <i className="fa fa-link"></i>
              </div>
            </div>
          </div>

          <div className="col-sm-4">
            <div className="box">
              <img src={gallery2} alt="gallery2" />
              <div className="box-inner">
                <i className="fa fa-plus"></i>
                <i className="fa fa-link"></i>
              </div>
            </div>
          </div>

          <div className="col-sm-4">
            <div className="box">
              <img src={gallery3} alt="gallery3" />
              <div className="box-inner">
                <i className="fa fa-plus"></i>
                <i className="fa fa-link"></i>
              </div>
            </div>
          </div>

        </div>
      </div>

      <div className="row">
        <div className="col-sm-3 text-center mx-auto mt-4">
          <button className="btn btn-maroon">
            <a href="#" className="text-light text-decoration-none">
              <i className="fa fa-eye pe-2"></i>
              VIEW More
            </a>
          </button>
        </div>
      </div>
    </div>
  );
};

export default GallerySection;
