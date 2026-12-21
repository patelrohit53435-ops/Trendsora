import React from "react";
import "./Contact.css";

function Contact() {
  return (
    <div className="contact-page">
      <div className="contact-left">
        <h1>Get In Touch</h1>
        <p>
          Have questions about our products or orders? We are here to help you.
        </p>

        <div className="contact-detail">
          <h3>Email Us</h3>
          <p>support@trendora.com</p>
        </div>

        <div className="contact-detail">
          <h3>Call Us</h3>
          <p>+91 9372639143</p>
        </div>

        <div className="contact-detail">
          <h3>Visit Us</h3>
          <p>India</p>
        </div>

        <div className="contact-detail">
          <h3>Working Hours</h3>
          <p>24x7</p>
        </div>
      </div>

      <div className="contact-right">
        <h2>Send Us a Message</h2>

        <input type="text" placeholder="Your Name" />

        <input type="email" placeholder="Your Email" />

        <input type="text" placeholder="Subject" />

        <textarea placeholder="Write your message..."></textarea>

        <button>Send Message</button>
      </div>
    </div>
  );
}

export default Contact;
