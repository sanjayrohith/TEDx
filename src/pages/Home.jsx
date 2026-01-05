import { Link } from 'react-router-dom';
import HeroSlider from '../components/HeroSlider';
import SpeakerCarousel from '../components/SpeakerCarousel';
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

      {/* About Us Area */}
      <section className="about-us-countdown-area section-padding-100-0" id="about">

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

          {/* Stacked Cards Carousel */}
          <AnimatedSection>
            <SpeakerCarousel speakers={featuredSpeakers} />
          </AnimatedSection>

          {/* Explore More Button */}
          <div className="row justify-content-center mt-5">
            <div className="col-auto">
              <AnimatedSection delay={0.3}>
                <Button to="/speakers" variant="gold-outline">
                  View All Speakers
                </Button>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>

      
    </>
  );
};

export default Home;
