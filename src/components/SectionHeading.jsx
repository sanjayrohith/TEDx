import AnimatedSection from './AnimatedSection';

const SectionHeading = ({ 
  subtitle, 
  title, 
  variant = 1, // 1 = centered white, 2 = centered dark
  className = ''
}) => {
  const headingClass = variant === 2 ? 'section-heading section-heading-2' : 'section-heading';
  
  return (
    <div className="col-12">
      <AnimatedSection delay={0.1}>
        <div className={`${headingClass} text-center ${className}`}>
          <h6>{subtitle}</h6>
          <h2>{title}</h2>
        </div>
      </AnimatedSection>
    </div>
  );
};

export default SectionHeading;
