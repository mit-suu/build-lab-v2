import React, { useState, useEffect } from 'react';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

const CommissionPage = () => {
  const [commissionRates, setCommissionRates] = useState({
    default: 10,
    categories: [],
    specialShops: []
  });

  const [formData, setFormData] = useState({
    category: '',
    rate: '',
    shopId: '',
    shopName: '',
    specialRate: ''
  });

  useEffect(() => {
    // Mock data
    setCommissionRates({
      default: 10,
      categories: [
        { id: 1, category: 'Váy dạ hội', rate: 12 },
        { id: 2, category: 'Cosplay', rate: 15 },
        { id: 3, category: 'Áo dài', rate: 8 },
        { id: 4, category: 'Vest', rate: 10 }
      ],
      specialShops: [
        { id: 101, shopName: 'Minh Anh Style', rate: 8, reason: 'Shop VIP' },
        { id: 102, shopName: 'Cosplay Factory', rate: 12, reason: 'Danh mục đặc thù' }
      ]
    });
  }, []);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleAddCategoryRate = () => {
    const newRate = {
      id: Date.now(),
      category: formData.category,
      rate: parseInt(formData.rate)
    };
    setCommissionRates({
      ...commissionRates,
      categories: [...commissionRates.categories, newRate]
    });
    setFormData({ ...formData, category: '', rate: '' });
  };

  const handleAddSpecialShop = () => {
    const newShop = {
      id: Date.now(),
      shopName: formData.shopName,
      rate: parseInt(formData.specialRate),
      reason: 'Cấu hình riêng'
    };
    setCommissionRates({
      ...commissionRates,
      specialShops: [...commissionRates.specialShops, newShop]
    });
    setFormData({ ...formData, shopName: '', specialRate: '' });
  };

  const handleRemoveCategoryRate = (id) => {
    setCommissionRates({
      ...commissionRates,
      categories: commissionRates.categories.filter(c => c.id !== id)
    });
  };

  const handleRemoveSpecialShop = (id) => {
    setCommissionRates({
      ...commissionRates,
      specialShops: commissionRates.specialShops.filter(s => s.id !== id)
    });
  };

  const styles = {
    container: {
      backgroundColor: '#fff',
      borderRadius: '8px',
      padding: '30px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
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
    section: {
      marginBottom: '40px'
    },
    sectionTitle: {
      fontSize: '18px',
      fontWeight: 'bold',
      marginBottom: '20px',
      paddingBottom: '10px',
      borderBottom: '1px solid #f0f0f0'
    },
    defaultRate: {
      backgroundColor: '#f9f9f9',
      borderRadius: '8px',
      padding: '20px',
      marginBottom: '30px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    },
    rateDisplay: {
      fontSize: '32px',
      fontWeight: 'bold',
      color: '#4DB8FF'
    },
    rateLabel: {
      fontSize: '14px',
      color: '#666'
    },
    card: {
      border: '1px solid #e0e0e0',
      borderRadius: '8px',
      padding: '20px',
      marginBottom: '20px'
    },
    cardHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '15px'
    },
    cardTitle: {
      fontSize: '16px',
      fontWeight: 'bold'
    },
    addForm: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr auto',
      gap: '15px',
      marginBottom: '20px',
      alignItems: 'end'
    },
    table: {
      width: '100%',
      borderCollapse: 'collapse'
    },
    th: {
      textAlign: 'left',
      padding: '12px',
      backgroundColor: '#f5f5f5',
      fontWeight: '500'
    },
    td: {
      padding: '12px',
      borderBottom: '1px solid #f0f0f0'
    },
    rateBadge: {
      padding: '4px 8px',
      borderRadius: '4px',
      backgroundColor: '#E3F2FD',
      color: '#2196F3',
      fontSize: '12px',
      fontWeight: 'bold'
    },
    actions: {
      display: 'flex',
      gap: '5px'
    },
    actionButton: {
      padding: '4px 8px',
      borderRadius: '4px',
      border: '1px solid #e0e0e0',
      backgroundColor: '#fff',
      cursor: 'pointer',
      fontSize: '12px'
    },
    infoBox: {
      backgroundColor: '#E3F2FD',
      borderRadius: '8px',
      padding: '15px',
      color: '#2196F3',
      fontSize: '14px',
      marginTop: '20px'
    },
    warningBox: {
      backgroundColor: '#FFF3CD',
      borderRadius: '8px',
      padding: '15px',
      color: '#FFC107',
      fontSize: '14px',
      marginTop: '20px'
    }
  };

  return (
    <div>
      <div style={styles.header}>
        <h1 style={styles.title}>Cấu hình hoa hồng</h1>
        <p style={styles.subtitle}>Quản lý tỷ lệ hoa hồng cho nền tảng</p>
      </div>

      <div style={styles.container}>
        {/* Default Rate */}
        <div style={styles.defaultRate}>
          <div>
            <div style={styles.rateLabel}>Hoa hồng mặc định</div>
            <div style={styles.rateDisplay}>{commissionRates.default}%</div>
          </div>
          <Button variant="outline">Chỉnh sửa</Button>
        </div>

        {/* Category-based Rates */}
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>Theo danh mục</h3>
          
          <div style={styles.card}>
            <div style={styles.cardHeader}>
              <span style={styles.cardTitle}>Thêm cấu hình theo danh mục</span>
            </div>
            <div style={styles.addForm}>
              <Input
                placeholder="Chọn danh mục"
                name="category"
                value={formData.category}
                onChange={handleInputChange}
              />
              <Input
                placeholder="Tỷ lệ hoa hồng (%)"
                name="rate"
                type="number"
                value={formData.rate}
                onChange={handleInputChange}
              />
              <Button variant="primary" onClick={handleAddCategoryRate}>
                Thêm
              </Button>
            </div>

            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>Danh mục</th>
                  <th style={styles.th}>Tỷ lệ hoa hồng</th>
                  <th style={styles.th}>Thao tác</th>
                </tr>
              </thead>
              <tbody>
                {commissionRates.categories.map(cat => (
                  <tr key={cat.id}>
                    <td style={styles.td}>{cat.category}</td>
                    <td style={styles.td}>
                      <span style={styles.rateBadge}>{cat.rate}%</span>
                    </td>
                    <td style={styles.td}>
                      <div style={styles.actions}>
                        <button style={styles.actionButton}>Sửa</button>
                        <button 
                          style={{...styles.actionButton, color: '#F44336'}}
                          onClick={() => handleRemoveCategoryRate(cat.id)}
                        >
                          Xóa
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Shop-specific Rates */}
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>Theo shop</h3>
          
          <div style={styles.card}>
            <div style={styles.cardHeader}>
              <span style={styles.cardTitle}>Thêm cấu hình riêng cho shop</span>
            </div>
            <div style={styles.addForm}>
              <Input
                placeholder="Tên shop hoặc ID"
                name="shopName"
                value={formData.shopName}
                onChange={handleInputChange}
              />
              <Input
                placeholder="Tỷ lệ hoa hồng (%)"
                name="specialRate"
                type="number"
                value={formData.specialRate}
                onChange={handleInputChange}
              />
              <Button variant="primary" onClick={handleAddSpecialShop}>
                Thêm
              </Button>
            </div>

            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>Shop</th>
                  <th style={styles.th}>Tỷ lệ hoa hồng</th>
                  <th style={styles.th}>Lý do</th>
                  <th style={styles.th}>Thao tác</th>
                </tr>
              </thead>
              <tbody>
                {commissionRates.specialShops.map(shop => (
                  <tr key={shop.id}>
                    <td style={styles.td}>{shop.shopName}</td>
                    <td style={styles.td}>
                      <span style={styles.rateBadge}>{shop.rate}%</span>
                    </td>
                    <td style={styles.td}>{shop.reason}</td>
                    <td style={styles.td}>
                      <div style={styles.actions}>
                        <button style={styles.actionButton}>Sửa</button>
                        <button 
                          style={{...styles.actionButton, color: '#F44336'}}
                          onClick={() => handleRemoveSpecialShop(shop.id)}
                        >
                          Xóa
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Info & Warning */}
        <div style={styles.infoBox}>
          <strong>ℹ️ Cách tính hoa hồng:</strong> Hoa hồng được tính theo thứ tự ưu tiên: 
          Cấu hình riêng cho shop → Cấu hình theo danh mục → Hoa hồng mặc định.
        </div>

        <div style={styles.warningBox}>
          <strong>⚠️ Lưu ý:</strong> Thay đổi tỷ lệ hoa hồng sẽ áp dụng cho các đơn hàng mới 
          sau thời điểm cập nhật. Các đơn hàng cũ giữ nguyên tỷ lệ cũ.
        </div>

        <div style={{ display: 'flex', gap: '15px', justifyContent: 'flex-end', marginTop: '30px' }}>
          <Button variant="outline">Hủy</Button>
          <Button variant="primary">Lưu thay đổi</Button>
        </div>
      </div>
    </div>
  );
};

export default CommissionPage;