import AnimatedSection from './AnimatedSection';

const SpeakerCard = ({ speaker, delay = 0 }) => {
  return (
    <div className="col-12 col-md-6 col-lg-4">
      <AnimatedSection delay={delay}>
        <div className="single-speaker-area bg-gradient-overlay-2">
          <div className="speaker-single-thumb">
            <img 
              src={`/img/speakers/${speaker.image}`} 
              alt={speaker.name || 'Speaker'} 
              loading="lazy" 
            />
          </div>
          {(speaker.name || speaker.title) && (
            <div className="speaker-info">
              {speaker.name && <h5>{speaker.name}</h5>}
              {speaker.title && <p>{speaker.title}</p>}
            </div>
          )}
        </div>
      </AnimatedSection>
    </div>
  );
};

export default SpeakerCard;
