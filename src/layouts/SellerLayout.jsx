import React, { useState } from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import SellerSidebar from '../components/layout/Sidebar';
import LoadingSpinner from '../components/layout/LoadingSpinner';

const SellerLayout = () => {
  const { user, isSeller, loading } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  if (loading) {
    return <LoadingSpinner fullScreen />;
  }

  if (!isSeller) {
    return <Navigate to="/login" replace />;
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
        .seller-layout {
          display: flex;
          min-height: 100vh;
          background: #f9fafb;
          font-family: 'Inter', sans-serif;
        }
        .seller-main {
          flex: 1;
          margin-left: ${sidebarOpen ? '260px' : '72px'};
          transition: margin-left 0.28s cubic-bezier(0.4, 0, 0.2, 1);
          min-height: 100vh;
          display: flex;
          flex-direction: column;
        }
        .seller-topbar {
          background: #fff;
          border-bottom: 1px solid #f0f0f0;
          padding: 0 32px;
          height: 64px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          position: sticky;
          top: 0;
          z-index: 50;
        }
        .seller-topbar-left {
          display: flex;
          align-items: center;
          gap: 16px;
        }
        .seller-topbar-title {
          font-size: 15px;
          font-weight: 600;
          color: #111827;
          letter-spacing: -0.01em;
        }
        .seller-topbar-right {
          display: flex;
          align-items: center;
          gap: 16px;
        }
        .topbar-icon-btn {
          width: 36px; height: 36px;
          border-radius: 10px;
          border: 1px solid #e5e7eb;
          background: #fff;
          display: flex; align-items: center; justify-content: center;
          cursor: pointer;
          color: #6b7280;
          transition: all 0.15s;
        }
        .topbar-icon-btn:hover { background: #f9fafb; color: #374151; border-color: #d1d5db; }
        .topbar-avatar {
          width: 34px; height: 34px;
          border-radius: 50%;
          background: linear-gradient(135deg, #e0e7ff, #c4b5fd);
          display: flex; align-items: center; justify-content: center;
          font-size: 13px; font-weight: 600; color: #6d28d9;
          cursor: pointer;
        }
        .seller-content {
          flex: 1;
          padding: 28px 32px;
        }
      `}</style>

      <div className="seller-layout">
        <SellerSidebar open={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} />
        <div className="seller-main">
          <div className="seller-topbar">
            <div className="seller-topbar-left">
              <span className="seller-topbar-title">Seller Dashboard</span>
            </div>
            <div className="seller-topbar-right">
              {/* Notification bell */}
              <button className="topbar-icon-btn" title="Thông báo">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/>
                  <path d="M13.73 21a2 2 0 01-3.46 0"/>
                </svg>
              </button>
              {/* Search */}
              <button className="topbar-icon-btn" title="Tìm kiếm">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8"/>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"/>
                </svg>
              </button>
              <div className="topbar-avatar">
                {user?.name?.charAt(0) || user?.shopName?.charAt(0) || 'S'}
              </div>
            </div>
          </div>
          <div className="seller-content">
            <Outlet />
          </div>
        </div>
      </div>
    </>
  );
};

export default SellerLayout;