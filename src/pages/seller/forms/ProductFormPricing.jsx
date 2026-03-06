import React from 'react';
import Input from '../../../components/ui/Input';

const ProductFormPricing = ({ data, onChange }) => {
  const handleInputChange = (e) => {
    onChange(e.target.name, e.target.value);
  };

  const handleToggleChange = (e) => {
    onChange(e.target.name, e.target.checked);
  };

  const styles = {
    section: {
      marginBottom: '25px'
    },
    sectionTitle: {
      fontSize: '18px',
      fontWeight: 'bold',
      marginBottom: '20px',
      paddingBottom: '10px',
      borderBottom: '1px solid #f0f0f0'
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      gap: '20px'
    },
    fullWidth: {
      gridColumn: '1 / -1'
    },
    priceCard: {
      backgroundColor: '#f9f9f9',
      padding: '20px',
      borderRadius: '8px',
      marginBottom: '20px'
    },
    summary: {
      backgroundColor: '#fff5f5',
      padding: '20px',
      borderRadius: '8px',
      marginTop: '20px'
    },
    summaryRow: {
      display: 'flex',
      justifyContent: 'space-between',
      marginBottom: '10px'
    },
    total: {
      display: 'flex',
      justifyContent: 'space-between',
      marginTop: '15px',
      paddingTop: '15px',
      borderTop: '2px solid #4DB8FF',
      fontSize: '18px',
      fontWeight: 'bold',
      color: '#4DB8FF'
    },
    toggleGroup: {
      marginTop: '15px'
    },
    toggleItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      marginBottom: '10px'
    },
    toggleLabel: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      cursor: 'pointer',
      fontSize: '14px'
    },
    note: {
      fontSize: '13px',
      color: '#666',
      marginTop: '5px',
      fontStyle: 'italic'
    }
  };

  // Calculate totals
  const basePrice = parseInt(data.price) || 0;
  const depositAmount = basePrice * (parseInt(data.deposit) || 30) / 100;
  const cleaningFee = parseInt(data.cleaningFee) || 0;
  const damageFee = parseInt(data.damageFee) || 0;

  return (
    <div>
      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>Giá thuê</h3>
        
        <div style={styles.priceCard}>
          <div style={styles.grid}>
            <Input
              label="Giá thuê (VNĐ/ngày) *"
              name="price"
              type="number"
              value={data.price}
              onChange={handleInputChange}
              placeholder="Nhập giá thuê"
              required
            />

            <Input
              label="Tiền cọc (%)"
              name="deposit"
              type="number"
              value={data.deposit}
              onChange={handleInputChange}
              placeholder="VD: 30"
              min="0"
              max="100"
            />
          </div>
          <div style={styles.note}>
            * Tiền cọc mặc định: {depositAmount.toLocaleString()}đ ({(data.deposit || 30)}%)
          </div>
        </div>

        <div style={styles.grid}>
          <Input
            label="Phí vệ sinh (VNĐ)"
            name="cleaningFee"
            type="number"
            value={data.cleaningFee}
            onChange={handleInputChange}
            placeholder="Nhập phí vệ sinh"
          />

          <Input
            label="Phí phạt trễ hạn (VNĐ/ngày)"
            name="lateFee"
            type="number"
            value={data.lateFee}
            onChange={handleInputChange}
            placeholder="VD: 100000"
          />
        </div>
      </div>

      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>Số lượng & Kho hàng</h3>
        
        <div style={styles.grid}>
          <Input
            label="Số lượng tồn kho"
            name="quantity"
            type="number"
            value={data.quantity}
            onChange={handleInputChange}
            min="0"
          />

          <Input
            label="Cảnh báo khi tồn kho dưới"
            name="lowStockAlert"
            type="number"
            value={data.lowStockAlert || 3}
            onChange={handleInputChange}
            min="1"
          />
        </div>
      </div>

      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>Khuyến mãi</h3>
        
        <div style={styles.grid}>
          <Input
            label="Giá khuyến mãi (VNĐ/ngày)"
            name="salePrice"
            type="number"
            value={data.salePrice}
            onChange={handleInputChange}
            placeholder="Nhập giá khuyến mãi"
          />

          <Input
            label="Ngày kết thúc khuyến mãi"
            name="saleEndDate"
            type="date"
            value={data.saleEndDate}
            onChange={handleInputChange}
          />
        </div>

        <div style={styles.toggleGroup}>
          <div style={styles.toggleItem}>
            <label style={styles.toggleLabel}>
              <input
                type="checkbox"
                name="discountForStudents"
                checked={data.discountForStudents || false}
                onChange={handleToggleChange}
              />
              <span>Giảm giá cho sinh viên</span>
            </label>
          </div>
          
          <div style={styles.toggleItem}>
            <label style={styles.toggleLabel}>
              <input
                type="checkbox"
                name="discountForGroups"
                checked={data.discountForGroups || false}
                onChange={handleToggleChange}
              />
              <span>Giảm giá cho thuê theo nhóm</span>
            </label>
          </div>
        </div>
      </div>

      <div style={styles.summary}>
        <h4 style={{ marginBottom: '15px', color: '#333' }}>Tổng kết giá</h4>
        
        <div style={styles.summaryRow}>
          <span>Giá thuê cơ bản:</span>
          <span style={{ fontWeight: 'bold' }}>{basePrice.toLocaleString()}đ/ngày</span>
        </div>
        
        {data.salePrice && (
          <div style={styles.summaryRow}>
            <span>Giá khuyến mãi:</span>
            <span style={{ fontWeight: 'bold', color: '#4CAF50' }}>
              {parseInt(data.salePrice).toLocaleString()}đ/ngày
            </span>
          </div>
        )}
        
        <div style={styles.summaryRow}>
          <span>Tiền cọc ({(data.deposit || 30)}%):</span>
          <span>{depositAmount.toLocaleString()}đ</span>
        </div>
        
        {cleaningFee > 0 && (
          <div style={styles.summaryRow}>
            <span>Phí vệ sinh:</span>
            <span>{cleaningFee.toLocaleString()}đ</span>
          </div>
        )}
        
        <div style={styles.total}>
          <span>Khách cần thanh toán:</span>
          <span>{(basePrice + cleaningFee).toLocaleString()}đ/ngày</span>
        </div>
        
        <p style={{ fontSize: '12px', color: '#666', marginTop: '10px' }}>
          * Khách sẽ thanh toán tiền cọc trước, phần còn lại thanh toán khi nhận hàng
        </p>
      </div>
    </div>
  );
};

export default ProductFormPricing;