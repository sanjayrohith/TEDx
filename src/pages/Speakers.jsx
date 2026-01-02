import Breadcrumb from '../components/Breadcrumb';
import SpeakerCard from '../components/SpeakerCard';
import SectionHeading from '../components/SectionHeading';
import { speakers, studentSpeakers } from '../data/speakers';

const Speakers = () => {
  return (
    <>
      <Breadcrumb title="Speakers" backgroundImage="/img/bg-img/bg.jpg" />

      {/* Main Speakers Area */}
      <section
        className="our-speaker-area bg-img bg-gradient-overlay section-padding-100-60"
        style={{ backgroundImage: 'url(/img/bg-img/bg.jpg)' }}
      >
        <div className="container">
          {/* Main Speakers */}
          <div className="row">
            <SectionHeading subtitle="Speaker Panel" title="Our Speakers" />
          </div>

          <div className="row align-items-center">
            {speakers.map((speaker, index) => (
              <SpeakerCard 
                key={speaker.id} 
                speaker={speaker} 
                delay={index * 0.05}
              />
            ))}
          </div>

          {/* Student Speakers */}
          {studentSpeakers.length > 0 && (
            <>
              <div className="row mt-100">
                <SectionHeading subtitle="Student Panel" title="Student Speakers" />
              </div>

              <div className="row align-items-center">
                {studentSpeakers.map((speaker, index) => (
                  <SpeakerCard 
                    key={speaker.id} 
                    speaker={speaker} 
                    delay={index * 0.05}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
};

export default Speakers;
