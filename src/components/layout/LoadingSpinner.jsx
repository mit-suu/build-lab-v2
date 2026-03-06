import React from 'react';

const LoadingSpinner = ({ fullScreen = false }) => {
  const styles = {
    container: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: fullScreen ? '100vh' : '200px',
      width: '100%'
    },
    spinner: {
      width: '50px',
      height: '50px',
      border: '3px solid #f0f0f0',
      borderTop: '3px solid #4DB8FF',
      borderRadius: '50%',
      animation: 'spin 1s linear infinite'
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.spinner}></div>
      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}
      </style>
    </div>
  );
};

export default LoadingSpinner;