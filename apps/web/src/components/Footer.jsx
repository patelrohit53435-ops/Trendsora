import React from "react";
import "./Footer.css";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaPinterestP,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="trendora-footer" id="contact">
      <div className="container">
        <div className="row gy-4">
          {/* Brand */}
          <div className="col-lg-4 col-md-6">
            <h2 className="trendora-logo">
              Trend<span>ora</span>
            </h2>

            <p className="footer-description">
              Discover your style with Trendora. Explore the latest fashion
              trends and find the perfect look for every occasion.
            </p>

            <div className="footer-social">
              <a href="https://www.facebook.com/" aria-label="Facebook">
                <FaFacebookF />
              </a>
              <a href="https://www.instagram.com/" aria-label="instagram">
                <FaInstagram />
              </a>
              <a href="https://x.com" aria-label="twitter">
                <FaTwitter />
              </a>
              <a href="https://www.pinterest.com/" aria-label="Pinterest">
                <FaPinterestP />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-lg-2 col-md-6">
            <h5>Quick Links</h5>
            <ul className="footer-links">
              <li>
                <a href="/">Home</a>
              </li>
              <li>
                <a href="/shop">Shop</a>
              </li>
              <li>
                <a href="/about">About Us</a>
              </li>
              <li>
                <a href="/contact">Contact</a>
              </li>
            </ul>
          </div>

          {/* Customer Support */}
          <div className="col-lg-3 col-md-6">
            <h5>Customer Support</h5>
            <ul className="footer-links">
              <li>
                <a href="/faq">FAQs</a>
              </li>
              <li>
                <a href="/shipping">Shipping Policy</a>
              </li>
              <li>
                <a href="/returns">Return Policy</a>
              </li>
              <li>
                <a href="/privacy">Privacy Policy</a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-lg-3 col-md-6">
            <h5>Get In Touch</h5>
            <p className="footer-contact">
              <i className="fas fa-envelope"></i>
              support@trendora.com
            </p>
            <p className="footer-contact">
              <i className="fas fa-phone"></i>
              +91 93726 39143
            </p>
            <p className="footer-contact">
              <i className="fas fa-map-marker-alt"></i>
              Mumbai, Maharashtra, India
            </p>
          </div>
        </div>

        <hr className="footer-divider" />

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Trendora. All Rights Reserved.</p>
          <p>YOUR STYLE, YOUR RULES ✨</p>
        </div>
      </div>
    </footer>
  );
}
