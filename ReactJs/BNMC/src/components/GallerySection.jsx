// src/components/GallerySection.jsx
import React from "react";
import gallery1 from "../assets/images/gallery1.jpg";
import gallery2 from "../assets/images/gallery2.jpg";
import gallery3 from "../assets/images/gallery3.jpg";


const GallerySection = () => {
  const galleryImages = [gallery1, gallery2, gallery3];

  return (
    <div className="row pb-5" style={{ backgroundColor: "rgb(231, 240, 237)" }}>
      {/* ... */}
      <div className="col-sm-8 mx-auto">
        <div className="row">
          {galleryImages.map((img, i) => (
            <div className="col-sm-4" key={i}>
              <div className="box">
                <img src={img} alt={`Gallery ${i + 1}`} />
                <div className="box-inner">
                  <i className="fa fa-plus"></i>
                  <i className="fa fa-link"></i>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* ... */}
    </div>
  );
};


export default GallerySection;
