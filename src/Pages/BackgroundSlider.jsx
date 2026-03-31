import React, { useEffect, useState } from "react";


const slides = [
  {
    image: "https://images.unsplash.com/photo-1556761175-4b46a572b786",
  },
  {
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
  },
  {
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692",
  },
];

const BackgroundSlider = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="slider-container">
      
      {/* Background Image */}
      <div
        className="slider-bg"
        style={{
          backgroundImage: `url(${slides[current].image})`,
        }}
      />

      {/* Pink Overlay (CSS controlled) */}
      <div className="slider-overlay"></div>

      {/* Content */}
      <div className="slider-content text-center ">
        <h1>Your Career Starts Here 💼</h1>
        <p>Trusted job consultancy helping you grow professionally</p>

       <div className="career-btn mt-3">
                  <button className="btn bg-btn px-4 py-2 text-white">
                  Job Search
                  </button>
                </div>
      </div>
    </div>
  );
};

export default BackgroundSlider;