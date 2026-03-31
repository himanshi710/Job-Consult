import React from "react";

const IndustriesCard = () => {

    // Reusable Card Component (same file ke andar)
    const Card = ({ image, title, desc, btnText }) => {
        return (
         <div className="industries-card shadow-lg border-0 text-center">
  
  <div className="img-wrapper">
    <img
      src={image}
      className="industries-image img-fluid"
      alt={title}
    />
  </div>

  <div className="card-body">
    <h5 className="fw-bold mb-0">{title}</h5>
  </div>

</div>
        );
    };

    // Data
    const data = [
        {
            image: "https://cdn-ikplgid.nitrocdn.com/CBnPWTxXvlQldqPwhUtLUzGDtuHrPyuF/assets/images/optimized/rev-e7376e4/www.careercomfort.co.in/wp-content/uploads/2021/10/center.png",
            title: "BPO / KPO / CALL CENTER",

        },
        {
            image: "https://cdn-ikplgid.nitrocdn.com/CBnPWTxXvlQldqPwhUtLUzGDtuHrPyuF/assets/images/optimized/rev-e7376e4/www.careercomfort.co.in/wp-content/uploads/2021/10/it.png",
            title: "IT & ITES",

        },
        {
            image: "https://cdn-ikplgid.nitrocdn.com/CBnPWTxXvlQldqPwhUtLUzGDtuHrPyuF/assets/images/optimized/rev-e7376e4/www.careercomfort.co.in/wp-content/uploads/2021/10/education.png",
            title: "EDUCATION",

        },
        {
            image: "https://cdn-ikplgid.nitrocdn.com/CBnPWTxXvlQldqPwhUtLUzGDtuHrPyuF/assets/images/optimized/rev-e7376e4/www.careercomfort.co.in/wp-content/uploads/2021/10/fmcg.png",
            title: "FMCG",

        },
        {
            image: "https://cdn-ikplgid.nitrocdn.com/CBnPWTxXvlQldqPwhUtLUzGDtuHrPyuF/assets/images/optimized/rev-e7376e4/www.careercomfort.co.in/wp-content/uploads/2021/10/health.png",
            title: "LIFE & HEALTH INSURANCE",

        },
        {
            image: "https://cdn-ikplgid.nitrocdn.com/CBnPWTxXvlQldqPwhUtLUzGDtuHrPyuF/assets/images/optimized/rev-e7376e4/www.careercomfort.co.in/wp-content/uploads/2021/10/real-estate.png",
            title: "REAL ESTATE & HOUSING",

        },
        {
            image: "https://cdn-ikplgid.nitrocdn.com/CBnPWTxXvlQldqPwhUtLUzGDtuHrPyuF/assets/images/optimized/rev-e7376e4/www.careercomfort.co.in/wp-content/uploads/2021/10/bank.png",
            title: "BANK & FINANCIAL INSTITUTIONS",

        },
        {
            image: "https://cdn-ikplgid.nitrocdn.com/CBnPWTxXvlQldqPwhUtLUzGDtuHrPyuF/assets/images/optimized/rev-e7376e4/www.careercomfort.co.in/wp-content/uploads/2021/12/h2.png",
            title: "PHARMACEUTICAL & HOSPITALS",

        },
        {
            image: "https://cdn-ikplgid.nitrocdn.com/CBnPWTxXvlQldqPwhUtLUzGDtuHrPyuF/assets/images/optimized/rev-e7376e4/www.careercomfort.co.in/wp-content/uploads/2021/10/lifestyle.png",
            title: "LIFESTYLE",

        },
        {
            image: "https://cdn-ikplgid.nitrocdn.com/CBnPWTxXvlQldqPwhUtLUzGDtuHrPyuF/assets/images/optimized/rev-e7376e4/www.careercomfort.co.in/wp-content/uploads/2021/10/automobile.png",
            title: "AUTOMOBILE",

        },
        {
            image: "https://cdn-ikplgid.nitrocdn.com/CBnPWTxXvlQldqPwhUtLUzGDtuHrPyuF/assets/images/optimized/rev-e7376e4/www.careercomfort.co.in/wp-content/uploads/2021/12/manufacturing.png",
            title: "MANUFACTURING",

        },
        {
            image: "https://cdn-ikplgid.nitrocdn.com/CBnPWTxXvlQldqPwhUtLUzGDtuHrPyuF/assets/images/optimized/rev-e7376e4/www.careercomfort.co.in/wp-content/uploads/2021/10/telecom.png",
            title: "TELECOM",

        },
    ];

    return (
        <div className="container py-5">
            <h1 className="text-center mt-3 mb-3"><strong>Industries We Cater</strong></h1>

            <div className="row mt-3 mb-3">
                {data.map((item, index) => (
                    <div className="col-md-3 mt-3 mb-4 text-center" key={index}>
                        <Card
                            image={item.image}
                            title={item.title}

                        />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default IndustriesCard;