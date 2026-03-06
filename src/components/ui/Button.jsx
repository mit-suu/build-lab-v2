import React from 'react';

const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  fullWidth = false,
  disabled = false,
  onClick,
  type = 'button',
  ...props 
}) => {
  const variants = {
    primary: {
      backgroundColor: '#4DB8FF',
      color: '#fff',
      border: 'none',
      '&:hover': {
        backgroundColor: '#E63E3E'
      }
    },
    secondary: {
      backgroundColor: '#fff',
      color: '#4DB8FF',
      border: '1px solid #4DB8FF',
      '&:hover': {
        backgroundColor: '#fff5f5'
      }
    },
    outline: {
      backgroundColor: 'transparent',
      color: '#666',
      border: '1px solid #e0e0e0',
      '&:hover': {
        backgroundColor: '#f5f5f5'
      }
    },
    text: {
      backgroundColor: 'transparent',
      color: '#666',
      border: 'none',
      '&:hover': {
        color: '#4DB8FF'
      }
    }
  };

  const sizes = {
    sm: {
      padding: '6px 12px',
      fontSize: '12px'
    },
    md: {
      padding: '10px 20px',
      fontSize: '14px'
    },
    lg: {
      padding: '14px 28px',
      fontSize: '16px'
    }
  };

  const styles = {
    ...variants[variant],
    ...sizes[size],
    borderRadius: '4px',
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.6 : 1,
    width: fullWidth ? '100%' : 'auto',
    transition: 'all 0.2s',
    fontWeight: '500',
    ...props.style
  };

  return (
    <button
      type={type}
      style={styles}
      disabled={disabled}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;