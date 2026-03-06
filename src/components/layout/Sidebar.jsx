import React from 'react';
import { NavLink } from 'react-router-dom';

/* ── Inline SVG icon components (gray, modern, 20×20) ── */
const icons = {
  dashboard: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="9" rx="1.5"/>
      <rect x="14" y="3" width="7" height="5" rx="1.5"/>
      <rect x="14" y="12" width="7" height="9" rx="1.5"/>
      <rect x="3" y="16" width="7" height="5" rx="1.5"/>
    </svg>
  ),
  products: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/>
      <polyline points="3.27 6.96 12 12.01 20.73 6.96"/>
      <line x1="12" y1="22.08" x2="12" y2="12"/>
    </svg>
  ),
  orders: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
      <polyline points="14 2 14 8 20 8"/>
      <line x1="16" y1="13" x2="8" y2="13"/>
      <line x1="16" y1="17" x2="8" y2="17"/>
      <polyline points="10 9 9 9 8 9"/>
    </svg>
  ),
  calendar: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
      <line x1="16" y1="2" x2="16" y2="6"/>
      <line x1="8" y1="2" x2="8" y2="6"/>
      <line x1="3" y1="10" x2="21" y2="10"/>
    </svg>
  ),
  finance: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="1" x2="12" y2="23"/>
      <path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/>
    </svg>
  ),
  customers: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/>
      <circle cx="9" cy="7" r="4"/>
      <path d="M23 21v-2a4 4 0 00-3-3.87"/>
      <path d="M16 3.13a4 4 0 010 7.75"/>
    </svg>
  ),
  inbox: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>
    </svg>
  ),
  damage: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/>
      <line x1="12" y1="9" x2="12" y2="13"/>
      <line x1="12" y1="17" x2="12.01" y2="17"/>
    </svg>
  ),
  reports: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="20" x2="18" y2="10"/>
      <line x1="12" y1="20" x2="12" y2="4"/>
      <line x1="6" y1="20" x2="6" y2="14"/>
    </svg>
  ),
  settings: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3"/>
      <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/>
    </svg>
  ),
};

const Sidebar = ({ open, onToggle }) => {
  const menuItems = [
    { path: '/seller', icon: 'dashboard', label: 'Tổng quan', end: true },
    { path: '/seller/products', icon: 'products', label: 'Sản phẩm' },
    { path: '/seller/orders', icon: 'orders', label: 'Đơn hàng' },
    { path: '/seller/calendar', icon: 'calendar', label: 'Lịch' },
    { path: '/seller/finance', icon: 'finance', label: 'Tài chính' },
    { path: '/seller/customers', icon: 'customers', label: 'Khách hàng' },
    { path: '/seller/inbox', icon: 'inbox', label: 'Tin nhắn' },
    { path: '/seller/damage', icon: 'damage', label: 'Hư hỏng' },
    { path: '/seller/reports', icon: 'reports', label: 'Báo cáo' },
    { path: '/seller/settings', icon: 'settings', label: 'Cài đặt' },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
        .seller-sidebar {
          width: ${open ? '260px' : '72px'};
          background: #fff;
          border-right: 1px solid #f0f0f0;
          height: 100vh;
          position: fixed;
          left: 0;
          top: 0;
          transition: width 0.28s cubic-bezier(0.4, 0, 0.2, 1);
          overflow-y: auto;
          overflow-x: hidden;
          z-index: 100;
          display: flex;
          flex-direction: column;
          font-family: 'Inter', sans-serif;
        }
        .seller-sidebar::-webkit-scrollbar { width: 4px; }
        .seller-sidebar::-webkit-scrollbar-thumb { background: #e5e7eb; border-radius: 4px; }
        .sidebar-brand {
          padding: ${open ? '24px 20px' : '24px 0'};
          display: flex;
          align-items: center;
          justify-content: ${open ? 'space-between' : 'center'};
          border-bottom: 1px solid #f3f4f6;
          min-height: 72px;
        }
        .sidebar-brand-text {
          font-size: 18px; font-weight: 700; color: #111827;
          letter-spacing: -0.02em;
          display: ${open ? 'block' : 'none'};
          white-space: nowrap; overflow: hidden;
        }
        .sidebar-toggle {
          background: none; border: none; cursor: pointer;
          width: 32px; height: 32px; border-radius: 8px;
          display: flex; align-items: center; justify-content: center;
          color: #9ca3af; transition: all 0.2s;
        }
        .sidebar-toggle:hover { background: #f3f4f6; color: #374151; }
        .sidebar-nav { padding: 12px 8px; flex: 1; }
        .sidebar-link {
          display: flex; align-items: center;
          gap: ${open ? '12px' : '0'};
          padding: ${open ? '10px 12px' : '10px 0'};
          justify-content: ${open ? 'flex-start' : 'center'};
          border-radius: 10px;
          text-decoration: none;
          color: #6b7280;
          margin-bottom: 2px;
          transition: all 0.18s ease;
          font-size: 13.5px;
          font-weight: 500;
          position: relative;
        }
        .sidebar-link:hover {
          background: #f9fafb;
          color: #374151;
        }
        .sidebar-link.active {
          background: #f3f0ff;
          color: #7c3aed;
        }
        .sidebar-link.active svg { stroke: #7c3aed; }
        .sidebar-icon {
          min-width: 36px; height: 36px;
          display: flex; align-items: center; justify-content: center;
          border-radius: 8px;
          flex-shrink: 0;
          transition: background 0.15s;
        }
        .sidebar-link:hover .sidebar-icon { background: #f3f4f6; }
        .sidebar-link.active .sidebar-icon { background: #ede9fe; }
        .sidebar-label {
          white-space: nowrap;
          display: ${open ? 'block' : 'none'};
        }
        .sidebar-footer {
          padding: 16px;
          border-top: 1px solid #f3f4f6;
          display: ${open ? 'flex' : 'none'};
          align-items: center;
          gap: 10px;
        }
        .sidebar-footer-avatar {
          width: 34px; height: 34px; border-radius: 50%;
          background: linear-gradient(135deg, #e0e7ff, #c4b5fd);
          display: flex; align-items: center; justify-content: center;
          color: #6d28d9; font-weight: 600; font-size: 13px;
          flex-shrink: 0;
        }
        .sidebar-footer-info { overflow: hidden; }
        .sidebar-footer-name { font-size: 13px; font-weight: 600; color: #1f2937; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .sidebar-footer-role { font-size: 11px; color: #9ca3af; }
      `}</style>

      <div className="seller-sidebar">
        <div className="sidebar-brand">
          <span className="sidebar-brand-text">Seller Panel</span>
          <button className="sidebar-toggle" onClick={onToggle}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              {open
                ? <><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></>
                : <><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></>
              }
            </svg>
          </button>
        </div>

        <nav className="sidebar-nav">
          {menuItems.map(item => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.end}
              className={({ isActive }) => `sidebar-link${isActive ? ' active' : ''}`}
            >
              <span className="sidebar-icon">{icons[item.icon]}</span>
              <span className="sidebar-label">{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-footer-avatar">S</div>
          <div className="sidebar-footer-info">
            <div className="sidebar-footer-name">My Shop</div>
            <div className="sidebar-footer-role">Seller</div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;