import Breadcrumb from '../components/Breadcrumb';
import SponsorCard from '../components/SponsorCard';
import SectionHeading from '../components/SectionHeading';
import AnimatedSection from '../components/AnimatedSection';
import { sponsors } from '../data/sponsors';

const Sponsors = () => {
  return (
    <>
      <Breadcrumb title="Sponsors" backgroundImage="/img/bg-img/bg.jpg" />

      {/* Sponsors Area */}
      <div className="our-blog-area section-padding-100">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <AnimatedSection>
                <div className="section-heading-2 text-center">
                  <p>Our Partners</p>
                  <h4>Event Sponsors</h4>
                </div>
              </AnimatedSection>
            </div>
          </div>

          {sponsors.length > 0 ? (
            <div className="row justify-content-center">
              {sponsors.map((sponsor, index) => (
                <SponsorCard 
                  key={sponsor.id} 
                  sponsor={sponsor} 
                  delay={index * 0.1}
                />
              ))}
            </div>
          ) : (
            <div className="row">
              <div className="col-12 text-center">
                <AnimatedSection>
                  <p className="text-muted">Sponsors will be announced soon!</p>
                </AnimatedSection>
              </div>
            </div>
          )}

          {/* Become a Sponsor Section */}
          <div className="row mt-100">
            <div className="col-12">
              <AnimatedSection>
                <div className="section-heading-2 text-center">
                  <p>Partner With Us</p>
                  <h4>Become a Sponsor</h4>
                </div>
              </AnimatedSection>
            </div>
          </div>

          <div className="row justify-content-center">
            <div className="col-12 col-lg-8">
              <AnimatedSection delay={0.2}>
                <div className="sponsor-cta text-center">
                  <p>
                    Interested in partnering with TEDxChennai Institute of Technology? 
                    Join us in spreading ideas worth sharing and connect with an engaged 
                    audience of innovators, thinkers, and change-makers.
                  </p>
                  <a 
                    href="mailto:tedx@citchennai.net" 
                    className="btn confer-btn mt-4"
                  >
                    Contact Us <i className="zmdi zmdi-long-arrow-right"></i>
                  </a>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sponsors;
