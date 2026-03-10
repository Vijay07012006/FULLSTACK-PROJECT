
// src/components/Header.jsx
import React from "react";
import logo1 from "../assets/images/logo1.png";


const Header = () => {
  return (
    <>
      <div className="row my-3">
        <div className="col-sm-3 text-end">
          <img src={logo1} alt="Logo" className="img-fluid" />
        </div>
        <div className="col-sm-4">
          <h6 className="text-maroon fw-bolder">
            Badri Narayan Mukteshwar College, Barhiya
          </h6>
          <h6 className="text-maroon fw-bolder">बद्री नारायण मुक्तेश्वर कॉलेज, बड़हिया</h6>
          <span style={{fontSize:"12px"}}>(A Constituent Unit of Munger University, Munger)</span>
        </div>
        <div className="col-sm-5 text-center">
          <a href="college Automation.html" className="btn mt-4 btn-maroon">
            <i className="fa fa-solid fa-gear"></i>
            {" "}College Automation System
          </a>
        </div>
      </div>
      <div className="row"></div>
    </>
  );
};

export default Header;
