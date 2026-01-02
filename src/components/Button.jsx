import { Link } from 'react-router-dom';

const Button = ({ 
  children, 
  to, 
  href, 
  variant = 'primary', // 'primary', 'white'
  className = '',
  external = false,
  ...props 
}) => {
  const buttonClass = variant === 'white' ? 'btn btn-2' : 'btn confer-btn';
  
  const content = (
    <>
      {children}
      <i className="zmdi zmdi-long-arrow-right"></i>
    </>
  );

  if (href) {
    return (
      <a 
        href={href} 
        className={`${buttonClass} ${className}`}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        {...props}
      >
        {content}
      </a>
    );
  }

  if (to) {
    return (
      <Link to={to} className={`${buttonClass} ${className}`} {...props}>
        {content}
      </Link>
    );
  }

  return (
    <button className={`${buttonClass} ${className}`} {...props}>
      {content}
    </button>
  );
};

export default Button;
