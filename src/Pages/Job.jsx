import React from "react";
import Footer from "./Footer";
import JobsSection from "./JobsSection";

const Job = () => {
  return (
    <div>
      <section className="job-hero mb-3 text-pink">
        <h1 className="about-heading">Jobs</h1>
      </section>

     <JobsSection />
      <Footer />
    </div>

  );
};

export default Job;