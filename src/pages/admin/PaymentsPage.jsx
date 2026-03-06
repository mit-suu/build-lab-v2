import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

const PaymentsPage = () => {
  const [payments, setPayments] = useState([]);
  const [filteredPayments, setFilteredPayments] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [dateRange, setDateRange] = useState({
    from: '',
    to: ''
  });

  useEffect(() => {
    // Mock data
    setPayments([
      {
        id: 'PAY001',
        orderId: 'ORD001',
        shopId: 101,
        shopName: 'Minh Anh Style',
        customerName: 'Nguyễn Thị Thu Hương',
        amount: 1080000,
        commission: 108000,
        netAmount: 972000,
        method: 'vnpay',
        status: 'completed',
        createdAt: '15/03/2024 14:30',
        completedAt: '15/03/2024 14:32',
        transactionId: 'VNPAY123456789'
      },
      {
        id: 'PAY002',
        orderId: 'ORD002',
        shopId: 102,
        shopName: 'Cosplay Factory',
        customerName: 'Ngô Hằng',
        amount: 2540000,
        commission: 254000,
        netAmount: 2286000,
        method: 'momo',
        status: 'completed',
        createdAt: '14/03/2024 09:15',
        completedAt: '14/03/2024 09:16',
        transactionId: 'MOMO987654321'
      },
      {
        id: 'PAY003',
        orderId: 'ORD003',
        shopId: 101,
        shopName: 'Minh Anh Style',
        customerName: 'Trần Văn Nam',
        amount: 980000,
        commission: 98000,
        netAmount: 882000,
        method: 'bank_transfer',
        status: 'pending',
        createdAt: '13/03/2024 16:20',
        completedAt: null,
        transactionId: 'BANK123456'
      },
      {
        id: 'PAY004',
        orderId: 'ORD004',
        shopId: 103,
        shopName: 'Áo Dài Xinh',
        customerName: 'Lê Thị Mai',
        amount: 1450000,
        commission: 145000,
        netAmount: 1305000,
        method: 'vnpay',
        status: 'completed',
        createdAt: '12/03/2024 11:45',
        completedAt: '12/03/2024 11:47',
        transactionId: 'VNPAY456789123'
      },
      {
        id: 'PAY005',
        orderId: 'ORD005',
        shopId: 101,
        shopName: 'Minh Anh Style',
        customerName: 'Phạm Văn An',
        amount: 630000,
        commission: 63000,
        netAmount: 567000,
        method: 'momo',
        status: 'failed',
        createdAt: '11/03/2024 10:30',
        completedAt: null,
        transactionId: 'MOMO123456789',
        failReason: 'Khách hàng hủy giao dịch'
      },
      {
        id: 'PAY006',
        orderId: 'ORD006',
        shopId: 102,
        shopName: 'Cosplay Factory',
        customerName: 'Nguyễn Văn An',
        amount: 1890000,
        commission: 189000,
        netAmount: 1701000,
        method: 'vnpay',
        status: 'completed',
        createdAt: '10/03/2024 15:20',
        completedAt: '10/03/2024 15:22',
        transactionId: 'VNPAY789123456'
      }
    ]);
  }, []);

  useEffect(() => {
    let filtered = [...payments];
    
    if (searchQuery) {
      filtered = filtered.filter(p => 
        p.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.orderId.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.shopName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.transactionId?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    if (statusFilter !== 'all') {
      filtered = filtered.filter(p => p.status === statusFilter);
    }
    
    if (dateRange.from) {
      filtered = filtered.filter(p => {
        const paymentDate = p.createdAt.split(' ')[0].split('/').reverse().join('-');
        return paymentDate >= dateRange.from;
      });
    }
    
    if (dateRange.to) {
      filtered = filtered.filter(p => {
        const paymentDate = p.createdAt.split(' ')[0].split('/').reverse().join('-');
        return paymentDate <= dateRange.to;
      });
    }
    
    setFilteredPayments(filtered);
  }, [searchQuery, statusFilter, dateRange, payments]);

  const getStatusBadge = (status) => {
    const badges = {
      completed: { color: '#4CAF50', bg: '#E8F5E9', text: 'Thành công' },
      pending: { color: '#FFC107', bg: '#FFF3CD', text: 'Chờ xử lý' },
      failed: { color: '#F44336', bg: '#FFEBEE', text: 'Thất bại' },
      refunded: { color: '#9E9E9E', bg: '#F5F5F5', text: 'Đã hoàn' }
    };
    return badges[status] || { color: '#666', bg: '#F5F5F5', text: status };
  };

  const getMethodIcon = (method) => {
    const icons = {
      vnpay: '🏦',
      momo: '📱',
      bank_transfer: '💳',
      cash: '💵'
    };
    return icons[method] || '💰';
  };

  const getMethodName = (method) => {
    const names = {
      vnpay: 'VNPay',
      momo: 'MoMo',
      bank_transfer: 'Chuyển khoản',
      cash: 'Tiền mặt'
    };
    return names[method] || method;
  };

  const styles = {
    container: {
      backgroundColor: '#fff',
      borderRadius: '8px',
      padding: '20px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    },
    header: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '20px'
    },
    title: {
      fontSize: '24px',
      fontWeight: 'bold'
    },
    stats: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: '20px',
      marginBottom: '30px'
    },
    statCard: {
      backgroundColor: '#f5f5f5',
      borderRadius: '8px',
      padding: '20px',
      textAlign: 'center'
    },
    statValue: {
      fontSize: '28px',
      fontWeight: 'bold',
      color: '#4DB8FF',
      marginBottom: '5px'
    },
    statLabel: {
      fontSize: '14px',
      color: '#666'
    },
    filters: {
      display: 'flex',
      gap: '15px',
      marginBottom: '20px',
      flexWrap: 'wrap'
    },
    searchBox: {
      flex: 2,
      minWidth: '300px'
    },
    filterTabs: {
      display: 'flex',
      gap: '10px',
      flex: 1
    },
    filterTab: {
      padding: '8px 16px',
      borderRadius: '4px',
      cursor: 'pointer',
      backgroundColor: '#f5f5f5',
      whiteSpace: 'nowrap',
      border: 'none',
      fontSize: '14px'
    },
    activeFilter: {
      backgroundColor: '#4DB8FF',
      color: '#fff'
    },
    dateRange: {
      display: 'flex',
      gap: '10px',
      flex: 2
    },
    dateInput: {
      flex: 1,
      padding: '8px 12px',
      border: '1px solid #e0e0e0',
      borderRadius: '4px',
      fontSize: '14px'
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
    paymentId: {
      fontWeight: 'bold',
      color: '#4DB8FF'
    },
    orderId: {
      color: '#2196F3',
      textDecoration: 'none'
    },
    shopInfo: {
      fontWeight: '500'
    },
    methodBadge: {
      display: 'flex',
      alignItems: 'center',
      gap: '5px',
      fontSize: '13px'
    },
    statusBadge: {
      padding: '4px 8px',
      borderRadius: '4px',
      fontSize: '11px',
      fontWeight: '500',
      display: 'inline-block'
    },
    amount: {
      fontWeight: 'bold'
    },
    commission: {
      fontSize: '12px',
      color: '#666'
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
    pagination: {
      display: 'flex',
      justifyContent: 'center',
      gap: '10px',
      marginTop: '20px'
    },
    pageButton: {
      padding: '8px 12px',
      border: '1px solid #e0e0e0',
      borderRadius: '4px',
      cursor: 'pointer',
      backgroundColor: '#fff'
    },
    activePage: {
      backgroundColor: '#4DB8FF',
      color: '#fff',
      borderColor: '#4DB8FF'
    },
    summary: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '15px',
      backgroundColor: '#f9f9f9',
      borderRadius: '4px',
      marginBottom: '20px'
    },
    summaryItem: {
      textAlign: 'center'
    },
    summaryLabel: {
      fontSize: '12px',
      color: '#666',
      marginBottom: '3px'
    },
    summaryValue: {
      fontSize: '18px',
      fontWeight: 'bold',
      color: '#333'
    }
  };

  // Calculate stats
  const totalAmount = payments
    .filter(p => p.status === 'completed')
    .reduce((sum, p) => sum + p.amount, 0);
  
  const totalCommission = payments
    .filter(p => p.status === 'completed')
    .reduce((sum, p) => sum + p.commission, 0);
  
  const pendingAmount = payments
    .filter(p => p.status === 'pending')
    .reduce((sum, p) => sum + p.amount, 0);
  
  const completedCount = payments.filter(p => p.status === 'completed').length;

  return (
    <div>
      <div style={styles.header}>
        <h1 style={styles.title}>Quản lý thanh toán</h1>
        <Button variant="primary">Xuất báo cáo</Button>
      </div>

      {/* Summary Cards */}
      <div style={styles.stats}>
        <div style={styles.statCard}>
          <div style={styles.statValue}>{payments.length}</div>
          <div style={styles.statLabel}>Tổng giao dịch</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statValue}>{completedCount}</div>
          <div style={styles.statLabel}>Thành công</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statValue}>{totalAmount.toLocaleString()}đ</div>
          <div style={styles.statLabel}>Tổng tiền</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statValue}>{totalCommission.toLocaleString()}đ</div>
          <div style={styles.statLabel}>Hoa hồng</div>
        </div>
      </div>

      {/* Summary Details */}
      <div style={styles.summary}>
        <div style={styles.summaryItem}>
          <div style={styles.summaryLabel}>Đang chờ xử lý</div>
          <div style={styles.summaryValue}>{pendingAmount.toLocaleString()}đ</div>
        </div>
        <div style={styles.summaryItem}>
          <div style={styles.summaryLabel}>VNPay</div>
          <div style={styles.summaryValue}>
            {payments.filter(p => p.method === 'vnpay').length}
          </div>
        </div>
        <div style={styles.summaryItem}>
          <div style={styles.summaryLabel}>MoMo</div>
          <div style={styles.summaryValue}>
            {payments.filter(p => p.method === 'momo').length}
          </div>
        </div>
        <div style={styles.summaryItem}>
          <div style={styles.summaryLabel}>Chuyển khoản</div>
          <div style={styles.summaryValue}>
            {payments.filter(p => p.method === 'bank_transfer').length}
          </div>
        </div>
      </div>

      <div style={styles.container}>
        {/* Filters */}
        <div style={styles.filters}>
          <div style={styles.searchBox}>
            <Input
              placeholder="Tìm kiếm theo mã GD, đơn hàng, shop..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div style={styles.filterTabs}>
            <button 
              style={{...styles.filterTab, ...(statusFilter === 'all' ? styles.activeFilter : {})}}
              onClick={() => setStatusFilter('all')}
            >
              Tất cả
            </button>
            <button 
              style={{...styles.filterTab, ...(statusFilter === 'completed' ? styles.activeFilter : {})}}
              onClick={() => setStatusFilter('completed')}
            >
              Thành công
            </button>
            <button 
              style={{...styles.filterTab, ...(statusFilter === 'pending' ? styles.activeFilter : {})}}
              onClick={() => setStatusFilter('pending')}
            >
              Chờ xử lý
            </button>
            <button 
              style={{...styles.filterTab, ...(statusFilter === 'failed' ? styles.activeFilter : {})}}
              onClick={() => setStatusFilter('failed')}
            >
              Thất bại
            </button>
          </div>
        </div>

        {/* Date Range Filter */}
        <div style={styles.dateRange}>
          <input
            type="date"
            placeholder="Từ ngày"
            style={styles.dateInput}
            value={dateRange.from}
            onChange={(e) => setDateRange({...dateRange, from: e.target.value})}
          />
          <input
            type="date"
            placeholder="Đến ngày"
            style={styles.dateInput}
            value={dateRange.to}
            onChange={(e) => setDateRange({...dateRange, to: e.target.value})}
          />
          <Button 
            variant="outline" 
            onClick={() => setDateRange({ from: '', to: '' })}
          >
            Xóa
          </Button>
        </div>

        {/* Payments Table */}
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Mã GD</th>
              <th style={styles.th}>Đơn hàng</th>
              <th style={styles.th}>Shop</th>
              <th style={styles.th}>Khách hàng</th>
              <th style={styles.th}>Phương thức</th>
              <th style={styles.th}>Số tiền</th>
              <th style={styles.th}>Hoa hồng</th>
              <th style={styles.th}>Thời gian</th>
              <th style={styles.th}>Trạng thái</th>
              <th style={styles.th}>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {filteredPayments.map(payment => {
              const status = getStatusBadge(payment.status);
              return (
                <tr key={payment.id}>
                  <td style={styles.td}>
                    <span style={styles.paymentId}>{payment.id}</span>
                    {payment.transactionId && (
                      <div style={{ fontSize: '10px', color: '#999' }}>
                        TX: {payment.transactionId}
                      </div>
                    )}
                  </td>
                  <td style={styles.td}>
                    <Link to={`/admin/orders/${payment.orderId}`} style={styles.orderId}>
                      {payment.orderId}
                    </Link>
                  </td>
                  <td style={styles.td}>
                    <div style={styles.shopInfo}>{payment.shopName}</div>
                    <div style={{ fontSize: '11px', color: '#666' }}>ID: {payment.shopId}</div>
                  </td>
                  <td style={styles.td}>{payment.customerName}</td>
                  <td style={styles.td}>
                    <div style={styles.methodBadge}>
                      <span>{getMethodIcon(payment.method)}</span>
                      <span>{getMethodName(payment.method)}</span>
                    </div>
                  </td>
                  <td style={styles.td}>
                    <span style={styles.amount}>{payment.amount.toLocaleString()}đ</span>
                  </td>
                  <td style={styles.td}>
                    <span>{payment.commission.toLocaleString()}đ</span>
                    <div style={styles.commission}>
                      ({(payment.commission / payment.amount * 100).toFixed(1)}%)
                    </div>
                  </td>
                  <td style={styles.td}>
                    <div>{payment.createdAt}</div>
                    {payment.completedAt && (
                      <div style={{ fontSize: '11px', color: '#999' }}>
                        Hoàn tất: {payment.completedAt}
                      </div>
                    )}
                  </td>
                  <td style={styles.td}>
                    <span style={{...styles.statusBadge, backgroundColor: status.bg, color: status.color}}>
                      {status.text}
                    </span>
                    {payment.failReason && (
                      <div style={{ fontSize: '10px', color: '#F44336', marginTop: '3px' }}>
                        {payment.failReason}
                      </div>
                    )}
                  </td>
                  <td style={styles.td}>
                    <div style={styles.actions}>
                      <button style={styles.actionButton}>Chi tiết</button>
                      {payment.status === 'pending' && (
                        <>
                          <button style={{...styles.actionButton, color: '#4CAF50'}}>
                            Xác nhận
                          </button>
                          <button style={{...styles.actionButton, color: '#F44336'}}>
                            Hủy
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {/* Pagination */}
        <div style={styles.pagination}>
          <button style={styles.pageButton}>‹</button>
          <button style={{...styles.pageButton, ...styles.activePage}}>1</button>
          <button style={styles.pageButton}>2</button>
          <button style={styles.pageButton}>3</button>
          <button style={styles.pageButton}>4</button>
          <button style={styles.pageButton}>5</button>
          <button style={styles.pageButton}>›</button>
        </div>
      </div>
    </div>
  );
};

export default PaymentsPage;