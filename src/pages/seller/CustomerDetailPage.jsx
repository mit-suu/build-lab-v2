import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import Button from '../../components/ui/Button';
import Rating from '../../components/ui/Rating';

const CustomerDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [customer, setCustomer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('orders');
  const [note, setNote] = useState('');

  useEffect(() => {
    // Mock data - find customer by id
    setTimeout(() => {
      // Mock customer data
      const mockCustomer = {
        id: parseInt(id),
        name: 'Nguyễn Thị Thu Hương',
        email: 'huong.nguyen@email.com',
        phone: '0901234567',
        avatar: '',
        gender: 'female',
        birthday: '15/03/1998',
        address: {
          street: '123 Nguyễn Văn Cừ',
          ward: 'Phường 2',
          district: 'Quận 5',
          city: 'TP.HCM'
        },
        joinDate: '15/01/2024',
        totalOrders: 3,
        totalSpent: 2850000,
        averageRating: 4.8,
        lastOrder: '15/03/2024',
        status: 'active',
        notes: 'Khách hàng thân thiết, thường thuê váy dạ hội. Thích màu đỏ.',
        favoriteCategories: ['dress', 'aodai']
      };

      // Mock order history
      const mockOrders = [
        {
          id: 'ORD001',
          date: '15/03/2024',
          products: [
            { name: 'Đầm dạ hội đỏ', quantity: 1, price: 500000, days: 2 }
          ],
          total: 1080000,
          status: 'returned',
          paymentStatus: 'paid',
          rating: 5,
          review: 'Váy rất đẹp, chất vải sang, shop giao hàng nhanh!'
        },
        {
          id: 'ORD003',
          date: '05/03/2024',
          products: [
            { name: 'Váy đen cổ điển', quantity: 1, price: 450000, days: 2 }
          ],
          total: 980000,
          status: 'returned',
          paymentStatus: 'paid',
          rating: 4,
          review: 'Váy đẹp, nhưng hơi rộng so với size chọn.'
        },
        {
          id: 'ORD005',
          date: '20/02/2024',
          products: [
            { name: 'Áo dài đỏ', quantity: 1, price: 350000, days: 1 }
          ],
          total: 380000,
          status: 'returned',
          paymentStatus: 'paid',
          rating: 5,
          review: 'Áo dài đẹp, chất vải tốt, sẽ ủng hộ shop lần sau.'
        }
      ];

      setCustomer({
        ...mockCustomer,
        orders: mockOrders
      });
      setLoading(false);
    }, 500);
  }, [id]);

  const handleSaveNote = () => {
    if (note.trim()) {
      setCustomer({
        ...customer,
        notes: note
      });
      alert('Đã lưu ghi chú!');
    }
  };

  const getStatusBadge = (status) => {
    const badges = {
      pending: { color: '#FFC107', bg: '#FFF3CD', text: 'Chờ xác nhận' },
      confirmed: { color: '#2196F3', bg: '#E3F2FD', text: 'Đã xác nhận' },
      renting: { color: '#4CAF50', bg: '#E8F5E9', text: 'Đang thuê' },
      returned: { color: '#9E9E9E', bg: '#F5F5F5', text: 'Đã trả' },
      cancelled: { color: '#F44336', bg: '#FFEBEE', text: 'Đã hủy' }
    };
    return badges[status] || { color: '#666', bg: '#F5F5F5', text: status };
  };

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <div style={{ fontSize: '18px', color: '#666' }}>Đang tải...</div>
      </div>
    );
  }

  if (!customer) {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <h2>Không tìm thấy khách hàng</h2>
        <Button variant="primary" onClick={() => navigate('/seller/customers')}>
          Quay lại danh sách
        </Button>
      </div>
    );
  }

  const styles = {
    container: {
      backgroundColor: '#fff',
      borderRadius: '8px',
      padding: '30px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    },
    header: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '30px'
    },
    backButton: {
      marginBottom: '20px'
    },
    title: {
      fontSize: '24px',
      fontWeight: 'bold'
    },
    customerHeader: {
      display: 'flex',
      alignItems: 'center',
      gap: '30px',
      marginBottom: '30px',
      padding: '20px',
      backgroundColor: '#f9f9f9',
      borderRadius: '8px'
    },
    avatar: {
      width: '100px',
      height: '100px',
      borderRadius: '50%',
      backgroundColor: '#4DB8FF',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '40px',
      fontWeight: 'bold',
      color: '#fff'
    },
    customerInfo: {
      flex: 1
    },
    customerName: {
      fontSize: '28px',
      fontWeight: 'bold',
      marginBottom: '10px'
    },
    customerContact: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      gap: '10px',
      marginBottom: '10px'
    },
    contactItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      color: '#666'
    },
    stats: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: '15px',
      marginBottom: '30px'
    },
    statCard: {
      backgroundColor: '#f5f5f5',
      borderRadius: '8px',
      padding: '15px',
      textAlign: 'center'
    },
    statValue: {
      fontSize: '24px',
      fontWeight: 'bold',
      color: '#4DB8FF',
      marginBottom: '5px'
    },
    statLabel: {
      fontSize: '12px',
      color: '#666'
    },
    tabs: {
      display: 'flex',
      gap: '20px',
      borderBottom: '1px solid #f0f0f0',
      marginBottom: '20px'
    },
    tab: {
      padding: '10px 0',
      cursor: 'pointer',
      color: '#666',
      borderBottom: '2px solid transparent'
    },
    activeTab: {
      color: '#4DB8FF',
      borderBottomColor: '#4DB8FF',
      fontWeight: 'bold'
    },
    tabContent: {
      minHeight: '400px'
    },
    infoGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      gap: '20px'
    },
    infoSection: {
      marginBottom: '20px'
    },
    infoTitle: {
      fontSize: '16px',
      fontWeight: 'bold',
      marginBottom: '15px',
      paddingBottom: '5px',
      borderBottom: '1px solid #f0f0f0'
    },
    infoRow: {
      display: 'flex',
      marginBottom: '10px'
    },
    infoLabel: {
      width: '100px',
      color: '#666'
    },
    infoValue: {
      flex: 1,
      fontWeight: '500'
    },
    orderTable: {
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
    orderId: {
      color: '#4DB8FF',
      fontWeight: 'bold',
      textDecoration: 'none'
    },
    productList: {
      listStyle: 'none',
      padding: 0,
      margin: 0
    },
    productItem: {
      fontSize: '13px',
      marginBottom: '3px'
    },
    statusBadge: {
      padding: '4px 8px',
      borderRadius: '4px',
      fontSize: '11px',
      fontWeight: '500',
      display: 'inline-block'
    },
    reviewBox: {
      backgroundColor: '#f9f9f9',
      padding: '10px',
      borderRadius: '4px',
      fontSize: '13px',
      color: '#666',
      marginTop: '5px'
    },
    noteSection: {
      marginTop: '30px',
      padding: '20px',
      backgroundColor: '#f9f9f9',
      borderRadius: '8px'
    },
    noteTitle: {
      fontSize: '16px',
      fontWeight: 'bold',
      marginBottom: '10px'
    },
    noteInput: {
      width: '100%',
      padding: '12px',
      border: '1px solid #e0e0e0',
      borderRadius: '4px',
      marginBottom: '10px',
      resize: 'vertical',
      fontSize: '14px'
    },
    favoriteBadge: {
      display: 'inline-block',
      padding: '4px 8px',
      borderRadius: '12px',
      backgroundColor: '#4DB8FF',
      color: '#fff',
      fontSize: '11px',
      marginRight: '5px',
      marginBottom: '5px'
    }
  };

  return (
    <div>
      <div style={styles.backButton}>
        <Button variant="text" onClick={() => navigate('/seller/customers')}>
          ← Quay lại danh sách khách hàng
        </Button>
      </div>

      <div style={styles.container}>
        {/* Customer Header */}
        <div style={styles.customerHeader}>
          <div style={styles.avatar}>
            {customer.name.charAt(0)}
          </div>
          <div style={styles.customerInfo}>
            <h1 style={styles.customerName}>{customer.name}</h1>
            <div style={styles.customerContact}>
              <div style={styles.contactItem}>
                <span>✉️</span>
                <span>{customer.email}</span>
              </div>
              <div style={styles.contactItem}>
                <span>📞</span>
                <span>{customer.phone}</span>
              </div>
              <div style={styles.contactItem}>
                <span>📅</span>
                <span>Tham gia: {customer.joinDate}</span>
              </div>
              <div style={styles.contactItem}>
                <span>📍</span>
                <span>{customer.address.city}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div style={styles.stats}>
          <div style={styles.statCard}>
            <div style={styles.statValue}>{customer.totalOrders}</div>
            <div style={styles.statLabel}>Tổng đơn hàng</div>
          </div>
          <div style={styles.statCard}>
            <div style={styles.statValue}>{customer.totalSpent.toLocaleString()}đ</div>
            <div style={styles.statLabel}>Tổng chi tiêu</div>
          </div>
          <div style={styles.statCard}>
            <div style={styles.statValue}>{customer.averageRating} ★</div>
            <div style={styles.statLabel}>Đánh giá trung bình</div>
          </div>
          <div style={styles.statCard}>
            <div style={styles.statValue}>{customer.lastOrder}</div>
            <div style={styles.statLabel}>Đơn gần nhất</div>
          </div>
        </div>

        {/* Tabs */}
        <div style={styles.tabs}>
          <div 
            style={{...styles.tab, ...(activeTab === 'orders' ? styles.activeTab : {})}}
            onClick={() => setActiveTab('orders')}
          >
            Lịch sử đơn hàng
          </div>
          <div 
            style={{...styles.tab, ...(activeTab === 'info' ? styles.activeTab : {})}}
            onClick={() => setActiveTab('info')}
          >
            Thông tin chi tiết
          </div>
          <div 
            style={{...styles.tab, ...(activeTab === 'reviews' ? styles.activeTab : {})}}
            onClick={() => setActiveTab('reviews')}
          >
            Đánh giá
          </div>
        </div>

        {/* Tab Content */}
        <div style={styles.tabContent}>
          {/* Orders Tab */}
          {activeTab === 'orders' && (
            <table style={styles.orderTable}>
              <thead>
                <tr>
                  <th style={styles.th}>Mã đơn</th>
                  <th style={styles.th}>Ngày</th>
                  <th style={styles.th}>Sản phẩm</th>
                  <th style={styles.th}>Tổng tiền</th>
                  <th style={styles.th}>Trạng thái</th>
                  <th style={styles.th}>Thao tác</th>
                </tr>
              </thead>
              <tbody>
                {customer.orders.map(order => {
                  const status = getStatusBadge(order.status);
                  return (
                    <tr key={order.id}>
                      <td style={styles.td}>
                        <Link to={`/seller/orders/${order.id}`} style={styles.orderId}>
                          #{order.id}
                        </Link>
                      </td>
                      <td style={styles.td}>{order.date}</td>
                      <td style={styles.td}>
                        <ul style={styles.productList}>
                          {order.products.map((p, idx) => (
                            <li key={idx} style={styles.productItem}>
                              {p.name} x{p.quantity} ({p.days} ngày)
                            </li>
                          ))}
                        </ul>
                      </td>
                      <td style={styles.td}>
                        <strong>{order.total.toLocaleString()}đ</strong>
                      </td>
                      <td style={styles.td}>
                        <span style={{...styles.statusBadge, backgroundColor: status.bg, color: status.color}}>
                          {status.text}
                        </span>
                      </td>
                      <td style={styles.td}>
                        <Link to={`/seller/orders/${order.id}`}>
                          <Button variant="text" size="sm">Chi tiết</Button>
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}

          {/* Info Tab */}
          {activeTab === 'info' && (
            <div style={styles.infoGrid}>
              <div>
                <div style={styles.infoSection}>
                  <h3 style={styles.infoTitle}>Thông tin cá nhân</h3>
                  <div style={styles.infoRow}>
                    <span style={styles.infoLabel}>Giới tính:</span>
                    <span style={styles.infoValue}>
                      {customer.gender === 'male' ? 'Nam' : 'Nữ'}
                    </span>
                  </div>
                  <div style={styles.infoRow}>
                    <span style={styles.infoLabel}>Ngày sinh:</span>
                    <span style={styles.infoValue}>{customer.birthday}</span>
                  </div>
                  <div style={styles.infoRow}>
                    <span style={styles.infoLabel}>Email:</span>
                    <span style={styles.infoValue}>{customer.email}</span>
                  </div>
                  <div style={styles.infoRow}>
                    <span style={styles.infoLabel}>SĐT:</span>
                    <span style={styles.infoValue}>{customer.phone}</span>
                  </div>
                </div>

                <div style={styles.infoSection}>
                  <h3 style={styles.infoTitle}>Địa chỉ</h3>
                  <div style={styles.infoRow}>
                    <span style={styles.infoLabel}>Địa chỉ:</span>
                    <span style={styles.infoValue}>{customer.address.street}</span>
                  </div>
                  <div style={styles.infoRow}>
                    <span style={styles.infoLabel}>Phường/Xã:</span>
                    <span style={styles.infoValue}>{customer.address.ward}</span>
                  </div>
                  <div style={styles.infoRow}>
                    <span style={styles.infoLabel}>Quận/Huyện:</span>
                    <span style={styles.infoValue}>{customer.address.district}</span>
                  </div>
                  <div style={styles.infoRow}>
                    <span style={styles.infoLabel}>Tỉnh/TP:</span>
                    <span style={styles.infoValue}>{customer.address.city}</span>
                  </div>
                </div>
              </div>

              <div>
                <div style={styles.infoSection}>
                  <h3 style={styles.infoTitle}>Sở thích</h3>
                  <div style={styles.infoRow}>
                    <span style={styles.infoLabel}>Danh mục yêu thích:</span>
                    <div style={styles.infoValue}>
                      {customer.favoriteCategories.map(cat => (
                        <span key={cat} style={styles.favoriteBadge}>
                          {cat === 'dress' ? 'Váy dạ hội' :
                           cat === 'cosplay' ? 'Cosplay' :
                           cat === 'aodai' ? 'Áo dài' : cat}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div style={styles.infoSection}>
                  <h3 style={styles.infoTitle}>Thống kê</h3>
                  <div style={styles.infoRow}>
                    <span style={styles.infoLabel}>Tổng đơn:</span>
                    <span style={styles.infoValue}>{customer.totalOrders}</span>
                  </div>
                  <div style={styles.infoRow}>
                    <span style={styles.infoLabel}>Tổng chi:</span>
                    <span style={styles.infoValue}>{customer.totalSpent.toLocaleString()}đ</span>
                  </div>
                  <div style={styles.infoRow}>
                    <span style={styles.infoLabel}>Đơn trung bình:</span>
                    <span style={styles.infoValue}>
                      {Math.round(customer.totalSpent / customer.totalOrders).toLocaleString()}đ
                    </span>
                  </div>
                  <div style={styles.infoRow}>
                    <span style={styles.infoLabel}>Lần cuối:</span>
                    <span style={styles.infoValue}>{customer.lastOrder}</span>
                  </div>
                </div>

                <div style={styles.infoSection}>
                  <h3 style={styles.infoTitle}>Đánh giá</h3>
                  <div style={styles.infoRow}>
                    <span style={styles.infoLabel}>Trung bình:</span>
                    <span style={styles.infoValue}>
                      <Rating value={customer.averageRating} />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Reviews Tab */}
          {activeTab === 'reviews' && (
            <div>
              {customer.orders.filter(o => o.rating).map(order => (
                <div key={order.id} style={{
                  padding: '15px',
                  border: '1px solid #f0f0f0',
                  borderRadius: '8px',
                  marginBottom: '15px'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                    <div>
                      <Link to={`/seller/orders/${order.id}`} style={styles.orderId}>
                        #{order.id}
                      </Link>
                      <span style={{ marginLeft: '10px', color: '#666' }}>{order.date}</span>
                    </div>
                    <Rating value={order.rating} />
                  </div>
                  <div style={styles.reviewBox}>
                    {order.review}
                  </div>
                  <div style={{ marginTop: '10px', fontSize: '12px', color: '#999' }}>
                    Sản phẩm: {order.products.map(p => p.name).join(', ')}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Notes Section */}
        <div style={styles.noteSection}>
          <h3 style={styles.noteTitle}>Ghi chú về khách hàng</h3>
          <textarea
            placeholder="Thêm ghi chú về khách hàng (sở thích, lưu ý đặc biệt...)"
            style={styles.noteInput}
            rows={3}
            value={note || customer.notes}
            onChange={(e) => setNote(e.target.value)}
          />
          <Button variant="primary" onClick={handleSaveNote}>
            Lưu ghi chú
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CustomerDetailPage;