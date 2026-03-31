import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import Home from "./Pages/Home";
import About from "./Pages/About";
import Service from "./Pages/Service";
import Job from "./Pages/Job";
import Faqs from "./Pages/Faqs";
import Contact from "./Pages/Contact";

function Nav() {
  return (
    <Router>
      {/* NAVBAR */}
      <nav className="navbar navbar-expand-lg custom-navbar">
        <div className="container">

          {/* LOGO */}
          <Link to="/" className="navbar-brand">
            <img
              src="https://cdn-ikplgid.nitrocdn.com/CBnPWTxXvlQldqPwhUtLUzGDtuHrPyuF/assets/images/optimized/rev-e7376e4/careercomfort.co.in/wp-content/uploads/2021/12/png-careercomfort.png"
              alt="logo"
              className="nav-logo w-25"
            />
          </Link>

          {/* TOGGLER */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* MENU */}
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto align-items-center gap-4">

              <li className="nav-item">
                <Link className="nav-link nav-hover" to="/">Home</Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link nav-hover" to="/about">About</Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link nav-hover" to="/service">Services</Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link nav-hover" to="/job">Job</Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link nav-hover" to="/faqs">Faqs</Link>
              </li>

              {/* CONTACT BUTTON (Highlight) */}
              <li className="nav-item">
                <Link  className="nav-link nav-hover" to="/contact">
                  Contact Us
                </Link>
              </li>

            </ul>
          </div>

        </div>
      </nav>

      {/* ROUTES */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/service" element={<Service />} />
        <Route path="/job" element={<Job />} />
        <Route path="/faqs" element={<Faqs />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

    </Router>
  );
}

export default Nav;