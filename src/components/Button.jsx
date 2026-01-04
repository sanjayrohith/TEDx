import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Button = ({ 
  children, 
  to, 
  href, 
  variant = 'primary', // 'primary', 'white', 'gold', 'gold-outline', 'red-outline'
  className = '',
  external = false,
  icon = true,
  ...props 
}) => {
  // Map variants to CSS classes
  const variantClasses = {
    primary: 'btn confer-btn',
    white: 'btn btn-2',
    gold: 'btn btn-gold',
    'gold-outline': 'btn btn-gold-outline',
    'red-outline': 'btn btn-red-outline',
  };

  const buttonClass = variantClasses[variant] || variantClasses.primary;

  // Animation variants
  const buttonVariants = {
    hover: {
      scale: 1.02,
      transition: { duration: 0.2 },
    },
    tap: {
      scale: 0.98,
    },
  };

  const arrowVariants = {
    rest: { x: 0 },
    hover: { x: 5, transition: { duration: 0.2 } },
  };

  const content = (
    <>
      <span className="btn-text">{children}</span>
      {icon && (
        <motion.i 
          className="zmdi zmdi-long-arrow-right btn-icon"
          variants={arrowVariants}
        />
      )}
      <span className="btn-shine" />
    </>
  );

  const MotionLink = motion(Link);

  if (href) {
    return (
      <motion.a 
        href={href} 
        className={`${buttonClass} ${className}`}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        variants={buttonVariants}
        initial="rest"
        whileHover="hover"
        whileTap="tap"
        {...props}
      >
        {content}
      </motion.a>
    );
  }

  if (to) {
    return (
      <MotionLink 
        to={to} 
        className={`${buttonClass} ${className}`}
        variants={buttonVariants}
        initial="rest"
        whileHover="hover"
        whileTap="tap"
        {...props}
      >
        {content}
      </MotionLink>
    );
  }

  return (
    <motion.button 
      className={`${buttonClass} ${className}`}
      variants={buttonVariants}
      initial="rest"
      whileHover="hover"
      whileTap="tap"
      {...props}
    >
      {content}
    </motion.button>
  );
};

export default Button;
