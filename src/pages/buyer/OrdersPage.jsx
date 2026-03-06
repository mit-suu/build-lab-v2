import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MOCK_ORDERS } from '../../constants/mockData';
import Button from '../../components/ui/Button';

const OrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [activeTab, setActiveTab] = useState('all');

  useEffect(() => {
    // Combine all orders from mock data
    const allOrders = [
      ...MOCK_ORDERS.pending,
      ...MOCK_ORDERS.confirmed,
      ...MOCK_ORDERS.renting,
      ...MOCK_ORDERS.returned,
      ...MOCK_ORDERS.cancelled
    ];
    setOrders(allOrders);
  }, []);

  const getFilteredOrders = () => {
    if (activeTab === 'all') return orders;
    return orders.filter(order => order.status === activeTab);
  };

  const getStatusBadge = (status) => {
    const badges = {
      pending: { color: '#FFC107', text: 'Chờ xác nhận' },
      confirmed: { color: '#2196F3', text: 'Đã xác nhận' },
      renting: { color: '#4CAF50', text: 'Đang thuê' },
      returned: { color: '#9E9E9E', text: 'Đã trả' },
      cancelled: { color: '#F44336', text: 'Đã hủy' }
    };
    return badges[status] || { color: '#666', text: status };
  };

  const styles = {
    container: {
      maxWidth: '1000px',
      margin: '0 auto'
    },
    title: {
      fontSize: '24px',
      fontWeight: 'bold',
      marginBottom: '30px'
    },
    tabs: {
      display: 'flex',
      gap: '10px',
      marginBottom: '20px',
      borderBottom: '1px solid #e0e0e0',
      paddingBottom: '10px'
    },
    tab: {
      padding: '8px 16px',
      cursor: 'pointer',
      borderRadius: '4px',
      color: '#666'
    },
    activeTab: {
      backgroundColor: '#4DB8FF',
      color: '#fff'
    },
    orderCard: {
      backgroundColor: '#fff',
      borderRadius: '8px',
      padding: '20px',
      marginBottom: '15px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    },
    orderHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '15px',
      paddingBottom: '10px',
      borderBottom: '1px solid #f0f0f0'
    },
    orderId: {
      fontWeight: 'bold',
      fontSize: '16px'
    },
    orderDate: {
      fontSize: '14px',
      color: '#666'
    },
    shopInfo: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      marginBottom: '15px'
    },
    shopAvatar: {
      width: '40px',
      height: '40px',
      borderRadius: '50%',
      backgroundColor: '#f0f0f0'
    },
    shopName: {
      fontWeight: '500'
    },
    productItem: {
      display: 'flex',
      gap: '15px',
      marginBottom: '15px'
    },
    productImage: {
      width: '60px',
      height: '60px',
      backgroundColor: '#f0f0f0',
      borderRadius: '4px'
    },
    productInfo: {
      flex: 1
    },
    productName: {
      fontWeight: '500',
      marginBottom: '5px'
    },
    productMeta: {
      fontSize: '12px',
      color: '#666'
    },
    orderFooter: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: '15px',
      paddingTop: '15px',
      borderTop: '1px solid #f0f0f0'
    },
    total: {
      fontSize: '16px',
      fontWeight: 'bold',
      color: '#4DB8FF'
    },
    status: {
      padding: '4px 12px',
      borderRadius: '20px',
      fontSize: '12px',
      fontWeight: '500'
    },
    actions: {
      display: 'flex',
      gap: '10px',
      marginTop: '15px'
    }
  };

  const filteredOrders = getFilteredOrders();

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Đơn hàng của tôi</h1>

      <div style={styles.tabs}>
        <button 
          style={{...styles.tab, ...(activeTab === 'all' ? styles.activeTab : {})}}
          onClick={() => setActiveTab('all')}
        >
          Tất cả
        </button>
        <button 
          style={{...styles.tab, ...(activeTab === 'pending' ? styles.activeTab : {})}}
          onClick={() => setActiveTab('pending')}
        >
          Chờ xác nhận
        </button>
        <button 
          style={{...styles.tab, ...(activeTab === 'confirmed' ? styles.activeTab : {})}}
          onClick={() => setActiveTab('confirmed')}
        >
          Đã xác nhận
        </button>
        <button 
          style={{...styles.tab, ...(activeTab === 'renting' ? styles.activeTab : {})}}
          onClick={() => setActiveTab('renting')}
        >
          Đang thuê
        </button>
        <button 
          style={{...styles.tab, ...(activeTab === 'returned' ? styles.activeTab : {})}}
          onClick={() => setActiveTab('returned')}
        >
          Đã trả
        </button>
        <button 
          style={{...styles.tab, ...(activeTab === 'cancelled' ? styles.activeTab : {})}}
          onClick={() => setActiveTab('cancelled')}
        >
          Đã hủy
        </button>
      </div>

      {filteredOrders.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '50px', backgroundColor: '#fff', borderRadius: '8px' }}>
          <p style={{ color: '#666', marginBottom: '20px' }}>Không có đơn hàng nào</p>
          <Button variant="primary" onClick={() => window.location.href = '/search'}>
            Mua sắm ngay
          </Button>
        </div>
      ) : (
        filteredOrders.map(order => {
          const status = getStatusBadge(order.status);
          return (
            <div key={order.id} style={styles.orderCard}>
              <div style={styles.orderHeader}>
                <span style={styles.orderId}>#{order.id}</span>
                <span style={styles.orderDate}>
                  {new Date(order.createdAt).toLocaleDateString('vi-VN')}
                </span>
              </div>

              <div style={styles.shopInfo}>
                <div style={styles.shopAvatar}></div>
                <span style={styles.shopName}>{order.shopName}</span>
              </div>

              {order.products.map((product, idx) => (
                <div key={idx} style={styles.productItem}>
                  <div style={styles.productImage}></div>
                  <div style={styles.productInfo}>
                    <div style={styles.productName}>{product.name}</div>
                    <div style={styles.productMeta}>Size: {product.size}</div>
                    <div style={styles.productMeta}>
                      {new Date(order.dates.startDate).toLocaleDateString('vi-VN')} - {new Date(order.dates.endDate).toLocaleDateString('vi-VN')}
                    </div>
                  </div>
                </div>
              ))}

              <div style={styles.orderFooter}>
                <div>
                  <span style={{ fontSize: '14px', color: '#666' }}>Tổng tiền: </span>
                  <span style={styles.total}>{order.totals.total.toLocaleString()}đ</span>
                </div>
                <div style={{...styles.status, backgroundColor: status.color + '20', color: status.color}}>
                  {status.text}
                </div>
              </div>

              <div style={styles.actions}>
                <Link to={`/orders/${order.id}`}>
                  <Button variant="outline" size="sm">Xem chi tiết</Button>
                </Link>
                {order.status === 'pending' && (
                  <Button variant="text" size="sm" style={{ color: '#F44336' }}>
                    Hủy đơn
                  </Button>
                )}
                {order.status === 'returned' && (
                  <Button variant="text" size="sm">Đánh giá</Button>
                )}
              </div>
            </div>
          );
        })
      )}
    </div>
  );
};

export default OrdersPage;