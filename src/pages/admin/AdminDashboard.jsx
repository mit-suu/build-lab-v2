import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Button from '../../components/ui/Button';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalShops: 0,
    pendingShops: 0,
    totalUsers: 0,
    totalOrders: 0,
    totalRevenue: 0,
    pendingWithdraw: 0,
    activeDisputes: 0
  });

  const [recentActivities, setRecentActivities] = useState([]);
  const [recentShops, setRecentShops] = useState([]);

  useEffect(() => {
    // Mock data
    setStats({
      totalShops: 156,
      pendingShops: 12,
      totalUsers: 2345,
      totalOrders: 1234,
      totalRevenue: 456789000,
      pendingWithdraw: 15000000,
      activeDisputes: 5
    });

    setRecentActivities([
      { id: 1, type: 'shop', action: 'đăng ký mới', user: 'Minh Anh Style', time: '5 phút trước' },
      { id: 2, type: 'withdraw', action: 'yêu cầu rút tiền', user: 'Cosplay Factory', amount: '5.000.000đ', time: '15 phút trước' },
      { id: 3, type: 'dispute', action: 'khiếu nại mới', user: 'Nguyễn Thị Thu Hương', time: '1 giờ trước' },
      { id: 4, type: 'shop', action: 'cập nhật thông tin', user: 'Áo Dài Xinh', time: '2 giờ trước' },
      { id: 5, type: 'payment', action: 'thanh toán hoa hồng', user: 'Shop 123', amount: '2.500.000đ', time: '3 giờ trước' }
    ]);

    setRecentShops([
      { id: 1, name: 'Minh Anh Style', owner: 'Bích Nhân', status: 'pending', date: '15/03/2024' },
      { id: 2, name: 'Cosplay Factory', owner: 'Trần Văn Nam', status: 'pending', date: '14/03/2024' },
      { id: 3, name: 'Áo Dài Xinh', owner: 'Lê Thị Mai', status: 'active', date: '13/03/2024' },
      { id: 4, name: 'Váy Đẹp Sài Gòn', owner: 'Phạm Văn An', status: 'active', date: '12/03/2024' }
    ]);
  }, []);

  const styles = {
    statsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: '20px',
      marginBottom: '30px'
    },
    statCard: {
      backgroundColor: '#fff',
      borderRadius: '8px',
      padding: '20px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    },
    statTitle: {
      fontSize: '14px',
      color: '#666',
      marginBottom: '10px'
    },
    statValue: {
      fontSize: '28px',
      fontWeight: 'bold',
      color: '#333',
      marginBottom: '5px'
    },
    statSub: {
      fontSize: '12px',
      color: '#4CAF50'
    },
    row: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '20px',
      marginBottom: '20px'
    },
    card: {
      backgroundColor: '#fff',
      borderRadius: '8px',
      padding: '20px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    },
    cardHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '20px'
    },
    cardTitle: {
      fontSize: '18px',
      fontWeight: 'bold'
    },
    viewAll: {
      color: '#4DB8FF',
      textDecoration: 'none',
      fontSize: '14px'
    },
    activityList: {
      listStyle: 'none',
      padding: 0
    },
    activityItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      padding: '12px 0',
      borderBottom: '1px solid #f0f0f0'
    },
    activityIcon: {
      width: '36px',
      height: '36px',
      borderRadius: '50%',
      backgroundColor: '#f5f5f5',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '18px'
    },
    activityContent: {
      flex: 1
    },
    activityText: {
      fontSize: '14px',
      marginBottom: '3px'
    },
    activityTime: {
      fontSize: '11px',
      color: '#999'
    },
    shopTable: {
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
    statusBadge: {
      padding: '4px 8px',
      borderRadius: '4px',
      fontSize: '11px',
      fontWeight: '500'
    },
    pending: {
      backgroundColor: '#FFF3CD',
      color: '#FFC107'
    },
    active: {
      backgroundColor: '#E8F5E9',
      color: '#4CAF50'
    },
    actionButton: {
      padding: '4px 8px',
      borderRadius: '4px',
      border: '1px solid #e0e0e0',
      backgroundColor: '#fff',
      cursor: 'pointer',
      fontSize: '12px'
    },
    chart: {
      height: '300px',
      backgroundColor: '#f9f9f9',
      borderRadius: '4px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#999'
    },
    quickActions: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      gap: '10px',
      marginTop: '20px'
    }
  };

  return (
    <div>
      {/* Stats Cards */}
      <div style={styles.statsGrid}>
        <div style={styles.statCard}>
          <div style={styles.statTitle}>Tổng số shop</div>
          <div style={styles.statValue}>{stats.totalShops}</div>
          <div style={styles.statSub}>+12 chờ duyệt</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statTitle}>Người dùng</div>
          <div style={styles.statValue}>{stats.totalUsers}</div>
          <div style={styles.statSub}>+45 trong tháng</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statTitle}>Doanh thu nền tảng</div>
          <div style={styles.statValue}>{stats.totalRevenue.toLocaleString()}đ</div>
          <div style={styles.statSub}>Tháng này</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statTitle}>Khiếu nại</div>
          <div style={styles.statValue}>{stats.activeDisputes}</div>
          <div style={styles.statSub}>đang chờ xử lý</div>
        </div>
      </div>

      {/* Revenue Chart & Activities */}
      <div style={styles.row}>
        <div style={styles.card}>
          <div style={styles.cardHeader}>
            <h3 style={styles.cardTitle}>Doanh thu theo tháng</h3>
            <select style={{ padding: '5px', border: '1px solid #e0e0e0', borderRadius: '4px' }}>
              <option>2024</option>
              <option>2023</option>
            </select>
          </div>
          <div style={styles.chart}>
            [Biểu đồ doanh thu]
          </div>
        </div>

        <div style={styles.card}>
          <div style={styles.cardHeader}>
            <h3 style={styles.cardTitle}>Hoạt động gần đây</h3>
            <Link to="/admin/logs" style={styles.viewAll}>Xem tất cả</Link>
          </div>
          <ul style={styles.activityList}>
            {recentActivities.map(activity => (
              <li key={activity.id} style={styles.activityItem}>
                <div style={styles.activityIcon}>
                  {activity.type === 'shop' ? '🏪' : 
                   activity.type === 'withdraw' ? '💰' : 
                   activity.type === 'dispute' ? '⚠️' : '💳'}
                </div>
                <div style={styles.activityContent}>
                  <div style={styles.activityText}>
                    <strong>{activity.user}</strong> {activity.action}
                    {activity.amount && ` - ${activity.amount}`}
                  </div>
                  <div style={styles.activityTime}>{activity.time}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Recent Shops */}
      <div style={styles.card}>
        <div style={styles.cardHeader}>
          <h3 style={styles.cardTitle}>Shop đăng ký gần đây</h3>
          <Link to="/admin/shops/approval" style={styles.viewAll}>Xem tất cả</Link>
        </div>

        <table style={styles.shopTable}>
          <thead>
            <tr>
              <th style={styles.th}>Tên shop</th>
              <th style={styles.th}>Chủ shop</th>
              <th style={styles.th}>Ngày đăng ký</th>
              <th style={styles.th}>Trạng thái</th>
              <th style={styles.th}>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {recentShops.map(shop => (
              <tr key={shop.id}>
                <td style={styles.td}>{shop.name}</td>
                <td style={styles.td}>{shop.owner}</td>
                <td style={styles.td}>{shop.date}</td>
                <td style={styles.td}>
                  <span style={{
                    ...styles.statusBadge,
                    ...(shop.status === 'pending' ? styles.pending : styles.active)
                  }}>
                    {shop.status === 'pending' ? 'Chờ duyệt' : 'Hoạt động'}
                  </span>
                </td>
                <td style={styles.td}>
                  <button style={styles.actionButton}>
                    {shop.status === 'pending' ? 'Duyệt' : 'Xem'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Quick Actions */}
      <div style={styles.quickActions}>
        <Button variant="primary">Duyệt shop mới (12)</Button>
        <Button variant="outline">Xử lý khiếu nại (5)</Button>
        <Button variant="outline">Duyệt rút tiền (3)</Button>
        <Button variant="outline">Tạo sự kiện mới</Button>
      </div>
    </div>
  );
};

export default AdminDashboard;