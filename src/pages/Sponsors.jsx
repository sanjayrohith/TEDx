import { motion } from 'framer-motion';
import Breadcrumb from '../components/Breadcrumb';
import SponsorCard from '../components/SponsorCard';
import AnimatedSection from '../components/AnimatedSection';
import Button from '../components/Button';
import GeometricBackground from '../components/GeometricBackground';
import { sponsorsByTier } from '../data/sponsors';

const Sponsors = () => {
  // Tier configuration with colors and descriptions
  const tierConfig = {
    platinum: {
      name: 'Platinum',
      description: 'Our premier partners driving innovation',
      color: '#E5E4E2',
      gradient: 'linear-gradient(135deg, #E5E4E2 0%, #B4B4B4 50%, #E5E4E2 100%)',
      size: 'large',
      columns: 2,
    },
    gold: {
      name: 'Gold',
      description: 'Key supporters of ideas worth spreading',
      color: '#D4AF37',
      gradient: 'linear-gradient(135deg, #D4AF37 0%, #F4E5B0 50%, #D4AF37 100%)',
      size: 'medium',
      columns: 3,
    },
    silver: {
      name: 'Silver',
      description: 'Valued contributors to our mission',
      color: '#C0C0C0',
      gradient: 'linear-gradient(135deg, #C0C0C0 0%, #E8E8E8 50%, #C0C0C0 100%)',
      size: 'small',
      columns: 4,
    },
    bronze: {
      name: 'Bronze',
      description: 'Supporters helping us grow',
      color: '#CD7F32',
      gradient: 'linear-gradient(135deg, #CD7F32 0%, #E6B87D 50%, #CD7F32 100%)',
      size: 'small',
      columns: 4,
    },
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, filter: 'blur(10px)' },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  // Partnership benefits for CTA section
  const benefits = [
    { icon: 'zmdi-eye', text: 'Brand Visibility' },
    { icon: 'zmdi-accounts', text: 'Engaged Audience' },
    { icon: 'zmdi-globe', text: 'Global Network' },
    { icon: 'zmdi-star', text: 'Premium Recognition' },
  ];

  return (
    <div className="sponsors-page-modern">
      <Breadcrumb title="Sponsors" backgroundImage="/img/bg-img/bg.jpg" />

      {/* Main Sponsors Section */}
      <section className="sponsors-main">
        <div className="sponsors-main__bg">
          <GeometricBackground variant="minimal" />
        </div>
        
        <div className="container">
          {/* Section Header */}
          <AnimatedSection>
            <div className="section-header-modern text-center">
              <span className="section-tag">Our Partners</span>
              <h2>Event <span className="text-gradient-gold">Sponsors</span></h2>
              <p>The visionary organizations making TEDxCIT possible</p>
            </div>
          </AnimatedSection>

          {/* Tier Sections */}
          {Object.entries(tierConfig).map(([tierKey, tierData]) => {
            const tierSponsors = sponsorsByTier[tierKey] || [];
            
            return (
              <motion.div
                key={tierKey}
                className={`sponsors-tier sponsors-tier--${tierKey}`}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={containerVariants}
              >
                {/* Tier Header */}
                <motion.div className="sponsors-tier__header" variants={itemVariants}>
                  <div 
                    className="sponsors-tier__badge"
                    style={{ '--tier-gradient': tierData.gradient, '--tier-color': tierData.color }}
                  >
                    <span>{tierData.name}</span>
                  </div>
                  <p className="sponsors-tier__desc">{tierData.description}</p>
                </motion.div>

                {/* Sponsors Grid or Empty Placeholder */}
                <div 
                  className={`sponsors-tier__grid sponsors-tier__grid--${tierData.columns}col`}
                >
                  {tierSponsors.length > 0 ? (
                    tierSponsors.map((sponsor, index) => (
                      <motion.div key={sponsor.id} variants={itemVariants}>
                        <SponsorCard 
                          sponsor={sponsor}
                          tier={tierKey}
                          tierColor={tierData.color}
                          tierGradient={tierData.gradient}
                          size={tierData.size}
                        />
                      </motion.div>
                    ))
                  ) : (
                    <motion.div 
                      className="sponsors-tier__empty"
                      variants={itemVariants}
                      style={{ '--tier-color': tierData.color }}
                    >
                      <div className="empty-sponsor-card">
                        <div className="empty-sponsor-card__icon">
                          <i className="zmdi zmdi-star-outline"></i>
                        </div>
                        <h4>Become our first {tierData.name} sponsor</h4>
                        <p>Join us in spreading ideas worth sharing</p>
                        <Button 
                          href="mailto:tedx@citchennai.net" 
                          variant="gold-outline"
                          external
                        >
                          Partner With Us
                        </Button>
                      </div>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Become a Sponsor CTA Section */}
      <section className="sponsors-cta-section">
        <div className="container">
          <motion.div 
            className="sponsors-cta-card"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="sponsors-cta-card__content">
              <span className="section-tag section-tag--light">Partner With Us</span>
              <h2>Become a <span className="text-gradient-gold">Sponsor</span></h2>
              <p>
                Join TEDxChennai Institute of Technology in spreading ideas worth sharing. 
                Connect with an engaged audience of innovators, thinkers, and change-makers.
              </p>
              
              <div className="sponsors-cta-card__benefits">
                {benefits.map((benefit, index) => (
                  <motion.div 
                    key={index}
                    className="benefit-item"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                  >
                    <i className={`zmdi ${benefit.icon}`}></i>
                    <span>{benefit.text}</span>
                  </motion.div>
                ))}
              </div>
              
              <div className="sponsors-cta-card__actions">
                <Button href="mailto:tedx@citchennai.net" variant="primary" external>
                  Contact Us <i className="zmdi zmdi-long-arrow-right"></i>
                </Button>
                <Button to="/contact" variant="gold-outline">
                  Learn More
                </Button>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="sponsors-cta-card__decor">
              <motion.div 
                className="decor-ring decor-ring--1"
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              />
              <motion.div 
                className="decor-ring decor-ring--2"
                animate={{ rotate: -360 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              />
              <motion.div 
                className="decor-dot"
                animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 3, repeat: Infinity }}
              />
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Sponsors;
