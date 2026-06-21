import React from "react";
import { Link } from "react-router-dom";
import { HiOutlineArrowRight } from "react-icons/hi";

const About = () => {
  return (
    <>
      <section className="about" id="about">
        <div className="container">
          <div className="banner">
            <div className="top">
              <h1 className="heading">Where Great Food Meets Great Moments</h1>
              
            </div>
            <p className="mid">
               At The Foodies Table, we believe every meal should be memorable. Discover carefully selected restaurants, explore authentic cuisines, and reserve your favourite table within seconds. Whether it's a family dinner, romantic date, or weekend celebration, we make dining effortless and enjoyable.
            </p>
          <div className="aboutFeatures">
            <div className="featureCard">
             🍽️ <span>Premium Restaurant</span>
              </div>

              <div className="featureCard">
              ⭐ Verified Reviews
              </div>

            <div className="featureCard">
                ⚡ Instant Booking
            </div>
            <div className="featureCard">
                ❤️ Loved by 20k+ Foodies
            </div>


          </div>
            <button
              className="aboutBtn"
              onClick={() =>
              document
              .getElementById("menu")
              .scrollIntoView({ behavior: "smooth" })
            }
            >
              Explore More
              <span>
                <HiOutlineArrowRight />
              </span>
            </button>
          </div>
          <div className="banner">
            <img src="about.png" alt="about" />
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
