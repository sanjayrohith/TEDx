import { motion } from 'framer-motion';
import AnimatedSection from './AnimatedSection';

const SectionHeading = ({ 
  subtitle, 
  title, 
  variant = 1, // 1 = centered white (gold accent), 2 = centered dark
  className = '',
  accentColor = 'gold' // 'gold' or 'red'
}) => {
  const headingClass = variant === 2 
    ? 'section-heading section-heading--dark' 
    : 'section-heading';
  
  const accentClass = accentColor === 'red' ? 'accent-red' : '';
  
  return (
    <div className="col-12">
      <AnimatedSection delay={0.1}>
        <div className={`${headingClass} text-center ${accentClass} ${className}`}>
          {/* Animated accent line */}
          <motion.div 
            className="section-heading-accent"
            initial={{ width: 0 }}
            whileInView={{ width: 60 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          />
          <motion.h6
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            {subtitle}
          </motion.h6>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            {title}
          </motion.h2>
        </div>
      </AnimatedSection>
    </div>
  );
};

export default SectionHeading;
