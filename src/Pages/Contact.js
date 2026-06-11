// src/Pages/Contact.js
import React, { useState } from 'react';
import './Contact.css';

export default function Contact() {
  
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  
  const handleFormSubmit = (event) => {
    event.preventDefault(); 
    if (name && email && message) {
      setIsSubmitted(true); 
      setName('');
      setEmail('');
      setMessage('');
    }
  };

  return (
    <main className="contact-container">
      <section className="contact-header">
        <h2>Get In Touch</h2>
        <div className="underline"></div>
      </section>

      <div className="contact-wrapper">
        {isSubmitted ? (
          <div className="success-banner" role="alert">
            <div className="success-icon">✓</div>
            <h3>Message Sent Successfully!</h3>
            <p>Thank you for reaching out, I will review it shortly.</p>
            <button onClick={() => setIsSubmitted(false)} className="reset-btn">Send Another Message</button>
          </div>
        ) : (
          <form onSubmit={handleFormSubmit} className="contact-form">
            <div className="form-group">
              <label htmlFor="user-name">Your Full Name *</label>
              <input 
                type="text" id="user-name" required value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
              />
            </div>

            <div className="form-group">
              <label htmlFor="user-email">Email Address *</label>
              <input 
                type="email" id="user-email" required value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
              />
            </div>

            <div className="form-group">
              <label htmlFor="user-message">Your Message *</label>
              <textarea 
                id="user-message" rows="5" required value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your message here..."
              ></textarea>
            </div>

            <button type="submit" className="submit-btn">Send Message</button>
          </form>
        )}
      </div>
    </main>
  );
}