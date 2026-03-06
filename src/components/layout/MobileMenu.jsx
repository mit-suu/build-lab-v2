import React from 'react';
import { Link } from 'react-router-dom';

const MobileMenu = ({ open, onClose }) => {
  const styles = {
    overlay: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.5)',
      zIndex: 999,
      display: open ? 'block' : 'none'
    },
    menu: {
      position: 'fixed',
      top: 0,
      left: 0,
      bottom: 0,
      width: '280px',
      backgroundColor: '#fff',
      zIndex: 1000,
      transform: open ? 'translateX(0)' : 'translateX(-100%)',
      transition: 'transform 0.3s ease',
      overflowY: 'auto'
    },
    header: {
      padding: '20px',
      borderBottom: '1px solid #f0f0f0',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    },
    closeButton: {
      background: 'none',
      border: 'none',
      fontSize: '24px',
      cursor: 'pointer'
    },
    menuItem: {
      padding: '15px 20px',
      borderBottom: '1px solid #f0f0f0',
      display: 'block',
      color: '#333',
      textDecoration: 'none'
    }
  };

  return (
    <>
      <div style={styles.overlay} onClick={onClose} />
      <div style={styles.menu}>
        <div style={styles.header}>
          <h3>Menu</h3>
          <button style={styles.closeButton} onClick={onClose}>×</button>
        </div>
        <nav>
          <Link to="/" style={styles.menuItem} onClick={onClose}>Trang chủ</Link>
          <Link to="/search" style={styles.menuItem} onClick={onClose}>Sản phẩm</Link>
          <Link to="/cart" style={styles.menuItem} onClick={onClose}>Giỏ hàng</Link>
          <Link to="/wishlist" style={styles.menuItem} onClick={onClose}>Yêu thích</Link>
          <Link to="/profile" style={styles.menuItem} onClick={onClose}>Hồ sơ</Link>
          <Link to="/orders" style={styles.menuItem} onClick={onClose}>Đơn hàng</Link>
          <Link to="/seller" style={styles.menuItem} onClick={onClose}>Kênh bán hàng</Link>
          <Link to="/help" style={styles.menuItem} onClick={onClose}>Trợ giúp</Link>
        </nav>
      </div>
    </>
  );
};

export default MobileMenu;