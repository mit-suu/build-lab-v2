import React, { useState, useEffect } from 'react';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

const TransactionsPage = () => {
  const [transactions, setTransactions] = useState([]);
  const [filter, setFilter] = useState('all');
  const [dateRange, setDateRange] = useState({
    from: '',
    to: ''
  });

  useEffect(() => {
    // Mock data
    setTransactions([
      {
        id: 'TXN001',
        orderId: 'ORD001',
        type: 'income',
        amount: 1080000,
        fee: 108000,
        net: 972000,
        status: 'completed',
        description: 'Thanh toán đơn hàng #ORD001',
        createdAt: '2024-03-15T14:30:00',
        paymentMethod: 'vnpay'
      },
      {
        id: 'TXN002',
        orderId: 'ORD002',
        type: 'income',
        amount: 2540000,
        fee: 254000,
        net: 2286000,
        status: 'completed',
        description: 'Thanh toán đơn hàng #ORD002',
        createdAt: '2024-03-14T09:15:00',
        paymentMethod: 'momo'
      },
      {
        id: 'TXN003',
        type: 'withdraw',
        amount: 5000000,
        status: 'pending',
        description: 'Rút tiền về Vietcombank',
        createdAt: '2024-03-13T16:20:00',
        bankInfo: 'Vietcombank - 1234 **** 5678'
      },
      {
        id: 'TXN004',
        orderId: 'ORD003',
        type: 'income',
        amount: 980000,
        fee: 98000,
        net: 882000,
        status: 'completed',
        description: 'Thanh toán đơn hàng #ORD003',
        createdAt: '2024-03-12T11:45:00',
        paymentMethod: 'bank_transfer'
      },
      {
        id: 'TXN005',
        type: 'withdraw',
        amount: 3000000,
        status: 'completed',
        description: 'Rút tiền về MoMo',
        createdAt: '2024-03-10T10:30:00',
        bankInfo: 'MoMo - 0901234567'
      }
    ]);
  }, []);

  const getStatusBadge = (status) => {
    const badges = {
      completed: { color: '#4CAF50', bg: '#E8F5E9', text: 'Hoàn thành' },
      pending: { color: '#FFC107', bg: '#FFF3CD', text: 'Đang xử lý' },
      failed: { color: '#F44336', bg: '#FFEBEE', text: 'Thất bại' }
    };
    return badges[status] || { color: '#666', bg: '#F5F5F5', text: status };
  };

  const getTypeIcon = (type) => {
    return type === 'income' ? '💰' : '💳';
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
      fontSize: '20px',
      fontWeight: 'bold'
    },
    summary: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: '20px',
      marginBottom: '30px'
    },
    summaryCard: {
      backgroundColor: '#f5f5f5',
      borderRadius: '8px',
      padding: '15px'
    },
    summaryLabel: {
      fontSize: '14px',
      color: '#666',
      marginBottom: '5px'
    },
    summaryValue: {
      fontSize: '20px',
      fontWeight: 'bold',
      color: '#333'
    },
    filters: {
      display: 'flex',
      gap: '15px',
      marginBottom: '20px',
      flexWrap: 'wrap'
    },
    filterTabs: {
      display: 'flex',
      gap: '10px'
    },
    filterTab: {
      padding: '8px 16px',
      borderRadius: '4px',
      cursor: 'pointer',
      backgroundColor: '#f5f5f5',
      whiteSpace: 'nowrap'
    },
    activeFilter: {
      backgroundColor: '#4DB8FF',
      color: '#fff'
    },
    dateRange: {
      display: 'flex',
      gap: '10px',
      flex: 1,
      maxWidth: '400px'
    },
    dateInput: {
      flex: 1,
      padding: '8px',
      border: '1px solid #e0e0e0',
      borderRadius: '4px'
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
    statusBadge: {
      padding: '4px 8px',
      borderRadius: '4px',
      fontSize: '12px',
      fontWeight: '500',
      display: 'inline-block'
    },
    amount: {
      fontWeight: 'bold'
    },
    positive: {
      color: '#4CAF50'
    },
    negative: {
      color: '#F44336'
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
      cursor: 'pointer'
    },
    exportButton: {
      marginLeft: 'auto'
    }
  };

  // Calculate totals
  const totalIncome = transactions
    .filter(t => t.type === 'income' && t.status === 'completed')
    .reduce((sum, t) => sum + t.net, 0);
  
  const totalWithdraw = transactions
    .filter(t => t.type === 'withdraw' && t.status === 'completed')
    .reduce((sum, t) => sum + t.amount, 0);
  
  const pendingWithdraw = transactions
    .filter(t => t.type === 'withdraw' && t.status === 'pending')
    .reduce((sum, t) => sum + t.amount, 0);

  return (
    <div>
      <div style={styles.header}>
        <h2 style={styles.title}>Lịch sử giao dịch</h2>
        <Button variant="outline" style={styles.exportButton}>
          Xuất báo cáo
        </Button>
      </div>

      {/* Summary Cards */}
      <div style={styles.summary}>
        <div style={styles.summaryCard}>
          <div style={styles.summaryLabel}>Tổng thu nhập</div>
          <div style={styles.summaryValue}>{totalIncome.toLocaleString()}đ</div>
        </div>
        <div style={styles.summaryCard}>
          <div style={styles.summaryLabel}>Đã rút</div>
          <div style={styles.summaryValue}>{totalWithdraw.toLocaleString()}đ</div>
        </div>
        <div style={styles.summaryCard}>
          <div style={styles.summaryLabel}>Đang chờ rút</div>
          <div style={styles.summaryValue}>{pendingWithdraw.toLocaleString()}đ</div>
        </div>
      </div>

      <div style={styles.container}>
        {/* Filters */}
        <div style={styles.filters}>
          <div style={styles.filterTabs}>
            <button 
              style={{...styles.filterTab, ...(filter === 'all' ? styles.activeFilter : {})}}
              onClick={() => setFilter('all')}
            >
              Tất cả
            </button>
            <button 
              style={{...styles.filterTab, ...(filter === 'income' ? styles.activeFilter : {})}}
              onClick={() => setFilter('income')}
            >
              Thu nhập
            </button>
            <button 
              style={{...styles.filterTab, ...(filter === 'withdraw' ? styles.activeFilter : {})}}
              onClick={() => setFilter('withdraw')}
            >
              Rút tiền
            </button>
          </div>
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
          </div>
        </div>

        {/* Transactions Table */}
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Mã giao dịch</th>
              <th style={styles.th}>Thời gian</th>
              <th style={styles.th}>Mô tả</th>
              <th style={styles.th}>Số tiền</th>
              <th style={styles.th}>Phí</th>
              <th style={styles.th}>Thực nhận</th>
              <th style={styles.th}>Trạng thái</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map(txn => {
              const status = getStatusBadge(txn.status);
              return (
                <tr key={txn.id}>
                  <td style={styles.td}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                      <span>{getTypeIcon(txn.type)}</span>
                      <span>{txn.id}</span>
                    </div>
                  </td>
                  <td style={styles.td}>
                    {new Date(txn.createdAt).toLocaleString('vi-VN')}
                  </td>
                  <td style={styles.td}>
                    {txn.description}
                    {txn.bankInfo && <div style={{ fontSize: '12px', color: '#666' }}>{txn.bankInfo}</div>}
                  </td>
                  <td style={styles.td}>
                    <span style={{
                      ...styles.amount,
                      ...(txn.type === 'income' ? styles.positive : styles.negative)
                    }}>
                      {txn.type === 'income' ? '+' : '-'}{txn.amount.toLocaleString()}đ
                    </span>
                  </td>
                  <td style={styles.td}>
                    {txn.fee ? `${txn.fee.toLocaleString()}đ` : '-'}
                  </td>
                  <td style={styles.td}>
                    {txn.net ? `${txn.net.toLocaleString()}đ` : '-'}
                  </td>
                  <td style={styles.td}>
                    <span style={{...styles.statusBadge, backgroundColor: status.bg, color: status.color}}>
                      {status.text}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {/* Pagination */}
        <div style={styles.pagination}>
          <button style={styles.pageButton}>‹</button>
          <button style={{...styles.pageButton, backgroundColor: '#4DB8FF', color: '#fff'}}>1</button>
          <button style={styles.pageButton}>2</button>
          <button style={styles.pageButton}>3</button>
          <button style={styles.pageButton}>›</button>
        </div>
      </div>
    </div>
  );
};

export default TransactionsPage;