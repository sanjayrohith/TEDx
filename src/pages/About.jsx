import Breadcrumb from '../components/Breadcrumb';
import AnimatedSection from '../components/AnimatedSection';
import { siteConfig, aboutContent } from '../data/siteConfig';

const About = () => {
  const whatWeOffer = [
    {
      icon: 'zmdi-globe',
      title: 'Global Community',
      description: 'Connect with like-minded individuals from around the world who are passionate about ideas worth spreading.'
    },
    {
      icon: 'zmdi-mic',
      title: 'Inspiring Talks',
      description: 'Experience thought-provoking talks from speakers who are experts in their fields and passionate about sharing ideas.'
    },
    {
      icon: 'zmdi-accounts',
      title: 'Networking',
      description: 'Build meaningful connections with innovators, thought leaders, and change-makers in various industries.'
    },
    {
      icon: 'zmdi-bookmark',
      title: 'Learning',
      description: 'Gain new perspectives and insights that can inspire personal growth and professional development.'
    }
  ];

  return (
    <>
      <Breadcrumb title="About" backgroundImage="/img/bg-img/bg.jpg" />

      {/* What We Offer Area */}
      <section className="what-we-offer-area section-padding-100-70">
        <div className="container">
          <div className="row">
            {/* Section Heading */}
            <div className="col-12">
              <AnimatedSection>
                <div className="section-heading-2 text-center">
                  <p>What We Offer</p>
                  <h4>Why Attend TEDx?</h4>
                </div>
              </AnimatedSection>
            </div>
          </div>

          <div className="row">
            {whatWeOffer.map((item, index) => (
              <div className="col-12 col-sm-6 col-lg-3" key={index}>
                <AnimatedSection delay={index * 0.1}>
                  <div className="single-we-offer-content text-center mb-100">
                    <i className={`zmdi ${item.icon}`}></i>
                    <h5>{item.title}</h5>
                    <p>{item.description}</p>
                  </div>
                </AnimatedSection>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Us Area */}
      <section className="about-us-countdown-area section-padding-100-0" id="about">
        <div className="container">
          <div className="row align-items-center">
            {/* About TED */}
            <div className="col-12 col-md-6">
              <AnimatedSection>
                <div className="about-content-text mb-80">
                  <h6>About TED</h6>
                  <h3>What is TED?</h3>
                  <p>
                    TED is a nonprofit organization devoted to Ideas Worth Spreading. 
                    Started as a four-day conference in California 30 years ago, TED has 
                    grown to support its mission with multiple initiatives. The two annual 
                    TED Conferences invite the world's leading thinkers and doers to speak 
                    for 18 minutes or less.
                  </p>
                  <p>
                    TED's open and free initiatives for spreading ideas include TED.com, 
                    where new TED Talk videos are posted daily; TEDx, which licenses 
                    thousands of individuals and groups to host local, self-organized 
                    TED-style events around the world.
                  </p>
                </div>
              </AnimatedSection>
            </div>

            {/* TED Image */}
            <div className="col-12 col-md-6">
              <AnimatedSection delay={0.2}>
                <div className="about-thumb mb-80">
                  <img src="/img/core-img/TED.png" alt="TED" loading="lazy" />
                </div>
              </AnimatedSection>
            </div>
          </div>

          <div className="row align-items-center">
            {/* TEDx Image */}
            <div className="col-12 col-md-6">
              <AnimatedSection>
                <div className="about-thumb mb-80">
                  <img src="/img/core-img/tedx.jpg" alt="TEDx" loading="lazy" />
                </div>
              </AnimatedSection>
            </div>

            {/* About TEDx */}
            <div className="col-12 col-md-6">
              <AnimatedSection delay={0.2}>
                <div className="about-content-text mb-80">
                  <h6>About TEDx</h6>
                  <h3>What is TEDx?</h3>
                  <p>
                    In the spirit of ideas worth spreading, TEDx is a program of local, 
                    self-organized events that bring people together to share a TED-like 
                    experience. At a TEDx event, TED Talks video and live speakers combine 
                    to spark deep discussion and connection.
                  </p>
                  <p>
                    These local, self-organized events are branded TEDx, where x = independently 
                    organized TED event. The TED Conference provides general guidance for the 
                    TEDx program, but individual TEDx events are self-organized subject to 
                    certain rules and regulations.
                  </p>
                </div>
              </AnimatedSection>
            </div>
          </div>

          <div className="row align-items-center">
            {/* About TEDxCIT */}
            <div className="col-12 col-md-6">
              <AnimatedSection>
                <div className="about-content-text mb-80">
                  <h6>{aboutContent.title}</h6>
                  <h3>{aboutContent.subtitle}</h3>
                  {aboutContent.paragraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              </AnimatedSection>
            </div>

            {/* Theme Poster */}
            <div className="col-12 col-md-6">
              <AnimatedSection delay={0.2}>
                <div className="about-thumb mb-80">
                  <img src="/img/core-img/theme-poster.png" alt="Theme Poster" loading="lazy" />
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
