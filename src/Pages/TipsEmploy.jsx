import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";

import { Pagination, Autoplay } from "swiper/modules";

const TipsEmploy = () => {
  const tipsData = [
    {
      image:
        "https://cdn-ikplgid.nitrocdn.com/CBnPWTxXvlQldqPwhUtLUzGDtuHrPyuF/assets/images/optimized/rev-e7376e4/www.careercomfort.co.in/wp-content/uploads/2022/04/jbs4.jpg",
      title: "Why is participation in employee engagement important ?",
      desc: "Participation in employee engagement activity can have many benefits on the persons work...",
    },
    {
      image:
        "https://cdn-ikplgid.nitrocdn.com/CBnPWTxXvlQldqPwhUtLUzGDtuHrPyuF/assets/images/optimized/rev-e7376e4/www.careercomfort.co.in/wp-content/uploads/2022/04/empl5-1.jpg",
      title: "How to create a Work from Home environment ?",
      desc: "Working from home is an ideal many people share, and it can be...",
    },
    {
      image:
        "https://cdn-ikplgid.nitrocdn.com/CBnPWTxXvlQldqPwhUtLUzGDtuHrPyuF/assets/images/optimized/rev-e7376e4/www.careercomfort.co.in/wp-content/uploads/2022/04/jbs6.jpg",
      title: "How to appear for an interview? Do’s & Don’t",
      desc: "A strong interview is a determining factor in securing a new position...",
    },
    {
      image:
        "https://cdn-ikplgid.nitrocdn.com/CBnPWTxXvlQldqPwhUtLUzGDtuHrPyuF/assets/images/optimized/rev-e7376e4/www.careercomfort.co.in/wp-content/uploads/2022/04/jbs4.jpg",
      title: "Why is participation in employee engagement important ?",
      desc: "Participation in employee engagement activity can have many benefits on the persons work...",
    },
    {
      image:
        "https://cdn-ikplgid.nitrocdn.com/CBnPWTxXvlQldqPwhUtLUzGDtuHrPyuF/assets/images/optimized/rev-e7376e4/www.careercomfort.co.in/wp-content/uploads/2022/04/empl5-1.jpg",
      title: "How to create a Work from Home environment ?",
      desc: "Working from home is an ideal many people share, and it can be...",
    },
    {
      image:
        "https://cdn-ikplgid.nitrocdn.com/CBnPWTxXvlQldqPwhUtLUzGDtuHrPyuF/assets/images/optimized/rev-e7376e4/www.careercomfort.co.in/wp-content/uploads/2022/04/jbs6.jpg",
      title: "How to appear for an interview? Do’s & Don’t",
      desc: "A strong interview is a determining factor in securing a new position...",
    },
  ];

  return (
   <section className="tipsemploy">
     <div className="container py-5">
      <h2 className="text-center fw-bold mb-4 text-pink">
       Tips & Tricks for Employers
      </h2>

      <Swiper
        modules={[Pagination, Autoplay]}
        spaceBetween={30}
        slidesPerView={3}
        pagination={{ clickable: true }}
        autoplay={{ delay: 3000 }}
        breakpoints={{
          0: { slidesPerView: 1 },
          576: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          992: { slidesPerView: 3 },
        }}
      >
        {tipsData.map((item, index) => (
          <SwiperSlide key={index}>
            <div className="card h-100 shadow-lg border-0 rounded-4">
              <img
                src={item.image}
                className="card-img-top"
                alt="tips"
                style={{ height: "220px", objectFit: "cover" }}
              />

              <div className="tips-card p-3">
                <p className="text-muted mb-2">
                  <i className="fa fa-user"></i> Career Comfort
                </p>

                <h5 className="fw-bold">{item.title}</h5>

                <p className="text-muted">{item.desc}</p>

                <a href="#" className="fw-semibold text-dark text-decoration-none">
                  Learn More →
                </a>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
   </section>
  );
};

export default TipsEmploy;