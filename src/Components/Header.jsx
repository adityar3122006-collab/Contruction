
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
    { name: 'Blogs', link: '/blogs' },
    { name: 'Contact', link: '/contact' }
  ];

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="header">
      <div className="container header-container">

        {/* VSK Company Logo */}
        <Link
          to="/"
          className="logo"
          onClick={closeMenu}
          aria-label="VSK Construction Home"
        >
          <img
            src="/VSK.png"
            alt="VSK Construction"
            className="logo-image"
          />
        </Link>

        {/* Navigation */}
        <nav
          className={menuOpen ? 'nav active' : 'nav'}
          id="main-navigation"
        >
          {navLinks.map((item) => (
            <NavLink
              key={item.name}
              to={item.link}
              end={item.link === '/'}
              onClick={closeMenu}
            >
              {item.name}
            </NavLink>
          ))}
        </nav>

        {/* Contact Button */}
        <Link
          to="/contact"
          className="header-contact"
          onClick={closeMenu}
        >
          <Phone size={16} />
          <span>Get In Touch</span>
        </Link>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>

      </div>
    </header>
  );
}

export default Header;
