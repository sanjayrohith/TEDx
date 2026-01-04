import { motion } from 'framer-motion';
import Breadcrumb from '../components/Breadcrumb';
import ContactFormModern from '../components/ContactFormModern';
import AnimatedSection from '../components/AnimatedSection';
import { siteConfig } from '../data/siteConfig';

const Contact = () => {
  const contactCards = [
    {
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
          <circle cx="12" cy="10" r="3"/>
        </svg>
      ),
      title: 'Visit Us',
      content: siteConfig.contact.institution,
      subcontent: siteConfig.contact.address,
      color: 'red'
    },
    {
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
          <polyline points="22,6 12,13 2,6"/>
        </svg>
      ),
      title: 'Email Us',
      content: siteConfig.contact.email,
      link: `mailto:${siteConfig.contact.email}`,
      color: 'gold'
    },
    {
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
        </svg>
      ),
      title: 'Call Us',
      content: siteConfig.contact.phone,
      link: `tel:${siteConfig.contact.phone}`,
      color: 'red'
    }
  ];

  const socialLinks = [
    { 
      name: 'Instagram', 
      url: siteConfig.social.instagram,
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
        </svg>
      )
    },
    { 
      name: 'LinkedIn', 
      url: siteConfig.social.linkedin,
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
          <rect x="2" y="9" width="4" height="12"/>
          <circle cx="4" cy="4" r="2"/>
        </svg>
      )
    }
  ];

  return (
    <>
      <Breadcrumb title="Contact" backgroundImage="/img/bg-img/contact.avif" />

      {/* Modern Contact Section */}
      <section className="modern-contact-section">
        {/* Background Effects */}
        <div className="contact-bg-effects">
          <div className="bg-gradient-orb orb-1" />
          <div className="bg-gradient-orb orb-2" />
          <div className="bg-grid" />
        </div>

        <div className="container">
          {/* Section Header */}
          <motion.div 
            className="contact-section-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-tag">Get in Touch</span>
            <h2 className="section-title">
              Let's Start a <span className="text-gradient">Conversation</span>
            </h2>
            <p className="section-desc">
              Have questions about TEDxCIT? We'd love to hear from you. 
              Send us a message and we'll respond as soon as possible.
            </p>
          </motion.div>

          {/* Contact Cards */}
          <div className="contact-cards-row">
            {contactCards.map((card, index) => (
              <motion.div
                key={index}
                className={`contact-card contact-card-${card.color}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
              >
                <div className="card-icon-wrapper">
                  <div className="card-icon">
                    {card.icon}
                  </div>
                  <div className="card-icon-glow" />
                </div>
                <h4 className="card-title">{card.title}</h4>
                {card.link ? (
                  <a href={card.link} className="card-content card-link">
                    {card.content}
                  </a>
                ) : (
                  <>
                    <p className="card-content">{card.content}</p>
                    {card.subcontent && <p className="card-subcontent">{card.subcontent}</p>}
                  </>
                )}
                <div className="card-corner card-corner-tl" />
                <div className="card-corner card-corner-br" />
              </motion.div>
            ))}
          </div>

          {/* Main Contact Area */}
          <div className="contact-main-grid">
            {/* Left Side - Info & Social */}
            <motion.div 
              className="contact-info-side"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="info-content">
                <h3 className="info-title">
                  We're Here to <span className="text-gold">Help</span>
                </h3>
                <p className="info-text">
                  Whether you have a question about speakers, sponsorship, 
                  volunteering, or anything else, our team is ready to answer 
                  all your questions.
                </p>

                {/* Quick Links */}
                <div className="quick-links">
                  <h5 className="quick-links-title">Quick Links</h5>
                  <div className="quick-links-grid">
                    <a href="/speakers" className="quick-link">
                      <span className="quick-link-icon">→</span>
                      Our Speakers
                    </a>
                    <a href="/about" className="quick-link">
                      <span className="quick-link-icon">→</span>
                      About TEDx
                    </a>
                    <a href="/sponsors" className="quick-link">
                      <span className="quick-link-icon">→</span>
                      Sponsors
                    </a>
                    <a href="/" className="quick-link">
                      <span className="quick-link-icon">→</span>
                      Home
                    </a>
                  </div>
                </div>

                {/* Social Links */}
                <div className="social-section">
                  <h5 className="social-title">Follow Us</h5>
                  <div className="social-links">
                    {socialLinks.map((social, index) => (
                      <motion.a
                        key={index}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="social-link"
                        whileHover={{ scale: 1.1, y: -3 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        {social.icon}
                        <span>{social.name}</span>
                      </motion.a>
                    ))}
                  </div>
                </div>

                {/* Decorative Quote */}
                <div className="contact-quote">
                  <div className="quote-icon">"</div>
                  <p>Ideas worth spreading start with a conversation.</p>
                </div>
              </div>

              {/* Decorative Pattern */}
              <div className="info-decoration">
                <svg viewBox="0 0 200 200" className="deco-pattern">
                  <defs>
                    <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.3"/>
                      <stop offset="100%" stopColor="#D4AF37" stopOpacity="0"/>
                    </linearGradient>
                  </defs>
                  <circle cx="100" cy="100" r="80" fill="none" stroke="url(#goldGrad)" strokeWidth="1"/>
                  <circle cx="100" cy="100" r="60" fill="none" stroke="url(#goldGrad)" strokeWidth="1"/>
                  <circle cx="100" cy="100" r="40" fill="none" stroke="url(#goldGrad)" strokeWidth="1"/>
                </svg>
              </div>
            </motion.div>

            {/* Right Side - Form */}
            <motion.div 
              className="contact-form-side"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <ContactFormModern subject="Form Submitted From Contact Page" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="map-section">
        <div className="map-header">
          <div className="container">
            <motion.div 
              className="map-title-area"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="map-tag">Find Us</span>
              <h3 className="map-title">Our Location</h3>
            </motion.div>
          </div>
        </div>
        <div className="map-wrapper">
          <iframe
            src={siteConfig.googleMapsEmbed}
            width="100%"
            height="500"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Location Map"
          />
          <div className="map-overlay-gradient" />
        </div>
      </section>
    </>
  );
};

export default Contact;
