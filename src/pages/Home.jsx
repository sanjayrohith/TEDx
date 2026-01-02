import { Link } from 'react-router-dom';
import HeroSlider from '../components/HeroSlider';
import CountdownTimer from '../components/CountdownTimer';
import SpeakerCard from '../components/SpeakerCard';
import SectionHeading from '../components/SectionHeading';
import ContactForm from '../components/ContactForm';
import AnimatedSection from '../components/AnimatedSection';
import Button from '../components/Button';
import { siteConfig, aboutContent } from '../data/siteConfig';
import { featuredSpeakers } from '../data/speakers';

const Home = () => {
  return (
    <>
      {/* Hero Slider */}
      <HeroSlider />

      {/* About Us And Countdown Area */}
      <section className="about-us-countdown-area section-padding-100-0" id="about">
        {/* Countdown Timer */}
        <CountdownTimer targetDate={siteConfig.eventDate} />

        <div className="container">
          <div className="row align-items-center">
            {/* About Content */}
            <div className="col-12 col-md-6">
              <div className="about-content-text mb-80">
                <AnimatedSection>
                  <h6>{aboutContent.title}</h6>
                </AnimatedSection>
                <AnimatedSection delay={0.1}>
                  <h3>{aboutContent.subtitle}</h3>
                </AnimatedSection>
                {aboutContent.paragraphs.map((paragraph, index) => (
                  <AnimatedSection key={index} delay={0.2 + index * 0.1}>
                    <p>{paragraph}</p>
                  </AnimatedSection>
                ))}
              </div>
            </div>

            {/* About Thumb */}
            <div className="col-12 col-md-6">
              <AnimatedSection>
                <div className="about-thumb mb-80">
                  <img src="/img/core-img/theme-poster.png" alt="Theme Poster" loading="lazy" />
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>

      {/* Our Speakers Area */}
      <section
        className="our-speaker-area bg-img bg-gradient-overlay section-padding-100-60"
        style={{ backgroundImage: 'url(/img/bg-img/bg.jpg)' }}
      >
        <div className="container">
          <div className="row">
            <SectionHeading subtitle="Speaker Panel" title="Who's speaking" />
          </div>

          <div className="row align-items-center">
            {featuredSpeakers.map((speaker, index) => (
              <SpeakerCard 
                key={speaker.id} 
                speaker={speaker} 
                delay={index * 0.1}
              />
            ))}

            {/* Explore More Button */}
            <div className="col-12 col-md-6 col-lg-4">
              <AnimatedSection>
                <div className="single-speaker-area">
                  <div className="more-speaker-btn text-center mt-20 mb-40">
                    <Button to="/speakers" variant="white">
                      Explore Speakers
                    </Button>
                  </div>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Area */}
      <section className="contact-our-area section-padding-100-0">
        <div className="container">
          <div className="row">
            <SectionHeading 
              subtitle="Have a question?" 
              title="Get in touch!" 
              variant={2}
            />
          </div>

          <div className="row justify-content-between">
            <div className="col-12 col-sm-3">
              <div className="contact-information mb-100">
                <AnimatedSection>
                  <div className="single-contact-info">
                    <p>Address:</p>
                    <h6>{siteConfig.contact.address.split(',')[0]}<br />{siteConfig.contact.address.split(',').slice(1).join(',')}</h6>
                  </div>
                </AnimatedSection>
                
                <AnimatedSection delay={0.1}>
                  <div className="single-contact-info">
                    <p>Email:</p>
                    <h6>{siteConfig.contact.email}</h6>
                  </div>
                </AnimatedSection>
                
                <AnimatedSection delay={0.2}>
                  <div className="single-contact-info">
                    <p>Mobile:</p>
                    <a href={`tel:${siteConfig.contact.phone}`}>
                      <h6>{siteConfig.contact.phone}</h6>
                    </a>
                  </div>
                </AnimatedSection>
              </div>
            </div>

            <div className="col-12 col-sm-8">
              <ContactForm subject="Form Submitted From Home Page" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
