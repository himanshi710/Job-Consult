import React from "react";
import Footer from "./Footer";
import ContactSection from "./ContactSection";

const Contact = () => {
  return (
    <div>
        <section className="contact-hero mb-3 text-pink">
        <h1 className="about-heading ">Contact Us</h1>
      </section>
      <ContactSection />
     <Footer />
    </div>
  );
};

export default Contact;