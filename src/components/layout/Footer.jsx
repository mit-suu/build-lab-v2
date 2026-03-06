import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const styles = {
    footer: {
      background: 'linear-gradient(180deg, #f0f9ff 0%, #e0f2fe 100%)',
      borderTop: '1.5px solid #bae6fd',
      padding: '56px 0 24px',
      marginTop: '60px',
      fontFamily: '"Segoe UI", system-ui, sans-serif',
    },
    container: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '0 24px',
    },
    top: {
      display: 'grid',
      gridTemplateColumns: '1.5fr 1fr 1fr 1.2fr',
      gap: '40px',
      marginBottom: '48px',
    },
    brand: {
      display: 'flex',
      flexDirection: 'column',
      gap: '14px',
    },
    logoRow: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
    },
    logoIcon: {
      width: '42px',
      height: '42px',
      borderRadius: '50%',
      background: 'linear-gradient(135deg, #38bdf8, #06b6d4)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '22px',
      boxShadow: '0 2px 10px rgba(56,189,248,0.3)',
    },
    logoText: {
      fontSize: '22px',
      fontWeight: '800',
      background: 'linear-gradient(135deg, #0284c7, #06b6d4)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
    },
    tagline: {
      color: '#475569',
      fontSize: '14px',
      lineHeight: 1.6,
      maxWidth: '260px',
    },
    certBadges: {
      display: 'flex',
      gap: '10px',
      marginTop: '6px',
    },
    badge: {
      background: '#fff',
      border: '1.5px solid #bae6fd',
      borderRadius: '10px',
      padding: '6px 12px',
      fontSize: '12px',
      color: '#0369a1',
      fontWeight: '600',
      display: 'flex',
      alignItems: 'center',
      gap: '4px',
    },
    column: {},
    colTitle: {
      fontSize: '14px',
      fontWeight: '800',
      color: '#0369a1',
      marginBottom: '18px',
      textTransform: 'uppercase',
      letterSpacing: '0.8px',
      display: 'flex',
      alignItems: 'center',
      gap: '6px',
    },
    link: {
      color: '#475569',
      textDecoration: 'none',
      display: 'block',
      marginBottom: '11px',
      fontSize: '14px',
      fontWeight: '500',
      transition: 'color 0.2s',
    },
    contactItem: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: '10px',
      color: '#475569',
      fontSize: '14px',
      marginBottom: '12px',
      lineHeight: 1.5,
    },
    contactIcon: {
      width: '28px',
      height: '28px',
      background: '#e0f2fe',
      borderRadius: '8px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
      fontSize: '14px',
    },
    social: {
      display: 'flex',
      gap: '10px',
      marginTop: '18px',
    },
    socialBtn: {
      width: '38px',
      height: '38px',
      borderRadius: '50%',
      background: '#fff',
      border: '1.5px solid #bae6fd',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      textDecoration: 'none',
      fontSize: '16px',
      transition: 'background 0.2s, transform 0.2s',
      cursor: 'pointer',
      boxShadow: '0 1px 4px rgba(14,165,233,0.08)',
    },
    divider: {
      height: '1.5px',
      background: 'linear-gradient(90deg, transparent, #bae6fd, transparent)',
      marginBottom: '24px',
    },
    bottom: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: '12px',
    },
    copyright: {
      color: '#64748b',
      fontSize: '13px',
    },
    bottomLinks: {
      display: 'flex',
      gap: '20px',
    },
    bottomLink: {
      color: '#64748b',
      textDecoration: 'none',
      fontSize: '13px',
      transition: 'color 0.2s',
    },
    paymentRow: {
      display: 'flex',
      gap: '8px',
      marginTop: '16px',
    },
    payIcon: {
      background: '#fff',
      border: '1.5px solid #bae6fd',
      borderRadius: '8px',
      padding: '5px 10px',
      fontSize: '12px',
      fontWeight: '700',
      color: '#0369a1',
    },
  };

  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        <div style={styles.top}>
          {/* Brand column */}
          <div style={styles.brand}>
            <div style={styles.logoRow}>
              <div style={styles.logoIcon}>👗</div>
              <span style={styles.logoText}>StyleRent</span>
            </div>
            <p style={styles.tagline}>
              Nền tảng cho thuê trang phục hàng đầu Việt Nam. Kết nối người thuê và người cho thuê dễ dàng, an toàn, tiện lợi.
            </p>
            <div style={styles.certBadges}>
              <div style={styles.badge}>✅ Đã xác minh</div>
              <div style={styles.badge}>🔒 An toàn</div>
            </div>
            <div style={styles.paymentRow}>
              {['VNPay', 'MoMo', 'ZaloPay', 'Bank'].map(m => (
                <span key={m} style={styles.payIcon}>{m}</span>
              ))}
            </div>
          </div>

          {/* About */}
          <div style={styles.column}>
            <div style={styles.colTitle}>📋 Về chúng tôi</div>
            <Link to="/about" style={styles.link}>Giới thiệu</Link>
            <Link to="/terms" style={styles.link}>Điều khoản sử dụng</Link>
            <Link to="/privacy" style={styles.link}>Chính sách bảo mật</Link>
            <Link to="/faq" style={styles.link}>Câu hỏi thường gặp</Link>
            <Link to="/blog" style={styles.link}>Blog thời trang</Link>
          </div>

          {/* Support */}
          <div style={styles.column}>
            <div style={styles.colTitle}>🛎️ Hỗ trợ</div>
            <Link to="/guide" style={styles.link}>Hướng dẫn thuê đồ</Link>
            <Link to="/payment" style={styles.link}>Thanh toán</Link>
            <Link to="/shipping" style={styles.link}>Vận chuyển</Link>
            <Link to="/return" style={styles.link}>Chính sách đổi trả</Link>
            <Link to="/seller/register" style={styles.link}>Trở thành người bán</Link>
          </div>

          {/* Contact */}
          <div style={styles.column}>
            <div style={styles.colTitle}>📞 Liên hệ</div>
            <div style={styles.contactItem}>
              <div style={styles.contactIcon}>📍</div>
              <span>123 Nguyễn Văn Cừ, Quận 5, TP.HCM</span>
            </div>
            <div style={styles.contactItem}>
              <div style={styles.contactIcon}>📞</div>
              <span>1900 1234</span>
            </div>
            <div style={styles.contactItem}>
              <div style={styles.contactIcon}>✉️</div>
              <span>support@stylerent.vn</span>
            </div>
            <div style={styles.contactItem}>
              <div style={styles.contactIcon}>⏰</div>
              <span>8:00 – 22:00, Thứ 2 – Chủ nhật</span>
            </div>
            <div style={styles.social}>
              {[
                { icon: '📘', label: 'Facebook' },
                { icon: '🐦', label: 'Twitter' },
                { icon: '📷', label: 'Instagram' },
                { icon: '▶️', label: 'YouTube' },
                { icon: '🎵', label: 'TikTok' },
              ].map((s) => (
                <a key={s.label} href="#" style={styles.socialBtn} title={s.label}>
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div style={styles.divider} />

        <div style={styles.bottom}>
          <div style={styles.copyright}>
            © 2024 StyleRent. Tất cả quyền được bảo lưu. 🇻🇳 Made in Vietnam
          </div>
          <div style={styles.bottomLinks}>
            <Link to="/sitemap" style={styles.bottomLink}>Sitemap</Link>
            <Link to="/accessibility" style={styles.bottomLink}>Accessibility</Link>
            <Link to="/cookies" style={styles.bottomLink}>Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;