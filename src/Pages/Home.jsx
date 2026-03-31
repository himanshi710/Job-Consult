import React from "react";
import Footer from "./Footer";
import BackgroundSlider from "./BackgroundSlider";
import IndustriesCard from "./IndustriesCard";
import Tipsjob from "./Tipsjob";
import TipsEmploy from "./TipsEmploy";
import CurrentJob from "./CurrentJob";
import WhyChooseUs from "./WhyChooseUs";
import AboutSection from "./AboutSection";

const Home = () => {
  return (
    <>
      <BackgroundSlider />

      <section className="py-5">
        <div className="container">
          <div className="row align-items-center">

            {/* Image */}
            <div className="col-md-6 mb-4 mb-md-0">
              <div className="career-img text-center">
                <img
                  src="https://cdn-ikplgid.nitrocdn.com/CBnPWTxXvlQldqPwhUtLUzGDtuHrPyuF/assets/images/optimized/rev-e7376e4/www.careercomfort.co.in/wp-content/uploads/2021/10/about-new-img.png"
                  alt="career"
                  className="img-fluid rounded"
                />
              </div>
            </div>

            {/* Content */}
            <div className="col-md-6 text-center text-md-start">
              <div className="career-all px-2 px-md-4">
                <h1 className="fw-bold mb-3">
                  Career <span className="text-pink">Comfort</span>
                </h1>

                <p className="text-muted">
                  Career Comfort is a Job Consultancy and Recruitment Agency having specialization in reducing the clutter and streamline the manpower hunting for the companies no matter how Big or Small. We provide end to end hiring solutions. Thus, acting as a Platform. We bridge the gap between the leading Companies and the Career Aspirants. We act as a link between Companies that offer Jobs in various areas and the Job seekers. We also act as a guide to the Job searchers and help them with their Career prospects. We have our expertise in this domain to offer specific solutions for different needs and purposes to both Employers as well as Prospective Candidates.
                </p>

                <div className="career-btn mt-3">
                  <button className="btn bg-btn px-4 py-2 text-white">
                    Read More
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      <IndustriesCard />

      <WhyChooseUs />

<AboutSection />

      <CurrentJob />
      <Tipsjob />
      <TipsEmploy />
      <Footer />
    </>
  );
};

export default Home;
