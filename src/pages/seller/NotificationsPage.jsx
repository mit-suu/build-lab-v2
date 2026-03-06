import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Button from '../../components/ui/Button';

const NotificationsPage = () => {
  const [notifications, setNotifications] = useState([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    // Mock notifications
    setNotifications([
      {
        id: 1,
        type: 'order',
        title: 'Đơn hàng mới',
        content: 'Bạn có đơn hàng mới #ORD001 từ khách Nguyễn Thị Thu Hương',
        time: '2024-03-15T14:30:00',
        read: false,
        link: '/seller/orders/ORD001',
        icon: '📦'
      },
      {
        id: 2,
        type: 'payment',
        title: 'Thanh toán thành công',
        content: 'Khách hàng Ngô Hằng đã thanh toán đơn hàng #ORD002',
        time: '2024-03-14T09:15:00',
        read: true,
        link: '/seller/orders/ORD002',
        icon: '💰'
      },
      {
        id: 3,
        type: 'message',
        title: 'Tin nhắn mới',
        content: 'Khách Trần Văn Nam vừa gửi tin nhắn',
        time: '2024-03-13T16:20:00',
        read: false,
        link: '/seller/inbox',
        icon: '💬'
      },
      {
        id: 4,
        type: 'system',
        title: 'Cập nhật hệ thống',
        content: 'Hệ thống sẽ bảo trì vào 02:00 ngày 20/03/2024',
        time: '2024-03-12T11:45:00',
        read: false,
        link: '#',
        icon: '🔧'
      },
      {
        id: 5,
        type: 'order',
        title: 'Đơn hàng cần xác nhận',
        content: 'Đơn hàng #ORD003 đang chờ xác nhận từ 2 ngày trước',
        time: '2024-03-11T10:30:00',
        read: true,
        link: '/seller/orders/ORD003',
        icon: '⚠️'
      },
      {
        id: 6,
        type: 'review',
        title: 'Đánh giá mới',
        content: 'Khách Ngô Hằng vừa đánh giá 5 sao cho sản phẩm Cosplay Nezuko',
        time: '2024-03-10T15:20:00',
        read: true,
        link: '/seller/products',
        icon: '⭐'
      }
    ]);
  }, []);

  const handleMarkAsRead = (id) => {
    setNotifications(notifications.map(notif =>
      notif.id === id ? { ...notif, read: true } : notif
    ));
  };

  const handleMarkAllAsRead = () => {
    setNotifications(notifications.map(notif => ({ ...notif, read: true })));
  };

  const handleDelete = (id) => {
    setNotifications(notifications.filter(notif => notif.id !== id));
  };

  const getFilteredNotifications = () => {
    if (filter === 'unread') {
      return notifications.filter(n => !n.read);
    }
    return notifications;
  };

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now - date;
    
    if (diff < 60000) { // < 1 minute
      return 'Vừa xong';
    } else if (diff < 3600000) { // < 1 hour
      const mins = Math.floor(diff / 60000);
      return `${mins} phút trước`;
    } else if (diff < 86400000) { // < 1 day
      const hours = Math.floor(diff / 3600000);
      return `${hours} giờ trước`;
    } else {
      return date.toLocaleDateString('vi-VN');
    }
  };

  const styles = {
    container: {
      backgroundColor: '#fff',
      borderRadius: '8px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      overflow: 'hidden'
    },
    header: {
      padding: '20px',
      borderBottom: '1px solid #f0f0f0',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    },
    title: {
      fontSize: '20px',
      fontWeight: 'bold'
    },
    filters: {
      display: 'flex',
      gap: '15px',
      alignItems: 'center'
    },
    filterTabs: {
      display: 'flex',
      gap: '10px'
    },
    filterTab: {
      padding: '8px 16px',
      borderRadius: '4px',
      cursor: 'pointer',
      fontSize: '14px'
    },
    activeFilter: {
      backgroundColor: '#4DB8FF',
      color: '#fff'
    },
    markAllButton: {
      color: '#4DB8FF',
      cursor: 'pointer',
      fontSize: '14px'
    },
    notificationList: {
      maxHeight: '600px',
      overflowY: 'auto'
    },
    notificationItem: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: '15px',
      padding: '20px',
      borderBottom: '1px solid #f0f0f0',
      transition: 'background-color 0.2s',
      cursor: 'pointer'
    },
    unreadItem: {
      backgroundColor: '#fff5f5'
    },
    iconContainer: {
      width: '40px',
      height: '40px',
      borderRadius: '50%',
      backgroundColor: '#f5f5f5',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '20px',
      flexShrink: 0
    },
    content: {
      flex: 1
    },
    notificationHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '5px'
    },
    notificationTitle: {
      fontWeight: 'bold',
      fontSize: '16px'
    },
    time: {
      fontSize: '12px',
      color: '#999'
    },
    notificationContent: {
      color: '#666',
      fontSize: '14px',
      marginBottom: '10px',
      lineHeight: '1.5'
    },
    actions: {
      display: 'flex',
      gap: '15px'
    },
    actionButton: {
      color: '#666',
      fontSize: '13px',
      cursor: 'pointer',
      padding: '4px 8px',
      borderRadius: '4px',
      backgroundColor: '#f5f5f5'
    },
    emptyState: {
      textAlign: 'center',
      padding: '60px 20px',
      color: '#999'
    },
    emptyIcon: {
      fontSize: '48px',
      marginBottom: '15px'
    }
  };

  const filteredNotifications = getFilteredNotifications();
  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div>
      <div style={styles.header}>
        <h2 style={styles.title}>Thông báo</h2>
        <div style={styles.filters}>
          <div style={styles.filterTabs}>
            <button 
              style={{...styles.filterTab, ...(filter === 'all' ? styles.activeFilter : {})}}
              onClick={() => setFilter('all')}
            >
              Tất cả
            </button>
            <button 
              style={{...styles.filterTab, ...(filter === 'unread' ? styles.activeFilter : {})}}
              onClick={() => setFilter('unread')}
            >
              Chưa đọc ({unreadCount})
            </button>
          </div>
          {unreadCount > 0 && (
            <span style={styles.markAllButton} onClick={handleMarkAllAsRead}>
              Đánh dấu tất cả đã đọc
            </span>
          )}
        </div>
      </div>

      <div style={styles.container}>
        <div style={styles.notificationList}>
          {filteredNotifications.length > 0 ? (
            filteredNotifications.map(notif => (
              <div
                key={notif.id}
                style={{
                  ...styles.notificationItem,
                  ...(!notif.read ? styles.unreadItem : {})
                }}
                onClick={() => handleMarkAsRead(notif.id)}
              >
                <div style={styles.iconContainer}>
                  {notif.icon}
                </div>
                <div style={styles.content}>
                  <div style={styles.notificationHeader}>
                    <span style={styles.notificationTitle}>{notif.title}</span>
                    <span style={styles.time}>{formatTime(notif.time)}</span>
                  </div>
                  <div style={styles.notificationContent}>
                    {notif.content}
                  </div>
                  <div style={styles.actions}>
                    <Link to={notif.link} style={styles.actionButton}>
                      Xem chi tiết
                    </Link>
                    <span 
                      style={styles.actionButton}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(notif.id);
                      }}
                    >
                      Xóa
                    </span>
                  </div>
                </div>
                {!notif.read && (
                  <div style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: '#4DB8FF',
                    marginLeft: '10px'
                  }} />
                )}
              </div>
            ))
          ) : (
            <div style={styles.emptyState}>
              <div style={styles.emptyIcon}>🔔</div>
              <div>Không có thông báo nào</div>
              {filter === 'unread' && (
                <Button 
                  variant="text" 
                  onClick={() => setFilter('all')}
                  style={{ marginTop: '10px' }}
                >
                  Xem tất cả thông báo
                </Button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default NotificationsPage;