import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import AnimatedSection from '../components/AnimatedSection';
import Button from '../components/Button';
import GeometricBackground from '../components/GeometricBackground';
import { siteConfig, aboutContent } from '../data/siteConfig';

const About = () => {
  // Counter animation hook
  const CountUp = ({ end, duration = 2, suffix = '' }) => {
    const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.5 });
    const [count, setCount] = React.useState(0);

    React.useEffect(() => {
      if (inView) {
        let start = 0;
        const increment = end / (duration * 60);
        const timer = setInterval(() => {
          start += increment;
          if (start >= end) {
            setCount(end);
            clearInterval(timer);
          } else {
            setCount(Math.floor(start));
          }
        }, 1000 / 60);
        return () => clearInterval(timer);
      }
    }, [inView, end, duration]);

    return <span ref={ref}>{count}{suffix}</span>;
  };

  const stats = [
    { number: 30, suffix: '+', label: 'Years of TED', icon: 'zmdi-time' },
    { number: 3000, suffix: '+', label: 'TEDx Events Yearly', icon: 'zmdi-globe' },
    { number: 18, suffix: 'min', label: 'Max Talk Duration', icon: 'zmdi-mic' },
    { number: 1, suffix: 'B+', label: 'Video Views', icon: 'zmdi-play-circle' },
  ];

  const offerings = [
    {
      icon: 'zmdi-globe-alt',
      title: 'Global Community',
      description: 'Connect with passionate minds worldwide',
      color: '#eb0028',
      size: 'large'
    },
    {
      icon: 'zmdi-mic',
      title: 'Inspiring Talks',
      description: 'Experience transformative ideas',
      color: '#D4AF37',
      size: 'small'
    },
    {
      icon: 'zmdi-accounts-alt',
      title: 'Networking',
      description: 'Build meaningful connections',
      color: '#D4AF37',
      size: 'small'
    },
    {
      icon: 'zmdi-lightbulb-outline',
      title: 'Innovation',
      description: 'Discover breakthrough concepts',
      color: '#eb0028',
      size: 'medium'
    },
    {
      icon: 'zmdi-trending-up',
      title: 'Growth',
      description: 'Personal & professional development',
      color: '#eb0028',
      size: 'medium'
    }
  ];

  const timeline = [
    {
      year: '1984',
      title: 'TED',
      subtitle: 'Where it all began',
      description: 'TED started as a conference where Technology, Entertainment and Design converged. Today, it\'s a global platform for ideas worth spreading.',
      image: '/img/core-img/TED.png',
      accent: '#eb0028'
    },
    {
      year: '2009',
      title: 'TEDx',
      subtitle: 'Ideas go local',
      description: 'TEDx was born to bring the TED experience to local communities worldwide. Independent organizers create TED-like events, sparking conversations everywhere.',
      image: '/img/core-img/tedx.jpg',
      accent: '#D4AF37'
    },
    {
      year: '2025',
      title: 'TEDxCIT',
      subtitle: aboutContent.subtitle,
      description: aboutContent.paragraphs[0],
      image: '/img/core-img/theme-poster.png',
      accent: '#eb0028'
    }
  ];

  // Animation variants for staggered entrance
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40, filter: 'blur(10px)' },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.8, filter: 'blur(20px)' },
    visible: {
      opacity: 1,
      scale: 1,
      filter: 'blur(0px)',
      transition: {
        duration: 1,
        delay: 0.5,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <div className="about-page-modern">
      {/* Hero Section with Parallax Quote */}
      <section className="about-hero">
        <div className="about-hero__bg">
          <GeometricBackground variant="hero" />
          <div className="about-hero__overlay"></div>
          <div className="about-hero__pattern"></div>
        </div>
        
        <div className="container">
          <div className="about-hero__grid">
            {/* Left side - Content */}
            <motion.div 
              className="about-hero__content"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              <motion.span className="about-hero__tag" variants={itemVariants}>
                About Us
              </motion.span>
              
              <motion.div className="about-hero__accent" variants={itemVariants}>
                <span className="accent-line"></span>
              </motion.div>
              
              <motion.h1 className="about-hero__title" variants={itemVariants}>
                Ideas <span className="text-gradient-gold">Worth</span> Spreading
              </motion.h1>
              
              <motion.p className="about-hero__quote" variants={itemVariants}>
                "The best way to predict the future is to create it."
              </motion.p>
              
              <motion.p className="about-hero__subtitle" variants={itemVariants}>
                TEDxCIT brings together visionaries, innovators, and thought leaders 
                to share ideas that spark meaningful change in our community.
              </motion.p>
              
              <motion.div className="about-hero__cta" variants={itemVariants}>
                <Button href={siteConfig.registrationUrl} variant="primary" external>
                  Register Now
                </Button>
                <Button to="/speakers" variant="gold-outline">
                  Meet Our Speakers
                </Button>
              </motion.div>
              
              <motion.div className="about-hero__stats-preview" variants={itemVariants}>
                <div className="stat-preview">
                  <span className="stat-preview__number">30+</span>
                  <span className="stat-preview__label">Years of TED</span>
                </div>
                <div className="stat-preview__divider"></div>
                <div className="stat-preview">
                  <span className="stat-preview__number">3000+</span>
                  <span className="stat-preview__label">TEDx Events</span>
                </div>
                <div className="stat-preview__divider"></div>
                <div className="stat-preview">
                  <span className="stat-preview__number">1B+</span>
                  <span className="stat-preview__label">Video Views</span>
                </div>
              </motion.div>
            </motion.div>
            
            {/* Right side - Floating Image */}
            <motion.div 
              className="about-hero__image"
              variants={imageVariants}
              initial="hidden"
              animate="visible"
            >
              <motion.div 
                className="about-hero__image-wrapper"
                animate={{ 
                  y: [0, -15, 0],
                  rotate: [0, 1, 0, -1, 0]
                }}
                transition={{ 
                  duration: 6, 
                  repeat: Infinity, 
                  ease: "easeInOut" 
                }}
              >
                <img 
                  src="/img/core-img/theme-poster.png" 
                  alt="TEDxCIT Theme" 
                />
                <div className="about-hero__image-glow"></div>
              </motion.div>
              
              {/* Decorative elements around image */}
              <motion.div 
                className="about-hero__decoration about-hero__decoration--1"
                animate={{ 
                  rotate: 360,
                  scale: [1, 1.1, 1]
                }}
                transition={{ 
                  rotate: { duration: 20, repeat: Infinity, ease: "linear" },
                  scale: { duration: 3, repeat: Infinity, ease: "easeInOut" }
                }}
              />
              <motion.div 
                className="about-hero__decoration about-hero__decoration--2"
                animate={{ 
                  rotate: -360,
                }}
                transition={{ 
                  duration: 25, 
                  repeat: Infinity, 
                  ease: "linear" 
                }}
              />
              <motion.div 
                className="about-hero__decoration about-hero__decoration--3"
                animate={{ 
                  y: [0, -20, 0],
                  opacity: [0.3, 0.6, 0.3]
                }}
                transition={{ 
                  duration: 4, 
                  repeat: Infinity, 
                  ease: "easeInOut" 
                }}
              />
            </motion.div>
          </div>
        </div>
        
        {/* Scroll indicator */}
        <motion.div 
          className="about-hero__scroll"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <span>Scroll to explore</span>
          <motion.div 
            className="scroll-line"
            animate={{ scaleY: [0, 1, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="about-stats">
        <div className="container">
          <div className="about-stats__grid">
            {stats.map((stat, index) => (
              <motion.div 
                key={index}
                className="stat-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <i className={`zmdi ${stat.icon}`}></i>
                <div className="stat-card__number">
                  <CountUp end={stat.number} suffix={stat.suffix} />
                </div>
                <span className="stat-card__label">{stat.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bento Grid - What We Offer */}
      <section className="about-bento">
        <div className="container">
          <AnimatedSection>
            <div className="section-header-modern">
              <span className="section-tag">Experience</span>
              <h2>Why Attend <span className="text-gradient-red">TEDx</span>?</h2>
              <p>Discover what makes our events transformative</p>
            </div>
          </AnimatedSection>

          <div className="bento-grid">
            {offerings.map((item, index) => (
              <motion.div
                key={index}
                className={`bento-card bento-card--${item.size}`}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                style={{ '--accent-color': item.color }}
              >
                <div className="bento-card__icon">
                  <i className={`zmdi ${item.icon}`}></i>
                </div>
                <h3 className="bento-card__title">{item.title}</h3>
                <p className="bento-card__desc">{item.description}</p>
                <div className="bento-card__glow"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Journey */}
      <section className="about-timeline">
        <div className="container">
          <AnimatedSection>
            <div className="section-header-modern">
              <span className="section-tag">Our Journey</span>
              <h2>The <span className="text-gradient-gold">Evolution</span></h2>
              <p>From a conference to a global movement</p>
            </div>
          </AnimatedSection>

          <div className="timeline">
            {timeline.map((item, index) => (
              <motion.div
                key={index}
                className={`timeline-item ${index % 2 === 0 ? 'timeline-item--left' : 'timeline-item--right'}`}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
              >
                <div className="timeline-item__connector">
                  <div className="timeline-item__dot" style={{ background: item.accent }}></div>
                  <div className="timeline-item__line"></div>
                </div>
                
                <div className="timeline-item__content">
                  <div className="timeline-item__year" style={{ color: item.accent }}>
                    {item.year}
                  </div>
                  <div className="timeline-item__card">
                    <div className="timeline-item__image">
                      <img src={item.image} alt={item.title} loading="lazy" />
                    </div>
                    <div className="timeline-item__text">
                      <h3>{item.title}</h3>
                      <h4>{item.subtitle}</h4>
                      <p>{item.description}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Theme Section - Full Width */}
      <section className="about-theme">
        <div className="about-theme__bg">
          <img src="/img/core-img/theme-poster.png" alt="Theme" loading="lazy" />
          <div className="about-theme__overlay"></div>
        </div>
        <div className="container">
          <motion.div 
            className="about-theme__content"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="section-tag section-tag--light">2025 Theme</span>
            <h2>{aboutContent.subtitle}</h2>
            <p>{aboutContent.paragraphs[1]}</p>
            <Button to="/speakers" variant="gold">
              Meet Our Speakers
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision Cards */}
      <section className="about-mission">
        <div className="container">
          <div className="mission-grid">
            <motion.div 
              className="mission-card mission-card--red"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="mission-card__icon">
                <i className="zmdi zmdi-eye"></i>
              </div>
              <h3>Our Vision</h3>
              <p>
                To create a platform where bold ideas spark meaningful change, 
                inspiring our community to think differently and shape a better tomorrow.
              </p>
            </motion.div>

            <motion.div 
              className="mission-card mission-card--gold"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <div className="mission-card__icon">
                <i className="zmdi zmdi-compass"></i>
              </div>
              <h3>Our Mission</h3>
              <p>
                To bring together visionaries, innovators, and thought leaders 
                who share ideas worth spreading, fostering connections that drive positive change.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="about-cta">
        <div className="container">
          <motion.div 
            className="about-cta__content"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2>Ready to be <span className="text-gradient-red">inspired</span>?</h2>
            <p>Join us for an unforgettable experience of ideas, innovation, and inspiration.</p>
            <div className="about-cta__buttons">
              <Button href={siteConfig.registrationUrl} variant="primary" external>
                Register Now
              </Button>
              <Button to="/contact" variant="gold-outline">
                Get in Touch
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;
