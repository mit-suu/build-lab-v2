import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../contexts/CartContext';
import { useAuth } from '../../contexts/AuthContext';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

const CheckoutPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { cart } = useCart();
  
  const [formData, setFormData] = useState({
    fullName: user?.name || '',
    phone: user?.phone || '',
    email: user?.email || '',
    address: user?.address?.street || '',
    city: user?.address?.city || '',
    district: user?.address?.district || '',
    ward: user?.address?.ward || '',
    note: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Save shipping info to localStorage or context
    localStorage.setItem('shippingInfo', JSON.stringify(formData));
    navigate('/checkout/confirm');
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
    form: {
      backgroundColor: '#fff',
      borderRadius: '8px',
      padding: '30px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    },
    section: {
      marginBottom: '30px'
    },
    sectionTitle: {
      fontSize: '18px',
      fontWeight: 'bold',
      marginBottom: '20px',
      paddingBottom: '10px',
      borderBottom: '1px solid #f0f0f0'
    },
    row: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '15px'
    },
    buttonGroup: {
      display: 'flex',
      gap: '15px',
      marginTop: '30px'
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Thông tin giao hàng</h1>
      
      <form onSubmit={handleSubmit} style={styles.form}>
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>Thông tin người nhận</h3>
          
          <Input
            label="Họ và tên *"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            required
          />
          
          <div style={styles.row}>
            <Input
              label="Số điện thoại *"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
            />
            <Input
              label="Email *"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>Địa chỉ nhận hàng</h3>
          
          <Input
            label="Địa chỉ *"
            name="address"
            value={formData.address}
            onChange={handleChange}
            required
          />
          
          <div style={styles.row}>
            <Input
              label="Tỉnh/Thành phố *"
              name="city"
              value={formData.city}
              onChange={handleChange}
              required
            />
            <Input
              label="Quận/Huyện *"
              name="district"
              value={formData.district}
              onChange={handleChange}
              required
            />
          </div>
          
          <Input
            label="Phường/Xã *"
            name="ward"
            value={formData.ward}
            onChange={handleChange}
            required
          />
          
          <Input
            label="Ghi chú thêm"
            name="note"
            value={formData.note}
            onChange={handleChange}
            placeholder="Ghi chú cho người giao hàng..."
          />
        </div>

        <div style={styles.buttonGroup}>
          <Button type="button" variant="outline" onClick={() => navigate('/cart')}>
            Quay lại giỏ hàng
          </Button>
          <Button type="submit" variant="primary">
            Tiếp tục đến xác nhận
          </Button>
        </div>
      </form>
    </div>
  );
};

export default CheckoutPage;