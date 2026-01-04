import { useState, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion';

const SpeakerCarousel = ({ speakers }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [exitDirection, setExitDirection] = useState(0);
  const dragX = useMotionValue(0);

  const handleNext = () => {
    setExitDirection(-1);
    setCurrentIndex((prev) => (prev + 1) % speakers.length);
  };

  const handlePrev = () => {
    setExitDirection(1);
    setCurrentIndex((prev) => (prev - 1 + speakers.length) % speakers.length);
  };

  const handleDragEnd = (event, info) => {
    const threshold = 100;
    if (info.offset.x < -threshold) {
      handleNext();
    } else if (info.offset.x > threshold) {
      handlePrev();
    }
  };

  // Get visible cards (current + next 2 for stacking effect)
  const getVisibleCards = () => {
    const cards = [];
    for (let i = 0; i < Math.min(4, speakers.length); i++) {
      const index = (currentIndex + i) % speakers.length;
      cards.push({ ...speakers[index], stackIndex: i });
    }
    return cards;
  };

  const visibleCards = getVisibleCards();

  return (
    <div className="speaker-carousel-container">
      {/* Navigation Arrows */}
      <button 
        className="carousel-nav-btn carousel-prev"
        onClick={handlePrev}
        aria-label="Previous speaker"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>

      <div className="speaker-carousel-wrapper">
        {/* Stacked Cards */}
        <div className="stacked-cards">
          <AnimatePresence mode="popLayout">
            {visibleCards.reverse().map((speaker, arrayIndex) => {
              const stackPosition = visibleCards.length - 1 - arrayIndex;
              const isActive = stackPosition === 0;
              
              return (
                <SpeakerStackCard
                  key={`${speaker.id}-${currentIndex}`}
                  speaker={speaker}
                  stackPosition={stackPosition}
                  isActive={isActive}
                  onDragEnd={handleDragEnd}
                  dragX={dragX}
                  exitDirection={exitDirection}
                  totalCards={visibleCards.length}
                />
              );
            })}
          </AnimatePresence>
        </div>

        {/* Progress Indicator */}
        <div className="carousel-progress">
          <div className="progress-info">
            <span className="current-num">{String(currentIndex + 1).padStart(2, '0')}</span>
            <span className="progress-divider">/</span>
            <span className="total-num">{String(speakers.length).padStart(2, '0')}</span>
          </div>
          <div className="progress-bar">
            <motion.div 
              className="progress-fill"
              initial={{ width: 0 }}
              animate={{ width: `${((currentIndex + 1) / speakers.length) * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
          <div className="progress-dots">
            {speakers.map((_, index) => (
              <button
                key={index}
                className={`progress-dot ${index === currentIndex ? 'active' : ''}`}
                onClick={() => {
                  setExitDirection(index > currentIndex ? -1 : 1);
                  setCurrentIndex(index);
                }}
                aria-label={`Go to speaker ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Swipe Hint */}
        <motion.div 
          className="swipe-hint"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <motion.span
            animate={{ x: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            ←
          </motion.span>
          <span>Swipe to explore</span>
          <motion.span
            animate={{ x: [0, -10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            →
          </motion.span>
        </motion.div>
      </div>

      <button 
        className="carousel-nav-btn carousel-next"
        onClick={handleNext}
        aria-label="Next speaker"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
    </div>
  );
};

// Individual Speaker Card with Stack Animation
const SpeakerStackCard = ({ 
  speaker, 
  stackPosition, 
  isActive, 
  onDragEnd, 
  dragX,
  exitDirection,
  totalCards 
}) => {
  const rotate = useTransform(dragX, [-200, 200], [-15, 15]);
  
  // Calculate stack transforms
  const scale = 1 - stackPosition * 0.06;
  const yOffset = stackPosition * 20;
  const xOffset = stackPosition * 8;
  const zIndex = totalCards - stackPosition;
  const opacity = 1 - stackPosition * 0.15;

  const cardVariants = {
    initial: (direction) => ({
      x: direction > 0 ? -400 : 400,
      rotate: direction > 0 ? -20 : 20,
      opacity: 0,
      scale: 0.8,
    }),
    animate: {
      x: xOffset,
      y: yOffset,
      rotate: 0,
      opacity: opacity,
      scale: scale,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 30,
      },
    },
    exit: (direction) => ({
      x: direction < 0 ? -400 : 400,
      rotate: direction < 0 ? -20 : 20,
      opacity: 0,
      scale: 0.8,
      transition: {
        duration: 0.3,
      },
    }),
  };

  return (
    <motion.div
      className={`speaker-stack-card ${isActive ? 'active' : ''}`}
      style={{ 
        zIndex,
        ...(isActive && { rotate })
      }}
      custom={exitDirection}
      variants={cardVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      drag={isActive ? "x" : false}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.7}
      onDragEnd={isActive ? onDragEnd : undefined}
      whileTap={isActive ? { scale: 0.98 } : {}}
    >
      {/* Card Glow Effect */}
      <div className="card-glow" />
      
      {/* Corner Accents */}
      <div className="card-corners">
        <span className="corner corner-tl" />
        <span className="corner corner-tr" />
        <span className="corner corner-bl" />
        <span className="corner corner-br" />
      </div>

      {/* Speaker Image */}
      <div className="speaker-image-wrapper">
        <div className="speaker-image-bg" />
        <img 
          src={`/img/speakers/${speaker.image}`} 
          alt={speaker.name || 'Speaker'} 
          className="speaker-image"
          draggable="false"
        />
        {/* Image Overlay Gradient */}
        <div className="speaker-image-overlay" />
      </div>

      {/* Speaker Info */}
      <div className="speaker-card-info">
        <motion.div 
          className="speaker-number"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          {String(speaker.id).padStart(2, '0')}
        </motion.div>
        
        <div className="speaker-details">
          <h3 className="speaker-name">{speaker.name || `Speaker ${speaker.id}`}</h3>
          <p className="speaker-title">{speaker.title || 'TEDx Speaker'}</p>
        </div>

        {/* Decorative Line */}
        <div className="speaker-info-line" />
      </div>

      {/* Bottom Accent */}
      <div className="card-bottom-accent" />
    </motion.div>
  );
};

export default SpeakerCarousel;
