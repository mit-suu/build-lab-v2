import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MOCK_USERS } from '../../constants/mockData';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';

const CustomersPage = () => {
  const [customers, setCustomers] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  useEffect(() => {
    // Mock data - combine buyers with some additional fields
    const mockCustomers = MOCK_USERS.buyers.map((buyer, index) => ({
      ...buyer,
      totalOrders: [3, 2, 1, 4][index % 4],
      totalSpent: [2850000, 3820000, 980000, 4560000][index % 4],
      lastOrder: ['15/03/2024', '10/03/2024', '05/03/2024', '20/03/2024'][index % 4],
      favoriteProducts: ['Đầm dạ hội đỏ', 'Cosplay Nezuko', 'Váy đen cổ điển']
    }));
    setCustomers(mockCustomers);
  }, []);

  const filteredCustomers = customers.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.phone.includes(searchQuery)
  );

  const styles = {
    container: {
      display: 'grid',
      gridTemplateColumns: '1fr 400px',
      gap: '20px'
    },
    mainContent: {
      backgroundColor: '#fff',
      borderRadius: '8px',
      padding: '20px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    },
    sidebar: {
      backgroundColor: '#fff',
      borderRadius: '8px',
      padding: '20px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      height: 'fit-content'
    },
    header: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '20px'
    },
    title: {
      fontSize: '20px',
      fontWeight: 'bold'
    },
    searchBox: {
      marginBottom: '20px'
    },
    stats: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: '15px',
      marginBottom: '20px'
    },
    statCard: {
      backgroundColor: '#f5f5f5',
      borderRadius: '8px',
      padding: '15px',
      textAlign: 'center'
    },
    statValue: {
      fontSize: '20px',
      fontWeight: 'bold',
      color: '#4DB8FF',
      marginBottom: '5px'
    },
    statLabel: {
      fontSize: '12px',
      color: '#666'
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
      borderBottom: '1px solid #f0f0f0',
      cursor: 'pointer'
    },
    selectedRow: {
      backgroundColor: '#fff5f5'
    },
    customerAvatar: {
      width: '40px',
      height: '40px',
      borderRadius: '50%',
      backgroundColor: '#f0f0f0',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '16px',
      fontWeight: 'bold',
      color: '#666'
    },
    customerInfo: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px'
    },
    badge: {
      padding: '4px 8px',
      borderRadius: '4px',
      fontSize: '11px',
      fontWeight: '500'
    },
    vipBadge: {
      backgroundColor: '#FFD700',
      color: '#333'
    },
    regularBadge: {
      backgroundColor: '#E0E0E0',
      color: '#666'
    },
    detailHeader: {
      display: 'flex',
      alignItems: 'center',
      gap: '15px',
      marginBottom: '20px'
    },
    detailAvatar: {
      width: '80px',
      height: '80px',
      borderRadius: '50%',
      backgroundColor: '#f0f0f0',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '32px',
      fontWeight: 'bold',
      color: '#666'
    },
    detailName: {
      fontSize: '20px',
      fontWeight: 'bold',
      marginBottom: '5px'
    },
    detailContact: {
      color: '#666',
      fontSize: '14px',
      marginBottom: '3px'
    },
    infoSection: {
      marginBottom: '20px'
    },
    infoTitle: {
      fontSize: '16px',
      fontWeight: 'bold',
      marginBottom: '10px',
      paddingBottom: '5px',
      borderBottom: '1px solid #f0f0f0'
    },
    infoRow: {
      display: 'flex',
      marginBottom: '8px'
    },
    infoLabel: {
      width: '100px',
      color: '#666'
    },
    infoValue: {
      flex: 1,
      fontWeight: '500'
    },
    orderItem: {
      display: 'flex',
      justifyContent: 'space-between',
      padding: '10px',
      backgroundColor: '#f9f9f9',
      borderRadius: '4px',
      marginBottom: '8px'
    },
    noteInput: {
      width: '100%',
      padding: '10px',
      border: '1px solid #e0e0e0',
      borderRadius: '4px',
      marginBottom: '10px',
      resize: 'vertical'
    }
  };

  return (
    <div>
      <div style={styles.header}>
        <h2 style={styles.title}>Quản lý khách hàng</h2>
        <Button variant="outline">Xuất danh sách</Button>
      </div>

      {/* Stats */}
      <div style={styles.stats}>
        <div style={styles.statCard}>
          <div style={styles.statValue}>{customers.length}</div>
          <div style={styles.statLabel}>Tổng khách hàng</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statValue}>12</div>
          <div style={styles.statLabel}>Khách mới (tháng)</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statValue}>35%</div>
          <div style={styles.statLabel}>Tỉ lệ quay lại</div>
        </div>
      </div>

      <div style={styles.container}>
        {/* Customer List */}
        <div style={styles.mainContent}>
          <div style={styles.searchBox}>
            <Input
              placeholder="Tìm kiếm theo tên, email, SĐT..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Khách hàng</th>
                <th style={styles.th}>SĐT</th>
                <th style={styles.th}>Số đơn</th>
                <th style={styles.th}>Tổng chi</th>
                <th style={styles.th}>Lần cuối</th>
                <th style={styles.th}>Hạng</th>
              </tr>
            </thead>
            <tbody>
              {filteredCustomers.map((customer, index) => (
                <tr 
                  key={customer.id}
                  style={{
                    ...styles.td,
                    ...(selectedCustomer?.id === customer.id ? styles.selectedRow : {})
                  }}
                  onClick={() => setSelectedCustomer(customer)}
                >
                  <td style={styles.td}>
                    <div style={styles.customerInfo}>
                      <div style={styles.customerAvatar}>
                        {customer.name.charAt(0)}
                      </div>
                      <div>
                        <div style={{ fontWeight: '500' }}>{customer.name}</div>
                        <div style={{ fontSize: '12px', color: '#666' }}>{customer.email}</div>
                      </div>
                    </div>
                  </td>
                  <td style={styles.td}>{customer.phone}</td>
                  <td style={styles.td}>{customer.totalOrders}</td>
                  <td style={styles.td}>
                    <strong>{customer.totalSpent.toLocaleString()}đ</strong>
                  </td>
                  <td style={styles.td}>{customer.lastOrder}</td>
                  <td style={styles.td}>
                    <span style={{
                      ...styles.badge,
                      ...(customer.totalSpent > 3000000 ? styles.vipBadge : styles.regularBadge)
                    }}>
                      {customer.totalSpent > 3000000 ? 'VIP' : 'Thường'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Customer Detail */}
        <div style={styles.sidebar}>
          {selectedCustomer ? (
            <div>
              <div style={styles.detailHeader}>
                <div style={styles.detailAvatar}>
                  {selectedCustomer.name.charAt(0)}
                </div>
                <div>
                  <div style={styles.detailName}>{selectedCustomer.name}</div>
                  <div style={styles.detailContact}>{selectedCustomer.email}</div>
                  <div style={styles.detailContact}>{selectedCustomer.phone}</div>
                </div>
              </div>

              <div style={styles.infoSection}>
                <h4 style={styles.infoTitle}>Thông tin chung</h4>
                <div style={styles.infoRow}>
                  <span style={styles.infoLabel}>Ngày sinh:</span>
                  <span style={styles.infoValue}>{selectedCustomer.birthday || 'Chưa cập nhật'}</span>
                </div>
                <div style={styles.infoRow}>
                  <span style={styles.infoLabel}>Giới tính:</span>
                  <span style={styles.infoValue}>
                    {selectedCustomer.gender === 'male' ? 'Nam' : 'Nữ'}
                  </span>
                </div>
                <div style={styles.infoRow}>
                  <span style={styles.infoLabel}>Địa chỉ:</span>
                  <span style={styles.infoValue}>
                    {selectedCustomer.address?.street || 'Chưa cập nhật'}
                  </span>
                </div>
              </div>

              <div style={styles.infoSection}>
                <h4 style={styles.infoTitle}>Thống kê</h4>
                <div style={styles.infoRow}>
                  <span style={styles.infoLabel}>Tổng đơn:</span>
                  <span style={styles.infoValue}>{selectedCustomer.totalOrders}</span>
                </div>
                <div style={styles.infoRow}>
                  <span style={styles.infoLabel}>Tổng chi:</span>
                  <span style={styles.infoValue}>{selectedCustomer.totalSpent.toLocaleString()}đ</span>
                </div>
                <div style={styles.infoRow}>
                  <span style={styles.infoLabel}>Lần cuối:</span>
                  <span style={styles.infoValue}>{selectedCustomer.lastOrder}</span>
                </div>
              </div>

              <div style={styles.infoSection}>
                <h4 style={styles.infoTitle}>Lịch sử đơn hàng</h4>
                <div style={styles.orderItem}>
                  <span>#ORD001 - Đầm dạ hội đỏ</span>
                  <span style={{ color: '#4DB8FF' }}>1.080.000đ</span>
                </div>
                <div style={styles.orderItem}>
                  <span>#ORD003 - Váy đen cổ điển</span>
                  <span style={{ color: '#4DB8FF' }}>980.000đ</span>
                </div>
              </div>

              <div style={styles.infoSection}>
                <h4 style={styles.infoTitle}>Sản phẩm yêu thích</h4>
                {selectedCustomer.favoriteProducts?.map((product, idx) => (
                  <div key={idx} style={{ marginBottom: '5px', fontSize: '14px' }}>
                    • {product}
                  </div>
                ))}
              </div>

              <div style={styles.infoSection}>
                <h4 style={styles.infoTitle}>Ghi chú</h4>
                <textarea
                  placeholder="Thêm ghi chú về khách hàng..."
                  style={styles.noteInput}
                  rows={3}
                />
                <Button variant="primary" size="sm">Lưu ghi chú</Button>
              </div>

              <Button variant="outline" fullWidth style={{ marginTop: '10px' }}>
                Gửi thông báo
              </Button>
            </div>
          ) : (
            <div style={{ textAlign: 'center', color: '#666', padding: '30px 0' }}>
              <p>Chọn một khách hàng để xem chi tiết</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CustomersPage;