import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

const FinancePage = () => {
  const [timeRange, setTimeRange] = useState('month');
  const [financeData, setFinanceData] = useState({
    revenue: 0,
    orders: 0,
    commission: 0,
    netRevenue: 0,
    pendingWithdraw: 0,
    balance: 0
  });

  useEffect(() => {
    // Mock data - replace with API call
    setFinanceData({
      revenue: 32450000,
      orders: 156,
      commission: 3245000,
      netRevenue: 29205000,
      pendingWithdraw: 5000000,
      balance: 24205000
    });
  }, [timeRange]);

  const styles = {
    container: {
      display: 'flex',
      flexDirection: 'column',
      gap: '20px'
    },
    statsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: '20px'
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
      fontSize: '24px',
      fontWeight: 'bold',
      color: '#333'
    },
    statSub: {
      fontSize: '12px',
      color: '#4CAF50',
      marginTop: '5px'
    },
    row: {
      display: 'grid',
      gridTemplateColumns: '2fr 1fr',
      gap: '20px'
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
    timeRangeTabs: {
      display: 'flex',
      gap: '10px'
    },
    timeTab: {
      padding: '5px 10px',
      borderRadius: '4px',
      cursor: 'pointer',
      fontSize: '14px'
    },
    activeTab: {
      backgroundColor: '#4DB8FF',
      color: '#fff'
    },
    chart: {
      height: '300px',
      backgroundColor: '#f5f5f5',
      borderRadius: '4px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: '20px'
    },
    transactionTable: {
      width: '100%',
      borderCollapse: 'collapse'
    },
    th: {
      textAlign: 'left',
      padding: '10px',
      backgroundColor: '#f5f5f5',
      fontWeight: '500',
      fontSize: '14px'
    },
    td: {
      padding: '10px',
      borderBottom: '1px solid #f0f0f0'
    },
    statusBadge: {
      padding: '4px 8px',
      borderRadius: '4px',
      fontSize: '12px',
      fontWeight: '500'
    },
    success: {
      backgroundColor: '#E8F5E9',
      color: '#4CAF50'
    },
    pending: {
      backgroundColor: '#FFF3CD',
      color: '#FFC107'
    },
    withdrawCard: {
      backgroundColor: '#f9f9f9',
      borderRadius: '8px',
      padding: '20px'
    },
    balance: {
      fontSize: '32px',
      fontWeight: 'bold',
      color: '#4DB8FF',
      marginBottom: '10px'
    },
    balanceLabel: {
      fontSize: '14px',
      color: '#666',
      marginBottom: '20px'
    },
    withdrawForm: {
      display: 'flex',
      flexDirection: 'column',
      gap: '15px'
    },
    withdrawNote: {
      fontSize: '12px',
      color: '#999',
      marginTop: '10px'
    }
  };

  return (
    <div style={styles.container}>
      {/* Stats Cards */}
      <div style={styles.statsGrid}>
        <div style={styles.statCard}>
          <div style={styles.statTitle}>Doanh thu</div>
          <div style={styles.statValue}>{financeData.revenue.toLocaleString()}đ</div>
          <div style={styles.statSub}>{financeData.orders} đơn hàng</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statTitle}>Hoa hồng (10%)</div>
          <div style={styles.statValue}>{financeData.commission.toLocaleString()}đ</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statTitle}>Doanh thu thuần</div>
          <div style={styles.statValue}>{financeData.netRevenue.toLocaleString()}đ</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statTitle}>Số dư khả dụng</div>
          <div style={styles.statValue}>{financeData.balance.toLocaleString()}đ</div>
          <div style={styles.statSub}>Đang chờ: {financeData.pendingWithdraw.toLocaleString()}đ</div>
        </div>
      </div>

      {/* Revenue Chart & Withdraw */}
      <div style={styles.row}>
        {/* Revenue Chart */}
        <div style={styles.card}>
          <div style={styles.cardHeader}>
            <h3 style={styles.cardTitle}>Biểu đồ doanh thu</h3>
            <div style={styles.timeRangeTabs}>
              <button 
                style={{...styles.timeTab, ...(timeRange === 'week' ? styles.activeTab : {})}}
                onClick={() => setTimeRange('week')}
              >
                Tuần
              </button>
              <button 
                style={{...styles.timeTab, ...(timeRange === 'month' ? styles.activeTab : {})}}
                onClick={() => setTimeRange('month')}
              >
                Tháng
              </button>
              <button 
                style={{...styles.timeTab, ...(timeRange === 'year' ? styles.activeTab : {})}}
                onClick={() => setTimeRange('year')}
              >
                Năm
              </button>
            </div>
          </div>
          <div style={styles.chart}>
            [Biểu đồ doanh thu - {timeRange === 'week' ? '7 ngày qua' : timeRange === 'month' ? '30 ngày qua' : '12 tháng qua'}]
          </div>
        </div>

        {/* Withdraw Card */}
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Rút tiền</h3>
          <div style={styles.withdrawCard}>
            <div style={styles.balance}>
              {financeData.balance.toLocaleString()}đ
            </div>
            <div style={styles.balanceLabel}>Số dư khả dụng</div>
            
            <div style={styles.withdrawForm}>
              <Input
                label="Số tiền muốn rút"
                type="number"
                placeholder="Nhập số tiền"
              />
              <select
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid #e0e0e0',
                  borderRadius: '4px'
                }}
              >
                <option value="">Chọn tài khoản nhận</option>
                <option value="1">Vietcombank - 1234 **** 5678</option>
                <option value="2">MoMo - 0901234567</option>
              </select>
              <Button variant="primary" fullWidth>
                Yêu cầu rút tiền
              </Button>
              <div style={styles.withdrawNote}>
                * Thời gian xử lý: 1-2 ngày làm việc
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Transactions */}
      <div style={styles.card}>
        <div style={styles.cardHeader}>
          <h3 style={styles.cardTitle}>Giao dịch gần đây</h3>
          <Link to="/seller/transactions" style={{ color: '#4DB8FF', textDecoration: 'none' }}>
            Xem tất cả →
          </Link>
        </div>
        
        <table style={styles.transactionTable}>
          <thead>
            <tr>
              <th style={styles.th}>Mã giao dịch</th>
              <th style={styles.th}>Thời gian</th>
              <th style={styles.th}>Mô tả</th>
              <th style={styles.th}>Số tiền</th>
              <th style={styles.th}>Trạng thái</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={styles.td}>#TXN001</td>
              <td style={styles.td}>15/03/2024 14:30</td>
              <td style={styles.td}>Đơn hàng #ORD001</td>
              <td style={styles.td}>+1.080.000đ</td>
              <td style={styles.td}>
                <span style={{...styles.statusBadge, ...styles.success}}>Thành công</span>
              </td>
            </tr>
            <tr>
              <td style={styles.td}>#TXN002</td>
              <td style={styles.td}>14/03/2024 09:15</td>
              <td style={styles.td}>Đơn hàng #ORD002</td>
              <td style={styles.td}>+2.540.000đ</td>
              <td style={styles.td}>
                <span style={{...styles.statusBadge, ...styles.success}}>Thành công</span>
              </td>
            </tr>
            <tr>
              <td style={styles.td}>#TXN003</td>
              <td style={styles.td}>13/03/2024 16:20</td>
              <td style={styles.td}>Rút tiền về ngân hàng</td>
              <td style={styles.td}>-5.000.000đ</td>
              <td style={styles.td}>
                <span style={{...styles.statusBadge, ...styles.pending}}>Đang xử lý</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default FinancePage;