import React from "react";
function Contact() {
  return (
    <section id="contact" className="contact-section">
      <h2>Contact Us</h2>
      <p className="subtitle">We’d love to hear from you! Reach us anytime.</p>

      <div className="contact-container">
        {/* Contact Info */}
        <div className="contact-info">
          <p><strong>Email:</strong> bakery@example.com</p>
          <p><strong>Phone:</strong> +91 98765 43210</p>
          <p><strong>Address:</strong> 123 Sweet Street, Hyderabad</p>
        </div>

        {/* Contact Form */}
        <form className="contact-form">
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea placeholder="Your Message" rows="4" required></textarea>
          <button type="submit">Send Message</button>
        </form>
      </div>
    </section>
  );
}

export default Contact;
