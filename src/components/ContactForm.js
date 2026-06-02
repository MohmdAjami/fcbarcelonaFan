import React, { useState } from 'react';

function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'general',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ name: '', email: '', subject: 'general', message: '' });
  };

  return (
    <section className="contact-form-section">
      <h3>Send a Message</h3>
      {submitted && (
        <div className="success-message">
          ✓ Message sent successfully! (Demo)
        </div>
      )}
      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Your Name</label>
          <input type="text" id="name" value={formData.name} onChange={handleChange} placeholder="Enter your full name" required />
        </div>
        <div className="form-group">
          <label htmlFor="email">Your Email</label>
          <input type="email" id="email" value={formData.email} onChange={handleChange} placeholder="Enter your email address" required />
        </div>
        <div className="form-group">
          <label htmlFor="subject">Subject</label>
          <select id="subject" value={formData.subject} onChange={handleChange}>
            <option value="general">General Inquiry</option>
            <option value="history">Club History</option>
            <option value="players">Players Information</option>
            <option value="feedback">Website Feedback</option>
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="message">Your Message</label>
          <textarea id="message" rows="5" value={formData.message} onChange={handleChange} placeholder="Write your message here..." required></textarea>
        </div>
        <button type="submit" className="submit-btn">Send Message</button>
      </form>
    </section>
  );
}

export default ContactForm;