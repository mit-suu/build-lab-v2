import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/ui/Button';

const CheckoutSuccessPage = () => {
  const navigate = useNavigate();

  const styles = {
    container: {
      maxWidth: '600px',
      margin: '50px auto',
      textAlign: 'center',
      backgroundColor: '#fff',
      borderRadius: '8px',
      padding: '40px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    },
    icon: {
      fontSize: '80px',
      color: '#4CAF50',
      marginBottom: '20px'
    },
    title: {
      fontSize: '28px',
      fontWeight: 'bold',
      marginBottom: '15px',
      color: '#333'
    },
    message: {
      fontSize: '16px',
      color: '#666',
      marginBottom: '30px',
      lineHeight: '1.6'
    },
    orderNumber: {
      backgroundColor: '#f5f5f5',
      padding: '15px',
      borderRadius: '4px',
      marginBottom: '30px',
      fontSize: '18px',
      fontWeight: 'bold',
      color: '#4DB8FF'
    },
    buttonGroup: {
      display: 'flex',
      gap: '15px',
      justifyContent: 'center'
    }
  };

  // Generate random order number
  const orderNumber = `ORD${Math.floor(Math.random() * 10000)}`;

  return (
    <div style={styles.container}>
      <div style={styles.icon}>✅</div>
      <h1 style={styles.title}>Đặt hàng thành công!</h1>
      <p style={styles.message}>
        Cảm ơn bạn đã sử dụng dịch vụ của chúng tôi.<br />
        Đơn hàng của bạn đã được ghi nhận và đang chờ xác nhận từ shop.
      </p>
      
      <div style={styles.orderNumber}>
        Mã đơn hàng: #{orderNumber}
      </div>

      <div style={styles.buttonGroup}>
        <Button variant="outline" onClick={() => navigate('/orders')}>
          Theo dõi đơn hàng
        </Button>
        <Button variant="primary" onClick={() => navigate('/')}>
          Tiếp tục mua sắm
        </Button>
      </div>
    </div>
  );
};

export default CheckoutSuccessPage;