import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';

const FULLSCREEN_ROUTES = ['/login', '/register', '/'];

const AuthLayout = () => {
  const location = useLocation();
  const isFullscreen = FULLSCREEN_ROUTES.includes(location.pathname);

  // Login & Register manage their own full-screen layout — render bare
  if (isFullscreen) {
    return <Outlet />;
  }

  // Other auth pages (forgot-password, verify-email, etc.) use the centered card
  const styles = {
    container: {
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: '#faf9f6',
      padding: '20px',
      fontFamily: "'DM Sans', sans-serif"
    },
    card: {
      backgroundColor: '#fff',
      borderRadius: '16px',
      boxShadow: '0 4px 32px rgba(0,0,0,0.08)',
      width: '100%',
      maxWidth: '460px',
      padding: '44px 40px'
    },
    header: {
      textAlign: 'center',
      marginBottom: '32px'
    },
    logoWrap: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '10px',
      marginBottom: '8px'
    },
    logoIcon: {
      width: '36px',
      height: '36px',
      background: '#1a1a18',
      borderRadius: '10px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '18px'
    },
    logoName: {
      fontFamily: "'Playfair Display', serif",
      fontSize: '20px',
      fontWeight: '700',
      color: '#1a1a18'
    },
    tagline: {
      color: '#8a8880',
      fontSize: '14px',
      margin: 0
    }
  };

  return (
    <>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=DM+Sans:wght@300;400;500&display=swap');`}</style>
      <div style={styles.container}>
        <div style={styles.card}>
          <div style={styles.header}>
            <div style={styles.logoWrap}>
              <div style={styles.logoIcon}>🏷️</div>
              <span style={styles.logoName}>Build Lab</span>
            </div>
            <p style={styles.tagline}>Cho mọi sự kiện của bạn</p>
          </div>
          <Outlet />
        </div>
      </div>
    </>
  );
};

export default AuthLayout;