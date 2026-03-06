import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const RegisterPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    agreeTerms: false
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === 'checkbox' ? checked : value });
    if (errors[name]) setErrors({ ...errors, [name]: '' });
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name) newErrors.name = 'Họ tên không được để trống';
    if (!formData.email) newErrors.email = 'Email không được để trống';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email không hợp lệ';
    if (!formData.password) newErrors.password = 'Mật khẩu không được để trống';
    else if (formData.password.length < 6) newErrors.password = 'Mật khẩu phải có ít nhất 6 ký tự';
    if (!formData.confirmPassword) newErrors.confirmPassword = 'Vui lòng xác nhận mật khẩu';
    else if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Mật khẩu xác nhận không khớp';
    if (!formData.phone) newErrors.phone = 'Số điện thoại không được để trống';
    else if (!/^(0[3|5|7|8|9])[0-9]{8}$/.test(formData.phone)) newErrors.phone = 'Số điện thoại không hợp lệ';
    if (!formData.agreeTerms) newErrors.agreeTerms = 'Bạn cần đồng ý với điều khoản để tiếp tục';
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) { setErrors(newErrors); return; }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate('/verify-email?email=' + encodeURIComponent(formData.email));
    }, 1500);
  };

  const hasMinLength = formData.password.length >= 6;
  const hasUpperCase = /[A-Z]/.test(formData.password);
  const hasNumber = /\d/.test(formData.password);
  const passwordsMatch = formData.password === formData.confirmPassword && formData.password !== '';

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=DM+Sans:wght@300;400;500;600&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .reg-wrapper {
          display: flex;
          min-height: 100vh;
          font-family: 'DM Sans', sans-serif;
          background: #0f0e0c;
        }

        /* ── LEFT ── */
        .reg-left {
          flex: 1.1;
          position: relative;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 48px;
        }
        .reg-left-bg {
          position: absolute;
          inset: 0;
          background-image: url('https://i.pinimg.com/736x/ec/c9/a9/ecc9a90765d6f5e6ca53c8af62995ea6.jpg');
          background-size: cover;
          background-position: center top;
          filter: brightness(0.52) saturate(0.85);
          transition: transform 8s ease;
        }
        .reg-left:hover .reg-left-bg { transform: scale(1.04); }
        .reg-left-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(160deg, transparent 25%, rgba(10,9,7,0.88) 100%);
        }
        .reg-left-content { position: relative; z-index: 2; }

        .left-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(255,255,255,0.1);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255,255,255,0.16);
          border-radius: 40px;
          padding: 8px 16px;
          color: #f5e6c8;
          font-size: 11.5px;
          font-weight: 500;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          margin-bottom: 20px;
        }
        .left-badge-dot { width: 6px; height: 6px; border-radius: 50%; background: #e8c86a; display: inline-block; }

        .left-headline {
          font-family: 'Playfair Display', serif;
          font-size: clamp(30px, 3.5vw, 48px);
          font-weight: 700;
          color: #fff;
          line-height: 1.2;
          margin-bottom: 16px;
        }
        .left-headline em { color: #e8c86a; font-style: italic; }

        .left-sub {
          color: rgba(255,255,255,0.58);
          font-size: 14.5px;
          font-weight: 300;
          line-height: 1.65;
          max-width: 340px;
          margin-bottom: 36px;
        }

        .left-perks { display: flex; flex-direction: column; gap: 12px; }
        .perk-item {
          display: flex;
          align-items: center;
          gap: 12px;
          color: rgba(255,255,255,0.75);
          font-size: 13.5px;
        }
        .perk-icon {
          width: 32px; height: 32px;
          border-radius: 8px;
          background: rgba(232,200,106,0.15);
          border: 1px solid rgba(232,200,106,0.3);
          display: flex; align-items: center; justify-content: center;
          font-size: 15px;
          flex-shrink: 0;
        }

        /* ── RIGHT ── */
        .reg-right {
          flex: 0.9;
          background: #faf9f6;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 40px 52px;
          overflow-y: auto;
        }

        .reg-form-box {
          width: 100%;
          max-width: 420px;
          animation: fadeUp 0.55s ease both;
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(22px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .form-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 32px;
        }
        .form-logo-icon {
          width: 36px; height: 36px;
          background: #1a1a18;
          border-radius: 10px;
          display: flex; align-items: center; justify-content: center;
          font-size: 17px;
        }
        .form-logo-name {
          font-family: 'Playfair Display', serif;
          font-size: 19px;
          font-weight: 700;
          color: #1a1a18;
        }

        .form-title {
          font-family: 'Playfair Display', serif;
          font-size: 27px;
          font-weight: 700;
          color: #1a1a18;
          margin-bottom: 4px;
        }
        .form-sub {
          font-size: 13.5px;
          color: #8a8880;
          margin-bottom: 28px;
        }

        /* Fields */
        .fields-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 14px;
          margin-bottom: 14px;
        }
        .field-full { grid-column: 1 / -1; }

        .field-group { display: flex; flex-direction: column; gap: 6px; }
        .field-label {
          font-size: 12.5px;
          font-weight: 500;
          color: #3a3a38;
          letter-spacing: 0.02em;
        }
        .field-input-wrap { position: relative; }
        .field-input {
          width: 100%;
          height: 46px;
          padding: 0 40px 0 14px;
          border: 1.5px solid #e4e2dc;
          border-radius: 11px;
          font-size: 14px;
          font-family: 'DM Sans', sans-serif;
          color: #1a1a18;
          background: #fff;
          outline: none;
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        .field-input::placeholder { color: #bbb; }
        .field-input:focus {
          border-color: #c8a84b;
          box-shadow: 0 0 0 3px rgba(200,168,75,0.11);
        }
        .field-input.err { border-color: #e74c3c; }
        .field-icon {
          position: absolute;
          right: 12px; top: 50%;
          transform: translateY(-50%);
          color: #bbb; font-size: 15px;
          cursor: pointer; user-select: none;
        }
        .field-error { font-size: 11.5px; color: #e74c3c; }

        /* Password strength */
        .pwd-strength {
          background: #f5f3ef;
          border-radius: 10px;
          padding: 12px 14px;
          margin-bottom: 14px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 6px 16px;
        }
        .req-item {
          display: flex; align-items: center; gap: 7px;
          font-size: 12px; color: #999;
        }
        .req-item.ok { color: #3d9a5e; }
        .req-dot {
          width: 5px; height: 5px; border-radius: 50%;
          background: #d0cdc7; flex-shrink: 0;
        }
        .req-item.ok .req-dot { background: #3d9a5e; }

        /* Terms */
        .terms-row {
          display: flex;
          flex-direction: column;
          gap: 5px;
          margin-bottom: 20px;
        }
        .terms-label {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          font-size: 13px;
          color: #6a6a68;
          cursor: pointer;
          line-height: 1.5;
        }
        .terms-cb {
          width: 17px; height: 17px;
          accent-color: #c8a84b;
          flex-shrink: 0;
          margin-top: 2px;
          cursor: pointer;
        }
        .terms-link { color: #c8a84b; text-decoration: none; font-weight: 500; }
        .terms-link:hover { text-decoration: underline; }
        .terms-error { font-size: 11.5px; color: #e74c3c; padding-left: 27px; }

        /* Submit */
        .submit-btn {
          width: 100%;
          height: 50px;
          background: #1a1a18;
          color: #fff;
          border: none;
          border-radius: 12px;
          font-size: 15px;
          font-weight: 600;
          font-family: 'DM Sans', sans-serif;
          cursor: pointer;
          letter-spacing: 0.03em;
          transition: background 0.2s, transform 0.1s;
          margin-bottom: 20px;
        }
        .submit-btn:hover:not(:disabled) { background: #2d2d2a; }
        .submit-btn:active:not(:disabled) { transform: scale(0.985); }
        .submit-btn:disabled { opacity: 0.55; cursor: not-allowed; }
        .loading-dots { display: flex; align-items: center; justify-content: center; gap: 5px; }
        .ld { width: 6px; height: 6px; border-radius: 50%; background: #fff; animation: ldp 0.9s infinite alternate; }
        .ld:nth-child(2) { animation-delay: 0.3s; }
        .ld:nth-child(3) { animation-delay: 0.6s; }
        @keyframes ldp { from { opacity: 0.3; } to { opacity: 1; } }

        /* Divider */
        .divider {
          display: flex; align-items: center; gap: 12px;
          margin-bottom: 16px;
        }
        .divider-line { flex: 1; height: 1px; background: #e4e2dc; }
        .divider-text { font-size: 11.5px; color: #b0ada8; letter-spacing: 0.06em; white-space: nowrap; }

        /* Social */
        .social-row { display: flex; gap: 10px; margin-bottom: 24px; }
        .social-btn {
          flex: 1; height: 46px;
          border: 1.5px solid #e4e2dc;
          border-radius: 11px;
          background: #fff;
          display: flex; align-items: center; justify-content: center; gap: 8px;
          cursor: pointer;
          font-size: 13px; font-weight: 500; color: #3a3a38;
          font-family: 'DM Sans', sans-serif;
          transition: border-color 0.2s, background 0.2s;
        }
        .social-btn:hover { border-color: #c8a84b; background: #fdf8ee; }
        .social-btn svg { width: 17px; height: 17px; }

        /* Footer links */
        .footer-links { text-align: center; }
        .footer-links p { font-size: 13px; color: #8a8880; margin-bottom: 8px; }
        .gold-link { color: #c8a84b; font-weight: 600; text-decoration: none; }
        .gold-link:hover { text-decoration: underline; }
        .partner-link {
          display: inline-flex; align-items: center; gap: 4px;
          font-size: 12.5px; color: #aaa; text-decoration: none;
          transition: color 0.2s;
        }
        .partner-link:hover { color: #c8a84b; }

        @media (max-width: 768px) {
          .reg-left { display: none; }
          .reg-right { padding: 28px 20px; }
          .fields-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      <div className="reg-wrapper">
        {/* ── LEFT ── */}
        <div className="reg-left">
          <div className="reg-left-bg" />
          <div className="reg-left-overlay" />
          <div className="reg-left-content">
            <div className="left-badge">
              <span className="left-badge-dot" />
              Cộng đồng thuê đồ #1 Việt Nam
            </div>
            <h1 className="left-headline">
              Phong cách không<br />giới hạn, chi phí<br /><em>thật tiết kiệm</em>
            </h1>
            <p className="left-sub">
              Tham gia hàng trăm nghìn người dùng đang thuê trang phục, phụ kiện và thiết bị mỗi ngày.
            </p>
            <div className="left-perks">
              <div className="perk-item">
                <div className="perk-icon">🎁</div>
                <span>Miễn phí đăng ký — không mất phí ẩn</span>
              </div>
              <div className="perk-item">
                <div className="perk-icon">🚚</div>
                <span>Giao tận nơi, nhận trả linh hoạt</span>
              </div>
              <div className="perk-item">
                <div className="perk-icon">🛡️</div>
                <span>Bảo hiểm & hoàn tiền 100% nếu có vấn đề</span>
              </div>
              <div className="perk-item">
                <div className="perk-icon">⭐</div>
                <span>Hơn 50.000 sản phẩm chất lượng cao</span>
              </div>
            </div>
          </div>
        </div>

        {/* ── RIGHT ── */}
        <div className="reg-right">
          <div className="reg-form-box">
            <div className="form-logo">
              <div className="form-logo-icon">🏷️</div>
              <div className="form-logo-name">Build Lab</div>
            </div>

            <h2 className="form-title">Tạo tài khoản</h2>
            <p className="form-sub">Chỉ mất 1 phút để bắt đầu</p>

            <form onSubmit={handleSubmit}>
              <div className="fields-grid">
                {/* Họ tên */}
                <div className="field-group field-full">
                  <label className="field-label">Họ và tên</label>
                  <div className="field-input-wrap">
                    <input className={`field-input${errors.name ? ' err' : ''}`} type="text" name="name" placeholder="Nguyễn Văn A" value={formData.name} onChange={handleChange} />
                    <span className="field-icon">👤</span>
                  </div>
                  {errors.name && <span className="field-error">{errors.name}</span>}
                </div>

                {/* Email */}
                <div className="field-group field-full">
                  <label className="field-label">Email</label>
                  <div className="field-input-wrap">
                    <input className={`field-input${errors.email ? ' err' : ''}`} type="email" name="email" placeholder="you@example.com" value={formData.email} onChange={handleChange} />
                    <span className="field-icon">✉️</span>
                  </div>
                  {errors.email && <span className="field-error">{errors.email}</span>}
                </div>

                {/* Phone */}
                <div className="field-group field-full">
                  <label className="field-label">Số điện thoại</label>
                  <div className="field-input-wrap">
                    <input className={`field-input${errors.phone ? ' err' : ''}`} type="tel" name="phone" placeholder="0912 345 678" value={formData.phone} onChange={handleChange} />
                    <span className="field-icon">📱</span>
                  </div>
                  {errors.phone && <span className="field-error">{errors.phone}</span>}
                </div>

                {/* Password */}
                <div className="field-group">
                  <label className="field-label">Mật khẩu</label>
                  <div className="field-input-wrap">
                    <input className={`field-input${errors.password ? ' err' : ''}`} type={showPassword ? 'text' : 'password'} name="password" placeholder="••••••••" value={formData.password} onChange={handleChange} />
                    <span className="field-icon" onClick={() => setShowPassword(!showPassword)}>{showPassword ? '🙈' : '👁️'}</span>
                  </div>
                  {errors.password && <span className="field-error">{errors.password}</span>}
                </div>

                {/* Confirm Password */}
                <div className="field-group">
                  <label className="field-label">Xác nhận</label>
                  <div className="field-input-wrap">
                    <input className={`field-input${errors.confirmPassword ? ' err' : ''}`} type={showConfirmPassword ? 'text' : 'password'} name="confirmPassword" placeholder="••••••••" value={formData.confirmPassword} onChange={handleChange} />
                    <span className="field-icon" onClick={() => setShowConfirmPassword(!showConfirmPassword)}>{showConfirmPassword ? '🙈' : '👁️'}</span>
                  </div>
                  {errors.confirmPassword && <span className="field-error">{errors.confirmPassword}</span>}
                </div>
              </div>

              {/* Password strength */}
              {formData.password && (
                <div className="pwd-strength">
                  <div className={`req-item${hasMinLength ? ' ok' : ''}`}>
                    <span className="req-dot" />Ít nhất 6 ký tự
                  </div>
                  <div className={`req-item${hasUpperCase ? ' ok' : ''}`}>
                    <span className="req-dot" />Có chữ hoa
                  </div>
                  <div className={`req-item${hasNumber ? ' ok' : ''}`}>
                    <span className="req-dot" />Có chữ số
                  </div>
                  <div className={`req-item${passwordsMatch ? ' ok' : ''}`}>
                    <span className="req-dot" />Mật khẩu khớp
                  </div>
                </div>
              )}

              {/* Terms */}
              <div className="terms-row">
                <label className="terms-label">
                  <input type="checkbox" name="agreeTerms" className="terms-cb" checked={formData.agreeTerms} onChange={handleChange} />
                  <span>
                    Tôi đồng ý với{' '}
                    <Link to="/terms" className="terms-link">Điều khoản dịch vụ</Link>{' '}
                    và{' '}
                    <Link to="/privacy" className="terms-link">Chính sách bảo mật</Link>
                  </span>
                </label>
                {errors.agreeTerms && <div className="terms-error">{errors.agreeTerms}</div>}
              </div>

              <button type="submit" className="submit-btn" disabled={loading}>
                {loading ? (
                  <div className="loading-dots">
                    <span className="ld" /><span className="ld" /><span className="ld" />
                  </div>
                ) : 'Tạo tài khoản →'}
              </button>
            </form>

            <div className="divider">
              <div className="divider-line" />
              <span className="divider-text">HOẶC ĐĂNG KÝ VỚI</span>
              <div className="divider-line" />
            </div>

            <div className="social-row">
              <button className="social-btn">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                Google
              </button>
              <button className="social-btn">
                <svg viewBox="0 0 24 24" fill="#1877F2">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
                Facebook
              </button>
            </div>

            <div className="footer-links">
              <p>Đã có tài khoản? <Link to="/login" className="gold-link">Đăng nhập</Link></p>
              <Link to="/register-shop" className="partner-link">
                Trở thành đối tác cho thuê →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default RegisterPage;