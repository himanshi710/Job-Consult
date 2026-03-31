import React from "react";
import { FaMapMarkerAlt, FaClock } from "react-icons/fa";
import { MdAttachMoney } from "react-icons/md";

const jobs = [
  {
    company: "Funky Fixations",
    role: "Manufacturing & Production",
    location: "Dubai, UAE",
    salary: "2000 USD / Year",
    type: "Freelance",
    logo: "https://xhyre-demo.pbminfotech.com/demo2/wp-content/uploads/sites/4/2024/11/company-logo-01-150x150.jpg",
  },
  {
    company: "Trinket Town",
    role: "Engineering & Construction",
    location: "London, UK",
    salary: "2250 USD / Year",
    type: "Full Time",
    logo: "https://xhyre-demo.pbminfotech.com/demo2/wp-content/uploads/sites/4/2024/11/company-logo-02-150x150.jpg",
  },
  {
    company: "Technical Services",
    role: "Administrative Coordinator",
    location: "Athens, Greece",
    salary: "1500 USD / Year",
    type: "Internship",
    logo: "https://xhyre-demo.pbminfotech.com/demo2/wp-content/uploads/sites/4/2024/11/company-logo-03-150x150.jpg",
  },
  {
    company: "Crafty Closet",
    role: "Logistics & Distribution",
    location: "Ukraine",
    salary: "1750 USD / Year",
    type: "Part Time",
    logo: "https://xhyre-demo.pbminfotech.com/demo2/wp-content/uploads/sites/4/2024/11/company-logo-04-150x150.jpg",
  },
  {
    company: "Norson",
    role: "Healthcare & Finance",
    location: "Doha, Qatar",
    salary: "1700 USD / Year",
    type: "Temporary",
    logo: "https://xhyre-demo.pbminfotech.com/demo2/wp-content/uploads/sites/4/2024/11/company-logo-05-150x150.jpg",
  },
  {
    company: "Technical Services",
    role: "Business & Management",
    location: "USA",
    salary: "2500 USD / Year",
    type: "Freelance",
    logo: "https://xhyre-demo.pbminfotech.com/demo2/wp-content/uploads/sites/4/2024/11/company-logo-06-150x150.jpg",
  },
   {
    company: "Trinket Town",
    role: "Frontend Developer",
    location: "Usr",
    salary: "2300 USD / Year",
    type: "Temporary",
    logo: "https://xhyre-demo.pbminfotech.com/demo2/wp-content/uploads/sites/4/2024/11/company-logo-07-150x150.jpg",
  },
  {
    company: "Marketing Services",
    role: "Marketing Director",
    location: "USA",
    salary: "2500 USD / Year",
    type: "Freelance",
    logo: "https://xhyre-demo.pbminfotech.com/demo2/wp-content/uploads/sites/4/2024/11/company-logo-08-150x150.jpg",
  },
];

const JobsSection = () => {
  return (
    <div className="container py-5">
      <div className="row g-4">
        {jobs.map((job, index) => (
          <div className="col-md-6" key={index}>
            <div className="job-card p-3 bg-white d-flex">
              
              {/* Logo */}
              <div className="logo-box me-3">
                <img src={job.logo} alt="logo" />
              </div>

              {/* Content */}
              <div className="w-100">
                <div className="d-flex justify-content-between align-items-center">
                  <span className="badge-custom">{job.company}</span>
                  <span className="posted">Posted 1 year ago</span>
                </div>

                <h5 className="mt-2 fw-bold">{job.role}</h5>

                <div className="job-meta text-muted small d-flex flex-wrap gap-3 mt-2">
                  <span>
                    <FaMapMarkerAlt /> {job.location}
                  </span>
                  <span>
                    <MdAttachMoney /> {job.salary}
                  </span>
                  <span>
                    <FaClock /> {job.type}
                  </span>
                </div>

                {/* Button */}
                <div className="text-end mt-3">
                  <button className="apply-btn">Apply Now</button>
                </div>
              </div>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default JobsSection;