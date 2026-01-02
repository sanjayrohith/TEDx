import AnimatedSection from './AnimatedSection';

const SponsorCard = ({ sponsor, delay = 0 }) => {
  return (
    <div className="col-12 col-sm-6 col-lg-3">
      <AnimatedSection delay={delay}>
        <div className="single-sponsor-area">
          <a 
            href={sponsor.url} 
            target="_blank" 
            rel="noopener noreferrer"
            className="sponsor-thumb"
          >
            <img 
              src={`/img/sponsors/${sponsor.logo}`} 
              alt={sponsor.name} 
              loading="lazy" 
            />
          </a>
          <div className="sponsor-info">
            <h5>{sponsor.name}</h5>
            {sponsor.tier && <span className="sponsor-tier">{sponsor.tier}</span>}
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
};

export default SponsorCard;
