import { useState, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Pagination } from 'swiper/modules';
import { motion, AnimatePresence } from 'framer-motion';
import Button from './Button';
import GeometricBackground from './GeometricBackground';
import { siteConfig } from '../data/siteConfig';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/pagination';

// Fancy Countdown Component
const HeroCountdown = ({ targetDate }) => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });
  const [prevTime, setPrevTime] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      const target = new Date(targetDate);
      const difference = target - now;

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        setPrevTime(timeLeft);
        setTimeLeft({ days, hours, minutes, seconds });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  const CountdownUnit = ({ value, label, prevValue }) => {
    const hasChanged = value !== prevValue;
    
    return (
      <motion.div 
        className="countdown-unit"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        {/* Decorative corner accents */}
        <div className="countdown-unit-corners">
          <span className="corner corner-tl" />
          <span className="corner corner-tr" />
          <span className="corner corner-bl" />
          <span className="corner corner-br" />
        </div>
        
        {/* Glow effect */}
        <div className="countdown-unit-glow" />
        
        {/* Value container with flip animation */}
        <div className="countdown-value-container">
          <AnimatePresence mode="popLayout">
            <motion.span
              key={value}
              className="countdown-value"
              initial={{ y: hasChanged ? -20 : 0, opacity: hasChanged ? 0 : 1, rotateX: hasChanged ? 90 : 0 }}
              animate={{ y: 0, opacity: 1, rotateX: 0 }}
              exit={{ y: 20, opacity: 0, rotateX: -90 }}
              transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
            >
              {String(value).padStart(2, '0')}
            </motion.span>
          </AnimatePresence>
        </div>
        
        {/* Label */}
        <span className="countdown-label">{label}</span>
        
        {/* Pulse ring on change */}
        {hasChanged && (
          <motion.div
            className="countdown-pulse"
            initial={{ scale: 0.8, opacity: 0.5 }}
            animate={{ scale: 1.5, opacity: 0 }}
            transition={{ duration: 0.6 }}
          />
        )}
      </motion.div>
    );
  };

  const Separator = () => (
    <motion.div 
      className="countdown-separator"
      animate={{ 
        opacity: [1, 0.3, 1],
        scale: [1, 0.95, 1]
      }}
      transition={{ 
        duration: 1, 
        repeat: Infinity,
        ease: "easeInOut"
      }}
    >
      <span className="separator-dot" />
      <span className="separator-dot" />
    </motion.div>
  );

  return (
    <motion.div 
      className="hero-countdown"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.6 }}
    >
      {/* Background decoration */}
      <div className="countdown-bg-decoration">
        <motion.div 
          className="countdown-ring countdown-ring-1"
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        />
        <motion.div 
          className="countdown-ring countdown-ring-2"
          animate={{ rotate: -360 }}
          transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
        />
      </div>

      {/* Title */}
      <motion.div 
        className="countdown-header"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        <span className="countdown-tagline">The wait is almost over</span>
        <h3 className="countdown-title">Event Begins In</h3>
      </motion.div>

      {/* Countdown units */}
      <div className="countdown-units">
        <CountdownUnit value={timeLeft.days} label="Days" prevValue={prevTime.days} />
        <Separator />
        <CountdownUnit value={timeLeft.hours} label="Hours" prevValue={prevTime.hours} />
        <Separator />
        <CountdownUnit value={timeLeft.minutes} label="Minutes" prevValue={prevTime.minutes} />
        <Separator />
        <CountdownUnit value={timeLeft.seconds} label="Seconds" prevValue={prevTime.seconds} />
      </div>

      {/* Bottom accent line */}
      <motion.div 
        className="countdown-bottom-line"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
      />
    </motion.div>
  );
};

const HeroSlider = () => {
  // Text animation variants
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
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  };

  return (
    <section className="welcome-area">
      {/* Geometric Background */}
      <GeometricBackground variant="hero" />

      <Swiper
        modules={[Autoplay, EffectFade, Pagination]}
        effect="fade"
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        pagination={{ clickable: true }}
        loop={true}
        className="welcome-slides"
      >
        <SwiperSlide>
          <div className="single-welcome-slide bg-img bg-overlay">
            <div className="bg-container h-100 bg-img">
              <div className="row h-100 align-items-center">
                {/* Mobile-first: full width on mobile, side-by-side on desktop */}
                <div className="col-12 hero-content-wrapper">
                  <motion.div
                    className="welcome-text hero-text-section"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                  >
                    {/* Decorative gold line */}
                    <motion.div
                      className="hero-accent-line"
                      initial={{ width: 0 }}
                      animate={{ width: '60px' }}
                      transition={{ duration: 0.8, delay: 0.2 }}
                    />

                    <motion.h2 variants={itemVariants} id="main-head" className="hero-title">
                      We Share{' '}
                      <span className="text-gradient-red">ideas</span>{' '}
                      <span className="text-gradient-gold">worth</span> spreading
                    </motion.h2>

                    <motion.div variants={itemVariants} className="hero-subtitle-wrapper">
                      <span className="hero-subtitle-line" />
                      <h6 className="hero-subtitle">
                        Chennai Institute of Technology
                      </h6>
                      <span className="hero-subtitle-line" />
                    </motion.div>

                    <motion.div className="hero-btn-group" variants={itemVariants}>
                      <Button href={siteConfig.registrationUrl} external variant="primary">
                        Register Now
                      </Button>
                      <Button href="#about" variant="gold-outline">
                        Learn More
                      </Button>
                    </motion.div>

                    {/* Event date badge */}
                    <motion.div
                      className="hero-date-badge"
                      variants={itemVariants}
                      whileHover={{ scale: 1.05 }}
                    >
                      <span className="badge-icon">📅</span>
                      <span className="badge-text">Coming Soon 2026</span>
                    </motion.div>
                  </motion.div>

                  <div className="hero-countdown-section">
                    <HeroCountdown targetDate={siteConfig.eventDate} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>

      {/* Enhanced Scroll Icon */}
      <motion.div
        className="scroll-indicator"
        id="scrollDown"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.6 }}
      >
        <span className="scroll-text">Scroll</span>
        <div className="scroll-icon">
          <motion.span
            className="scroll-dot"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
        <motion.div
          className="scroll-line"
          initial={{ height: 0 }}
          animate={{ height: '40px' }}
          transition={{ delay: 2, duration: 0.8 }}
        />
      </motion.div>
    </section>
  );
};

export default HeroSlider;
