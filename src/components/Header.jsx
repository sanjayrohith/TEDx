import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { navigation } from '../data/navigation';
import { siteConfig } from '../data/siteConfig';
import Button from './Button';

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

  // Nav link animation variants
  const navItemVariants = {
    rest: { y: 0 },
    hover: { y: -2 },
  };

  return (
    <motion.header 
      className={`header-area ${isScrolled ? 'sticky' : ''}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <div className="classy-nav-container breakpoint-off">
        <div className="container">
          <nav className="classy-navbar justify-content-between" id="conferNav">
            {/* Logo */}
            <Link className="nav-brand" to="/">
              <motion.img
                src="/img/core-img/tedx-logo-white.png"
                width="240"
                alt="TEDxCIT Logo"
                loading="lazy"
                style={{ padding: '15px' }}
                className="tedx-logo"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.2 }}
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
                  {navigation.map((item, index) => (
                    <motion.li 
                      key={item.path}
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: 0.1 * index }}
                      variants={navItemVariants}
                      whileHover="hover"
                    >
                      <NavLink 
                        to={item.path}
                        className={({ isActive }) => isActive ? 'active' : ''}
                      >
                        {item.label}
                      </NavLink>
                    </motion.li>
                  ))}
                </ul>

                {/* Register Button - with gold accent on scroll */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.5 }}
                >
                  <Button
                    href={siteConfig.registrationUrl}
                    external
                    variant={isScrolled ? 'gold' : 'primary'}
                    className="mt-3 mt-lg-0 ml-3 ml-lg-5"
                  >
                    Register Now
                  </Button>
                </motion.div>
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
    </motion.header>
  );
};

export default Header;
