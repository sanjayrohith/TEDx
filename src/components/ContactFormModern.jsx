import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Floating particles component for background decoration
const FloatingParticles = () => {
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 4 + 2,
    duration: Math.random() * 20 + 15,
    delay: Math.random() * 5
  }));

  return (
    <div className="form-particles">
      {particles.map(particle => (
        <motion.div
          key={particle.id}
          className="form-particle"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: particle.size,
            height: particle.size,
          }}
          animate={{
            y: [-20, 20, -20],
            opacity: [0.2, 0.6, 0.2],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      ))}
    </div>
  );
};

// Premium Input Component with enhanced visuals
const PremiumInput = ({ name, label, type = 'text', icon, pattern, required = true, value, onChange, isFocused, onFocus, onBlur }) => {
  const hasValue = value?.length > 0;

  return (
    <motion.div 
      className={`premium-input-wrapper ${isFocused ? 'focused' : ''} ${hasValue ? 'has-value' : ''}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="input-border-glow" />
      <div className="input-inner">
        <div className="input-icon-wrapper">
          <div className="icon-bg" />
          {icon}
        </div>
        <div className="input-field-wrapper">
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
            placeholder=" "
          />
          <label className="premium-label">{label}</label>
          <div className="input-highlight" />
        </div>
      </div>
      <div className="input-shine" />
    </motion.div>
  );
};

// Premium Textarea Component
const PremiumTextarea = ({ name, label, icon, required = true, value, onChange, isFocused, onFocus, onBlur }) => {
  const hasValue = value?.length > 0;

  return (
    <motion.div 
      className={`premium-input-wrapper premium-textarea ${isFocused ? 'focused' : ''} ${hasValue ? 'has-value' : ''}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.1 }}
    >
      <div className="input-border-glow" />
      <div className="input-inner">
        <div className="input-icon-wrapper textarea-icon">
          <div className="icon-bg" />
          {icon}
        </div>
        <div className="input-field-wrapper">
          <textarea
            name={name}
            value={value}
            onChange={onChange}
            onFocus={onFocus}
            onBlur={onBlur}
            required={required}
            rows={5}
            placeholder=" "
          />
          <label className="premium-label">{label}</label>
          <div className="input-highlight" />
        </div>
      </div>
      <div className="input-shine" />
    </motion.div>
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
    <motion.div 
      className="premium-contact-form"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* Background Effects */}
      <div className="form-bg-effects">
        <div className="gradient-orb gradient-orb-1" />
        <div className="gradient-orb gradient-orb-2" />
        <div className="gradient-orb gradient-orb-3" />
        <FloatingParticles />
      </div>

      {/* Animated border */}
      <div className="form-border-animation">
        <div className="border-line border-top" />
        <div className="border-line border-right" />
        <div className="border-line border-bottom" />
        <div className="border-line border-left" />
      </div>

      {/* Corner accents */}
      <div className="corner-accent corner-tl" />
      <div className="corner-accent corner-tr" />
      <div className="corner-accent corner-bl" />
      <div className="corner-accent corner-br" />

      {/* Form Header */}
      <div className="premium-form-header">
        <motion.span 
          className="form-badge"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.4 }}
        >
          <span className="badge-dot" />
          Drop us a line
        </motion.span>
        <motion.h3 
          className="form-main-title"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          Send a <span className="title-highlight">Message</span>
        </motion.h3>
        <motion.p 
          className="form-subtitle"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          We'd love to hear from you
        </motion.p>
      </div>

      <form onSubmit={handleSubmit} className="premium-form-inner">
        {/* Status Message */}
        <AnimatePresence>
          {status.message && (
            <motion.div 
              className={`premium-status ${status.type}`}
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
            >
              <div className="status-icon-wrapper">
                {status.type === 'success' ? (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                    <polyline points="22 4 12 14.01 9 11.01"/>
                  </svg>
                ) : (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10"/>
                    <line x1="15" y1="9" x2="9" y2="15"/>
                    <line x1="9" y1="9" x2="15" y2="15"/>
                  </svg>
                )}
              </div>
              <span>{status.message}</span>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="form-grid">
          <PremiumInput 
            name="fname" 
            label="First Name"
            value={formData.fname}
            onChange={handleChange}
            isFocused={focusedField === 'fname'}
            onFocus={() => setFocusedField('fname')}
            onBlur={() => setFocusedField(null)}
            icon={
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
              </svg>
            }
          />
          <PremiumInput 
            name="lname" 
            label="Last Name"
            value={formData.lname}
            onChange={handleChange}
            isFocused={focusedField === 'lname'}
            onFocus={() => setFocusedField('lname')}
            onBlur={() => setFocusedField(null)}
            icon={
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
              </svg>
            }
          />
        </div>

        <div className="form-grid">
          <PremiumInput 
            name="email" 
            label="Email Address" 
            type="email"
            value={formData.email}
            onChange={handleChange}
            isFocused={focusedField === 'email'}
            onFocus={() => setFocusedField('email')}
            onBlur={() => setFocusedField(null)}
            icon={
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="4" width="20" height="16" rx="2"/>
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
              </svg>
            }
          />
          <PremiumInput 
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
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
            }
          />
        </div>

        <PremiumTextarea 
          name="message" 
          label="Your Message"
          value={formData.message}
          onChange={handleChange}
          isFocused={focusedField === 'message'}
          onFocus={() => setFocusedField('message')}
          onBlur={() => setFocusedField(null)}
          icon={
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
            </svg>
          }
        />

        <motion.button 
          type="submit" 
          className="premium-submit-btn"
          disabled={isSubmitting}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <span className="btn-bg-gradient" />
          <span className="btn-shine" />
          <span className="btn-content">
            {isSubmitting ? (
              <>
                <span className="loading-spinner" />
                <span>Sending...</span>
              </>
            ) : (
              <>
                <span>Send Message</span>
                <svg className="btn-arrow" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 2L11 13"/>
                  <path d="M22 2L15 22L11 13L2 9L22 2Z"/>
                </svg>
              </>
            )}
          </span>
        </motion.button>
      </form>
    </motion.div>
  );
};

export default ContactFormModern;
