import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Moved OUTSIDE the main component to prevent re-creation on every render
const FloatingInput = ({ name, label, type = 'text', icon, pattern, required = true, value, onChange, isFocused, onFocus, onBlur }) => {
  const hasValue = value?.length > 0;

  return (
    <div 
      className={`floating-input-group ${isFocused ? 'focused' : ''} ${hasValue ? 'has-value' : ''}`}
    >
      <div className="input-icon">
        {icon}
      </div>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        onFocus={onFocus}
        onBlur={onBlur}
        pattern={pattern}
        required={required}
        autoComplete="off"
      />
      <label className="floating-label">{label}</label>
      <div className="input-line">
        <div 
          className="input-line-fill"
          style={{ transform: `scaleX(${isFocused ? 1 : 0})` }}
        />
      </div>
      <div className="input-glow" />
    </div>
  );
};

const FloatingTextarea = ({ name, label, icon, required = true, value, onChange, isFocused, onFocus, onBlur }) => {
  const hasValue = value?.length > 0;

  return (
    <div 
      className={`floating-input-group textarea-group ${isFocused ? 'focused' : ''} ${hasValue ? 'has-value' : ''}`}
    >
      <div className="input-icon textarea-icon">
        {icon}
      </div>
      <textarea
        name={name}
        value={value}
        onChange={onChange}
        onFocus={onFocus}
        onBlur={onBlur}
        required={required}
        rows={5}
      />
      <label className="floating-label">{label}</label>
      <div className="input-line">
        <div 
          className="input-line-fill"
          style={{ transform: `scaleX(${isFocused ? 1 : 0})` }}
        />
      </div>
    </div>
  );
};

const ContactFormModern = ({ subject = "Form Submitted" }) => {
  const [formData, setFormData] = useState({
    fname: '',
    lname: '',
    email: '',
    number: '',
    message: ''
  });
  const [focusedField, setFocusedField] = useState(null);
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
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: '5c58e4ed-6e7a-463d-a1c0-6d655c4e9c13',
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
    <div className="modern-contact-form">
      {/* Decorative Elements */}
      <div className="form-decoration">
        <div className="deco-circle deco-circle-1" />
        <div className="deco-circle deco-circle-2" />
        <div className="deco-line deco-line-1" />
        <div className="deco-line deco-line-2" />
      </div>

      <div className="form-header">
        <span className="form-tagline">Drop us a line</span>
        <h3 className="form-title">Send a Message</h3>
      </div>

      <form onSubmit={handleSubmit} className="contact-form-inner">
        {/* Status Message */}
        <AnimatePresence>
          {status.message && (
            <motion.div 
              className={`status-message ${status.type}`}
              initial={{ opacity: 0, y: -10, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              exit={{ opacity: 0, y: -10, height: 0 }}
            >
              <span className="status-icon">
                {status.type === 'success' ? '✓' : '✕'}
              </span>
              {status.message}
            </motion.div>
          )}
        </AnimatePresence>

        <div className="form-row">
          <FloatingInput 
            name="fname" 
            label="First Name"
            value={formData.fname}
            onChange={handleChange}
            isFocused={focusedField === 'fname'}
            onFocus={() => setFocusedField('fname')}
            onBlur={() => setFocusedField(null)}
            icon={
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
              </svg>
            }
          />
          <FloatingInput 
            name="lname" 
            label="Last Name"
            value={formData.lname}
            onChange={handleChange}
            isFocused={focusedField === 'lname'}
            onFocus={() => setFocusedField('lname')}
            onBlur={() => setFocusedField(null)}
            icon={
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
              </svg>
            }
          />
        </div>

        <div className="form-row">
          <FloatingInput 
            name="email" 
            label="Email Address" 
            type="email"
            value={formData.email}
            onChange={handleChange}
            isFocused={focusedField === 'email'}
            onFocus={() => setFocusedField('email')}
            onBlur={() => setFocusedField(null)}
            icon={
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
            }
          />
          <FloatingInput 
            name="number" 
            label="Phone Number" 
            type="tel"
            pattern="[0-9]{10}"
            value={formData.number}
            onChange={handleChange}
            isFocused={focusedField === 'number'}
            onFocus={() => setFocusedField('number')}
            onBlur={() => setFocusedField(null)}
            icon={
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
            }
          />
        </div>

        <FloatingTextarea 
          name="message" 
          label="Your Message"
          value={formData.message}
          onChange={handleChange}
          isFocused={focusedField === 'message'}
          onFocus={() => setFocusedField('message')}
          onBlur={() => setFocusedField(null)}
          icon={
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
            </svg>
          }
        />

        <button 
          type="submit" 
          className="submit-btn"
          disabled={isSubmitting}
        >
          <span className="btn-bg" />
          <span className="btn-content">
            {isSubmitting ? (
              <>
                <span className="spinner" />
                Sending...
              </>
            ) : (
              <>
                Send Message
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="22" y1="2" x2="11" y2="13"/>
                  <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                </svg>
              </>
            )}
          </span>
        </button>
      </form>
    </div>
  );
};

export default ContactFormModern;
