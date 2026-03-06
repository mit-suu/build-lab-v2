import React from 'react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
  const styles = {
    card: {
      backgroundColor: '#fff',
      borderRadius: '8px',
      overflow: 'hidden',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
      transition: 'transform 0.2s, boxShadow 0.2s',
      cursor: 'pointer',
      position: 'relative'
    },
    imageContainer: {
      position: 'relative',
      paddingTop: '133%', // 4:3 ratio
      overflow: 'hidden'
    },
    image: {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    },
    badge: {
      position: 'absolute',
      top: '10px',
      left: '10px',
      backgroundColor: '#4DB8FF',
      color: '#fff',
      padding: '4px 8px',
      borderRadius: '4px',
      fontSize: '12px',
      fontWeight: 'bold',
      zIndex: 1
    },
    wishlistButton: {
      position: 'absolute',
      top: '10px',
      right: '10px',
      background: '#fff',
      border: 'none',
      borderRadius: '50%',
      width: '32px',
      height: '32px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      zIndex: 1
    },
    content: {
      padding: '12px'
    },
    shopName: {
      fontSize: '12px',
      color: '#666',
      marginBottom: '4px'
    },
    productName: {
      fontSize: '14px',
      fontWeight: '500',
      color: '#333',
      marginBottom: '8px',
      lineHeight: '1.4',
      height: '40px',
      overflow: 'hidden',
      display: '-webkit-box',
      WebkitLineClamp: 2,
      WebkitBoxOrient: 'vertical'
    },
    price: {
      fontSize: '16px',
      fontWeight: 'bold',
      color: '#4DB8FF',
      marginBottom: '4px'
    },
    originalPrice: {
      fontSize: '12px',
      color: '#999',
      textDecoration: 'line-through',
      marginLeft: '8px'
    },
    rating: {
      display: 'flex',
      alignItems: 'center',
      gap: '4px',
      fontSize: '12px',
      color: '#666'
    },
    stars: {
      color: '#FFC107',
      letterSpacing: '2px'
    }
  };

  return (
    <Link to={`/product/${product.id}`} style={{ textDecoration: 'none' }}>
      <div style={styles.card}>
        <div style={styles.imageContainer}>
          <img 
            src={product.images?.[0] || '/placeholder.jpg'} 
            alt={product.name}
            style={styles.image}
          />
          {product.isHot && <span style={styles.badge}>HOT</span>}
          <button style={styles.wishlistButton} onClick={(e) => {
            e.preventDefault();
            // Toggle wishlist
          }}>
            ♥
          </button>
        </div>
        <div style={styles.content}>
          <div style={styles.shopName}>{product.shopName}</div>
          <h3 style={styles.productName}>{product.name}</h3>
          <div style={styles.price}>
            {product.price.toLocaleString()}đ
            <span style={styles.originalPrice}>
              {product.originalPrice?.toLocaleString()}đ
            </span>
          </div>
          <div style={styles.rating}>
            <span style={styles.stars}>{'★'.repeat(Math.floor(product.rating || 0))}</span>
            <span>({product.totalReviews || 0})</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;