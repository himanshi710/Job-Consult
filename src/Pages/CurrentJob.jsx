import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";


import "swiper/css/pagination";

import { Pagination, Autoplay } from "swiper/modules";

const CurrentJob = () => {
 const jobs = [
  {
    image:
      "https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg", // BPO / Call center
    title: "International BPO Jobs",
    link: "#",
  },
  {
    image:
      "https://images.pexels.com/photos/4050315/pexels-photo-4050315.jpeg", // Work from home
    title:
      "Work From Home Job For Recruiting",
    link: "#",
  },
  {
    image:
      "https://images.pexels.com/photos/5726705/pexels-photo-5726705.jpeg", // Pharma
    title: "Jobs For Pharma",
    link: "#",
  },
  {
    image:
      "https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg", // IT / Laptop work
    title: "IT & Software Jobs",
    link: "#",
  },
  {
    image:
      "https://images.pexels.com/photos/3182763/pexels-photo-3182763.jpeg", // Office teamwork
    title: "Corporate Office Jobs",
    link: "#",
  },
  {
    image:
      "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg", // HR / Interview
    title: "HR & Recruitment Jobs",
    link: "#",
  },
];

  return (
    <div className="current-job-section py-5">
      <div className="container-fluid">
        <h2 className="text-center fw-bold mb-5 mt-3 text-pink">
          Current Job Openings
        </h2>

        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={25}
          slidesPerView={3}
          pagination={{ clickable: true }}
          autoplay={{ delay: 2500 }}
          breakpoints={{
            0: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            992: { slidesPerView: 3 },
          }}
        >
          {jobs.map((job, index) => (
            <SwiperSlide key={index}>
              <div className="job-card mt-3">

                {/* Image */}
                <img src={job.image} alt={job.title} />

                {/* Floating Content */}
                <div className="job-info">
                  <h3>{job.title}</h3>

                  <a href={job.link} className="apply-btn">
                    Apply Now
                  </a>
                </div>

              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default CurrentJob;