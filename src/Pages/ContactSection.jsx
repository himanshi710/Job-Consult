import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaLinkedinIn,
  FaFacebookF,
  FaWhatsapp,
  FaInstagram,
} from "react-icons/fa";

const ContactSection = () => {
  return (
    <section className="contact-section py-5">
      <div className="container">
        <div className="row shadow-lg rounded-4 overflow-hidden">

          {/* LEFT SIDE */}
          <div className="col-md-4 contact-left d-flex flex-column justify-content-between p-5 text-white">

            <div>
              <p className="text-uppercase small fw-light letter-spacing">
                LET'S
              </p>
              <h2 className="fw-bold display-6 mb-4">Connect</h2>

              <div className="d-flex align-items-center mb-4">
                <div className="icon-circle me-3">
                  <FaEnvelope />
                </div>
                <div>
                  <small>Email</small>
                  <p className="mb-0 fw-semibold">
                    info@careercomfort.co.in
                  </p>
                </div>
              </div>

              <div className="d-flex align-items-center">
                <div className="icon-circle me-3">
                  <FaPhoneAlt />
                </div>
                <div>
                  <small>Phone</small>
                  <p className="mb-0 fw-semibold">
                    +91 7439335353
                  </p>
                </div>
              </div>
            </div>

            {/* SOCIAL */}
            <div className="d-flex gap-3 mt-4">
              <div className="social-icon"><FaLinkedinIn /></div>
              <div className="social-icon"><FaFacebookF /></div>
              <div className="social-icon"><FaWhatsapp /></div>
              <div className="social-icon"><FaInstagram /></div>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="col-md-8 bg-light p-5">

            <p className="text-danger text-uppercase small fw-semibold">
              Get In Touch
            </p>
            <h2 className="fw-bold mb-4">Fill The Form Below</h2>

            <form>
              <div className="row g-3">

                <div className="col-md-6">
                  <input type="text" className="form-control custom-input" placeholder="Full Name" />
                </div>

                <div className="col-md-6">
                  <input type="email" className="form-control custom-input" placeholder="Email Address" />
                </div>

                <div className="col-md-6">
                  <input type="text" className="form-control custom-input" placeholder="Contact Number" />
                </div>

                <div className="col-md-6">
                  <input type="text" className="form-control custom-input" placeholder="Subject" />
                </div>

                <div className="col-12">
                  <textarea className="form-control custom-input" rows="4" placeholder="Your Message"></textarea>
                </div>

              </div>

              <button className="btn submit-btn text-light mt-4 px-4 py-2">
                Submit Now
              </button>
            </form>

          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;