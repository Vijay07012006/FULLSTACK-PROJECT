// src/components/MainNavbar.jsx
import React from "react";
import { Link } from "react-router-dom";
const MainNavbar = () => {
  return (
    <div className="row">
      <div className="col-sm-12 p-0 bg-maroon border-maroon">
        <nav className="navbar navbar-expand-lg">
          <div className="container-fluid">
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarNavDropdown"
              aria-controls="navbarNavDropdown"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarNavDropdown">
              <ul className="navbar-nav mx-auto">
                <li className="nav-item">
                  <Link className="nav-link active text-white" aria-current="page" to="/Home">
                    Home
                  </Link>
                  <Link to="/LoginAdmin">Login Admin</Link>
                  <Link to="/AboutSection">About Section</Link>
                </li>

                {/* About Dropdown */}
                <li className="nav-item dropdown">
                  <a
                    className="nav-link dropdown-toggle text-white"
                    href="#"
                    role="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                  >
                    About
                  </a>
                  <ul className="dropdown-menu bg-maroon">
                    <li><a className="dropdown-item text-white" href="About US.html">About US</a></li>
                    <li><a className="dropdown-item text-white" href="#">College Prospectus</a></li>
                    <li><a className="dropdown-item text-white" href="#">Vision &amp; Mission</a></li>
                    <li><a className="dropdown-item text-white" href="#">Mater Plan</a></li>
                    <li><a className="dropdown-item text-white" href="#">Hon'ble Chancellor</a></li>
                    <li><a className="dropdown-item text-white" href="#">Vice Chancellor's Desk</a></li>
                    <li><a className="dropdown-item text-white" href="#">Our Staff</a></li>
                    <li><a className="dropdown-item text-white" href="#">Achievements</a></li>
                    <li><a className="dropdown-item text-white" href="#">Committees &amp; cell</a></li>
                    <li><a className="dropdown-item text-white" href="#">Our Administration</a></li>
                    <li><a className="dropdown-item text-white" href="#">University Administration</a></li>
                    <li><a className="dropdown-item text-white" href="#">Sanctioned Posts</a></li>
                    <li><a className="dropdown-item text-white" href="#">Code Of Conduct</a></li>
                    <li><a className="dropdown-item text-white" href="#">Core Values</a></li>
                  </ul>
                </li>

                {/* Principal */}
                <li className="nav-item dropdown">
                  <a
                    className="nav-link dropdown-toggle text-white"
                    href="#"
                    role="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                  >
                    Pricipal
                  </a>
                  <ul className="dropdown-menu bg-maroon">
                    <li><a className="dropdown-item text-white" href="#">Pricipal's</a></li>
                    <li><a className="dropdown-item text-white" href="#">Another action</a></li>
                    <li><a className="dropdown-item text-white" href="#">Something else here</a></li>
                  </ul>
                </li>

                {/* Academics */}
                <li className="nav-item dropdown">
                  <a
                    className="nav-link dropdown-toggle text-white"
                    href="#"
                    role="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                  >
                    Academics
                  </a>
                  <ul className="dropdown-menu bg-maroon">
                    <li><a className="dropdown-item text-white" href="#">Action</a></li>
                    <li><a className="dropdown-item text-white" href="#">Another action</a></li>
                    <li><a className="dropdown-item text-white" href="#">Something else here</a></li>
                  </ul>
                </li>

                {/* Students Support */}
                <li className="nav-item dropdown">
                  <a
                    className="nav-link dropdown-toggle text-white"
                    href="#"
                    role="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                  >
                    Students Support
                  </a>
                  <ul className="dropdown-menu bg-maroon">
                    <li><a className="dropdown-item text-white" href="#">Action</a></li>
                    <li><a className="dropdown-item text-white" href="#">Another action</a></li>
                    <li><a className="dropdown-item text-white" href="#">Something else here</a></li>
                  </ul>
                </li>

                {/* NAAC */}
                <li className="nav-item dropdown">
                  <a
                    className="nav-link dropdown-toggle text-white"
                    href="#"
                    role="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                  >
                    NAAC
                  </a>
                  <ul className="dropdown-menu bg-maroon">
                    <li><a className="dropdown-item text-white" href="#">Action</a></li>
                    <li><a className="dropdown-item text-white" href="#">Another action</a></li>
                    <li><a className="dropdown-item text-white" href="#">Something else here</a></li>
                  </ul>
                </li>

                {/* Extra Curricular */}
                <li className="nav-item dropdown">
                  <a
                    className="nav-link dropdown-toggle text-white"
                    href="#"
                    role="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                  >
                    Extra Curricular
                  </a>
                  <ul className="dropdown-menu bg-maroon">
                    <li><a className="dropdown-item text-white" href="#">Action</a></li>
                    <li><a className="dropdown-item text-white" href="#">Another action</a></li>
                    <li><a className="dropdown-item text-white" href="#">Something else here</a></li>
                  </ul>
                </li>

                {/* Media */}
                <li className="nav-item dropdown">
                  <a
                    className="nav-link dropdown-toggle text-white"
                    href="#"
                    role="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                  >
                    Media
                  </a>
                  <ul className="dropdown-menu bg-maroon">
                    <li><a className="dropdown-item text-white" href="#">Action</a></li>
                    <li><a className="dropdown-item text-white" href="#">Another action</a></li>
                    <li><a className="dropdown-item text-white" href="#">Something else here</a></li>
                  </ul>
                </li>

                <li className="nav-item">
                  <a className="nav-link text-white" href="#">
                    Study Materials
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link text-white" href="#">
                    RTI
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link text-white" href="#">
                    Events
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link text-white" href="#">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </nav>
      </div>
    </div>
  );
};

export default MainNavbar;
