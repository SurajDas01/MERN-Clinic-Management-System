import React from "react";

const Hero = ({ title, imageUrl }) => {
  return (
    <>
      <div className="hero container">
        <div className="banner">
          <h1>{title}</h1>
          <p>
            Medical Care is a modern healthcare facility dedicated
            to delivering compassionate and comprehensive medical
            services. Our team of experienced professionals is committed
            to providing personalized treatment, preventive care, and
            wellness support. At Medical Care, your health and well-being
            are our top priority — ensuring you and your family
            receive the trusted care you deserve.
          </p>
        </div>
        <div className="banner">
          <img src={imageUrl} alt="hero" className="animated-image" />
          <span>
            <img src="/Vector.png" alt="vector" />
          </span>
        </div>
      </div>
    </>
  );
};

export default Hero;
