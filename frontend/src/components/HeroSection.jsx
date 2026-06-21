import React from "react";
import Navbar from "./Navbar";
import { Link } from "react-scroll";

const HeroSection = () => {
  return (
    <section className="hero" id="hero">
      <Navbar/>

      {/* Background Decorations */}


      <div className="container">

       <div className="heroLeft">

      <div className="heroTag">
        🍽️ Welcome To
      </div>

      <h1>
        The Foodies
        <span>Table</span>
      </h1>

      <div className="leafDivider">
        <span></span>
        🌿
        <span></span>
      </div>

      <p>
        Experience delicious meals, premium dining and hassle-free table
        reservations. Reserve your table in seconds and enjoy unforgettable
        moments with your loved ones.
      </p>

      <div className="heroButtons">

        <Link
            to="reservation"
            smooth={true}
            duration={300}
            offset={-120}
            className="primaryBtn"
          >
             Reserve Table →
        </Link>

        <Link
          to="menu"
          smooth={true}
          duration={300}
          offset={-120}
          className="secondaryBtn"
          >
        Explore Menu
        </Link>

      </div>

    </div>

    <div className="heroRight">

      <div className="blob">

        <img
          src="/hero.jpg"
          alt=""
        />

      </div>

      <div className="floatingCard">

        <div>
          ⭐
          <div>
            <h3>4.9</h3>
            <p>Average Rating</p>
          </div>
        </div>

        <div>
          👥
          <div>
            <h3>15K+</h3>
            <p>Happy Customers</p>
          </div>
        </div>

        <div>
          🪑
          <div>
            <h3>250+</h3>
            <p>Tables Reserved</p>
          </div>
        </div>

      </div>

    </div>
      </div>
    </section>
  );
};

export default HeroSection;