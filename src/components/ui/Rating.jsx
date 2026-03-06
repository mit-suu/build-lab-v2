import React from 'react';

const Rating = ({ value, max = 5, size = 'md', showValue = false }) => {
  const sizes = {
    sm: { fontSize: '12px' },
    md: { fontSize: '16px' },
    lg: { fontSize: '20px' }
  };

  const styles = {
    container: {
      display: 'flex',
      alignItems: 'center',
      gap: '4px'
    },
    stars: {
      color: '#FFC107',
      fontSize: sizes[size].fontSize,
      letterSpacing: '2px'
    },
    value: {
      fontSize: sizes[size].fontSize,
      color: '#666',
      marginLeft: '4px'
    }
  };

  const fullStars = Math.floor(value);
  const halfStar = value - fullStars >= 0.5;
  const emptyStars = max - fullStars - (halfStar ? 1 : 0);

  return (
    <div style={styles.container}>
      <div style={styles.stars}>
        {'★'.repeat(fullStars)}
        {halfStar && '½'}
        {'☆'.repeat(emptyStars)}
      </div>
      {showValue && <span style={styles.value}>{value.toFixed(1)}</span>}
    </div>
  );
};

export default Rating;