import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MOCK_WISHLIST } from '../../constants/mockData';
import Button from '../../components/ui/Button';

const WishlistPage = () => {
  const navigate = useNavigate();
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    setWishlist(MOCK_WISHLIST);
  }, []);

  const handleRemove = (id) => {
    setWishlist(prev => prev.filter(item => item.id !== id));
  };

  const styles = {
    container: {
      maxWidth: '1000px',
      margin: '0 auto'
    },
    title: {
      fontSize: '24px',
      fontWeight: 'bold',
      marginBottom: '30px'
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: '20px'
    },
    card: {
      backgroundColor: '#fff',
      borderRadius: '8px',
      overflow: 'hidden',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
      position: 'relative'
    },
    imageContainer: {
      position: 'relative',
      paddingTop: '100%',
      overflow: 'hidden'
    },
    image: {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      backgroundColor: '#f0f0f0'
    },
    removeButton: {
      position: 'absolute',
      top: '10px',
      right: '10px',
      width: '32px',
      height: '32px',
      borderRadius: '50%',
      backgroundColor: '#fff',
      border: 'none',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '18px',
      color: '#F44336',
      zIndex: 1
    },
    content: {
      padding: '15px'
    },
    shopName: {
      fontSize: '12px',
      color: '#666',
      marginBottom: '5px'
    },
    productName: {
      fontSize: '16px',
      fontWeight: '500',
      marginBottom: '10px',
      color: '#333'
    },
    price: {
      fontSize: '16px',
      fontWeight: 'bold',
      color: '#4DB8FF',
      marginBottom: '10px'
    },
    rating: {
      display: 'flex',
      alignItems: 'center',
      gap: '5px',
      fontSize: '14px',
      color: '#666',
      marginBottom: '15px'
    },
    stars: {
      color: '#FFC107'
    },
    actions: {
      display: 'flex',
      gap: '10px'
    }
  };

  if (wishlist.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '50px', maxWidth: '600px', margin: '0 auto' }}>
        <h1 style={styles.title}>Danh sách yêu thích</h1>
        <p style={{ color: '#666', marginBottom: '30px' }}>
          Bạn chưa có sản phẩm yêu thích nào
        </p>
        <Button
          variant="primary"
          onClick={() => navigate('/search')}
        >
          Khám phá sản phẩm
        </Button>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>
        Danh sách yêu thích ({wishlist.length})
      </h1>

      <div style={styles.grid}>
        {wishlist.map(item => (
          <div key={item.id} style={styles.card}>
            <button
              style={styles.removeButton}
              onClick={() => handleRemove(item.id)}
            >
              ×
            </button>

            <Link
              to={`/product/${item.productId}`}
              style={{ textDecoration: 'none' }}
            >
              <div style={styles.imageContainer}>
                <div style={styles.image}></div>
              </div>

              <div style={styles.content}>
                <div style={styles.shopName}>
                  {item.shopName}
                </div>

                <h3 style={styles.productName}>
                  {item.name}
                </h3>

                <div style={styles.price}>
                  {item.price.toLocaleString()}đ
                </div>

                <div style={styles.rating}>
                  <span style={styles.stars}>
                    {'★'.repeat(Math.floor(item.rating))}
                  </span>
                  <span>
                    ({item.totalReviews})
                  </span>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WishlistPage;