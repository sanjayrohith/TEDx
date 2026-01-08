import { motion } from 'framer-motion';

const SponsorCard = ({ sponsor, tier = 'gold', tierColor, tierGradient, size = 'medium' }) => {
  return (
    <motion.div 
      className={`sponsor-card sponsor-card--${size} sponsor-card--${tier}`}
      style={{ 
        '--tier-color': tierColor,
        '--tier-gradient': tierGradient 
      }}
      whileHover={{ 
        y: -10,
        transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] }
      }}
    >
      <div className="sponsor-card__glow"></div>
      
      <a 
        href={sponsor.url} 
        target="_blank" 
        rel="noopener noreferrer"
        className="sponsor-card__link"
      >
        <div className="sponsor-card__logo">
          <img 
            src={`/img/sponsors/${sponsor.logo}`} 
            alt={sponsor.name} 
            loading="lazy" 
          />
        </div>
        
        <div className="sponsor-card__info">
          <h4 className="sponsor-card__name">{sponsor.name}</h4>
          <span className="sponsor-card__tier">{tier}</span>
        </div>
        
        <div className="sponsor-card__hover-icon">
          <i className="zmdi zmdi-open-in-new"></i>
        </div>
      </a>
    </motion.div>
  );
};

export default SponsorCard;
