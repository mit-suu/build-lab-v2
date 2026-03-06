import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

const DamageReportPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const orderId = queryParams.get('order');

  const [formData, setFormData] = useState({
    orderId: orderId || '',
    productId: '',
    damageType: '',
    description: '',
    penalty: '',
    images: [],
    note: ''
  });

  const [orders] = useState([
    { id: 'ORD003', productName: 'Váy đen cổ điển', customer: 'Nguyễn Thị Thu Hương' },
    { id: 'ORD002', productName: 'Cosplay Nezuko', customer: 'Ngô Hằng' },
    { id: 'ORD005', productName: 'Đầm ren trắng', customer: 'Trần Văn Nam' }
  ]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    setFormData(prev => ({
      ...prev,
      images: [...prev.images, ...files]
    }));
  };

  const removeImage = (index) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Submit damage report
    alert('Báo cáo hư hỏng đã được gửi!');
    navigate('/seller/damage');
  };

  const styles = {
    container: {
      backgroundColor: '#fff',
      borderRadius: '8px',
      padding: '30px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      maxWidth: '700px',
      margin: '0 auto'
    },
    header: {
      marginBottom: '30px'
    },
    title: {
      fontSize: '24px',
      fontWeight: 'bold',
      marginBottom: '10px'
    },
    subtitle: {
      color: '#666',
      fontSize: '14px'
    },
    form: {
      display: 'flex',
      flexDirection: 'column',
      gap: '20px'
    },
    section: {
      marginBottom: '20px'
    },
    sectionTitle: {
      fontSize: '16px',
      fontWeight: 'bold',
      marginBottom: '15px',
      paddingBottom: '10px',
      borderBottom: '1px solid #f0f0f0'
    },
    row: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '15px'
    },
    select: {
      width: '100%',
      padding: '12px',
      border: '1px solid #e0e0e0',
      borderRadius: '4px',
      fontSize: '14px',
      marginBottom: '15px'
    },
    radioGroup: {
      display: 'flex',
      gap: '20px',
      marginBottom: '15px',
      flexWrap: 'wrap'
    },
    radioLabel: {
      display: 'flex',
      alignItems: 'center',
      gap: '5px',
      cursor: 'pointer'
    },
    imageUpload: {
      border: '2px dashed #e0e0e0',
      borderRadius: '4px',
      padding: '30px',
      textAlign: 'center',
      marginBottom: '15px',
      cursor: 'pointer'
    },
    imagePreview: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: '10px',
      marginBottom: '15px'
    },
    previewItem: {
      position: 'relative',
      paddingTop: '100%',
      backgroundColor: '#f0f0f0',
      borderRadius: '4px',
      overflow: 'hidden'
    },
    previewImage: {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    },
    removeButton: {
      position: 'absolute',
      top: '5px',
      right: '5px',
      width: '20px',
      height: '20px',
      borderRadius: '50%',
      backgroundColor: '#F44336',
      color: '#fff',
      border: 'none',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '12px'
    },
    penaltySection: {
      backgroundColor: '#f5f5f5',
      padding: '20px',
      borderRadius: '4px',
      marginTop: '20px'
    },
    buttonGroup: {
      display: 'flex',
      gap: '15px',
      marginTop: '30px'
    },
    note: {
      fontSize: '12px',
      color: '#999',
      marginTop: '10px'
    }
  };

  const damageTypes = [
    { value: 'rách', label: 'Rách', icon: '✂️' },
    { value: 'ố vàng', label: 'Ố vàng', icon: '🧼' },
    { value: 'mất phụ kiện', label: 'Mất phụ kiện', icon: '🔍' },
    { value: 'gãy', label: 'Gãy', icon: '💔' },
    { value: 'bẩn', label: 'Bẩn', icon: '🧹' },
    { value: 'khác', label: 'Khác', icon: '📝' }
  ];

  const selectedOrder = orders.find(o => o.id === formData.orderId);

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.title}>Báo cáo hư hỏng</h2>
        <p style={styles.subtitle}>Tạo báo cáo hư hỏng cho đơn hàng</p>
      </div>

      <form onSubmit={handleSubmit} style={styles.form}>
        {/* Order Selection */}
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>Chọn đơn hàng</h3>
          <select
            name="orderId"
            value={formData.orderId}
            onChange={handleChange}
            style={styles.select}
            required
          >
            <option value="">-- Chọn đơn hàng --</option>
            {orders.map(order => (
              <option key={order.id} value={order.id}>
                {order.id} - {order.productName} ({order.customer})
              </option>
            ))}
          </select>
        </div>

        {/* Product Info (if order selected) */}
        {selectedOrder && (
          <div style={{...styles.section, backgroundColor: '#f9f9f9', padding: '15px', borderRadius: '4px'}}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <div style={{ width: '60px', height: '60px', backgroundColor: '#e0e0e0', borderRadius: '4px' }}></div>
              <div>
                <div style={{ fontWeight: 'bold' }}>{selectedOrder.productName}</div>
                <div style={{ fontSize: '14px', color: '#666' }}>Khách: {selectedOrder.customer}</div>
              </div>
            </div>
          </div>
        )}

        {/* Damage Type */}
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>Loại hư hỏng</h3>
          <div style={styles.radioGroup}>
            {damageTypes.map(type => (
              <label key={type.value} style={styles.radioLabel}>
                <input
                  type="radio"
                  name="damageType"
                  value={type.value}
                  checked={formData.damageType === type.value}
                  onChange={handleChange}
                  required
                />
                <span>{type.icon} {type.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Description */}
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>Mô tả chi tiết</h3>
          <Input
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Mô tả chi tiết về tình trạng hư hỏng..."
            multiline
            rows={3}
            required
          />
        </div>

        {/* Images */}
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>Hình ảnh chứng minh</h3>
          
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleImageUpload}
            style={{ display: 'none' }}
            id="image-upload"
          />
          
          <label htmlFor="image-upload" style={styles.imageUpload}>
            <div style={{ fontSize: '32px', marginBottom: '10px' }}>📸</div>
            <div>Click để tải ảnh lên</div>
            <div style={{ fontSize: '12px', color: '#666', marginTop: '5px' }}>
              Chụp rõ vết hư hỏng
            </div>
          </label>

          {formData.images.length > 0 && (
            <div style={styles.imagePreview}>
              {formData.images.map((image, index) => (
                <div key={index} style={styles.previewItem}>
                  <img 
                    src={URL.createObjectURL(image)} 
                    alt={`preview-${index}`}
                    style={styles.previewImage}
                  />
                  <button 
                    style={styles.removeButton}
                    onClick={() => removeImage(index)}
                    type="button"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Penalty */}
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>Mức phạt</h3>
          <div style={styles.penaltySection}>
            <div style={styles.row}>
              <Input
                label="Số tiền phạt (VNĐ)"
                name="penalty"
                type="number"
                value={formData.penalty}
                onChange={handleChange}
                placeholder="Nhập số tiền"
                required
              />
              <Input
                label="Ghi chú thêm"
                name="note"
                value={formData.note}
                onChange={handleChange}
                placeholder="Ghi chú (nếu có)"
              />
            </div>
            <div style={styles.note}>
              * Số tiền này sẽ được khấu trừ từ tiền cọc của khách hàng
            </div>
          </div>
        </div>

        {/* Submit Buttons */}
        <div style={styles.buttonGroup}>
          <Button type="button" variant="outline" onClick={() => navigate('/seller/damage')}>
            Hủy
          </Button>
          <Button type="submit" variant="primary" fullWidth>
            Gửi báo cáo
          </Button>
        </div>
      </form>
    </div>
  );
};

export default DamageReportPage;