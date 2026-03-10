// src/components/FloatingButtons.jsx
import React from "react";

const FloatingButtons = () => {
  return (
    <>
      <a href="#">
        <button className="btn btn-maroon rounded-3 enq">
          <i className="fa fa-phone"></i> Enquiry
        </button>
      </a>
      <a href="#">
        <button className="btn btn-maroon rounded-3 enq1">
          <i className="fa fa-phone"></i> Admission
        </button>
      </a>
    </>
  );
};

export default FloatingButtons;
