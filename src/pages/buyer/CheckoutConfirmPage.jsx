import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../contexts/CartContext';
import Button from '../../components/ui/Button';

const CheckoutConfirmPage = () => {
  const navigate = useNavigate();
  const { cart } = useCart();
  
  // Get shipping info from localStorage
  const shippingInfo = JSON.parse(localStorage.getItem('shippingInfo') || '{}');

  const handleConfirm = () => {
    // Here you would call API to create order
    navigate('/checkout/success');
  };

  const styles = {
    container: {
      maxWidth: '800px',
      margin: '0 auto'
    },
    title: {
      fontSize: '24px',
      fontWeight: 'bold',
      marginBottom: '30px'
    },
    section: {
      backgroundColor: '#fff',
      borderRadius: '8px',
      padding: '20px',
      marginBottom: '20px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    },
    sectionTitle: {
      fontSize: '18px',
      fontWeight: 'bold',
      marginBottom: '15px',
      paddingBottom: '10px',
      borderBottom: '1px solid #f0f0f0'
    },
    infoRow: {
      display: 'flex',
      marginBottom: '10px'
    },
    infoLabel: {
      width: '120px',
      color: '#666'
    },
    infoValue: {
      flex: 1,
      fontWeight: '500'
    },
    productItem: {
      display: 'flex',
      gap: '15px',
      padding: '15px 0',
      borderBottom: '1px solid #f0f0f0'
    },
    productImage: {
      width: '80px',
      height: '80px',
      backgroundColor: '#f0f0f0',
      borderRadius: '4px'
    },
    productInfo: {
      flex: 1
    },
    productName: {
      fontWeight: '500',
      marginBottom: '5px'
    },
    productMeta: {
      fontSize: '14px',
      color: '#666'
    },
    productPrice: {
      fontWeight: 'bold',
      color: '#4DB8FF'
    },
    summaryRow: {
      display: 'flex',
      justifyContent: 'space-between',
      marginBottom: '10px'
    },
    total: {
      display: 'flex',
      justifyContent: 'space-between',
      marginTop: '20px',
      paddingTop: '20px',
      borderTop: '2px solid #f0f0f0',
      fontSize: '18px',
      fontWeight: 'bold'
    },
    buttonGroup: {
      display: 'flex',
      gap: '15px',
      marginTop: '30px'
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Xác nhận đơn hàng</h1>

      {/* Shipping Info */}
      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>Thông tin giao hàng</h3>
        <div style={styles.infoRow}>
          <span style={styles.infoLabel}>Người nhận:</span>
          <span style={styles.infoValue}>{shippingInfo.fullName}</span>
        </div>
        <div style={styles.infoRow}>
          <span style={styles.infoLabel}>SĐT:</span>
          <span style={styles.infoValue}>{shippingInfo.phone}</span>
        </div>
        <div style={styles.infoRow}>
          <span style={styles.infoLabel}>Email:</span>
          <span style={styles.infoValue}>{shippingInfo.email}</span>
        </div>
        <div style={styles.infoRow}>
          <span style={styles.infoLabel}>Địa chỉ:</span>
          <span style={styles.infoValue}>
            {shippingInfo.address}, {shippingInfo.ward}, {shippingInfo.district}, {shippingInfo.city}
          </span>
        </div>
      </div>

      {/* Order Items */}
      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>Sản phẩm đã chọn</h3>
        {cart?.items?.map((shop, idx) => (
          <div key={idx}>
            <div style={{ fontWeight: 'bold', marginBottom: '10px' }}>{shop.shopName}</div>
            {shop.products.map((product, pidx) => (
              <div key={pidx} style={styles.productItem}>
                <div style={styles.productImage}></div>
                <div style={styles.productInfo}>
                  <div style={styles.productName}>{product.name}</div>
                  <div style={styles.productMeta}>Size: {product.size}</div>
                  <div style={styles.productMeta}>
                    {new Date(product.startDate).toLocaleDateString('vi-VN')} - {new Date(product.endDate).toLocaleDateString('vi-VN')}
                  </div>
                  <div style={styles.productMeta}>Số lượng: {product.quantity}</div>
                </div>
                <div style={styles.productPrice}>
                  {product.total.toLocaleString()}đ
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Payment Summary */}
      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>Thanh toán</h3>
        <div style={styles.summaryRow}>
          <span>Tạm tính:</span>
          <span>{cart?.totals?.subtotal?.toLocaleString()}đ</span>
        </div>
        <div style={styles.summaryRow}>
          <span>Phí vận chuyển:</span>
          <span>0đ</span>
        </div>
        <div style={styles.summaryRow}>
          <span>Phí vệ sinh:</span>
          <span>0đ</span>
        </div>
        <div style={styles.total}>
          <span>Tổng thanh toán:</span>
          <span style={{ color: '#4DB8FF' }}>{cart?.totals?.total?.toLocaleString()}đ</span>
        </div>
        <div style={{ fontSize: '14px', color: '#666', marginTop: '10px' }}>
          * Tiền cọc {cart?.totals?.deposit?.toLocaleString()}đ sẽ được thanh toán riêng
        </div>
      </div>

      <div style={styles.buttonGroup}>
        <Button variant="outline" onClick={() => navigate('/checkout')}>
          Quay lại
        </Button>
        <Button variant="primary" onClick={handleConfirm}>
          Xác nhận đặt hàng
        </Button>
      </div>
    </div>
  );
};

export default CheckoutConfirmPage;