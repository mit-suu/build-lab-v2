import React, { useState } from 'react';
import { Outlet, Navigate, Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import LoadingSpinner from '../../components/layout/LoadingSpinner';

const AdminLayout = () => {
  const { user, isAdmin, loading } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  if (loading) {
    return <LoadingSpinner fullScreen />;
  }

  if (!isAdmin) {
    return <Navigate to="/login" replace />;
  }

  const menuItems = [
    { path: '/admin', icon: '📊', label: 'Dashboard' },
    { path: '/admin/shops', icon: '🏪', label: 'Quản lý Shop' },
    { path: '/admin/shops/approval', icon: '✅', label: 'Duyệt Shop' },
    { path: '/admin/users', icon: '👥', label: 'Người dùng' },
    { path: '/admin/categories', icon: '📂', label: 'Danh mục' },
    { path: '/admin/commission', icon: '💰', label: 'Hoa hồng' },
    { path: '/admin/events', icon: '🎉', label: 'Sự kiện' },
    { path: '/admin/disputes', icon: '⚖️', label: 'Khiếu nại' },
    { path: '/admin/payments', icon: '💳', label: 'Thanh toán' },
    { path: '/admin/withdraw-requests', icon: '💸', label: 'Rút tiền' },
    { path: '/admin/reports', icon: '📈', label: 'Báo cáo' }
  ];

  const styles = {
    container: {
      display: 'flex',
      minHeight: '100vh',
      backgroundColor: '#f5f5f5'
    },
    sidebar: {
      width: sidebarOpen ? '280px' : '80px',
      backgroundColor: '#1a1a1a',
      color: '#fff',
      transition: 'width 0.3s ease',
      position: 'fixed',
      top: 0,
      left: 0,
      bottom: 0,
      overflowY: 'auto',
      zIndex: 100
    },
    sidebarHeader: {
      padding: '20px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: sidebarOpen ? 'space-between' : 'center',
      borderBottom: '1px solid #333'
    },
    logo: {
      fontSize: sidebarOpen ? '20px' : '0',
      fontWeight: 'bold',
      color: '#4DB8FF',
      whiteSpace: 'nowrap',
      overflow: 'hidden'
    },
    toggleButton: {
      background: 'none',
      border: 'none',
      color: '#fff',
      fontSize: '20px',
      cursor: 'pointer',
      padding: '5px',
      display: sidebarOpen ? 'block' : 'none'
    },
    menu: {
      padding: '20px 0'
    },
    menuItem: {
      padding: sidebarOpen ? '12px 20px' : '12px 0',
      display: 'flex',
      alignItems: 'center',
      justifyContent: sidebarOpen ? 'flex-start' : 'center',
      gap: '12px',
      color: '#999',
      textDecoration: 'none',
      transition: 'all 0.2s',
      margin: '4px 0',
      ':hover': {
        backgroundColor: '#333',
        color: '#fff'
      }
    },
    activeMenuItem: {
      backgroundColor: '#4DB8FF',
      color: '#fff',
      ':hover': {
        backgroundColor: '#E63E3E'
      }
    },
    icon: {
      fontSize: '20px',
      minWidth: '40px',
      textAlign: 'center'
    },
    label: {
      fontSize: '14px',
      whiteSpace: 'nowrap',
      display: sidebarOpen ? 'block' : 'none'
    },
    main: {
      flex: 1,
      marginLeft: sidebarOpen ? '280px' : '80px',
      transition: 'margin-left 0.3s ease',
      minHeight: '100vh'
    },
    header: {
      backgroundColor: '#fff',
      padding: '15px 30px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      position: 'sticky',
      top: 0,
      zIndex: 90
    },
    headerLeft: {
      display: 'flex',
      alignItems: 'center',
      gap: '20px'
    },
    mobileMenuButton: {
      display: 'none',
      background: 'none',
      border: 'none',
      fontSize: '24px',
      cursor: 'pointer'
    },
    headerTitle: {
      fontSize: '18px',
      fontWeight: 'bold',
      color: '#333'
    },
    userInfo: {
      display: 'flex',
      alignItems: 'center',
      gap: '15px'
    },
    adminBadge: {
      padding: '4px 8px',
      backgroundColor: '#4DB8FF',
      color: '#fff',
      borderRadius: '4px',
      fontSize: '12px'
    },
    avatar: {
      width: '40px',
      height: '40px',
      borderRadius: '50%',
      backgroundColor: '#f0f0f0',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '18px',
      fontWeight: 'bold',
      color: '#666'
    },
    content: {
      padding: '30px'
    },
    mobileMenuOverlay: {
      display: mobileMenuOpen ? 'block' : 'none',
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.5)',
      zIndex: 99
    },
    '@media (max-width: 768px)': {
      sidebar: {
        transform: mobileMenuOpen ? 'translateX(0)' : 'translateX(-100%)',
        position: 'fixed',
        zIndex: 100
      },
      main: {
        marginLeft: '0'
      },
      mobileMenuButton: {
        display: 'block'
      },
      headerTitle: {
        display: 'none'
      }
    }
  };

  return (
    <div style={styles.container}>
      {/* Mobile Menu Overlay */}
      <div 
        style={styles.mobileMenuOverlay}
        onClick={() => setMobileMenuOpen(false)}
      />

      {/* Sidebar */}
      <div style={styles.sidebar}>
        <div style={styles.sidebarHeader}>
          <span style={styles.logo}>ADMIN</span>
          <button 
            style={styles.toggleButton}
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            {sidebarOpen ? '◀' : '▶'}
          </button>
        </div>

        <div style={styles.menu}>
          {menuItems.map(item => (
            <Link
              key={item.path}
              to={item.path}
              style={({ isActive }) => ({
                ...styles.menuItem,
                ...(isActive ? styles.activeMenuItem : {})
              })}
              onClick={() => setMobileMenuOpen(false)}
            >
              <span style={styles.icon}>{item.icon}</span>
              <span style={styles.label}>{item.label}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div style={styles.main}>
        <div style={styles.header}>
          <div style={styles.headerLeft}>
            <button 
              style={styles.mobileMenuButton}
              onClick={() => setMobileMenuOpen(true)}
            >
              ☰
            </button>
            <span style={styles.headerTitle}>Admin Dashboard</span>
          </div>
          
          <div style={styles.userInfo}>
            <span style={styles.adminBadge}>Admin</span>
            <div style={styles.avatar}>
              {user?.name?.charAt(0) || 'A'}
            </div>
          </div>
        </div>

        <div style={styles.content}>
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AdminLayout;