import React from "react";
import { FaUtensils, FaCalendarCheck, FaStar } from "react-icons/fa";

const Qualities = () => {
  return (
    <section className="qualities" id="qualities">

      <div className="sectionTitle">

        <span>WHY CHOOSE US</span>

        <h2>Designed For Every Food Lover</h2>

        <p>
          From discovering restaurants to booking your table instantly,
          we make every dining experience simple, fast and memorable.
        </p>

      </div>

      <div className="container">

        <div className="card">

          <div className="icon">
            <FaUtensils />
          </div>

          <p className="title">Premium Dining</p>

          <p className="description">
            Discover carefully selected restaurants serving delicious food
            with a memorable dining experience.
          </p>

        </div>

        <div className="card">

          <div className="icon">
            <FaCalendarCheck />
          </div>

          <p className="title">Instant Reservation</p>

          <p className="description">
            Reserve your favourite table in seconds without waiting for
            confirmation calls.
          </p>

        </div>

        <div className="card">

          <div className="icon">
            <FaStar />
          </div>

          <p className="title">Verified Reviews</p>

          <p className="description">
            Read genuine customer reviews before choosing your next dining
            destination.
          </p>

        </div>

      </div>

    </section>
  );
};

export default Qualities;