import React from "react";
import { Link } from "react-scroll";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navContainer">

        <div className="logo">
          <span className="green">The Foodies</span>
          <span> Table</span>
        </div>

        <ul className="navLinks">

          <li>
            <Link to="hero" smooth={true} duration={300} offset={-120}>
              Home
            </Link>
          </li>

          <li>
            <Link to="about" smooth={true} duration={300} offset={-120}>
              About Us
            </Link>
          </li>

          <li>
            <Link to="qualities" smooth={true} duration={300} offset={-120}>
              Services
            </Link>
          </li>

          <li>
            <Link to="reviews" smooth={true} duration={300} offset={-120}>
              Reviews
            </Link>
          </li>

          <li>
            <Link to="reservation" smooth={true} duration={300} offset={-120}>
              Reservation
            </Link>
          </li>

        </ul>

        <Link
          to="reservation"
          smooth={true}
          duration={300}
          offset={-120}
          className="bookBtn"
        >
          Book Table
        </Link>

      </div>
    </nav>
  );
};

export default Navbar;