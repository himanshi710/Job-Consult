import React from "react";


const AboutSection = () => {
    return (
        <section className="about-section py-5">
            <div className="container">
                <div className="row align-items-center">

                    {/* LEFT DESIGN */}
                    <div className="col-lg-6 mb-5">

                        <div className="about-left">

                            <img
                                src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg"
                                className="img1"
                                alt=""
                            />

                            <img
                                src="https://images.pexels.com/photos/1181396/pexels-photo-1181396.jpeg"
                                className="img2"
                                alt=""
                            />

                            <img
                                src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg"
                                className="img3"
                                alt=""
                            />

                            {/* Floating Experience Box */}
                            <div className="experience-box">
                                <h2>12+</h2>
                                <p>Years of Experience</p>
                            </div>

                        </div>

                    </div>

                    {/* RIGHT CONTENT */}
                    <div className="col-lg-6">

                        <p className="tag">/ WHO ARE WE /</p>

                        <h2 className="heading">
                            Building Success <span>Together</span>, HR Solution at Time.
                        </h2>

                        <p className="desc">
                            We help businesses grow by providing expert HR solutions, recruitment
                            services, and skilled professionals. Our goal is to connect the right
                            talent with the right opportunity and create long-term success.
                        </p>

                        {/* FEATURES (UPGRADED) */}
                        <div className="features">

                            <div className="feature-card">
                                <i className="fa-solid fa-check" style={{ color: "#ff4d79", marginRight: "8px" }}></i>
                                24/7 Recruitment Support
                            </div>

                            <div className="feature-card">
                                <i className="fa-solid fa-check" style={{ color: "#ff4d79", marginRight: "8px" }}></i>
                                Skilled HR Consultants
                            </div>

                            <div className="feature-card">
                                <i className="fa-solid fa-check" style={{ color: "#ff4d79", marginRight: "8px" }}></i>
                                Expert Hiring Team
                            </div>

                            <div className="feature-card">
                                <i className="fa-solid fa-check" style={{ color: "#ff4d79", marginRight: "8px" }}></i>
                                Career Growth Guidance
                            </div>

                            <div className="feature-card">
                                <i className="fa-solid fa-check" style={{ color: "#ff4d79", marginRight: "8px" }}></i>
                                Smart Hiring Solutions
                            </div>

                            <div className="feature-card">
                                <i className="fa-solid fa-check" style={{ color: "#ff4d79", marginRight: "8px" }}></i>
                                Quality Staffing Services
                            </div>

                        </div>

                        {/* CONTACT (UPGRADED) */}
                        <div className="contact-box">

                            <div className="contact-card">
                                <div className="icon-box email">
                                    <i className="fa-solid fa-envelope"></i>
                                </div>
                                <div>
                                    <h6>Email Us</h6>
                                    <p>info@example.com</p>
                                </div>
                            </div>

                            <div className="contact-card">
                                <div className="icon-box email">
                                    <i className="fa-solid fa-phone"></i>
                                </div>
                                <div>
                                    <h6>Have Question?</h6>
                                    <p>Explore our FAQ section</p>
                                </div>
                            </div>

                        </div>

                    </div>

                </div>
            </div>
        </section>
    );
};

export default AboutSection;