import React, { useState } from "react";
import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      alert("Please fill out all fields.");
      return;
    }

    // Simulate sending message (you can later hook this to backend/API)
    console.log("Form submitted:", formData);
    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="contact-page">
      <div className="contact-header">
        <h2>📞 Contact BookDonation</h2>
        <p>
          Have questions or feedback? We'd love to hear from you!
        </p>
      </div>

      <div className="contact-info">
        <div>
          <h4>📧 Email</h4>
          <p>support@bookdonation.com</p>
        </div>
        <div>
          <h4>📱 Phone</h4>
          <p>+91 98765 43210</p>
        </div>
        <div>
          <h4>📍 Address</h4>
          <p>123 Knowledge Street, Surat, Gujarat</p>
        </div>
      </div>

      <div className="contact-form-container">
        <h3>📬 Send Us a Message</h3>

        {submitted ? (
          <div className="thank-you-msg">✅ Thank you! We'll get back to you soon.</div>
        ) : (
          <form onSubmit={handleSubmit} className="contact-form">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <textarea
              name="message"
              placeholder="Your Message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
            />

            <button type="submit">📨 Send Message</button>
          </form>
        )}
      </div>
    </div>
  );
}

export default Contact;
