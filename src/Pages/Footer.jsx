import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-dark text-white pt-5">
      <div className="container">
        <div className="row text-center text-md-start">

          {/* Products */}
          <div className="col-md-3 col-6 mb-4">
            <h5 className="fw-bold  pb-2">
              Products
            </h5>
            <ul className="list-unstyled">
              <li>
                <Link to="/job" className="text-light text-decoration-none d-block py-1 footer-link">
                Finds Job
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-light text-decoration-none d-block py-1 footer-link">
                Finds Companies
                </Link>
              </li>
             <li>
                <Link to="/service" className="text-light text-decoration-none d-block py-1 footer-link">
                I'm Companies
                </Link>
                </li>
            </ul>
          </div>

          {/* Resources */}
          <div className="col-md-3 col-6 mb-4">
            <h5 className="fw-bold  pb-2">
              Resources
            </h5>
            <ul className="list-unstyled">
              <li>
                <Link to="/about" className="text-light text-decoration-none d-block py-1 footer-link">
                  About
                </Link>
              </li>
              <li>
                <Link to="/job" className="text-light text-decoration-none d-block py-1 footer-link">
                  Post a job</Link> </li>
              <li>
                <Link to="/contact" className="text-light text-decoration-none d-block py-1 footer-link">
                  Candidates
                </Link>
              </li>
              <li>
                <Link to="/faqs" className="text-light text-decoration-none d-block py-1 footer-link">
                  Privacy Policy
                </Link>
              </li> <li>
                <Link to="/service" className="text-light text-decoration-none d-block py-1 footer-link">
                  Services
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="col-md-3 col-6 mb-4">
            <h5 className="fw-bold  pb-2">
              Company
            </h5>
            <ul className="list-unstyled">
              <li>
                <Link to="/about" className="text-light text-decoration-none d-block py-1 footer-link">
                home
                </Link>
              </li>
               <li>
                <Link to="/job" className="text-light text-decoration-none d-block py-1 footer-link">
               Browse a Job
                </Link>
              </li>
             <li>
                <Link to="/contact" className="text-light text-decoration-none d-block py-1 footer-link">
Contact Us
                </Link>
              </li>
              <li>
                <Link to="/faqs" className="text-light text-decoration-none d-block py-1 footer-link">
              Candidate Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-md-3 col-6 mb-4">
            <h5 className="fw-bold pb-2">
              Get in Touch
            </h5>

            <p className="mb-1">📞 +91 7439335353</p>
            <p className="mb-1">📧 info@careercomfort.co.in</p>
            <p className="mb-2">⏰ 9:30 AM - 7:30 PM</p>

            {/* Social Icons */}
            <div className="d-flex gap-3 mt-2">
              <i className="fa-brands fa-whatsapp fs-5 social-icon"></i>
              <i className="fa-brands fa-linkedin fs-5 social-icon"></i>
              <i className="fa-brands fa-instagram fs-5 social-icon"></i>
              <i className="fa-brands fa-facebook fs-5 social-icon"></i>
            </div>
          </div>

        </div>

        {/* Bottom */}
        {/* Bottom */}
        <div className="text-center border-top border-secondary mt-4 py-3 small">
          © 2021-{new Date().getFullYear()} Career Comfort | All Rights Reserved
        </div>
      </div>
    </footer>
  );
}

export default Footer;