import React, { useState } from 'react';

function ContactPage() {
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
    <div className="container">
      <h2 className="page-title">Contact Us</h2>
      <p className="page-intro">Have questions about FC Barcelona? Want to share your passion? Reach out to us using the form below.</p>

      <div className="contact-row">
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

        <section className="contact-info-section">
          <h3>Other Ways to Reach Us</h3>
          <div className="info-card">
            <p><strong>📧 Email:</strong> fan@fcbarcelona-project.com</p>
            <p><strong>📍 Location:</strong> Barcelona, Catalonia, Spain</p>
            <p><strong>🌐 Official Site:</strong> www.fcbarcelona.com</p>
          </div>
          <div className="info-card">
            <h4>Social Media</h4>
            <p>Follow our updates:</p>
            <ul className="social-list">
              <li>🔵 Facebook: /FCBarcelona</li>
              <li>🔵 Twitter: @FCBarcelona</li>
              <li>🔵 Instagram: @fcbarcelona</li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}

export default ContactPage;