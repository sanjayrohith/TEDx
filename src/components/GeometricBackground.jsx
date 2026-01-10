import { motion, useReducedMotion } from 'framer-motion';
import { useState, useEffect } from 'react';

/**
 * Animated geometric background with sharp lines and shapes
 * Theme: Red + Dark Red + Gold + Sharp Geometry
 * Optimized for mobile with reduced animations
 */
const GeometricBackground = ({ variant = 'hero', className = '' }) => {
  const shouldReduceMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);
  
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Disable animations on mobile or when user prefers reduced motion
  const animationsDisabled = shouldReduceMotion || isMobile;

  // Sharp geometric lines animation
  const lineVariants = animationsDisabled ? {} : {
    initial: { pathLength: 0, opacity: 0 },
    animate: {
      pathLength: 1,
      opacity: 1,
      transition: {
        pathLength: { duration: 2, ease: 'easeInOut' },
        opacity: { duration: 0.5 },
      },
    },
  };

  const floatVariants = animationsDisabled ? {} : {
    animate: {
      y: [0, -10, 0],
      transition: {
        duration: 6,
        repeat: Infinity,
        ease: 'easeInOut',
      },
    },
  };

  const pulseVariants = animationsDisabled ? {} : {
    animate: {
      scale: [1, 1.05, 1],
      opacity: [0.3, 0.5, 0.3],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: 'easeInOut',
      },
    },
  };

  const rotateVariants = animationsDisabled ? {} : {
    animate: {
      rotate: 360,
      transition: {
        duration: 60,
        repeat: Infinity,
        ease: 'linear',
      },
    },
  };

  if (variant === 'hero') {
    return (
      <div className={`geometric-bg geometric-bg--hero ${className}`}>
        <svg
          className="geometric-svg"
          viewBox="0 0 1920 1080"
          preserveAspectRatio="xMidYMid slice"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Gradients */}
            <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.8" />
              <stop offset="50%" stopColor="#C5A028" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#B8962A" stopOpacity="0.4" />
            </linearGradient>
            <linearGradient id="redGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#eb0028" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#8B0016" stopOpacity="0.3" />
            </linearGradient>
            <linearGradient id="darkRedGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#8B0016" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#4A000B" stopOpacity="0.2" />
            </linearGradient>
            
            {/* Glow filters */}
            <filter id="goldGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="3" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="redGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="4" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Large rotating hexagon - background */}
          <motion.g
            variants={rotateVariants}
            animate="animate"
            style={{ transformOrigin: '1400px 540px' }}
          >
            <polygon
              points="1400,340 1538,420 1538,580 1400,660 1262,580 1262,420"
              fill="none"
              stroke="url(#goldGradient)"
              strokeWidth="1"
              opacity="0.2"
            />
            <polygon
              points="1400,380 1504,440 1504,560 1400,620 1296,560 1296,440"
              fill="none"
              stroke="url(#goldGradient)"
              strokeWidth="1"
              opacity="0.15"
            />
          </motion.g>

          {/* Animated diagonal lines - top right */}
          <motion.g variants={floatVariants} animate="animate">
            <motion.line
              x1="1100" y1="0" x2="1920" y2="400"
              stroke="url(#goldGradient)"
              strokeWidth="1"
              variants={lineVariants}
              initial="initial"
              animate="animate"
              filter="url(#goldGlow)"
            />
            <motion.line
              x1="1200" y1="0" x2="1920" y2="350"
              stroke="url(#redGradient)"
              strokeWidth="1"
              variants={lineVariants}
              initial="initial"
              animate="animate"
              style={{ animationDelay: '0.3s' }}
            />
            <motion.line
              x1="1300" y1="0" x2="1920" y2="300"
              stroke="url(#darkRedGradient)"
              strokeWidth="1"
              variants={lineVariants}
              initial="initial"
              animate="animate"
              style={{ animationDelay: '0.6s' }}
            />
          </motion.g>

          {/* Sharp triangles - left side */}
          <motion.g variants={pulseVariants} animate="animate">
            <polygon
              points="0,600 150,500 100,700"
              fill="url(#redGradient)"
              opacity="0.3"
            />
            <polygon
              points="50,800 200,700 180,900"
              fill="url(#darkRedGradient)"
              opacity="0.2"
            />
          </motion.g>

          {/* Geometric grid pattern - subtle */}
          <g opacity="0.05">
            {[...Array(10)].map((_, i) => (
              <line
                key={`v-${i}`}
                x1={192 * i}
                y1="0"
                x2={192 * i}
                y2="1080"
                stroke="#D4AF37"
                strokeWidth="1"
              />
            ))}
            {[...Array(6)].map((_, i) => (
              <line
                key={`h-${i}`}
                x1="0"
                y1={180 * i}
                x2="1920"
                y2={180 * i}
                stroke="#D4AF37"
                strokeWidth="1"
              />
            ))}
          </g>

          {/* Accent diamonds */}
          <motion.g
            variants={floatVariants}
            animate="animate"
            style={{ animationDelay: '1s' }}
          >
            <polygon
              points="1700,150 1730,180 1700,210 1670,180"
              fill="#D4AF37"
              opacity="0.4"
              filter="url(#goldGlow)"
            />
            <polygon
              points="1600,250 1620,270 1600,290 1580,270"
              fill="#eb0028"
              opacity="0.3"
              filter="url(#redGlow)"
            />
          </motion.g>

          {/* Bottom sharp lines */}
          <motion.g>
            <motion.line
              x1="0" y1="1000" x2="600" y2="1080"
              stroke="url(#goldGradient)"
              strokeWidth="2"
              variants={lineVariants}
              initial="initial"
              animate="animate"
            />
            <motion.line
              x1="0" y1="1020" x2="500" y2="1080"
              stroke="url(#redGradient)"
              strokeWidth="1"
              variants={lineVariants}
              initial="initial"
              animate="animate"
            />
          </motion.g>

          {/* Corner accents */}
          <motion.path
            d="M0,0 L100,0 L0,100 Z"
            fill="url(#darkRedGradient)"
            opacity="0.4"
            variants={pulseVariants}
            animate="animate"
          />
          <motion.path
            d="M1920,1080 L1820,1080 L1920,980 Z"
            fill="url(#goldGradient)"
            opacity="0.3"
            variants={pulseVariants}
            animate="animate"
          />
        </svg>

        {/* Floating particles */}
        <div className="geometric-particles">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className={`particle particle--${i % 2 === 0 ? 'gold' : 'red'}`}
              style={{
                left: `${15 + i * 15}%`,
                top: `${20 + (i % 3) * 25}%`,
              }}
              animate={{
                y: [0, -20, 0],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 3 + i * 0.5,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: i * 0.3,
              }}
            />
          ))}
        </div>
      </div>
    );
  }

  // Section divider variant
  if (variant === 'divider') {
    return (
      <div className={`geometric-divider ${className}`}>
        <svg
          viewBox="0 0 1920 100"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="dividerGold" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#D4AF37" stopOpacity="0" />
              <stop offset="50%" stopColor="#D4AF37" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
            </linearGradient>
          </defs>
          <motion.path
            d="M0,50 L960,30 L1920,50"
            fill="none"
            stroke="url(#dividerGold)"
            strokeWidth="2"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
          />
          <motion.circle
            cx="960"
            cy="30"
            r="4"
            fill="#D4AF37"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 1 }}
          />
        </svg>
      </div>
    );
  }

  // Accent pattern for sections
  if (variant === 'accent') {
    return (
      <div className={`geometric-accent ${className}`}>
        <svg
          viewBox="0 0 200 200"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="accentGold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#B8962A" stopOpacity="0.1" />
            </linearGradient>
          </defs>
          <motion.polygon
            points="100,10 190,60 190,140 100,190 10,140 10,60"
            fill="none"
            stroke="url(#accentGold)"
            strokeWidth="1"
            initial={{ rotate: 0 }}
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          />
          <motion.polygon
            points="100,40 160,70 160,130 100,160 40,130 40,70"
            fill="none"
            stroke="#eb0028"
            strokeWidth="1"
            opacity="0.2"
            initial={{ rotate: 0 }}
            animate={{ rotate: -360 }}
            transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          />
        </svg>
      </div>
    );
  }

  return null;
};

export default GeometricBackground;
