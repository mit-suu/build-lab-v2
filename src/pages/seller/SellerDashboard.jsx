import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

/* ── SVG Icons (gray, modern) ── */
const Icon = {
  revenue: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/>
    </svg>
  ),
  trending: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>
    </svg>
  ),
  package: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/>
      <polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>
    </svg>
  ),
  star: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
    </svg>
  ),
  users: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/>
    </svg>
  ),
  shirt: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.38 3.46L16 2 12 5l-4-3-4.38 1.46A2 2 0 002 7.3V11l4 2V21h12v-8l4-2V7.3a2 2 0 00-1.62-1.84z"/>
    </svg>
  ),
  repeat: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 014-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 01-4 4H3"/>
    </svg>
  ),
  clock: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
    </svg>
  ),
  plus: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
    </svg>
  ),
  orders_qa: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
      <polyline points="14 2 14 8 20 8"/>
      <line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>
    </svg>
  ),
  calendar_qa: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
    </svg>
  ),
  finance_qa: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/>
    </svg>
  ),
  alert_qa: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/>
      <line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
    </svg>
  ),
  settings_qa: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3"/>
      <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/>
    </svg>
  ),
  bell: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/>
    </svg>
  ),
  arrowRight: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
    </svg>
  )
};

const SellerDashboard = () => {
  const [stats, setStats] = useState({
    todayRevenue: 0, monthRevenue: 0, totalOrders: 0,
    pendingOrders: 0, rentingOrders: 0, totalProducts: 0,
    lowStockProducts: 0, totalCustomers: 0, averageRating: 0
  });
  const [recentOrders, setRecentOrders] = useState([]);
  const [topProducts, setTopProducts] = useState([]);
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    setStats({
      todayRevenue: 1250000, monthRevenue: 32450000, totalOrders: 156,
      pendingOrders: 8, rentingOrders: 15, totalProducts: 45,
      lowStockProducts: 3, totalCustomers: 89, averageRating: 4.8
    });
    setRecentOrders([
      { id: 'ORD001', customer: 'Nguyễn Thị Thu Hương', amount: 1080000, status: 'pending' },
      { id: 'ORD002', customer: 'Ngô Hằng', amount: 2540000, status: 'confirmed' },
      { id: 'ORD003', customer: 'Trần Văn Nam', amount: 980000, status: 'renting' },
      { id: 'ORD004', customer: 'Lê Thị Mai', amount: 1450000, status: 'returned' },
      { id: 'ORD005', customer: 'Phạm Văn An', amount: 630000, status: 'pending' },
    ]);
    setTopProducts([
      { id: 'P001', name: 'Đầm dạ hội đỏ', orders: 23, revenue: 11500000 },
      { id: 'P002', name: 'Váy đen cổ điển', orders: 21, revenue: 9450000 },
      { id: 'P003', name: 'Đầm ren trắng', orders: 15, revenue: 8250000 },
      { id: 'C001', name: 'Cosplay Nezuko', orders: 12, revenue: 9600000 },
    ]);
    setNotifications([
      { id: 1, message: 'Bạn có đơn hàng mới #ORD001', time: '5 phút trước', type: 'order' },
      { id: 2, message: 'Sản phẩm "Đầm dạ hội đỏ" sắp hết hàng', time: '1 giờ trước', type: 'warning' },
      { id: 3, message: 'Khách hàng vừa đánh giá 5 sao', time: '2 giờ trước', type: 'review' },
    ]);
  }, []);

  const statusCfg = {
    pending:   { color: '#92400e', bg: '#fef3c7', text: 'Chờ xác nhận' },
    confirmed: { color: '#1e40af', bg: '#dbeafe', text: 'Đã xác nhận' },
    renting:   { color: '#065f46', bg: '#d1fae5', text: 'Đang thuê' },
    returned:  { color: '#374151', bg: '#f3f4f6', text: 'Đã trả' },
  };

  const notifIcon = {
    order: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6b7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6"/>
      </svg>
    ),
    warning: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6b7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/>
        <line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
      </svg>
    ),
    review: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6b7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
      </svg>
    ),
  };

  return (
    <div style={{ fontFamily: "'Inter', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
        @keyframes cardIn { from { opacity:0; transform:translateY(16px) } to { opacity:1; transform:translateY(0) } }
        .d-card { animation: cardIn 0.4s ease forwards; opacity:0; transition: transform 0.2s, box-shadow 0.2s; }
        .d-card:hover { transform: translateY(-3px); box-shadow: 0 12px 32px rgba(0,0,0,0.08) !important; }
        .order-row-modern { transition: background 0.15s; border-radius: 10px; }
        .order-row-modern:hover { background: #f9fafb; }
        .qa-card { transition: all 0.2s ease; cursor:pointer; }
        .qa-card:hover { background: #f3f0ff !important; border-color: #c4b5fd !important; transform: translateY(-2px); }
        .qa-card:hover .qa-icon-wrap { background: #ede9fe !important; color: #7c3aed !important; }
      `}</style>

      {/* Header */}
      <div className="d-card" style={{ marginBottom: 28, animationDelay: '0s' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div>
            <p style={{ fontSize: 12, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#9ca3af', margin: '0 0 8px', fontWeight: 500 }}>
              Tổng quan · {new Date().toLocaleDateString('vi-VN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
            <h1 style={{ fontSize: 32, fontWeight: 700, color: '#111827', margin: 0, letterSpacing: '-0.025em' }}>
              Chào mừng trở lại
            </h1>
          </div>
          {stats.lowStockProducts > 0 && (
            <div style={{ background: '#fef3c7', border: '1px solid #fde68a', borderRadius: 12, padding: '10px 16px', display: 'flex', gap: 10, alignItems: 'center' }}>
              <div style={{ color: '#b45309' }}>{Icon.alert_qa}</div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 500, color: '#92400e' }}>{stats.lowStockProducts} sản phẩm sắp hết</div>
                <Link to="/seller/products" style={{ fontSize: 12, color: '#b45309', textDecoration: 'none' }}>Kiểm tra ngay →</Link>
              </div>
            </div>
          )}
        </div>
        <div style={{ height: 1, background: 'linear-gradient(90deg, #e5e7eb, transparent)', marginTop: 20 }} />
      </div>

      {/* Stat Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24 }}>
        {[
          { label: 'Doanh thu hôm nay', val: stats.todayRevenue.toLocaleString() + 'đ', sub: '+12% so với hôm qua', icon: Icon.revenue, accent: '#7c3aed' },
          { label: 'Doanh thu tháng', val: stats.monthRevenue.toLocaleString() + 'đ', sub: '+8.5% so với tháng trước', icon: Icon.trending, accent: '#0891b2' },
          { label: 'Tổng đơn hàng', val: stats.totalOrders, sub: `${stats.pendingOrders} chờ · ${stats.rentingOrders} đang thuê`, icon: Icon.package, accent: '#ea580c' },
          { label: 'Đánh giá', val: stats.averageRating + ' / 5', sub: `${stats.totalCustomers} khách hàng`, icon: Icon.star, accent: '#059669' },
        ].map((c, i) => (
          <div key={i} className="d-card" style={{
            background: '#fff', borderRadius: 14, padding: '20px 18px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)',
            border: '1px solid #f3f4f6', animationDelay: `${0.05 + i * 0.06}s`,
            position: 'relative', overflow: 'hidden'
          }}>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: c.accent }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
              <span style={{ fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#9ca3af', fontWeight: 500 }}>{c.label}</span>
              <div style={{
                width: 38, height: 38, borderRadius: 10,
                background: '#f9fafb', border: '1px solid #f3f4f6',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#6b7280'
              }}>
                {c.icon}
              </div>
            </div>
            <div style={{ fontSize: 26, fontWeight: 700, color: '#111827', letterSpacing: '-0.02em', marginBottom: 4 }}>{c.val}</div>
            <div style={{ fontSize: 12, color: '#6b7280', fontWeight: 400 }}>{c.sub}</div>
          </div>
        ))}
      </div>

      {/* Orders + Top Products */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 16, marginBottom: 16 }}>
        {/* Recent Orders */}
        <div className="d-card" style={{
          background: '#fff', borderRadius: 14, padding: 24,
          boxShadow: '0 1px 3px rgba(0,0,0,0.06)', border: '1px solid #f3f4f6',
          animationDelay: '0.3s'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
            <h3 style={{ fontSize: 16, fontWeight: 600, margin: 0, color: '#111827' }}>Đơn hàng gần đây</h3>
            <Link to="/seller/orders" style={{ fontSize: 12, color: '#7c3aed', textDecoration: 'none', fontWeight: 500, display: 'flex', alignItems: 'center', gap: 4 }}>
              Xem tất cả {Icon.arrowRight}
            </Link>
          </div>
          {recentOrders.map((o) => {
            const s = statusCfg[o.status] || statusCfg.returned;
            return (
              <div key={o.id} className="order-row-modern" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 8px', marginBottom: 2 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{
                    width: 36, height: 36, borderRadius: 10,
                    background: s.bg, display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: s.color
                  }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
                      <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6"/>
                    </svg>
                  </div>
                  <div>
                    <Link to={`/seller/orders/${o.id}`} style={{ fontWeight: 600, color: '#111827', textDecoration: 'none', fontSize: 13 }}>#{o.id}</Link>
                    <div style={{ fontSize: 12, color: '#9ca3af' }}>{o.customer}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span style={{ fontWeight: 600, fontSize: 13, color: '#111827' }}>{o.amount.toLocaleString()}đ</span>
                  <span style={{ padding: '3px 10px', borderRadius: 20, fontSize: 11, background: s.bg, color: s.color, fontWeight: 500 }}>{s.text}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Top Products */}
        <div className="d-card" style={{
          background: '#fff', borderRadius: 14, padding: 24,
          boxShadow: '0 1px 3px rgba(0,0,0,0.06)', border: '1px solid #f3f4f6',
          animationDelay: '0.36s'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
            <h3 style={{ fontSize: 16, fontWeight: 600, margin: 0, color: '#111827' }}>Sản phẩm nổi bật</h3>
            <Link to="/seller/products" style={{ fontSize: 12, color: '#7c3aed', textDecoration: 'none', fontWeight: 500, display: 'flex', alignItems: 'center', gap: 4 }}>
              Xem tất cả {Icon.arrowRight}
            </Link>
          </div>
          {topProducts.map((p, i) => (
            <div key={p.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 0', borderBottom: i < topProducts.length - 1 ? '1px solid #f3f4f6' : 'none' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{
                  width: 32, height: 32, borderRadius: 8,
                  background: ['#f3f0ff','#dbeafe','#d1fae5','#fef3c7'][i],
                  color: ['#7c3aed','#2563eb','#059669','#d97706'][i],
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 13, fontWeight: 700
                }}>{i + 1}</div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 500, color: '#111827' }}>{p.name}</div>
                  <div style={{ fontSize: 12, color: '#9ca3af' }}>{p.orders} lượt thuê</div>
                </div>
              </div>
              <div style={{ fontSize: 14, fontWeight: 600, color: '#7c3aed' }}>{(p.revenue / 1000000).toFixed(1)}M đ</div>
            </div>
          ))}
        </div>
      </div>

      {/* Notifications + Quick Actions */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
        {/* Notifications */}
        <div className="d-card" style={{
          background: '#fff', borderRadius: 14, padding: 24,
          boxShadow: '0 1px 3px rgba(0,0,0,0.06)', border: '1px solid #f3f4f6',
          animationDelay: '0.42s'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
            <h3 style={{ fontSize: 16, fontWeight: 600, margin: 0, color: '#111827' }}>Thông báo</h3>
            <Link to="/seller/notifications" style={{ fontSize: 12, color: '#7c3aed', textDecoration: 'none', fontWeight: 500, display: 'flex', alignItems: 'center', gap: 4 }}>
              Xem tất cả {Icon.arrowRight}
            </Link>
          </div>
          {notifications.map((n, i) => (
            <div key={n.id} style={{ display: 'flex', gap: 12, padding: '12px 0', borderBottom: i < notifications.length - 1 ? '1px solid #f3f4f6' : 'none' }}>
              <div style={{
                width: 38, height: 38, borderRadius: 10,
                background: '#f9fafb', border: '1px solid #f3f4f6',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0
              }}>
                {notifIcon[n.type] || notifIcon.order}
              </div>
              <div>
                <div style={{ fontSize: 13, color: '#374151', lineHeight: 1.5 }}>{n.message}</div>
                <div style={{ fontSize: 11, color: '#d1d5db', marginTop: 3 }}>{n.time}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="d-card" style={{
          background: '#fff', borderRadius: 14, padding: 24,
          boxShadow: '0 1px 3px rgba(0,0,0,0.06)', border: '1px solid #f3f4f6',
          animationDelay: '0.48s'
        }}>
          <h3 style={{ fontSize: 16, fontWeight: 600, margin: '0 0 18px', color: '#111827' }}>Thao tác nhanh</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
            {[
              { icon: Icon.plus, label: 'Thêm SP', to: '/seller/products/add' },
              { icon: Icon.orders_qa, label: 'Xử lý đơn', to: '/seller/orders?filter=pending' },
              { icon: Icon.calendar_qa, label: 'Xem lịch', to: '/seller/calendar' },
              { icon: Icon.finance_qa, label: 'Doanh thu', to: '/seller/finance' },
              { icon: Icon.alert_qa, label: 'Báo hỏng', to: '/seller/damage/new' },
              { icon: Icon.settings_qa, label: 'Cài đặt', to: '/seller/settings' },
            ].map((a, i) => (
              <Link key={i} to={a.to} style={{ textDecoration: 'none' }}>
                <div className="qa-card" style={{ padding: '16px 10px', border: '1px solid #f3f4f6', borderRadius: 12, textAlign: 'center', background: '#fafafa' }}>
                  <div className="qa-icon-wrap" style={{
                    width: 40, height: 40, borderRadius: 10,
                    background: '#f3f4f6', color: '#6b7280',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    margin: '0 auto 8px', transition: 'all 0.2s'
                  }}>
                    {a.icon}
                  </div>
                  <div style={{ fontSize: 12, color: '#4b5563', fontWeight: 500 }}>{a.label}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom summary cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
        {[
          { label: 'Tổng sản phẩm', val: stats.totalProducts, icon: Icon.shirt },
          { label: 'Đang cho thuê', val: stats.rentingOrders, icon: Icon.repeat },
          { label: 'Chờ xác nhận', val: stats.pendingOrders, icon: Icon.clock },
          { label: 'Khách hàng', val: stats.totalCustomers, icon: Icon.users },
        ].map((s, i) => (
          <div key={i} className="d-card" style={{
            background: '#111827', borderRadius: 14, padding: '18px 20px',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            animationDelay: `${0.55 + i * 0.05}s`
          }}>
            <div>
              <div style={{ fontSize: 11, color: '#9ca3af', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 6, fontWeight: 500 }}>{s.label}</div>
              <div style={{ fontSize: 28, fontWeight: 700, color: '#fff', letterSpacing: '-0.02em' }}>{s.val}</div>
            </div>
            <div style={{ color: '#4b5563' }}>{s.icon}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SellerDashboard;