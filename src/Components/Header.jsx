
import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import './Header.css';

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', link: '/' },
    { name: 'About', link: '/about' },
    { name: 'Services', link: '/services' },
    { name: 'Why Choose Us', link: '/why-choose-us' },
    { name: 'Blogs', link: '/blogs' },
    { name: 'Contact', link: '/contact' }
  ];

  return (
    <header className="header">
      <div className="container header-container">

        {/* Company Logo */}
        <Link
          to="/"
          className="logo"
          onClick={() => setMenuOpen(false)}
        >
          <img
            src="/Infravio.png"
            alt="Infravio Constructions"
            className="logo-image"
          />
        </Link>

        {/* Navigation */}
        <nav className={menuOpen ? 'nav active' : 'nav'}>
          {navLinks.map((item) => (
            <NavLink
              key={item.name}
              to={item.link}
              end={item.link === '/'}
              onClick={() => setMenuOpen(false)}
            >
              {item.name}
            </NavLink>
          ))}
        </nav>

        {/* Contact Button */}
        <Link
          to="/contact"
          className="header-contact"
          onClick={() => setMenuOpen(false)}
        >
          <Phone size={16} />
          <span>Get In Touch</span>
        </Link>

        {/* Mobile Menu Button */}
        <button
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

      </div>
    </header>
  );
}

export default Header;
