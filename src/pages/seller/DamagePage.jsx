import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

const DamagePage = () => {
  const [damageReports, setDamageReports] = useState([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    // Mock data
    setDamageReports([
      {
        id: 'DMG001',
        orderId: 'ORD003',
        productName: 'Váy đen cổ điển',
        customerName: 'Nguyễn Thị Thu Hương',
        reportDate: '2024-03-12T16:30:00',
        damageType: 'rách',
        description: 'Rách nhỏ ở gấu váy',
        images: [],
        penalty: 200000,
        status: 'pending',
        note: ''
      },
      {
        id: 'DMG002',
        orderId: 'ORD002',
        productName: 'Cosplay Nezuko',
        customerName: 'Ngô Hằng',
        reportDate: '2024-03-10T14:20:00',
        damageType: 'mất phụ kiện',
        description: 'Mất nơ trên tóc',
        images: [],
        penalty: 150000,
        status: 'approved',
        note: 'Khách đã đồng ý bồi thường'
      },
      {
        id: 'DMG003',
        orderId: 'ORD005',
        productName: 'Đầm ren trắng',
        customerName: 'Trần Văn Nam',
        reportDate: '2024-03-08T09:15:00',
        damageType: 'ố vàng',
        description: 'Ố vàng ở cổ áo',
        images: [],
        penalty: 100000,
        status: 'completed',
        note: 'Đã khấu trừ tiền cọc'
      }
    ]);
  }, []);

  const getStatusBadge = (status) => {
    const badges = {
      pending: { color: '#FFC107', bg: '#FFF3CD', text: 'Chờ xử lý' },
      approved: { color: '#2196F3', bg: '#E3F2FD', text: 'Đã đồng ý' },
      completed: { color: '#4CAF50', bg: '#E8F5E9', text: 'Hoàn tất' },
      rejected: { color: '#F44336', bg: '#FFEBEE', text: 'Từ chối' }
    };
    return badges[status] || { color: '#666', bg: '#F5F5F5', text: status };
  };

  const getDamageTypeIcon = (type) => {
    const icons = {
      rách: '✂️',
      'ố vàng': '🧼',
      'mất phụ kiện': '🔍',
      gãy: '💔',
      khác: '📝'
    };
    return icons[type] || '⚠️';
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
      minWidth: '250px'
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
    statusBadge: {
      padding: '4px 8px',
      borderRadius: '4px',
      fontSize: '12px',
      fontWeight: '500',
      display: 'inline-block'
    },
    actions: {
      display: 'flex',
      gap: '5px'
    },
    actionButton: {
      padding: '4px 8px',
      borderRadius: '4px',
      cursor: 'pointer',
      fontSize: '12px',
      border: '1px solid #e0e0e0',
      backgroundColor: '#fff'
    },
    detailPanel: {
      marginTop: '20px',
      padding: '20px',
      backgroundColor: '#f9f9f9',
      borderRadius: '4px'
    },
    detailTitle: {
      fontSize: '16px',
      fontWeight: 'bold',
      marginBottom: '15px'
    },
    detailGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      gap: '15px',
      marginBottom: '20px'
    },
    detailItem: {
      marginBottom: '10px'
    },
    detailLabel: {
      fontSize: '12px',
      color: '#666',
      marginBottom: '3px'
    },
    detailValue: {
      fontWeight: '500'
    },
    evidence: {
      display: 'flex',
      gap: '10px',
      marginTop: '10px'
    },
    evidenceImage: {
      width: '80px',
      height: '80px',
      backgroundColor: '#f0f0f0',
      borderRadius: '4px'
    },
    resolutionForm: {
      marginTop: '20px',
      padding: '20px',
      backgroundColor: '#fff',
      borderRadius: '4px'
    }
  };

  const filteredReports = filter === 'all' 
    ? damageReports 
    : damageReports.filter(r => r.status === filter);

  // Calculate stats
  const pendingCount = damageReports.filter(r => r.status === 'pending').length;
  const totalPenalty = damageReports
    .filter(r => r.status === 'completed')
    .reduce((sum, r) => sum + r.penalty, 0);

  return (
    <div>
      <div style={styles.header}>
        <h2 style={styles.title}>Quản lý hư hỏng</h2>
        <Link to="/seller/damage/new">
          <Button variant="primary">+ Báo cáo hư hỏng</Button>
        </Link>
      </div>

      {/* Stats */}
      <div style={styles.stats}>
        <div style={styles.statCard}>
          <div style={styles.statValue}>{damageReports.length}</div>
          <div style={styles.statLabel}>Tổng báo cáo</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statValue}>{pendingCount}</div>
          <div style={styles.statLabel}>Chờ xử lý</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statValue}>{totalPenalty.toLocaleString()}đ</div>
          <div style={styles.statLabel}>Tiền phạt</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statValue}>
            {damageReports.filter(r => r.status === 'completed').length}
          </div>
          <div style={styles.statLabel}>Đã xử lý</div>
        </div>
      </div>

      <div style={styles.container}>
        {/* Filters */}
        <div style={styles.filters}>
          <div style={styles.searchBox}>
            <Input
              placeholder="Tìm kiếm mã đơn, sản phẩm..."
            />
          </div>
          <div style={styles.filterTabs}>
            <button 
              style={{...styles.filterTab, ...(filter === 'all' ? styles.activeFilter : {})}}
              onClick={() => setFilter('all')}
            >
              Tất cả
            </button>
            <button 
              style={{...styles.filterTab, ...(filter === 'pending' ? styles.activeFilter : {})}}
              onClick={() => setFilter('pending')}
            >
              Chờ xử lý
            </button>
            <button 
              style={{...styles.filterTab, ...(filter === 'approved' ? styles.activeFilter : {})}}
              onClick={() => setFilter('approved')}
            >
              Đã đồng ý
            </button>
            <button 
              style={{...styles.filterTab, ...(filter === 'completed' ? styles.activeFilter : {})}}
              onClick={() => setFilter('completed')}
            >
              Hoàn tất
            </button>
          </div>
        </div>

        {/* Table */}
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Mã báo cáo</th>
              <th style={styles.th}>Đơn hàng</th>
              <th style={styles.th}>Sản phẩm</th>
              <th style={styles.th}>Loại hư hỏng</th>
              <th style={styles.th}>Tiền phạt</th>
              <th style={styles.th}>Trạng thái</th>
              <th style={styles.th}>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {filteredReports.map(report => {
              const status = getStatusBadge(report.status);
              return (
                <tr key={report.id}>
                  <td style={styles.td}>
                    <strong>{report.id}</strong>
                    <div style={{ fontSize: '12px', color: '#666' }}>
                      {new Date(report.reportDate).toLocaleDateString('vi-VN')}
                    </div>
                  </td>
                  <td style={styles.td}>
                    <Link to={`/seller/orders/${report.orderId}`} style={{ color: '#4DB8FF' }}>
                      {report.orderId}
                    </Link>
                  </td>
                  <td style={styles.td}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                      <span>{getDamageTypeIcon(report.damageType)}</span>
                      <span>{report.productName}</span>
                    </div>
                  </td>
                  <td style={styles.td}>{report.damageType}</td>
                  <td style={styles.td}>
                    <strong>{report.penalty.toLocaleString()}đ</strong>
                  </td>
                  <td style={styles.td}>
                    <span style={{...styles.statusBadge, backgroundColor: status.bg, color: status.color}}>
                      {status.text}
                    </span>
                  </td>
                  <td style={styles.td}>
                    <div style={styles.actions}>
                      <button style={styles.actionButton}>Chi tiết</button>
                      {report.status === 'pending' && (
                        <>
                          <button style={styles.actionButton}>Duyệt</button>
                          <button style={{...styles.actionButton, color: '#F44336'}}>Từ chối</button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DamagePage;