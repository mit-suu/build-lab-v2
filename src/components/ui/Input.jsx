import React from 'react';

const Input = ({
  label,
  error,
  fullWidth = true,
  className,
  ...props
}) => {
  const styles = {
    container: {
      marginBottom: '15px',
      width: fullWidth ? '100%' : 'auto'
    },
    label: {
      display: 'block',
      marginBottom: '5px',
      fontSize: '14px',
      fontWeight: '500',
      color: '#333'
    },
    input: {
      width: '100%',
      padding: '10px 12px',
      border: `1px solid ${error ? '#F44336' : '#e0e0e0'}`,
      borderRadius: '4px',
      fontSize: '14px',
      transition: 'border-color 0.2s',
      outline: 'none'
    },
    error: {
      color: '#F44336',
      fontSize: '12px',
      marginTop: '5px'
    }
  };

  return (
    <div style={styles.container}>
      {label && <label style={styles.label}>{label}</label>}
      <input
        style={styles.input}
        {...props}
      />
      {error && <div style={styles.error}>{error}</div>}
    </div>
  );
};

export default Input;