
import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone, UserRound } from 'lucide-react';
import './Header.css';

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [customer, setCustomer] = useState(null);

  const location = useLocation();

  // Check customer login status
  useEffect(() => {
    const checkCustomer = () => {
      try {
        const savedCustomer = localStorage.getItem('customer');

        if (savedCustomer) {
          setCustomer(JSON.parse(savedCustomer));
        } else {
          setCustomer(null);
        }
      } catch (error) {
        console.error('Unable to read customer account:', error);
        setCustomer(null);
      }
    };

    checkCustomer();

    // Listen for login/logout changes
    window.addEventListener('storage', checkCustomer);
    window.addEventListener('customerAuthChanged', checkCustomer);

    return () => {
      window.removeEventListener('storage', checkCustomer);
      window.removeEventListener('customerAuthChanged', checkCustomer);
    };
  }, [location.pathname]);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const customerName =
    customer?.full_name ||
    customer?.name ||
    'My Account';

  const navLinks = [
    { name: 'Home', link: '/' },
    { name: 'About', link: '/about' },
    { name: 'Services', link: '/services' },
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

        {/* Right Side Actions */}
        <div className="header-actions">

          <Link
            to="/contact"
            className="header-contact"
            onClick={closeMenu}
          >
            <Phone size={16} />
            <span>Get In Touch</span>
          </Link>

          {/* Customer Account */}
          {customer && (
            <Link
              to="/user/dashboard"
              className="header-user"
              onClick={closeMenu}
              title="Open Customer Dashboard"
            >
              <UserRound size={19} />
              <span>{customerName}</span>
            </Link>
          )}

        </div>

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
