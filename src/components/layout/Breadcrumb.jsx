import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Breadcrumb = () => {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter(x => x);

  const breadcrumbMap = {
    'search': 'Tìm kiếm',
    'product': 'Sản phẩm',
    'cart': 'Giỏ hàng',
    'checkout': 'Thanh toán',
    'profile': 'Hồ sơ',
    'orders': 'Đơn hàng',
    'wishlist': 'Yêu thích',
    'seller': 'Kênh bán hàng',
    'admin': 'Quản trị'
  };

  const styles = {
    breadcrumb: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      marginBottom: '20px',
      fontSize: '14px',
      color: '#666'
    },
    link: {
      color: '#4DB8FF',
      textDecoration: 'none'
    },
    separator: {
      color: '#ccc'
    },
    current: {
      color: '#333',
      fontWeight: '500'
    }
  };

  if (pathnames.length === 0) return null;

  return (
    <div style={styles.breadcrumb}>
      <Link to="/" style={styles.link}>Trang chủ</Link>
      {pathnames.map((name, index) => {
        const routeTo = `/${pathnames.slice(0, index + 1).join('/')}`;
        const isLast = index === pathnames.length - 1;
        const displayName = breadcrumbMap[name] || name;

        return (
          <React.Fragment key={name}>
            <span style={styles.separator}>/</span>
            {isLast ? (
              <span style={styles.current}>{displayName}</span>
            ) : (
              <Link to={routeTo} style={styles.link}>{displayName}</Link>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};

export default Breadcrumb;