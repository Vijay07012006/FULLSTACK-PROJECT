// src/components/NoticeStrip.jsx
import React from "react";

const NoticeStrip = () => {
  return (
    <div className="row border-dashed">
      <div className="col-sm-1 bg-maroon text-white">
        <span>Notice</span>
      </div>
      <div className="col-sm-11">
        <marquee behavior="" direction="right">
          <a href="#" className="text-decoration-none text-maroon">
            || Lorem ipsum dolor sit amet consectetur, adipisicing elit. Modi, beatae? || ||
          </a>
          <a href="#" className="text-decoration-none text-maroon">
            Lorem ipsum dolor sit amet. || ||
          </a>
          <a href="#" className="text-decoration-none text-maroon">
            Lorem ipsum dolor sit amet. || ||
          </a>
          <a href="#" className="text-decoration-none text-maroon">
            Lorem ipsum dolor sit amet. ||
          </a>
        </marquee>
      </div>
    </div>
  );
};

export default NoticeStrip;
