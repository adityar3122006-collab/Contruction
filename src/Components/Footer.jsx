import React from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Phone,
  Mail
} from 'lucide-react';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-container">

        {/* Company Information */}
        <div className="footer-about">
          <Link to="/" className="footer-logo">
            <img src="/Infravio.png" alt="Infravio Constructions" />
          </Link>

          <p>
            Building a better tomorrow through quality construction,
            thoughtful planning and reliable project execution.
          </p>

          <div className="footer-socials">
            <span>Connect with Infravio</span>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-links">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/services">Our Services</Link>
          <Link to="/why-choose-us">Why Choose Us</Link>
          <Link to="/blogs">Blogs</Link>
          <Link to="/contact">Contact</Link>
        </div>

        {/* Services */}
        <div className="footer-links">
          <h3>Our Services</h3>
          <Link to="/services">Residential Construction</Link>
          <Link to="/services">Commercial Construction</Link>
          <Link to="/services">Architectural Planning</Link>
          <Link to="/services">Interior & Exterior Design</Link>
          <Link to="/services">Renovation & Remodeling</Link>
          <Link to="/services">Project Management</Link>
        </div>

        {/* Contact Information */}
        <div className="footer-contact">
          <h3>Get In Touch</h3>

          <p>
            <MapPin />
            <span>India</span>
          </p>

          <p>
            <Phone />
            <span>Contact number coming soon</span>
          </p>

          <p>
            <Mail />
            <span>Email address coming soon</span>
          </p>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <div className="container footer-bottom-content">
          <p>
            © {new Date().getFullYear()} Infravio Constructions.
            All Rights Reserved.
          </p>
          <p>Building a Better Tomorrow.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;