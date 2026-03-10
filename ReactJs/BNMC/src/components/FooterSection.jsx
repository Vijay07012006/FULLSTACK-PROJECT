// src/components/FooterSection.jsx
import React from "react";

const FooterSection = () => {
  return (
    <>
      <div className="row pt-4 bg-maroon">
        <div className="col-sm-8 text-light mx-auto">
          <div className="row">
            <div className="col-sm-3 mt-4 mb-5" style={{ fontSize: "13px" }}>
              <h4 style={{ fontSize: "13px" }}>Address</h4>
              <p className="p-0 m-0">
                <i className="fa fa-location"></i>{" "}Badri Narayan Mukteshwar College
              </p>
              <p className="p-0 m-0">Pin Code : 210208 </p>
              <p className="p-0 m-0">District : Lakhisarai</p>
              <p className="p-0 m-0">State : Uttar Pradesh </p>
            </div>
            <div className="col-sm-3 mt-4 mb-5" style={{ fontSize: "13px" }}>
              <h4 style={{ fontSize: "13px" }}>Follow On Us</h4>
              <p className="pb-0 mb-0">+91 9431492955 </p>
              <p>bnmcollegebarhiya@gmail.com</p>
              <span className="border smi border-2 border-info bg-light rounded-circle p-1 me-1">
                <i className="fa-brands fa-twitter" style={{ color: "#1a5fb4" }}></i>
              </span>
              <span className="border smi border-2 border-primary bg-light rounded-circle p-1 me-1">
                <i className="fa-brands fa-facebook" style={{ color: "#1a5fb4" }}></i>
              </span>
              <span className="border smi border-2 border-danger bg-light rounded-circle p-1 me-1">
                <i className="fa-brands fa-instagram" style={{ color: "#f66151" }}></i>
              </span>
              <span className="border smi border-2 border-primary bg-light rounded-circle p-1 me-1">
                <i className="fa-brands fa-linkedin" style={{ color: "#1a5fb4" }}></i>
              </span>
              <span className="border smi border-2 border-danger bg-light rounded-circle p-1 me-1">
                <i className="fa-brands fa-google" style={{ color: "#c01c28" }}></i>
              </span>
            </div>
            <div className="col-sm-3 mt-4 mb-5" style={{ fontSize: "13px" }}>
              <h4 style={{ fontSize: "13px" }}>Important Links</h4>
              <a href="#" className="text-decoration-none text-light">
                <i className="fa fa-link"></i>{" "}Munger University, Munger
              </a>
              <br />
              <a href="#" className="text-decoration-none text-light">
                <i className="fa fa-link"></i>{" "}University Grants Commision
              </a>
              <br />
              <a href="#" className="text-decoration-none text-light">
                <i className="fa fa-link"></i>{" "}NPTEL Lectures
              </a>
              <br />
              <a href="#" className="text-decoration-none text-light">
                <i className="fa fa-link"></i>{" "}Swayam Student Portal
              </a>
              <br />
              <a href="#" className="text-decoration-none text-light">
                <i className="fa fa-link"></i>{" "}Grievance Redressal System
              </a>
            </div>
            <div className="col-sm-3 mt-4 mb-5 ps-4">
              <h4 className="mb-3" style={{ fontSize: "13px" }}>
                Find The Way
              </h4>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d57721.88737485849!2d86.028044!3d25.283434!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f2168bfa051293%3A0x6e443562781ddb25!2sBNM%20COLLAGE!5e0!3m2!1sen!2sin!4v1759083096115!5m2!1sen!2sin"
                width="220"
                height="130"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="BNM College Location"
              ></iframe>
            </div>
          </div>

          <div className="row border-top border-1">
            <div className="col-sm-6 mx-auto pt-3" style={{ fontSize: "13px" }}>
              <ul>
                <li className="quick-link">
                  <a href="#" className="text-decoration-none text-light">
                    {" "} Quick Links |
                  </a>
                </li>
                <li className="quick-link">
                  <a href="#" className="text-decoration-none text-light">
                     {" "}Digilocker |
                  </a>
                </li>
                <li className="quick-link">
                  <a href="#" className="text-decoration-none text-light">
                     {" "}Image Gallery |
                  </a>
                </li>
                <li className="quick-link">
                  <a href="#" className="text-decoration-none text-light">
                     {" "}Press Release |
                  </a>
                </li>
                <li className="quick-link">
                  <a href="#" className="text-decoration-none text-light">
                   {" "} FAQ's
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div
          className="row footer-backg text-light py-1"
          style={{ fontSize: "13px" }}
        >
          © Copyright 2025 Designed &amp; Developed By | Softpro India Computer
          Technologies (P) Ltd.
        </div>
      </div>
    </>
  );
};

export default FooterSection;
