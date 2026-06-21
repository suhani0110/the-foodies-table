import React from "react";
import { FaStar } from "react-icons/fa";

const reviews = [
  {
    id: 1,
    name: "Priya Sharma",
    image: "./review_1.png",
    review:
      "Amazing food and a wonderful ambience. Booking was quick and hassle-free.",
  },
  {
    id: 2,
    name: "Rahul Verma",
    image: "./review_2.png",
    review:
      "The dishes were delicious and beautifully presented. Highly recommended!",
  },
  {
    id: 3,
    name: "Ananya Gupta",
    image: "./review_3.png",
    review:
      "One of the best dining experiences. The reservation system is very smooth.",
  },
];

const Reviews = () => {
  return (
    <section className="reviews" id="reviews">

      <div className="heading_section">
        <span className="menuTag">TESTIMONIALS</span>
        <h1 className="heading">What Our Customers Say</h1>
        <p>
          Real experiences from our happy food lovers.
        </p>
      </div>

      <div className="reviewContainer">

        {reviews.map((item) => (
          <div className="reviewCard" key={item.id}>

            <img src={item.image} alt={item.name} />

            <h3>{item.name}</h3>

            <div className="stars">
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
            </div>

            <p>{item.review}</p>

          </div>
        ))}

      </div>

    </section>
  );
};

export default Reviews;