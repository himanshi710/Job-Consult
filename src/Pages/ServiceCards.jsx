import React from "react";
import { Link } from "react-router-dom";


const ServiceCards = () => {

  const ServiceCard = ({ icon, title, description }) => {
    return (
      <div className="service-card text-center p-4 d-flex flex-column h-100">

        {/* Icon */}
        <div className="service-icon mb-4">
          <img src={icon} alt={title} />
        </div>

        {/* Title */}
        <h4 className="fw-bold mb-3">{title}</h4>

        {/* Description */}
        <p className="flex-grow-1">{description}</p>


       <Link to="/job" className="btn btn-pink mt-3">
  Get In Touch <span>→</span>
</Link>

      </div>
    );
  };

  const servicesData = [
    {
      icon: "https://cdn-ikplgid.nitrocdn.com/CBnPWTxXvlQldqPwhUtLUzGDtuHrPyuF/assets/images/optimized/rev-e7376e4/www.careercomfort.co.in/wp-content/uploads/2021/10/center-white.png",
      title: "BPO / KPO / CALL CENTER",
      description:
        "We provide comprehensive outsourcing solutions including customer support, technical assistance, and backend operations. Our trained professionals ensure smooth communication, faster response times, and improved customer satisfaction, helping businesses focus on their core activities.",
    },
    {
      icon: "https://cdn-ikplgid.nitrocdn.com/CBnPWTxXvlQldqPwhUtLUzGDtuHrPyuF/assets/images/optimized/rev-e7376e4/www.careercomfort.co.in/wp-content/uploads/2021/10/it-white.png",
      title: "IT & ITES",
      description:
        "Our IT & ITES recruitment services cover software development, networking, cloud computing, and IT support roles. We help organizations find skilled professionals who can drive innovation, enhance digital infrastructure, and support business growth in a competitive market.",
    },
    {
      icon: "https://cdn-ikplgid.nitrocdn.com/CBnPWTxXvlQldqPwhUtLUzGDtuHrPyuF/assets/images/optimized/rev-e7376e4/www.careercomfort.co.in/wp-content/uploads/2021/10/education-white.png",
      title: "EDUCATION",
      description:
        "We offer recruitment solutions for schools, colleges, universities, and training institutes. From experienced teachers and trainers to administrative staff, we ensure the right talent is placed to support quality education and institutional development.",
    },
    {
      icon: "https://cdn-ikplgid.nitrocdn.com/CBnPWTxXvlQldqPwhUtLUzGDtuHrPyuF/assets/images/optimized/rev-e7376e4/www.careercomfort.co.in/wp-content/uploads/2021/10/fmcgi-white.png",
      title: "FMCG",
      description:
        "Our FMCG hiring services focus on building strong sales, marketing, and supply chain teams. We help companies recruit dynamic professionals who can manage distribution networks, improve product reach, and drive consistent business growth.",
    },
    {
      icon: "https://cdn-ikplgid.nitrocdn.com/CBnPWTxXvlQldqPwhUtLUzGDtuHrPyuF/assets/images/optimized/rev-e7376e4/www.careercomfort.co.in/wp-content/uploads/2021/10/health-white.png",
      title: "HEALTHCARE",
      description:
        "We specialize in providing qualified healthcare professionals including doctors, nurses, lab technicians, and support staff. Our recruitment ensures that hospitals and medical institutions maintain high standards of patient care and operational efficiency.",
    },
    {
      icon: "https://cdn-ikplgid.nitrocdn.com/CBnPWTxXvlQldqPwhUtLUzGDtuHrPyuF/assets/images/optimized/rev-e7376e4/www.careercomfort.co.in/wp-content/uploads/2021/10/real-estate-white.png",
      title: "REAL ESTATE",
      description:
        "We help real estate companies hire experienced professionals in sales, property management, and client handling. Our candidates are skilled in market analysis, customer engagement, and closing deals efficiently.",
    },
    {
      icon: "https://cdn-ikplgid.nitrocdn.com/CBnPWTxXvlQldqPwhUtLUzGDtuHrPyuF/assets/images/optimized/rev-e7376e4/www.careercomfort.co.in/wp-content/uploads/2021/10/bank-white.png",
      title: "BANKING & FINANCE",
      description:
        "Our recruitment services in banking and finance include hiring for roles such as accountants, financial analysts, loan officers, and insurance advisors. We ensure organizations get professionals who can manage finances accurately and strategically.",
    },
    {
      icon: "https://cdn-ikplgid.nitrocdn.com/CBnPWTxXvlQldqPwhUtLUzGDtuHrPyuF/assets/images/optimized/rev-e7376e4/www.careercomfort.co.in/wp-content/uploads/2021/12/h1.png",
      title: "HOSPITALITY",
      description:
        "We provide staffing solutions for hotels, restaurants, and tourism businesses. From chefs and front desk executives to managers and housekeeping staff, we ensure quality service delivery and customer satisfaction.",
    },
    {
      icon: "https://cdn-ikplgid.nitrocdn.com/CBnPWTxXvlQldqPwhUtLUzGDtuHrPyuF/assets/images/optimized/rev-e7376e4/www.careercomfort.co.in/wp-content/uploads/2021/10/lifestyle-white.png",
      title: "LIFESTYLE & RETAIL",
      description:
        "Our retail recruitment services include hiring for showrooms, malls, and lifestyle brands. We provide trained staff such as sales associates, store managers, and supervisors who enhance customer experience and sales performance.",
    },
    {
      icon: "https://cdn-ikplgid.nitrocdn.com/CBnPWTxXvlQldqPwhUtLUzGDtuHrPyuF/assets/images/optimized/rev-e7376e4/www.careercomfort.co.in/wp-content/uploads/2021/10/automobile-white.png",
      title: "AUTOMOBILE",
      description:
        "We offer recruitment solutions for the automobile industry including technicians, service engineers, and sales professionals. Our candidates are skilled in vehicle maintenance, diagnostics, and customer handling.",
    },
    {
      icon: "https://cdn-ikplgid.nitrocdn.com/CBnPWTxXvlQldqPwhUtLUzGDtuHrPyuF/assets/images/optimized/rev-e7376e4/www.careercomfort.co.in/wp-content/uploads/2021/12/manufacturing-white.png",
      title: "MANUFACTURING",
      description:
        "We help manufacturing companies build efficient teams by providing skilled workers, machine operators, and production engineers. Our focus is on improving productivity, quality, and operational efficiency.",
    },
    {
      icon: "https://cdn-ikplgid.nitrocdn.com/CBnPWTxXvlQldqPwhUtLUzGDtuHrPyuF/assets/images/optimized/rev-e7376e4/www.careercomfort.co.in/wp-content/uploads/2021/10/telecom-white.png",
      title: "TELECOM",
      description:
        "Our telecom recruitment services include hiring network engineers, field technicians, and customer support staff. We ensure companies get reliable professionals to maintain connectivity and deliver seamless communication services.",
    },
  ];

  return (
    <>
      <div className="container py-5">
        <div className="row">
          {servicesData.map((item, index) => (
            <div className="col-md-4 mb-4 d-flex" key={index}>
              <ServiceCard {...item} />
            </div>
          ))}
        </div>
      </div>

      {/* 🔥 Premium CSS */}
      <style>{`
        .service-card {
          border-radius: 20px;
          background: linear-gradient(135deg, #ff3c7e, #ff5fa2);
          color: #fff;
          width: 100%;
          transition: all 0.4s ease;
          position: relative;
          overflow: hidden;
        }

        /* Glow effect */
        .service-card::before {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: 20px;
          padding: 2px;
          background: linear-gradient(45deg, #fff, transparent);
          -webkit-mask: 
            linear-gradient(#fff 0 0) content-box, 
            linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
                  mask-composite: exclude;
          opacity: 0;
          transition: 0.4s;
        }

        .service-card:hover::before {
          opacity: 1;
        }

        .service-card:hover {
          transform: translateY(-12px) scale(1.02);
          box-shadow: 0 15px 40px rgba(255, 0, 120, 0.4);
        }

        /* Icon circle */
        .service-icon {
          width: 80px;
          height: 80px;
          margin: auto;
          border-radius: 50%;
          background: rgba(255,255,255,0.2);
          display: flex;
          align-items: center;
          justify-content: center;
          backdrop-filter: blur(10px);
        }

        .service-icon img {
          width: 40px;
          filter: brightness(0) invert(1);
        }

        h4 {
          letter-spacing: 0.5px;
        }

        p {
          font-size: 14px;
          opacity: 0.9;
        }

        /* Button */
        .btn-pink {
          background: #fff;
          color: #ff3c7e;
          border: none;
          padding: 10px 22px;
          border-radius: 30px;
          font-weight: 600;
          transition: 0.3s;
        }

        .btn-pink:hover {
          background: #000;
          color: #fff;
        }
      `}</style>
    </>
  );
};

export default ServiceCards;