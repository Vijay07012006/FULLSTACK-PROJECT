// src/components/TopBar.jsx
import React from "react";

const TopBar = () => {
  return (
    <div className="row border py-2" style={{backgroundColor:"whitesmoke"}}>
      <div className="col-sm-4 d-flex justify-content-center">
        <span className="border smi border-2 border-info rounded-circle p-1 mx-1">
          <a href="#"><i className="fa-brands fa-twitter" style={{ color: "#1a5fb4" }}></i>
          </a>
        </span>
        <span className="border smi border-2 border-primary rounded-circle p-1 mx-1">
          <a href="#"><i className="fa-brands fa-facebook" style={{ color: "#1a5fb4" }}></i>
          </a>
        </span>
        <span className="border smi border-2 border-danger rounded-circle p-1 mx-1">
          <a href="#"><i className="fa-brands fa-instagram" style={{ color: "#f66151" }}></i></a>
        </span>
        <span className="border smi border-2 border-primary rounded-circle p-1 mx-1">
          <a href="#"><i className="fa-brands fa-linkedin" style={{ color: "#1a5fb4" }}></i>
          </a>
        </span>
        <span className="border smi border-2 border-danger rounded-circle p-1 mx-1">
          <a href="#"><i className="fa-brands fa-google" style={{ color: "#c01c28" }}></i>
          </a>
        </span>
      </div>
      <div className="col-sm-8 text-center my-auto">
        <a
          href="ONLINE ADMISSION & ENQUIRY .html"
          className="text-maroon text-decoration-none fw-semibold"
        >
          <i className="fa-solid fa-lock" style={{ color: "#a51d2d" }}></i>
          ONLINE ADMISSION & ENQUIRY |
        </a>
        <a
          href="GRIEVANCE REDRESSAL .html"
          className="text-maroon text-decoration-none fw-semibold"
        >
          <i className="fa-solid fa-user" style={{ color: "#a51d2d" }}></i>
          {" "}GRIEVANCE REDRESSAL |
        </a>
        <a href="Admin.html" className="text-maroon text-decoration-none fw-semibold">
          <i className="fa-solid fa-user" style={{ color: "#a51d2d" }}></i>
          {" "}ADMIN |
        </a>
      </div>
    </div>
  );
};

export default TopBar;
