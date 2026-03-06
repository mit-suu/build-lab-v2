import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useCart } from '../../contexts/CartContext';
import { useNotification } from '../../contexts/NotificationContext';

const Header = () => {
  const { user, logout } = useAuth();
  const { itemCount } = useCart();
  const { unreadCount } = useNotification();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const styles = {
    header: {
      background: 'linear-gradient(135deg, #e0f2fe 0%, #bae6fd 50%, #e0f7fa 100%)',
      boxShadow: '0 2px 16px rgba(14,165,233,0.10)',
      position: 'sticky',
      top: 0,
      zIndex: 100,
      borderBottom: '1.5px solid #bae6fd',
    },
    container: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '14px 24px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: '20px',
    },
    logoWrap: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      textDecoration: 'none',
    },
    logoIcon: {
      width: '38px',
      height: '38px',
      borderRadius: '50%',
      background: 'linear-gradient(135deg, #38bdf8, #06b6d4)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: '0 2px 8px rgba(56,189,248,0.3)',
    },
    logoText: {
      fontSize: '22px',
      fontWeight: '800',
      background: 'linear-gradient(135deg, #0284c7, #06b6d4)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      letterSpacing: '-0.5px',
      fontFamily: '"Segoe UI", system-ui, sans-serif',
    },
    searchForm: {
      flex: 1,
      maxWidth: '480px',
      display: 'flex',
      borderRadius: '50px',
      overflow: 'hidden',
      boxShadow: '0 2px 12px rgba(14,165,233,0.13)',
      border: '1.5px solid #7dd3fc',
      background: '#fff',
    },
    searchInput: {
      flex: 1,
      padding: '10px 18px',
      border: 'none',
      outline: 'none',
      fontSize: '14px',
      background: 'transparent',
      color: '#0c4a6e',
    },
    searchButton: {
      padding: '10px 20px',
      background: 'linear-gradient(135deg, #38bdf8, #0ea5e9)',
      color: '#fff',
      border: 'none',
      cursor: 'pointer',
      fontWeight: '600',
      fontSize: '14px',
      transition: 'opacity 0.2s',
      display: 'flex',
      alignItems: 'center',
      gap: '5px',
    },
    nav: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
    },
    navLink: {
      color: '#0369a1',
      textDecoration: 'none',
      display: 'flex',
      alignItems: 'center',
      gap: '5px',
      padding: '8px 14px',
      borderRadius: '30px',
      fontWeight: '600',
      fontSize: '14px',
      transition: 'background 0.2s, color 0.2s',
      background: 'transparent',
    },
    navLinkHover: {
      background: '#e0f2fe',
    },
    iconWrapper: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    },
    badge: {
      position: 'absolute',
      top: '-8px',
      right: '-8px',
      background: 'linear-gradient(135deg, #38bdf8, #0ea5e9)',
      color: '#fff',
      fontSize: '11px',
      padding: '1px 5px',
      borderRadius: '10px',
      minWidth: '18px',
      textAlign: 'center',
      fontWeight: '700',
      boxShadow: '0 1px 4px rgba(14,165,233,0.3)',
    },
    iconBtn: {
      background: 'rgba(255,255,255,0.7)',
      border: '1.5px solid #bae6fd',
      borderRadius: '50%',
      width: '40px',
      height: '40px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      transition: 'background 0.2s, box-shadow 0.2s',
      fontSize: '18px',
    },
    userMenu: {
      position: 'relative',
    },
    avatar: {
      width: '40px',
      height: '40px',
      borderRadius: '50%',
      cursor: 'pointer',
      border: '2px solid #38bdf8',
      objectFit: 'cover',
      boxShadow: '0 2px 8px rgba(56,189,248,0.2)',
    },
    dropdown: {
      position: 'absolute',
      top: 'calc(100% + 10px)',
      right: 0,
      background: '#fff',
      boxShadow: '0 8px 32px rgba(14,165,233,0.15)',
      borderRadius: '14px',
      minWidth: '200px',
      display: menuOpen ? 'block' : 'none',
      border: '1.5px solid #bae6fd',
      overflow: 'hidden',
    },
    dropdownItem: {
      padding: '12px 18px',
      color: '#0369a1',
      textDecoration: 'none',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      cursor: 'pointer',
      borderBottom: '1px solid #f0f9ff',
      fontSize: '14px',
      fontWeight: '500',
      transition: 'background 0.15s',
    },
    loginBtn: {
      background: 'linear-gradient(135deg, #38bdf8, #0ea5e9)',
      color: '#fff',
      padding: '9px 22px',
      borderRadius: '30px',
      textDecoration: 'none',
      fontWeight: '700',
      fontSize: '14px',
      boxShadow: '0 2px 8px rgba(14,165,233,0.25)',
      transition: 'opacity 0.2s',
    },
  };

  return (
    <header style={styles.header}>
      <div style={styles.container}>
        {/* Logo */}
        <Link to="/" style={styles.logoWrap}>
          <div style={styles.logoIcon}>
            <span style={{ fontSize: '20px' }}>👗</span>
          </div>
          <span style={styles.logoText}>BuildLab</span>
        </Link>

        {/* Search */}
        <form onSubmit={handleSearch} style={styles.searchForm}>
          <input
            type="text"
            placeholder="Tìm kiếm trang phục..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={styles.searchInput}
          />
          <button type="submit" style={styles.searchButton}>
            🔍 Tìm
          </button>
        </form>

        {/* Nav */}
        <nav style={styles.nav}>
          <Link to="/search" style={styles.navLink}>
            🛍️ Sản phẩm
          </Link>

          <Link to="/wishlist" style={{ ...styles.navLink, padding: '8px' }}>
            <div style={styles.iconWrapper}>
              <div style={styles.iconBtn}>❤️</div>
            </div>
          </Link>

          <Link to="/cart" style={{ ...styles.navLink, padding: '8px' }}>
            <div style={styles.iconWrapper}>
              <div style={styles.iconBtn}>🛒</div>
              {itemCount > 0 && (
                <span style={styles.badge}>{itemCount}</span>
              )}
            </div>
          </Link>

          <div style={styles.userMenu}>
            {user ? (
              <>
                <img
                  src={user.avatar || '/default-avatar.png'}
                  alt={user.name}
                  style={styles.avatar}
                  onClick={() => setMenuOpen(!menuOpen)}
                />
                <div style={styles.dropdown}>
                  <Link to="/profile" style={styles.dropdownItem}>👤 Hồ sơ</Link>
                  <Link to="/orders" style={styles.dropdownItem}>📦 Đơn hàng</Link>
                  {user.role === 'seller' && (
                    <Link to="/seller" style={styles.dropdownItem}>🏪 Kênh bán hàng</Link>
                  )}
                  {user.role === 'super_admin' && (
                    <Link to="/admin" style={styles.dropdownItem}>⚙️ Admin</Link>
                  )}
                  <div
                    style={{ ...styles.dropdownItem, color: '#ef4444', borderBottom: 'none' }}
                    onClick={() => { logout(); setMenuOpen(false); }}
                  >
                    🚪 Đăng xuất
                  </div>
                </div>
              </>
            ) : (
              <Link to="/login" style={styles.loginBtn}>Đăng nhập</Link>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;