import React, { useState } from 'react';
import { Outlet, Navigate, NavLink } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import LoadingSpinner from '../components/layout/LoadingSpinner';

/* ── Admin-specific SVG icons (gray, modern, 20×20) ── */
const adminIcons = {
  dashboard: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/>
      <rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/>
    </svg>
  ),
  shops: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
    </svg>
  ),
  approval: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
    </svg>
  ),
  users: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/>
      <path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/>
    </svg>
  ),
  categories: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z"/>
    </svg>
  ),
  commission: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/>
    </svg>
  ),
  events: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/>
      <line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
    </svg>
  ),
  disputes: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
    </svg>
  ),
  payments: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/>
    </svg>
  ),
  withdraw: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 014-4h14"/>
      <polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 01-4 4H3"/>
    </svg>
  ),
  reports: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>
    </svg>
  ),
};

const AdminLayout = () => {
  const { user, isAdmin, loading } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  if (loading) {
    return <LoadingSpinner fullScreen />;
  }

  if (!isAdmin) {
    return <Navigate to="/login" replace />;
  }

  const menuItems = [
    { path: '/admin', icon: 'dashboard', label: 'Dashboard', end: true },
    { path: '/admin/shops', icon: 'shops', label: 'Quản lý Shop' },
    { path: '/admin/shops/approval', icon: 'approval', label: 'Duyệt Shop' },
    { path: '/admin/users', icon: 'users', label: 'Người dùng' },
    { path: '/admin/categories', icon: 'categories', label: 'Danh mục' },
    { path: '/admin/commission', icon: 'commission', label: 'Hoa hồng' },
    { path: '/admin/events', icon: 'events', label: 'Sự kiện' },
    { path: '/admin/disputes', icon: 'disputes', label: 'Khiếu nại' },
    { path: '/admin/payments', icon: 'payments', label: 'Thanh toán' },
    { path: '/admin/withdraw-requests', icon: 'withdraw', label: 'Rút tiền' },
    { path: '/admin/reports', icon: 'reports', label: 'Báo cáo' },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
        .admin-layout {
          display: flex;
          min-height: 100vh;
          background: #f9fafb;
          font-family: 'Inter', sans-serif;
        }
        .admin-sidebar {
          width: ${sidebarOpen ? '260px' : '72px'};
          background: #111827;
          height: 100vh;
          position: fixed;
          left: 0; top: 0;
          transition: width 0.28s cubic-bezier(0.4, 0, 0.2, 1);
          overflow-y: auto;
          overflow-x: hidden;
          z-index: 100;
          display: flex;
          flex-direction: column;
        }
        .admin-sidebar::-webkit-scrollbar { width: 4px; }
        .admin-sidebar::-webkit-scrollbar-thumb { background: #374151; border-radius: 4px; }
        .admin-brand {
          padding: ${sidebarOpen ? '24px 20px' : '24px 0'};
          display: flex;
          align-items: center;
          justify-content: ${sidebarOpen ? 'space-between' : 'center'};
          border-bottom: 1px solid #1f2937;
          min-height: 72px;
        }
        .admin-brand-text {
          font-size: 18px; font-weight: 700; color: #818cf8;
          letter-spacing: -0.02em;
          display: ${sidebarOpen ? 'block' : 'none'};
          white-space: nowrap;
        }
        .admin-toggle-btn {
          background: none; border: none; cursor: pointer;
          width: 32px; height: 32px; border-radius: 8px;
          display: flex; align-items: center; justify-content: center;
          color: #6b7280; transition: all 0.2s;
        }
        .admin-toggle-btn:hover { background: #1f2937; color: #d1d5db; }
        .admin-nav { padding: 12px 8px; flex: 1; }
        .admin-link {
          display: flex; align-items: center;
          gap: ${sidebarOpen ? '12px' : '0'};
          padding: ${sidebarOpen ? '10px 12px' : '10px 0'};
          justify-content: ${sidebarOpen ? 'flex-start' : 'center'};
          border-radius: 10px;
          text-decoration: none;
          color: #9ca3af;
          margin-bottom: 2px;
          transition: all 0.18s ease;
          font-size: 13.5px; font-weight: 500;
        }
        .admin-link:hover { background: #1f2937; color: #e5e7eb; }
        .admin-link.active { background: #312e81; color: #c4b5fd; }
        .admin-link.active svg { stroke: #c4b5fd; }
        .admin-icon {
          min-width: 36px; height: 36px;
          display: flex; align-items: center; justify-content: center;
          border-radius: 8px; flex-shrink: 0;
        }
        .admin-link:hover .admin-icon { background: rgba(255,255,255,0.05); }
        .admin-link.active .admin-icon { background: rgba(129,140,248,0.15); }
        .admin-label {
          white-space: nowrap;
          display: ${sidebarOpen ? 'block' : 'none'};
        }
        .admin-main {
          flex: 1;
          margin-left: ${sidebarOpen ? '260px' : '72px'};
          transition: margin-left 0.28s cubic-bezier(0.4, 0, 0.2, 1);
          min-height: 100vh;
          display: flex;
          flex-direction: column;
        }
        .admin-topbar {
          background: #fff;
          border-bottom: 1px solid #f0f0f0;
          padding: 0 32px;
          height: 64px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          position: sticky;
          top: 0; z-index: 50;
        }
        .admin-topbar-title { font-size: 15px; font-weight: 600; color: #111827; }
        .admin-topbar-right { display: flex; align-items: center; gap: 12px; }
        .admin-badge {
          padding: 4px 10px;
          background: #312e81; color: #c4b5fd;
          border-radius: 6px; font-size: 11px; font-weight: 600;
          letter-spacing: 0.04em; text-transform: uppercase;
        }
        .admin-avatar {
          width: 34px; height: 34px;
          border-radius: 50%;
          background: linear-gradient(135deg, #312e81, #818cf8);
          display: flex; align-items: center; justify-content: center;
          font-size: 13px; font-weight: 600; color: #fff;
        }
        .admin-content { flex: 1; padding: 28px 32px; }
      `}</style>

      <div className="admin-layout">
        {/* Sidebar */}
        <div className="admin-sidebar">
          <div className="admin-brand">
            <span className="admin-brand-text">Admin Panel</span>
            <button className="admin-toggle-btn" onClick={() => setSidebarOpen(!sidebarOpen)}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                {sidebarOpen
                  ? <><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></>
                  : <><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></>
                }
              </svg>
            </button>
          </div>

          <nav className="admin-nav">
            {menuItems.map(item => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end}
                className={({ isActive }) => `admin-link${isActive ? ' active' : ''}`}
              >
                <span className="admin-icon">{adminIcons[item.icon]}</span>
                <span className="admin-label">{item.label}</span>
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Main Content */}
        <div className="admin-main">
          <div className="admin-topbar">
            <span className="admin-topbar-title">Admin Dashboard</span>
            <div className="admin-topbar-right">
              <span className="admin-badge">Admin</span>
              <div className="admin-avatar">
                {user?.name?.charAt(0) || 'A'}
              </div>
            </div>
          </div>
          <div className="admin-content">
            <Outlet />
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminLayout;