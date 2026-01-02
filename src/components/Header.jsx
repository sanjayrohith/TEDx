import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { navigation } from '../data/navigation';
import { siteConfig } from '../data/siteConfig';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu on route change
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className={`header-area ${isScrolled ? 'sticky' : ''}`}>
      <div className="classy-nav-container breakpoint-off">
        <div className="container">
          <nav className="classy-navbar justify-content-between" id="conferNav">
            {/* Logo */}
            <Link className="nav-brand" to="/">
              <img
                src="/img/core-img/tedx-logo-white.png"
                width="240"
                alt="TEDxCIT Logo"
                loading="lazy"
                style={{ padding: '15px' }}
                className="tedx-logo"
              />
            </Link>

            {/* Navbar Toggler */}
            <div className="classy-navbar-toggler" onClick={toggleMenu}>
              <span className={`navbarToggler ${isMenuOpen ? 'active' : ''}`}>
                <span></span>
                <span></span>
                <span></span>
              </span>
            </div>

            {/* Menu */}
            <div className={`classy-menu ${isMenuOpen ? 'menu-on' : ''}`}>
              {/* Menu Close Button */}
              <div className="classycloseIcon" onClick={toggleMenu}>
                <div className="cross-wrap">
                  <span className="top"></span>
                  <span className="bottom"></span>
                </div>
              </div>

              {/* Nav Start */}
              <div className="classynav">
                <ul id="nav">
                  {navigation.map((item) => (
                    <li key={item.path}>
                      <NavLink 
                        to={item.path}
                        className={({ isActive }) => isActive ? 'active' : ''}
                      >
                        {item.label}
                      </NavLink>
                    </li>
                  ))}
                </ul>

                {/* Register Button */}
                <a
                  href={siteConfig.registrationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn confer-btn mt-3 mt-lg-0 ml-3 ml-lg-5"
                >
                  Register Now
                  <i className="zmdi zmdi-long-arrow-right"></i>
                </a>
              </div>
            </div>
          </nav>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            className="menu-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={toggleMenu}
          />
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
