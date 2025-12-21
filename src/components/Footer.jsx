// src/components/Footer.jsx
import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-left">
          <h3>Taste Town</h3>
          <p>Discover the best restaurants and enjoy your favorite meals!</p>
        </div>

        <div className="footer-middle">
          <h4>Quick Links</h4>
          <ul>
            <Link to="/">
              <li>Home</li>
            </Link>
            <Link to="/restaurants">
              <li>Restaurants</li>
            </Link>
            <Link to="/restaurants">
              <li>Menu</li>
            </Link>
            <Link to="/orders">
              <li>Orders</li>
            </Link>
          </ul>
        </div>

        <div className="footer-right">
          <h4>Contact Us</h4>
          <p>Email: support@tastetown.com</p>
          <p>Phone: +91 8008945622</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2025 Taste Town. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
