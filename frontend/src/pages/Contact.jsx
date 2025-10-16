import React from "react";
import "../styles/Contact.css";

function Contact() {
  return (
    <div className="contact-container">
      <header>
        <img src="/images/LOGO.jpeg" alt="Shop Logo" className="logo" />
        <h1>Bari Building Material</h1>
        <p>Your trusted source for quality construction materials</p>
      </header>

      <section className="contact-info">
        <h2>Contact Information</h2>

        <div className="info-item">
          <i className="fa-solid fa-phone"></i>
          <span>0321-4647648</span>
          <span>0300-4472990</span>
        </div>

        <div className="info-item">
          <i className="fa-brands fa-whatsapp"></i>
          <a href="https://wa.me/923214647648" target="_blank" rel="noreferrer">
            Chat on WhatsApp
          </a>
        </div>

        <div className="info-item">
          <i className="fa-solid fa-envelope"></i>
          <span>arhambari23@gmail.com</span>
        </div>

        <div className="info-item">
          <i className="fa-solid fa-location-dot"></i>
          <a
            href="https://www.google.com/maps/place/Bari+House,+near+Asim+Town,+Harbanspura,+Lahore/"
            target="_blank"
            rel="noreferrer"
          >
            Bari House, near Asim Town, Harbanspura, Lahore
          </a>
        </div>
      </section>

      <section className="map-section">
        <h2>Find Us on Map</h2>
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3399.18973820825!2d74.43798081085926!3d31.573844374082036!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39190fb7baba1f4b%3A0xd384a07e5efcea07!2sBari%20Restaurant!5e0!3m2!1sen!2s!4v1760357710921!5m2!1sen!2s"
          width="100%"
          height="350"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          title="Bari Building Material Map"
        ></iframe>
      </section>

      <footer>
        <p>&copy; 2025 Bari Building Material | All Rights Reserved</p>
      </footer>
    </div>
  );
}

export default Contact;
