import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { navigation } from '../data/navigation';
import { siteConfig } from '../data/siteConfig';
import Button from './Button';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeIndicator, setActiveIndicator] = useState({ left: 0, width: 0 });
  const navRef = useRef(null);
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

  // Update active indicator position
  useEffect(() => {
    const updateIndicator = () => {
      if (navRef.current) {
        const activeLink = navRef.current.querySelector('.nav-link--active');
        if (activeLink) {
          const navRect = navRef.current.getBoundingClientRect();
          const linkRect = activeLink.getBoundingClientRect();
          setActiveIndicator({
            left: linkRect.left - navRect.left,
            width: linkRect.width,
          });
        }
      }
    };

    // Small delay to ensure DOM is ready
    const timer = setTimeout(updateIndicator, 50);
    window.addEventListener('resize', updateIndicator);
    
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', updateIndicator);
    };
  }, [location.pathname]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    // Prevent body scroll when menu is open
    document.body.style.overflow = !isMenuOpen ? 'hidden' : '';
  };

  return (
    <>
      <motion.header 
        className={`nav-header ${isScrolled ? 'nav-header--scrolled' : ''}`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <div className="nav-header__container">
          {/* Logo */}
          <Link className="nav-header__logo" to="/">
            <motion.img
              src="/img/core-img/tedx-logo-white.png"
              alt="TEDxCIT Logo"
              loading="lazy"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="nav-header__nav" ref={navRef}>
            {/* Animated indicator bar */}
            <motion.div 
              className="nav-indicator"
              animate={{ 
                left: activeIndicator.left,
                width: activeIndicator.width,
              }}
              transition={{ type: "spring", stiffness: 380, damping: 30 }}
            />
            
            {navigation.map((item, index) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) => 
                  `nav-link ${isActive ? 'nav-link--active' : ''}`
                }
              >
                <motion.span
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.05 * index }}
                >
                  {item.label}
                </motion.span>
              </NavLink>
            ))}
          </nav>

          {/* CTA Button */}
          <motion.div
            className="nav-header__cta"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
          >
            <Button
              href={siteConfig.registrationUrl}
              external
              variant="gold"
            >
              Register Now
            </Button>
          </motion.div>

          {/* Mobile Menu Toggle */}
          <button 
            className={`nav-header__toggle ${isMenuOpen ? 'nav-header__toggle--active' : ''}`}
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="mobile-menu__backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={toggleMenu}
            />
            
            {/* Menu Panel */}
            <motion.nav
              className="mobile-menu"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
            >
              {/* Close Button */}
              <button className="mobile-menu__close" onClick={toggleMenu}>
                <span></span>
                <span></span>
              </button>

              {/* Mobile Nav Links */}
              <div className="mobile-menu__nav">
                {navigation.map((item, index) => (
                  <motion.div
                    key={item.path}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + index * 0.05 }}
                  >
                    <NavLink
                      to={item.path}
                      className={({ isActive }) => 
                        `mobile-menu__link ${isActive ? 'mobile-menu__link--active' : ''}`
                      }
                      onClick={toggleMenu}
                    >
                      <span className="mobile-menu__link-number">0{index + 1}</span>
                      <span className="mobile-menu__link-text">{item.label}</span>
                    </NavLink>
                  </motion.div>
                ))}
              </div>

              {/* Mobile CTA */}
              <motion.div
                className="mobile-menu__cta"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <Button
                  href={siteConfig.registrationUrl}
                  external
                  variant="primary"
                >
                  Register Now
                </Button>
              </motion.div>

              {/* Decorative Element */}
              <div className="mobile-menu__decor">
                <span>TEDx</span>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
