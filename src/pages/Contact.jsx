import Breadcrumb from '../components/Breadcrumb';
import ContactForm from '../components/ContactForm';
import AnimatedSection from '../components/AnimatedSection';
import { siteConfig } from '../data/siteConfig';

const Contact = () => {
  const contactInfo = [
    {
      icon: 'icon.png',
      title: 'Address',
      content: siteConfig.contact.institution,
      subcontent: siteConfig.contact.address
    },
    {
      icon: 'icon-2.png',
      title: 'Phone',
      content: siteConfig.contact.phone,
      link: `tel:${siteConfig.contact.phone}`
    },
    {
      icon: 'icon-3.png',
      title: 'Email',
      content: siteConfig.contact.email,
      link: `mailto:${siteConfig.contact.email}`
    }
  ];

  return (
    <>
      <Breadcrumb title="Contact" backgroundImage="/img/bg-img/contact.avif" />

      {/* Contact Us Area */}
      <section className="contact--us-area section-padding-100-0">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <AnimatedSection>
                <div className="section-heading-2 text-center">
                  <p>Get In Touch</p>
                  <h4>Contact Us</h4>
                </div>
              </AnimatedSection>
            </div>
          </div>

          <div className="row justify-content-between">
            {/* Contact Information */}
            <div className="col-12 col-sm-3">
              <div className="contact-information mb-100">
                <AnimatedSection>
                  <div className="single-contact-info">
                    <p>Address:</p>
                    <h6>{siteConfig.contact.institution}</h6>
                    <h6>{siteConfig.contact.address}</h6>
                  </div>
                </AnimatedSection>

                <AnimatedSection delay={0.1}>
                  <div className="single-contact-info">
                    <p>Email:</p>
                    <h6>
                      <a href={`mailto:${siteConfig.contact.email}`}>
                        {siteConfig.contact.email}
                      </a>
                    </h6>
                  </div>
                </AnimatedSection>

                <AnimatedSection delay={0.2}>
                  <div className="single-contact-info">
                    <p>Phone:</p>
                    <h6>
                      <a href={`tel:${siteConfig.contact.phone}`}>
                        {siteConfig.contact.phone}
                      </a>
                    </h6>
                  </div>
                </AnimatedSection>

                <AnimatedSection delay={0.3}>
                  <div className="single-contact-info">
                    <p>Follow Us:</p>
                    <div className="social-info">
                      <a 
                        href={siteConfig.social.instagram} 
                        target="_blank" 
                        rel="noopener noreferrer"
                      >
                        <i className="zmdi zmdi-instagram"></i>
                      </a>
                      <a 
                        href={siteConfig.social.linkedin} 
                        target="_blank" 
                        rel="noopener noreferrer"
                      >
                        <i className="zmdi zmdi-linkedin"></i>
                      </a>
                    </div>
                  </div>
                </AnimatedSection>
              </div>
            </div>

            {/* Contact Form */}
            <div className="col-12 col-sm-8">
              <ContactForm subject="Form Submitted From Contact Page" />
            </div>
          </div>
        </div>
      </section>

      {/* Map Area */}
      <div className="map-area">
        <iframe
          src={siteConfig.googleMapsEmbed}
          width="100%"
          height="450"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Location Map"
        ></iframe>
      </div>

      {/* Contact Info Cards */}
      <div className="container">
        <div className="row contact-info-area">
          {contactInfo.map((info, index) => (
            <div className="col-12 col-md-4" key={index}>
              <AnimatedSection delay={index * 0.1}>
                <div className="single-contact-info-box text-center mb-100">
                  <div className="contact-icon">
                    <img src={`/img/core-img/${info.icon}`} alt={info.title} />
                  </div>
                  <h5>{info.title}</h5>
                  {info.link ? (
                    <a href={info.link}>{info.content}</a>
                  ) : (
                    <>
                      <p>{info.content}</p>
                      {info.subcontent && <p>{info.subcontent}</p>}
                    </>
                  )}
                </div>
              </AnimatedSection>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Contact;
