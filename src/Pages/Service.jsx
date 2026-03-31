import React from "react";
import ServiceCards from "./ServiceCards";
import Footer from "./Footer";

const Service = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="service-hero mb-3 text-pink">
        <h1 className="about-heading">Service</h1>
      </section>
      <article className="mt-3 mb-3 ">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <p>
                In today’s competitive world, it has become extremely <strong>challenging</strong> for freshers to secure a job, even with excellent academic records. At the same time, many <strong>experienced professionals</strong> also face difficulties in finding a <strong>satisfactory career opportunity</strong>. That is where we step in — not just as a <strong>support system</strong> for job seekers, but also as a <strong>reliable partner</strong> for organizations looking to hire the <strong>right talent</strong> to strengthen their future.
              </p>

              <p>
                With strong <strong>corporate tie-ups</strong> across <strong>small, medium, and large enterprises</strong>, we offer a wide range of opportunities tailored to meet the <strong>diverse needs</strong> of every candidate. Our goal is to connect individuals with the <strong>most suitable job roles</strong> based on their <strong>educational background</strong>, <strong>skills</strong>, and <strong>capabilities</strong>.
              </p>

              <p>
                We are committed to providing the <strong>best career solutions</strong> for both <strong>freshers and experienced candidates</strong>, ensuring the perfect match between <strong>talent and opportunity</strong>.
              </p>
            </div>
          </div>
        </div>
      </article>
      <ServiceCards />
      <Footer />
    </div>
  );
};

export default Service;