import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../contexts/CartContext';
import { useAuth } from '../../contexts/AuthContext';
import Button from '../../components/ui/Button';
import LoadingSpinner from '../../components/layout/LoadingSpinner';

const CartPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { cart, loading, removeFromCart, updateQuantity } = useCart();

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!user) {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <h2>Vui lòng đăng nhập để xem giỏ hàng</h2>
        <Button 
          variant="primary" 
          onClick={() => navigate('/login')}
          style={{ marginTop: '20px' }}
        >
          Đăng nhập
        </Button>
      </div>
    );
  }

  if (!cart || !cart.items || cart.items.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <h2>Giỏ hàng trống</h2>
        <p style={{ color: '#666', margin: '20px 0' }}>
          Bạn chưa có sản phẩm nào trong giỏ hàng
        </p>
        <Button variant="primary" onClick={() => navigate('/search')}>
          Tiếp tục mua sắm
        </Button>
      </div>
    );
  }

  const handleCheckout = () => {
    navigate('/checkout');
  };

  const styles = {
    container: {
      maxWidth: '1200px',
      margin: '0 auto'
    },
    title: {
      fontSize: '24px',
      fontWeight: 'bold',
      marginBottom: '30px'
    },
    cartContainer: {
      display: 'grid',
      gridTemplateColumns: '1fr 350px',
      gap: '30px'
    },
    cartItems: {
      backgroundColor: '#fff',
      borderRadius: '8px',
      padding: '20px'
    },
    shopSection: {
      marginBottom: '30px',
      borderBottom: '1px solid #f0f0f0',
      paddingBottom: '20px'
    },
    shopHeader: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      marginBottom: '15px'
    },
    shopAvatar: {
      width: '40px',
      height: '40px',
      borderRadius: '50%',
      backgroundColor: '#f0f0f0'
    },
    shopName: {
      fontSize: '16px',
      fontWeight: 'bold',
      color: '#333'
    },
    productItem: {
      display: 'grid',
      gridTemplateColumns: '100px 1fr auto',
      gap: '15px',
      padding: '15px 0',
      borderBottom: '1px solid #f0f0f0'
    },
    productImage: {
      width: '100px',
      height: '100px',
      objectFit: 'cover',
      borderRadius: '4px'
    },
    productInfo: {
      display: 'flex',
      flexDirection: 'column',
      gap: '5px'
    },
    productName: {
      fontSize: '16px',
      fontWeight: '500',
      color: '#333',
      textDecoration: 'none'
    },
    productMeta: {
      fontSize: '14px',
      color: '#666'
    },
    productPrice: {
      fontSize: '16px',
      fontWeight: 'bold',
      color: '#4DB8FF'
    },
    quantityControl: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      marginTop: '10px'
    },
    quantityButton: {
      width: '30px',
      height: '30px',
      border: '1px solid #e0e0e0',
      backgroundColor: '#f5f5f5',
      borderRadius: '4px',
      cursor: 'pointer'
    },
    quantityValue: {
      width: '40px',
      textAlign: 'center'
    },
    removeButton: {
      color: '#999',
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      fontSize: '14px'
    },
    productActions: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-end',
      justifyContent: 'space-between'
    },
    summary: {
      backgroundColor: '#fff',
      borderRadius: '8px',
      padding: '20px',
      height: 'fit-content'
    },
    summaryTitle: {
      fontSize: '18px',
      fontWeight: 'bold',
      marginBottom: '20px'
    },
    summaryRow: {
      display: 'flex',
      justifyContent: 'space-between',
      marginBottom: '15px',
      fontSize: '14px',
      color: '#666'
    },
    summaryTotal: {
      display: 'flex',
      justifyContent: 'space-between',
      marginTop: '20px',
      paddingTop: '20px',
      borderTop: '1px solid #e0e0e0',
      fontSize: '18px',
      fontWeight: 'bold'
    },
    note: {
      fontSize: '12px',
      color: '#999',
      marginTop: '10px'
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Giỏ hàng của bạn</h1>

      <div style={styles.cartContainer}>
        {/* Cart Items */}
        <div style={styles.cartItems}>
          {cart.items.map((shop, shopIndex) => (
            <div key={shopIndex} style={styles.shopSection}>
              <div style={styles.shopHeader}>
                <div style={styles.shopAvatar}></div>
                <span style={styles.shopName}>{shop.shopName}</span>
              </div>

              {shop.products.map((product, productIndex) => (
                <div key={productIndex} style={styles.productItem}>
                  <img 
                    src={product.image || '/placeholder.jpg'} 
                    alt={product.name}
                    style={styles.productImage}
                  />
                  
                  <div style={styles.productInfo}>
                    <Link to={`/product/${product.productId}`} style={styles.productName}>
                      {product.name}
                    </Link>
                    <div style={styles.productMeta}>
                      Size: {product.size}
                    </div>
                    <div style={styles.productMeta}>
                      {new Date(product.startDate).toLocaleDateString('vi-VN')} - {new Date(product.endDate).toLocaleDateString('vi-VN')} ({product.days} ngày)
                    </div>
                    
                    <div style={styles.quantityControl}>
                      <button 
                        style={styles.quantityButton}
                        onClick={() => updateQuantity(shop.shopId, product.productId, product.quantity - 1)}
                        disabled={product.quantity <= 1}
                      >
                        -
                      </button>
                      <span style={styles.quantityValue}>{product.quantity}</span>
                      <button 
                        style={styles.quantityButton}
                        onClick={() => updateQuantity(shop.shopId, product.productId, product.quantity + 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div style={styles.productActions}>
                    <div style={styles.productPrice}>
                      {product.total.toLocaleString()}đ
                    </div>
                    <button 
                      style={styles.removeButton}
                      onClick={() => removeFromCart(shop.shopId, product.productId)}
                    >
                      🗑️ Xóa
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div style={styles.summary}>
          <h3 style={styles.summaryTitle}>Tổng cộng giỏ hàng</h3>
          
          <div style={styles.summaryRow}>
            <span>Tạm tính:</span>
            <span>{cart.totals.subtotal.toLocaleString()}đ</span>
          </div>
          
          <div style={styles.summaryRow}>
            <span>Phí vận chuyển:</span>
            <span>{cart.totals.shippingFee?.toLocaleString() || '0'}đ</span>
          </div>
          
          <div style={styles.summaryRow}>
            <span>Phí vệ sinh:</span>
            <span>{cart.totals.cleaningFee?.toLocaleString() || '0'}đ</span>
          </div>

          <div style={styles.summaryTotal}>
            <span>Tổng thanh toán:</span>
            <span style={{ color: '#4DB8FF' }}>
              {cart.totals.total.toLocaleString()}đ
            </span>
          </div>

          <div style={styles.note}>
            * Tiền cọc {cart.totals.deposit?.toLocaleString()}đ sẽ được thanh toán riêng
          </div>

          <Button 
            variant="primary" 
            size="lg" 
            fullWidth 
            style={{ marginTop: '20px' }}
            onClick={handleCheckout}
          >
            Tiến hành thanh toán
          </Button>

          <Button 
            variant="text" 
            fullWidth 
            style={{ marginTop: '10px' }}
            onClick={() => navigate('/search')}
          >
            Tiếp tục mua sắm
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CartPage;