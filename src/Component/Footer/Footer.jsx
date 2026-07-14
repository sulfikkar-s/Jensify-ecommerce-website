import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        
        <div className="footer-section">
          <h2 className="logo">Jensify</h2>
          <p>Your one-stop shop for trendy fashion & gadgets.</p>
        </div>

        
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li>Home</li>
            <li>Products</li>
            <li>Offers</li>
            <li>Contact</li>
          </ul>
        </div>

        
        <div className="footer-section">
          <h3>Customer Service</h3>
          <ul>
            <li>FAQs</li>
            <li>Shipping</li>
            <li>Returns</li>
            <li>Privacy Policy</li>
          </ul>
        </div>

        
        <div className="footer-section">
          <h3>Contact Us</h3>
          <p>Email: support@jensify.com</p>
          <p>Phone: +91 98765 43210</p>
        </div>

      </div>

      <div className="footer-bottom">
        © 2026 Jensify. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;