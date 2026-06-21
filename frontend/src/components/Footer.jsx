import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">

      <div className="footerContainer">

        {/* LEFT */}

        <div className="footerAbout">

          <h2>The Foodies Table</h2>

          <p>
            Discover the finest restaurants, reserve your table instantly,
            and enjoy unforgettable dining experiences with friends and family.
          </p>

          <div className="socialIcons">

            <a href="#">
              <FaFacebookF />
            </a>

            <a href="#">
              <FaInstagram />
            </a>

            <a href="#">
              <FaTwitter />
            </a>

            <a href="#">
              <FaLinkedinIn />
            </a>

          </div>

        </div>

        {/* LINKS */}

        <div className="footerLinks">

          <h3>Quick Links</h3>

          <a href="#heroSection">Home</a>
          <a href="#about">About</a>
          <a href="#menu">Menu</a>
          <a href="#reservation">Reservation</a>

        </div>

        {/* CONTACT */}

        <div className="footerContact">

          <h3>Contact</h3>

          <p>📍 Mathura, Uttar Pradesh</p>

          <p>📞 +91 98765 43210</p>

          <p>✉ foodiestable@gmail.com</p>

        </div>

      </div>

      <div className="footerBottom">

        © 2026 The Foodies Table • Designed by Suhani Tomar

      </div>

    </footer>
  );
};

export default Footer;