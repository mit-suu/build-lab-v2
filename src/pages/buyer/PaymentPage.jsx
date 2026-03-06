import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Button from '../../components/ui/Button';

const PaymentPage = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState('bank');

  const styles = {
    container: {
      maxWidth: '600px',
      margin: '0 auto'
    },
    title: {
      fontSize: '24px',
      fontWeight: 'bold',
      marginBottom: '30px'
    },
    orderInfo: {
      backgroundColor: '#fff',
      borderRadius: '8px',
      padding: '20px',
      marginBottom: '20px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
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
      marginBottom: '15px'
    },
    methodItem: {
      padding: '15px',
      border: '1px solid #e0e0e0',
      borderRadius: '4px',
      marginBottom: '10px',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      gap: '10px'
    },
    selectedMethod: {
      borderColor: '#4DB8FF',
      backgroundColor: '#fff5f5'
    },
    bankInfo: {
      backgroundColor: '#f5f5f5',
      padding: '15px',
      borderRadius: '4px',
      marginTop: '15px'
    },
    bankRow: {
      display: 'flex',
      marginBottom: '10px'
    },
    bankLabel: {
      width: '120px',
      color: '#666'
    },
    bankValue: {
      flex: 1,
      fontWeight: '500'
    },
    qrCode: {
      textAlign: 'center',
      padding: '20px',
      border: '1px dashed #e0e0e0',
      borderRadius: '4px',
      marginTop: '15px'
    },
    qrPlaceholder: {
      width: '200px',
      height: '200px',
      backgroundColor: '#f0f0f0',
      margin: '0 auto',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      border: '1px solid #ddd',
      borderRadius: '8px'
    },
    amount: {
      fontSize: '24px',
      fontWeight: 'bold',
      color: '#4DB8FF',
      textAlign: 'center',
      margin: '20px 0'
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Thanh toán đơn hàng</h1>

      <div style={styles.orderInfo}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
          <span>Mã đơn hàng:</span>
          <span style={{ fontWeight: 'bold' }}>{orderId}</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>Số tiền cần thanh toán:</span>
          <span style={{ fontWeight: 'bold', color: '#4DB8FF' }}>300.000đ</span>
        </div>
      </div>

      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>Chọn phương thức thanh toán</h3>
        
        <div 
          style={{...styles.methodItem, ...(paymentMethod === 'bank' ? styles.selectedMethod : {})}}
          onClick={() => setPaymentMethod('bank')}
        >
          <input type="radio" checked={paymentMethod === 'bank'} readOnly />
          <span>Chuyển khoản ngân hàng</span>
        </div>

        {paymentMethod === 'bank' && (
          <div style={styles.bankInfo}>
            <div style={styles.bankRow}>
              <span style={styles.bankLabel}>Ngân hàng:</span>
              <span style={styles.bankValue}>Vietcombank</span>
            </div>
            <div style={styles.bankRow}>
              <span style={styles.bankLabel}>Số tài khoản:</span>
              <span style={styles.bankValue}>1234 5678 9012</span>
            </div>
            <div style={styles.bankRow}>
              <span style={styles.bankLabel}>Chủ tài khoản:</span>
              <span style={styles.bankValue}>CÔNG TY THUÊ TRANG PHỤC</span>
            </div>
            <div style={styles.bankRow}>
              <span style={styles.bankLabel}>Nội dung:</span>
              <span style={styles.bankValue}>THANHTOAN {orderId}</span>
            </div>
          </div>
        )}

        <div 
          style={{...styles.methodItem, ...(paymentMethod === 'momo' ? styles.selectedMethod : {})}}
          onClick={() => setPaymentMethod('momo')}
        >
          <input type="radio" checked={paymentMethod === 'momo'} readOnly />
          <span>Ví MoMo</span>
        </div>

        {paymentMethod === 'momo' && (
          <div style={styles.qrCode}>
            <div style={{ fontSize: '16px', marginBottom: '10px' }}>Quét mã QR bằng app MoMo</div>
            <div style={styles.qrPlaceholder}>
              [QR CODE MOMO]
            </div>
          </div>
        )}

        <div 
          style={{...styles.methodItem, ...(paymentMethod === 'vnpay' ? styles.selectedMethod : {})}}
          onClick={() => setPaymentMethod('vnpay')}
        >
          <input type="radio" checked={paymentMethod === 'vnpay'} readOnly />
          <span>Cổng thanh toán VNPay</span>
        </div>

        {paymentMethod === 'vnpay' && (
          <div style={styles.qrCode}>
            <div style={{ fontSize: '16px', marginBottom: '10px' }}>Quét mã QR bằng app VNPay</div>
            <div style={styles.qrPlaceholder}>
              [QR CODE VNPAY]
            </div>
          </div>
        )}
      </div>

      <div style={styles.amount}>
        300.000đ
      </div>

      <Button variant="primary" size="lg" fullWidth>
        Xác nhận thanh toán
      </Button>

      <Button 
        variant="text" 
        fullWidth 
        style={{ marginTop: '10px' }}
        onClick={() => navigate('/orders')}
      >
        Thanh toán sau
      </Button>
    </div>
  );
};

export default PaymentPage;