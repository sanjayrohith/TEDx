import { Link } from 'react-router-dom';
import { siteConfig, galleryImages } from '../data/siteConfig';
import { footerLinks } from '../data/navigation';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-area bg-img bg-overlay-2 section-padding-100-0">
      {/* Main Footer Area */}
      <div className="main-footer-area">
        <div className="container">
          <div className="row">
            {/* Single Footer Widget Area - About */}
            <div className="col-12 col-sm-6 col-lg-3">
              <div className="single-footer-widget mb-60">
                <Link to="/" className="footer-logo">
                  <img src="/img/core-img/tedx-logo-white.png" alt="TEDxCIT Logo" loading="lazy" />
                </Link>
                <p>{siteConfig.aboutContent?.tedDescription || `In the spirit of 'Ideas Worth Spreading', TED has created TEDx, which is a program of local, self-organized events that bring people together to share a TED-like experience. Our event is called TEDxChennaiInstituteofTechnology where x = independently organized TED event.`}</p>

                {/* Social Info */}
                <div className="social-info">
                  <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer">
                    <i className="zmdi zmdi-instagram"></i>
                  </a>
                  <a href={siteConfig.social.linkedin} target="_blank" rel="noopener noreferrer">
                    <i className="zmdi zmdi-linkedin"></i>
                  </a>
                </div>
              </div>
            </div>

            {/* Single Footer Widget Area - Contact */}
            <div className="col-12 col-sm-6 col-lg-3">
              <div className="single-footer-widget mb-60">
                <h5 className="widget-title">Contact</h5>
                <div className="footer-contact-info">
                  <p>
                    <i className="zmdi zmdi-map"></i> {siteConfig.contact.institution}<br />
                  </p>
                  <p>
                    <i className="zmdi zmdi-phone"></i> {siteConfig.contact.phone}
                  </p>
                  <p>
                    <i className="zmdi zmdi-email"></i>
                    <a href={`mailto:${siteConfig.contact.email}`} style={{ color: 'white' }}>
                      {siteConfig.contact.email}
                    </a>
                  </p>
                </div>
              </div>
            </div>

            {/* Single Footer Widget Area - Site Links */}
            <div className="col-12 col-sm-6 col-lg-3">
              <div className="single-footer-widget mb-60">
                <h5 className="widget-title">Site links</h5>
                <ul className="footer-nav">
                  {footerLinks.map((link) => (
                    <li key={link.path}>
                      <Link to={link.path}>{link.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Single Footer Widget Area - Gallery */}
            <div className="col-12 col-sm-6 col-lg-3">
              <div className="single-footer-widget mb-60">
                <h5 className="widget-title">Gallery</h5>
                <div className="footer-gallery">
                  <div className="row">
                    {galleryImages.map((image, index) => (
                      <div className="col-4" key={index}>
                        <a href={`/img/bg-img/${image}`} className="single-gallery-item">
                          <img src={`/img/bg-img/${image}`} alt={`Gallery ${index + 1}`} loading="lazy" />
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Copywrite Area */}
      <div className="container">
        <div className="copywrite-content">
          <div className="row">
            <div className="col-12 col-md-6">
              <div className="copywrite-text">
                <p>
                  Copyright &copy; {currentYear} All rights reserved | Made with{' '}
                  <i className="fa fa-heart-o" aria-hidden="true"></i> by
                  TEDxChennaiInstituteofTechnology
                </p>
              </div>
            </div>
            <div className="col-12 col-md-6">
              <div className="footer-menu">
                <ul className="nav">
                  <li>
                    <a href="https://www.ted.com/about/our-organization/our-policies-terms" target="_blank" rel="noopener noreferrer">
                      <i className="zmdi zmdi-circle"></i> Policies + Terms
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
