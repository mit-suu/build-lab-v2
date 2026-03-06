import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

const DisputesPage = () => {
  const [disputes, setDisputes] = useState([]);
  const [filteredDisputes, setFilteredDisputes] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  useEffect(() => {
    // Mock data
    setDisputes([
      {
        id: 'DSP001',
        orderId: 'ORD003',
        customerName: 'Nguyễn Thị Thu Hương',
        shopName: 'Minh Anh Style',
        type: 'damage',
        description: 'Khách hàng báo rách váy, shop yêu cầu bồi thường 200.000đ nhưng khách không đồng ý',
        amount: 200000,
        status: 'pending',
        createdAt: '15/03/2024 14:30',
        updatedAt: '15/03/2024 16:45',
        evidence: ['/evidence/1.jpg', '/evidence/2.jpg']
      },
      {
        id: 'DSP002',
        orderId: 'ORD005',
        customerName: 'Trần Văn Nam',
        shopName: 'Cosplay Factory',
        type: 'late_return',
        description: 'Khách trả đồ trễ 3 ngày, shop yêu cầu phí phạt 300.000đ',
        amount: 300000,
        status: 'investigating',
        createdAt: '14/03/2024 09:20',
        updatedAt: '14/03/2024 15:30',
        evidence: []
      },
      {
        id: 'DSP003',
        orderId: 'ORD007',
        customerName: 'Lê Thị Mai',
        shopName: 'Áo Dài Xinh',
        type: 'quality',
        description: 'Khách hàng phàn nàn đồ không giống ảnh, shop không chịu hoàn cọc',
        amount: 350000,
        status: 'resolved',
        createdAt: '12/03/2024 11:15',
        updatedAt: '13/03/2024 10:00',
        resolution: 'Hoàn trả 50% tiền cọc cho khách',
        evidence: ['/evidence/3.jpg']
      },
      {
        id: 'DSP004',
        orderId: 'ORD009',
        customerName: 'Phạm Văn An',
        shopName: 'Vintage Rental',
        type: 'cancellation',
        description: 'Khách hủy đơn sát ngày, shop không đồng ý hoàn cọc',
        amount: 150000,
        status: 'pending',
        createdAt: '13/03/2024 16:40',
        updatedAt: '13/03/2024 16:40',
        evidence: []
      },
      {
        id: 'DSP005',
        orderId: 'ORD011',
        customerName: 'Ngô Hằng',
        shopName: 'Cosplay Factory',
        type: 'missing_item',
        description: 'Thiếu phụ kiện khi nhận hàng, shop nói đã gửi đủ',
        amount: 0,
        status: 'resolved',
        createdAt: '10/03/2024 08:30',
        updatedAt: '11/03/2024 14:20',
        resolution: 'Shop gửi bổ sung phụ kiện, khách đã nhận',
        evidence: []
      }
    ]);
  }, []);

  useEffect(() => {
    let filtered = [...disputes];
    
    if (searchQuery) {
      filtered = filtered.filter(d => 
        d.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        d.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        d.shopName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        d.orderId.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    if (statusFilter !== 'all') {
      filtered = filtered.filter(d => d.status === statusFilter);
    }
    
    setFilteredDisputes(filtered);
  }, [searchQuery, statusFilter, disputes]);

  const getStatusBadge = (status) => {
    const badges = {
      pending: { color: '#FFC107', bg: '#FFF3CD', text: 'Chờ xử lý' },
      investigating: { color: '#2196F3', bg: '#E3F2FD', text: 'Đang xác minh' },
      resolved: { color: '#4CAF50', bg: '#E8F5E9', text: 'Đã giải quyết' },
      rejected: { color: '#F44336', bg: '#FFEBEE', text: 'Từ chối' }
    };
    return badges[status] || { color: '#666', bg: '#F5F5F5', text: status };
  };

  const getTypeIcon = (type) => {
    const icons = {
      damage: '💔',
      late_return: '⏰',
      quality: '⭐',
      cancellation: '❌',
      missing_item: '🔍'
    };
    return icons[type] || '⚠️';
  };

  const getTypeText = (type) => {
    const texts = {
      damage: 'Hư hỏng',
      late_return: 'Trả trễ',
      quality: 'Chất lượng',
      cancellation: 'Hủy đơn',
      missing_item: 'Thiếu phụ kiện'
    };
    return texts[type] || type;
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
      flex: 1,
      minWidth: '300px'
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
    disputeId: {
      fontWeight: 'bold',
      color: '#4DB8FF'
    },
    parties: {
      fontSize: '13px'
    },
    partyName: {
      fontWeight: '500'
    },
    shopName: {
      fontSize: '12px',
      color: '#666'
    },
    typeBadge: {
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
      fontWeight: 'bold',
      color: '#F44336'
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
    }
  };

  // Calculate stats
  const pendingCount = disputes.filter(d => d.status === 'pending').length;
  const investigatingCount = disputes.filter(d => d.status === 'investigating').length;
  const resolvedCount = disputes.filter(d => d.status === 'resolved').length;
  const totalAmount = disputes
    .filter(d => d.status !== 'resolved')
    .reduce((sum, d) => sum + d.amount, 0);

  return (
    <div>
      <div style={styles.header}>
        <h1 style={styles.title}>Quản lý khiếu nại</h1>
        <Button variant="primary">Xuất báo cáo</Button>
      </div>

      {/* Stats */}
      <div style={styles.stats}>
        <div style={styles.statCard}>
          <div style={styles.statValue}>{disputes.length}</div>
          <div style={styles.statLabel}>Tổng khiếu nại</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statValue}>{pendingCount}</div>
          <div style={styles.statLabel}>Chờ xử lý</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statValue}>{investigatingCount}</div>
          <div style={styles.statLabel}>Đang xác minh</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statValue}>{totalAmount.toLocaleString()}đ</div>
          <div style={styles.statLabel}>Giá trị khiếu nại</div>
        </div>
      </div>

      <div style={styles.container}>
        {/* Filters */}
        <div style={styles.filters}>
          <div style={styles.searchBox}>
            <Input
              placeholder="Tìm kiếm theo mã, khách hàng, shop..."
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
              style={{...styles.filterTab, ...(statusFilter === 'pending' ? styles.activeFilter : {})}}
              onClick={() => setStatusFilter('pending')}
            >
              Chờ xử lý
            </button>
            <button 
              style={{...styles.filterTab, ...(statusFilter === 'investigating' ? styles.activeFilter : {})}}
              onClick={() => setStatusFilter('investigating')}
            >
              Đang xác minh
            </button>
            <button 
              style={{...styles.filterTab, ...(statusFilter === 'resolved' ? styles.activeFilter : {})}}
              onClick={() => setStatusFilter('resolved')}
            >
              Đã giải quyết
            </button>
          </div>
        </div>

        {/* Disputes Table */}
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Mã khiếu nại</th>
              <th style={styles.th}>Đơn hàng</th>
              <th style={styles.th}>Các bên</th>
              <th style={styles.th}>Loại</th>
              <th style={styles.th}>Mô tả</th>
              <th style={styles.th}>Số tiền</th>
              <th style={styles.th}>Trạng thái</th>
              <th style={styles.th}>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {filteredDisputes.map(dispute => {
              const status = getStatusBadge(dispute.status);
              return (
                <tr key={dispute.id}>
                  <td style={styles.td}>
                    <span style={styles.disputeId}>{dispute.id}</span>
                    <div style={{ fontSize: '11px', color: '#666' }}>
                      {dispute.createdAt}
                    </div>
                  </td>
                  <td style={styles.td}>
                    <Link to={`/admin/orders/${dispute.orderId}`} style={{ color: '#4DB8FF' }}>
                      {dispute.orderId}
                    </Link>
                  </td>
                  <td style={styles.td}>
                    <div style={styles.parties}>
                      <div style={styles.partyName}>{dispute.customerName}</div>
                      <div style={styles.shopName}>{dispute.shopName}</div>
                    </div>
                  </td>
                  <td style={styles.td}>
                    <div style={styles.typeBadge}>
                      <span>{getTypeIcon(dispute.type)}</span>
                      <span>{getTypeText(dispute.type)}</span>
                    </div>
                  </td>
                  <td style={styles.td}>
                    <div style={{ maxWidth: '200px', fontSize: '13px' }}>
                      {dispute.description.substring(0, 50)}...
                    </div>
                  </td>
                  <td style={styles.td}>
                    {dispute.amount > 0 ? (
                      <span style={styles.amount}>{dispute.amount.toLocaleString()}đ</span>
                    ) : '-'}
                  </td>
                  <td style={styles.td}>
                    <span style={{...styles.statusBadge, backgroundColor: status.bg, color: status.color}}>
                      {status.text}
                    </span>
                  </td>
                  <td style={styles.td}>
                    <div style={styles.actions}>
                      <Link to={`/admin/disputes/${dispute.id}`}>
                        <button style={styles.actionButton}>Xử lý</button>
                      </Link>
                      <button style={styles.actionButton}>Chat</button>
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
          <button style={styles.pageButton}>›</button>
        </div>
      </div>
    </div>
  );
};

export default DisputesPage;