import React from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Phone,
  Mail,
  ArrowUpRight,
  Clock3,
  FileText
} from 'lucide-react';

import './Footer.css';

const CURRENT_YEAR = new Date().getFullYear();

function Footer() {
  return (
    <footer className="footer">

      <div className="container footer-container">

        {/* Company Information */}

        <div className="footer-about">

          <Link to="/" className="footer-logo">
            <img src="/VSK.png" alt="VSK Construction" />
          </Link>

          <p>
            VSK Construction specializes in high-performance flooring,
            RCC roads and advanced concrete finishing solutions.
            We focus on quality, precision and reliable project execution.
          </p>

          <div className="footer-socials">
            <span>Connect With Us</span>

            <div className="footer-social-icons">

              {/* Facebook */}
              <a href="https://www.facebook.com/"
                target="_blank" rel="noreferrer" aria-label="Facebook">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.5 1.6-1.5h1.7V3.1c-.3 0-1.4-.1-2.6-.1-2.6 0-4.4 1.6-4.4 4.5v2.1H7v3.2h2.8V21h3.7z" />
                </svg>
              </a>

              {/* Instagram */}
              <a href="https://www.instagram.com/"
                target="_blank" rel="noreferrer" aria-label="Instagram">
                <svg viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1"
                    fill="currentColor" stroke="none" />
                </svg>
              </a>

              {/* Twitter / X */}
              <a href="https://x.com/"
                target="_blank" rel="noreferrer" aria-label="Twitter X">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3l-4.9-7.1L5.8 22H2.7l7.3-8.4L2.2 2h6.5l4.4 6.5L18.9 2zm-1.1 18h1.7L7.7 3.9H5.9L17.8 20z" />
                </svg>
              </a>

              {/* GitHub */}
              <a href="https://github.com/"
                target="_blank" rel="noreferrer" aria-label="GitHub">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.3-1.24-1.64-1.24-1.64-1.02-.7.08-.69.08-.69 1.12.08 1.71 1.15 1.71 1.15 1 1.7 2.62 1.2 3.26.92.1-.72.39-1.2.71-1.48-2.47-.28-5.07-1.24-5.07-5.51 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.08 1.15a10.7 10.7 0 0 1 5.6 0c2.14-1.45 3.08-1.15 3.08-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.28-2.6 5.23-5.08 5.5.4.35.76 1.03.76 2.08v3.1c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .8z" />
                </svg>
              </a>

            </div>
          </div>

        </div>

        {/* Quick Links */}

        <div className="footer-links">
          <h3>Quick Links</h3>

          <Link to="/"><ArrowUpRight size={14} /> Home</Link>
          <Link to="/about"><ArrowUpRight size={14} /> About Us</Link>
          <Link to="/services"><ArrowUpRight size={14} /> Our Services</Link>
           <Link to="/blogs"><ArrowUpRight size={14} /> Blogs</Link>
          <Link to="/contact"><ArrowUpRight size={14} /> Contact Us</Link>
        </div>

        {/* Services */}

        <div className="footer-links">
          <h3>Our Services</h3>

          <Link to="/services"><ArrowUpRight size={14} /> Trimix Flooring</Link>
          <Link to="/services"><ArrowUpRight size={14} /> RCC Road Construction</Link>
          <Link to="/services"><ArrowUpRight size={14} /> Laser Finishing</Link>
          <Link to="/services"><ArrowUpRight size={14} /> Groove Cutting</Link>
          <Link to="/services"><ArrowUpRight size={14} /> Epoxy Flooring</Link>
          <Link to="/services"><ArrowUpRight size={14} /> VDF Finishing</Link>
        </div>

        {/* Contact Information */}

        <div className="footer-contact">
          <h3>Get In Touch</h3>

          <a
            href="https://www.google.com/maps/search/?api=1&query=Vitthalnagar+Ranoli+Vadodara+Gujarat"
            target="_blank"
            rel="noreferrer"
          >
            <MapPin />
            <span>Vitthalnagar - Ranoli, Vadodara, Gujarat, India</span>
          </a>

          <a href="tel:+917874152686">
            <Phone />
            <span>+91 7874152686</span>
          </a>

          <a href="tel:+919979206812">
            <Phone />
            <span>+91 9979206812</span>
          </a>

          <a href="mailto:vskconstruction32@gmail.com">
            <Mail />
            <span>vskconstruction32@gmail.com</span>
          </a>

          {/* Working Hours */}

          <div className="footer-extra-info">
            <h3>
              <Clock3 size={19} />
              Working Hours
            </h3>

            <p>Monday - Friday: <span>10:00 AM - 4:00 PM</span></p>
            <p>Saturday: <span>12:00 PM - 3:00 PM</span></p>
            <p>Sunday & Holidays: <span>9:00 AM - 12:00 PM</span></p>

            <small>Open 7 days a week, excluding major holidays.</small>
          </div>

          {/* GST Information */}

          <div className="footer-gst">
            <FileText size={19} />
            <div>
              <strong>GST Number</strong>
              <p>24AQCPN6691E1ZS</p>
            </div>
          </div>

        </div>

      </div>

      {/* Bottom Bar */}

      <div className="footer-bottom">
        <div className="container footer-bottom-content">

          <p>
            © {CURRENT_YEAR} VSK Construction.
            All Rights Reserved.
          </p>

          <p>Quality Construction. Lasting Foundations.</p>

        </div>
      </div>

    </footer>
  );
}

export default Footer;