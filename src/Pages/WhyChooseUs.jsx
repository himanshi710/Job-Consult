import React, { useState } from "react";

const WhyChooseUs = () => {
    const [active, setActive] = useState(1);

    const toggle = (id) => {
        setActive(active === id ? null : id);
    };

    const data = [
        {
            id: 1,
            question: "What services do you provide in job consultancy?",
            answer:
                "We provide end-to-end recruitment solutions including candidate sourcing, screening, interview scheduling, and final placement support. Our consultancy focuses on connecting the right talent with the right organization to ensure long-term success for both employers and job seekers.",
        },
        {
            id: 2,
            question: "How do you match candidates with the right job?",
            answer:
                "We carefully analyze a candidate’s skills, experience, career goals, and personality traits. Along with that, we understand company requirements in depth. Using this approach, we ensure a perfect match that benefits both the organization and the candidate in the long run.",
        },
        {
            id: 3,
            question: "Do you provide training or career guidance?",
            answer:
                "Yes, we offer professional training programs, resume building assistance, interview preparation, and career counseling. Our goal is to enhance candidate confidence and improve their chances of securing the best job opportunities in the market.",
        },
        {
            id: 4,
            question: "Why should companies choose your consultancy?",
            answer:
                "Companies choose us because of our strong talent network, quick hiring process, and industry expertise. We reduce hiring time, ensure quality candidates, and provide reliable HR solutions that help businesses grow efficiently and effectively.",
        },
        {
            id: 5,
            question: "Do you provide skill development and career support?",
            answer:
                "Yes, we offer comprehensive skill development programs including resume building, interview preparation, soft skills training, and career guidance. Our experts work closely with candidates to boost their confidence, improve communication, and prepare them for real-world job opportunities, helping them build a successful and stable career path.",
        },
        {
            id: 6,
            question: "What makes your job consultancy different from others?",
            answer:
                "Our consultancy stands out due to our personalized approach, strong industry connections, and commitment to quality hiring. We focus on understanding both employer requirements and candidate aspirations, ensuring the perfect match. With faster hiring processes, reliable support, and a proven track record, we help businesses grow and candidates succeed.",
        }
    ];

    return (
        <section className="why-section">
            <div className="container">
                <div className="row align-items-center">

                    {/* LEFT IMAGE */}
                    <div className="col-md-6 mb-4">
                        <div className="image-box">
                            <img
                                src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg"
                                alt="team"
                            />
                            <div className="image-overlay"></div>
                        </div>
                    </div>

                    {/* RIGHT CONTENT */}
                    <div className="col-md-6">
                        <p className="tag">/ WHY CHOOSE US /</p>

                        <h2 className="heading text-pink">
                            We Provide The Best Job Consultancy & HR Solutions
                        </h2>

                        <div className="accordion">
                            {data.map((item) => (
                                <div
                                    key={item.id}
                                    className={`accordion-item ${active === item.id ? "active" : ""
                                        }`}
                                    onClick={() => toggle(item.id)}
                                >
                                    <div className="accordion-title">
                                        <span className="text-pink">
                                            0{item.id}. {item.question}
                                        </span>
                                        <span className="icon">
                                            {active === item.id ? "−" : "+"}
                                        </span>
                                    </div>

                                    <div
                                        className={`accordion-content ${active === item.id ? "show" : ""
                                            }`}
                                    >
                                        {item.answer}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;