import { useState } from 'react';
import AnimatedSection from './AnimatedSection';
import { siteConfig } from '../data/siteConfig';

const ContactForm = ({ subject = "Form Submitted" }) => {
  const [formData, setFormData] = useState({
    fname: '',
    lname: '',
    email: '',
    number: '',
    message: ''
  });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: '', message: '' });

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          access_key: siteConfig.formAccessKey,
          ...formData,
          _subject: subject,
          _template: 'table'
        })
      });

      const data = await response.json();

      if (data.success) {
        setStatus({ type: 'success', message: 'Message sent successfully!' });
        setFormData({ fname: '', lname: '', email: '', number: '', message: '' });
      } else {
        setStatus({ type: 'error', message: 'Failed to send message. Please try again.' });
      }
    } catch (error) {
      setStatus({ type: 'error', message: 'An error occurred. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatedSection>
      <div className="contact_from_area mb-100 clearfix">
        <div className="contact_form">
          <form onSubmit={handleSubmit} id="main_contact_form">
            <div className="contact_input_area">
              {status.message && (
                <div 
                  id="success_fail_info" 
                  className={`alert ${status.type === 'success' ? 'alert-success' : 'alert-danger'}`}
                >
                  {status.message}
                </div>
              )}
              
              <div className="row">
                <div className="col-12 col-lg-6">
                  <div className="form-group">
                    <input
                      type="text"
                      className="form-control mb-30"
                      name="fname"
                      placeholder="First Name"
                      value={formData.fname}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
                
                <div className="col-12 col-lg-6">
                  <div className="form-group">
                    <input
                      type="text"
                      className="form-control mb-30"
                      name="lname"
                      placeholder="Last Name"
                      value={formData.lname}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
                
                <div className="col-12 col-lg-6">
                  <div className="form-group">
                    <input
                      type="email"
                      className="form-control mb-30"
                      name="email"
                      placeholder="Email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
                
                <div className="col-12 col-lg-6">
                  <div className="form-group">
                    <input
                      type="tel"
                      className="form-control mb-30"
                      name="number"
                      placeholder="Number"
                      value={formData.number}
                      onChange={handleChange}
                      pattern="[0-9]{10}"
                      required
                    />
                  </div>
                </div>
                
                <div className="col-12">
                  <div className="form-group">
                    <textarea
                      name="message"
                      className="form-control mb-30"
                      cols="30"
                      rows="6"
                      placeholder="Message *"
                      value={formData.message}
                      onChange={handleChange}
                      required
                    ></textarea>
                  </div>
                </div>

                <div className="col-12">
                  <button 
                    type="submit" 
                    className="btn confer-btn"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                    <i className="zmdi zmdi-long-arrow-right"></i>
                  </button>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </AnimatedSection>
  );
};

export default ContactForm;
