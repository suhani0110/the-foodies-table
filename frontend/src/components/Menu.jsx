import React from "react";
import { data } from "../restApi.json";
import { FaStar } from "react-icons/fa";

const Menu = () => {
  return (
    <section className="menu" id="menu">

      <div className="heading_section">
        <span className="menuTag">Chef's Signature Menu</span>

        <h1 className="heading">
          Popular Dishes
        </h1>

        <p>
          Discover our handcrafted dishes made with fresh ingredients, authentic flavours and a passion for great food.
        </p>
      </div>

      <div className="dishes_container">

        {data[0].dishes.map((dish) => (

          <div className="dishCard" key={dish.id}>

            <div className="dishImage">

              <img
                src={dish.image}
                alt={dish.title}
              />

              <div className="rating">
                <FaStar />
                4.8
              </div>

            </div>

            <div className="dishContent">

              <span className="dishCategory">
                {dish.category}
              </span>

              <h3>{dish.title}</h3>

              <p>
                Freshly prepared using premium ingredients and authentic flavours.
              </p>

              <div className="dishBottom">

                <h4>₹{dish.price}</h4>


              </div>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
};

export default Menu;