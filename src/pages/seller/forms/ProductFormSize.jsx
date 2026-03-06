import React, { useState } from 'react';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';

const ProductFormSize = ({ data, onChange }) => {
  const [selectedSize, setSelectedSize] = useState(null);
  const [sizeDetails, setSizeDetails] = useState({});

  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL', 'Free'];

  const handleSizeToggle = (size) => {
    let newSizes;
    if (data.sizes.includes(size)) {
      newSizes = data.sizes.filter(s => s !== size);
    } else {
      newSizes = [...data.sizes, size];
    }
    onChange('sizes', newSizes);
  };

  const handleSizeDetailChange = (size, field, value) => {
    setSizeDetails(prev => ({
      ...prev,
      [size]: {
        ...prev[size],
        [field]: value
      }
    }));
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
    sizeGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: '10px',
      marginBottom: '30px'
    },
    sizeButton: {
      padding: '15px',
      border: '2px solid #e0e0e0',
      borderRadius: '4px',
      backgroundColor: '#fff',
      cursor: 'pointer',
      textAlign: 'center',
      fontSize: '16px',
      fontWeight: '500',
      transition: 'all 0.2s'
    },
    selectedSize: {
      borderColor: '#4DB8FF',
      backgroundColor: '#fff5f5',
      color: '#4DB8FF'
    },
    measurementPanel: {
      backgroundColor: '#f9f9f9',
      borderRadius: '8px',
      padding: '20px',
      marginBottom: '20px'
    },
    panelTitle: {
      fontSize: '16px',
      fontWeight: 'bold',
      marginBottom: '15px'
    },
    measurementGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: '15px'
    },
    measurementItem: {
      marginBottom: '10px'
    },
    label: {
      display: 'block',
      marginBottom: '5px',
      fontSize: '13px',
      color: '#666'
    },
    input: {
      width: '100%',
      padding: '10px',
      border: '1px solid #e0e0e0',
      borderRadius: '4px',
      fontSize: '14px'
    },
    sizeTable: {
      width: '100%',
      borderCollapse: 'collapse',
      marginTop: '20px'
    },
    th: {
      textAlign: 'left',
      padding: '12px',
      backgroundColor: '#f5f5f5',
      fontWeight: '500'
    },
    td: {
      padding: '12px',
      borderBottom: '1px solid #f0f0f0',
      textAlign: 'center'
    },
    availableBadge: {
      padding: '4px 8px',
      borderRadius: '4px',
      fontSize: '12px',
      cursor: 'pointer'
    },
    available: {
      backgroundColor: '#E8F5E9',
      color: '#4CAF50'
    },
    unavailable: {
      backgroundColor: '#FFEBEE',
      color: '#F44336'
    },
    note: {
      fontSize: '14px',
      color: '#666',
      marginTop: '10px',
      fontStyle: 'italic'
    }
  };

  return (
    <div>
      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>Chọn kích thước có sẵn</h3>
        
        <div style={styles.sizeGrid}>
          {sizes.map(size => (
            <button
              key={size}
              type="button"
              style={{
                ...styles.sizeButton,
                ...(data.sizes.includes(size) ? styles.selectedSize : {})
              }}
              onClick={() => handleSizeToggle(size)}
            >
              {size}
            </button>
          ))}
        </div>

        {data.sizes.length === 0 && (
          <p style={styles.note}>* Vui lòng chọn ít nhất một kích thước</p>
        )}
      </div>

      {data.sizes.length > 0 && (
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>Số đo chi tiết</h3>

          <div style={styles.measurementPanel}>
            <div style={styles.panelTitle}>Chọn size để nhập số đo</div>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              {data.sizes.map(size => (
                <Button
                  key={size}
                  variant={selectedSize === size ? 'primary' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </Button>
              ))}
            </div>

            {selectedSize && (
              <div style={{ marginTop: '20px' }}>
                <h4 style={{ marginBottom: '15px' }}>Nhập số đo cho size {selectedSize}</h4>
                <div style={styles.measurementGrid}>
                  <div style={styles.measurementItem}>
                    <label style={styles.label}>Chiều cao (cm)</label>
                    <input
                      type="text"
                      style={styles.input}
                      placeholder="VD: 155-160"
                      value={sizeDetails[selectedSize]?.height || ''}
                      onChange={(e) => handleSizeDetailChange(selectedSize, 'height', e.target.value)}
                    />
                  </div>
                  <div style={styles.measurementItem}>
                    <label style={styles.label}>Cân nặng (kg)</label>
                    <input
                      type="text"
                      style={styles.input}
                      placeholder="VD: 45-50"
                      value={sizeDetails[selectedSize]?.weight || ''}
                      onChange={(e) => handleSizeDetailChange(selectedSize, 'weight', e.target.value)}
                    />
                  </div>
                  <div style={styles.measurementItem}>
                    <label style={styles.label}>Ngực (cm)</label>
                    <input
                      type="text"
                      style={styles.input}
                      placeholder="VD: 84-88"
                      value={sizeDetails[selectedSize]?.chest || ''}
                      onChange={(e) => handleSizeDetailChange(selectedSize, 'chest', e.target.value)}
                    />
                  </div>
                  <div style={styles.measurementItem}>
                    <label style={styles.label}>Eo (cm)</label>
                    <input
                      type="text"
                      style={styles.input}
                      placeholder="VD: 64-68"
                      value={sizeDetails[selectedSize]?.waist || ''}
                      onChange={(e) => handleSizeDetailChange(selectedSize, 'waist', e.target.value)}
                    />
                  </div>
                  <div style={styles.measurementItem}>
                    <label style={styles.label}>Hông (cm)</label>
                    <input
                      type="text"
                      style={styles.input}
                      placeholder="VD: 88-92"
                      value={sizeDetails[selectedSize]?.hip || ''}
                      onChange={(e) => handleSizeDetailChange(selectedSize, 'hip', e.target.value)}
                    />
                  </div>
                  <div style={styles.measurementItem}>
                    <label style={styles.label}>Dài tay (cm)</label>
                    <input
                      type="text"
                      style={styles.input}
                      placeholder="VD: 58-60"
                      value={sizeDetails[selectedSize]?.sleeve || ''}
                      onChange={(e) => handleSizeDetailChange(selectedSize, 'sleeve', e.target.value)}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          <table style={styles.sizeTable}>
            <thead>
              <tr>
                <th style={styles.th}>Size</th>
                <th style={styles.th}>Chiều cao</th>
                <th style={styles.th}>Cân nặng</th>
                <th style={styles.th}>Ngực</th>
                <th style={styles.th}>Eo</th>
                <th style={styles.th}>Hông</th>
                <th style={styles.th}>Trạng thái</th>
              </tr>
            </thead>
            <tbody>
              {data.sizes.map(size => (
                <tr key={size}>
                  <td style={styles.td}><strong>{size}</strong></td>
                  <td style={styles.td}>
                    {sizeDetails[size]?.height || <span style={{ color: '#999' }}>Chưa nhập</span>}
                  </td>
                  <td style={styles.td}>
                    {sizeDetails[size]?.weight || <span style={{ color: '#999' }}>Chưa nhập</span>}
                  </td>
                  <td style={styles.td}>
                    {sizeDetails[size]?.chest || <span style={{ color: '#999' }}>Chưa nhập</span>}
                  </td>
                  <td style={styles.td}>
                    {sizeDetails[size]?.waist || <span style={{ color: '#999' }}>Chưa nhập</span>}
                  </td>
                  <td style={styles.td}>
                    {sizeDetails[size]?.hip || <span style={{ color: '#999' }}>Chưa nhập</span>}
                  </td>
                  <td style={styles.td}>
                    <span 
                      style={{
                        ...styles.availableBadge,
                        ...styles.available
                      }}
                    >
                      Còn hàng
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div style={styles.note}>
            * Bảng size này sẽ hiển thị cho khách hàng khi họ xem sản phẩm
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductFormSize;