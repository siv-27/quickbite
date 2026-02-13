import React from 'react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          
          {/* Brand Section */}
          <div className="footer-section">
            <h2 className="brand-title">FlavorFind</h2>
            <p className="footer-text">
              Bringing the world's best recipes to your kitchen. Discover, cook, and share 
              your favorite meals with our community.
            </p>
          </div>

          {/* Quick Links */}
          <div className="footer-section">
            <h3 className="footer-heading">Quick Links</h3>
            <ul className="footer-links">
              <li><a href="/">Home</a></li>
              <li><a href="/recipes">Browse Recipes</a></li>
              <li><a href="/categories">Categories</a></li>
              <li><a href="/about">About Us</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="footer-section">
            <h3 className="footer-heading">Stay Hungry</h3>
            <p className="footer-text" style={{ fontSize: '0.875rem' }}>
              Join our newsletter for weekly recipe inspiration.
            </p>
            <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Email address" 
                className="newsletter-input"
              />
              <button type="submit" className="newsletter-button">Join</button>
            </form>
          </div>
        </div>

        <hr className="footer-divider" />

        <div className="footer-bottom">
          <p>© {currentYear} FlavorFind. All rights reserved.</p>
          <div className="footer-legal-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;