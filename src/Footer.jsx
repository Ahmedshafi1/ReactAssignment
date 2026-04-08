// Footer.jsx
import React from 'react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Qaybta sare: wixii hore la mid */}
        <div className="footer-top">
          <h2 className="footer-heading">It's time to support zero pollution, with renewable resources</h2>
          <div className="footer-features">
            <div className="feature-item">✓ Experienced for more than 10 years</div>
            <div className="feature-item">✓ Support for the latest technology</div>
          </div>
          <p className="footer-description">
            By increasing the effectiveness and efficiency of electricity use, the use of renewable resources is very profitable for all industrial services.
          </p>
          <button className="footer-btn">Get in touch</button>
        </div>

        <hr className="footer-divider" />

        <div className="footer-bottom">
          <div className="footer-brand">
            <span className="brand-name">Ahmed</span>
          </div>

          <div className="footer-links">
            <a href="#">Home</a>
            <a href="#">About Us</a>
            <a href="#">Features</a>
            <a href="#">Services</a>
            <a href="#">Contact</a>
          </div>

          <div className="footer-social">
            <a href="#" className="social-icon" aria-label="Facebook">
              <i className="fab fa-facebook-f"></i>
            </a>
            <a href="#" className="social-icon" aria-label="Twitter">
              <i className="fab fa-twitter"></i>
            </a>
            <a href="#" className="social-icon" aria-label="LinkedIn">
              <i className="fab fa-linkedin-in"></i>
            </a>
            <a href="#" className="social-icon" aria-label="Instagram">
              <i className="fab fa-instagram"></i>
            </a>
          </div>

          <div className="footer-legal">
            <p>© 2026 Ahmed  Inc. All rights reserved</p>
            <div className="legal-links">
              <a href="#">Terms of Service</a>
              <span className="separator">|</span>
              <a href="#">Privacy Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}