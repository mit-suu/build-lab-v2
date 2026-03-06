import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MOCK_ORDERS } from '../../constants/mockData';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

const SellerOrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [filteredOrders, setFilteredOrders] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  useEffect(() => {
    // Get all orders for seller (shopId = 101 for demo)
    const allOrders = [
      ...MOCK_ORDERS.pending,
      ...MOCK_ORDERS.confirmed,
      ...MOCK_ORDERS.renting,
      ...MOCK_ORDERS.returned,
      ...MOCK_ORDERS.cancelled
    ].filter(order => order.shopId === 101);
    
    setOrders(allOrders);
    setFilteredOrders(allOrders);
  }, []);

  useEffect(() => {
    let filtered = [...orders];
    
    // Apply search
    if (searchQuery) {
      filtered = filtered.filter(order => 
        order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.userName.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    // Apply status filter
    if (statusFilter !== 'all') {
      filtered = filtered.filter(order => order.status === statusFilter);
    }
    
    setFilteredOrders(filtered);
  }, [searchQuery, statusFilter, orders]);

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

  const handleUpdateStatus = (orderId, newStatus) => {
    setOrders(orders.map(order => 
      order.id === orderId ? { ...order, status: newStatus } : order
    ));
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
    statusTabs: {
      display: 'flex',
      gap: '10px',
      overflowX: 'auto',
      paddingBottom: '5px'
    },
    statusTab: {
      padding: '8px 16px',
      borderRadius: '4px',
      cursor: 'pointer',
      backgroundColor: '#f5f5f5',
      whiteSpace: 'nowrap'
    },
    activeTab: {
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
    orderId: {
      fontWeight: '500',
      color: '#4DB8FF',
      textDecoration: 'none'
    },
    customer: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px'
    },
    customerAvatar: {
      width: '40px',
      height: '40px',
      borderRadius: '50%',
      backgroundColor: '#f0f0f0'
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
    }
  };

  return (
    <div>
      <div style={styles.header}>
        <h2 style={styles.title}>Quản lý đơn hàng</h2>
      </div>

      <div style={styles.container}>
        {/* Filters */}
        <div style={styles.filters}>
          <div style={styles.searchBox}>
            <Input
              placeholder="Tìm kiếm mã đơn, tên khách..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div style={styles.statusTabs}>
            <button 
              style={{...styles.statusTab, ...(statusFilter === 'all' ? styles.activeTab : {})}}
              onClick={() => setStatusFilter('all')}
            >
              Tất cả
            </button>
            <button 
              style={{...styles.statusTab, ...(statusFilter === 'pending' ? styles.activeTab : {})}}
              onClick={() => setStatusFilter('pending')}
            >
              Chờ xác nhận
            </button>
            <button 
              style={{...styles.statusTab, ...(statusFilter === 'confirmed' ? styles.activeTab : {})}}
              onClick={() => setStatusFilter('confirmed')}
            >
              Đã xác nhận
            </button>
            <button 
              style={{...styles.statusTab, ...(statusFilter === 'renting' ? styles.activeTab : {})}}
              onClick={() => setStatusFilter('renting')}
            >
              Đang thuê
            </button>
            <button 
              style={{...styles.statusTab, ...(statusFilter === 'returned' ? styles.activeTab : {})}}
              onClick={() => setStatusFilter('returned')}
            >
              Đã trả
            </button>
          </div>
        </div>

        {/* Orders Table */}
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Mã đơn</th>
              <th style={styles.th}>Khách hàng</th>
              <th style={styles.th}>Ngày đặt</th>
              <th style={styles.th}>Sản phẩm</th>
              <th style={styles.th}>Tổng tiền</th>
              <th style={styles.th}>Trạng thái</th>
              <th style={styles.th}>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.map(order => {
              const status = getStatusBadge(order.status);
              return (
                <tr key={order.id}>
                  <td style={styles.td}>
                    <Link to={`/seller/orders/${order.id}`} style={styles.orderId}>
                      {order.id}
                    </Link>
                  </td>
                  <td style={styles.td}>
                    <div style={styles.customer}>
                      <div style={styles.customerAvatar}></div>
                      <div>
                        <div>{order.userName}</div>
                        <div style={{ fontSize: '12px', color: '#666' }}>{order.userId}</div>
                      </div>
                    </div>
                  </td>
                  <td style={styles.td}>
                    {new Date(order.createdAt).toLocaleDateString('vi-VN')}
                  </td>
                  <td style={styles.td}>
                    {order.products.length} sản phẩm
                  </td>
                  <td style={styles.td}>
                    <strong>{order.totals.total.toLocaleString()}đ</strong>
                  </td>
                  <td style={styles.td}>
                    <span style={{...styles.statusBadge, backgroundColor: status.bg, color: status.color}}>
                      {status.text}
                    </span>
                  </td>
                  <td style={styles.td}>
                    <div style={styles.actions}>
                      <Link to={`/seller/orders/${order.id}`}>
                        <button style={styles.actionButton}>Chi tiết</button>
                      </Link>
                      {order.status === 'pending' && (
                        <button 
                          style={styles.actionButton}
                          onClick={() => handleUpdateStatus(order.id, 'confirmed')}
                        >
                          Xác nhận
                        </button>
                      )}
                      {order.status === 'confirmed' && (
                        <button 
                          style={styles.actionButton}
                          onClick={() => handleUpdateStatus(order.id, 'renting')}
                        >
                          Đã giao
                        </button>
                      )}
                      {order.status === 'renting' && (
                        <button 
                          style={styles.actionButton}
                          onClick={() => handleUpdateStatus(order.id, 'returned')}
                        >
                          Đã nhận lại
                        </button>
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
          <button style={{...styles.pageButton, backgroundColor: '#4DB8FF', color: '#fff'}}>1</button>
          <button style={styles.pageButton}>2</button>
          <button style={styles.pageButton}>3</button>
          <button style={styles.pageButton}>›</button>
        </div>
      </div>
    </div>
  );
};

export default SellerOrdersPage;