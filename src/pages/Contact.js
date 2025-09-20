import React from "react";
import "../Style/contact.css";

function Contact() {
  return (
    <div className="contact container text-center">
      <h1>Contact Us</h1>
      <p>We'd love to hear from you! Reach out for inquiries, orders, or assistance.</p>

      <div className="contact-info">
        <p><strong>📍 Address:</strong> jewelsshop,vastrapur,Ahmedabad</p>
        <p><strong>📞 Phone:</strong> +91 2346579106</p>
        <p><strong>📧 Email:</strong> jewelsshop@gmail.com</p>
      </div>

      <form className="contact-form">
        <input type="text" placeholder="Your Name" required />
        <input type="email" placeholder="Your Email" required />
        <textarea placeholder="Your Message" rows="4" required></textarea>
        <button type="submit">Send Message</button>
      </form>

      <h3 style={{ textAlign: "center", marginTop: "30px" }}>
  📍 Find Us on the Map
      </h3>

      <iframe
        title="map"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3670.521423916932!2d72.52928607532243!3d23.04007057916564!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e855128840239%3A0x7ba75f51a19b06b2!2sLesha%20Silver%20%7C%20Jewellery%20%7C%20Nexus%20Ahmedabad%20one%20Mall%20%7C%20Ahmedabad!5e0!3m2!1sen!2sin!4v1722325335678!5m2!1sen!2sin"
        width="100%"
        height="300"
        style={{ border: 0, marginTop: "20px" }}
        allowFullScreen=""
        loading="lazy"
      ></iframe>
    </div>
  );
}

export default Contact;