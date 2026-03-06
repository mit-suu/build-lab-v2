import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';

const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: '' });
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.email) newErrors.email = 'Email không được để trống';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email không hợp lệ';
    if (!formData.password) newErrors.password = 'Mật khẩu không được để trống';
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) { setErrors(newErrors); return; }
    setLoading(true);
    const result = await login(formData.email, formData.password);
    setLoading(false);
    if (result.success) {
      if (result.user.role === 'seller') navigate('/seller');
      else if (result.user.role === 'super_admin' || result.user.role === 'admin') navigate('/admin');
      else navigate('/');
    } else {
      setErrors({ general: result.error });
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=DM+Sans:wght@300;400;500&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .login-wrapper {
          display: flex;
          min-height: 100vh;
          font-family: 'DM Sans', sans-serif;
          background: #0f0e0c;
        }

        /* ─── LEFT PANEL ─── */
        .login-left {
          flex: 1.1;
          position: relative;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 48px;
        }

        .login-left-bg {
          position: absolute;
          inset: 0;
          background-image: url('https://i.pinimg.com/736x/ec/c9/a9/ecc9a90765d6f5e6ca53c8af62995ea6.jpg');
          background-size: cover;
          background-position: center;
          filter: brightness(0.55) saturate(0.9);
          transition: transform 8s ease;
        }
        .login-left:hover .login-left-bg { transform: scale(1.04); }

        .login-left-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(160deg, transparent 30%, rgba(10,9,7,0.85) 100%);
        }

        .login-left-content {
          position: relative;
          z-index: 2;
        }

        .left-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(255,255,255,0.12);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255,255,255,0.18);
          border-radius: 40px;
          padding: 8px 16px;
          color: #f5e6c8;
          font-size: 12px;
          font-weight: 500;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          margin-bottom: 20px;
        }
        .left-badge span { width: 6px; height: 6px; border-radius: 50%; background: #e8c86a; display: inline-block; }

        .left-headline {
          font-family: 'Playfair Display', serif;
          font-size: clamp(32px, 4vw, 52px);
          font-weight: 700;
          color: #fff;
          line-height: 1.18;
          margin-bottom: 16px;
        }
        .left-headline em { color: #e8c86a; font-style: italic; }

        .left-sub {
          color: rgba(255,255,255,0.6);
          font-size: 15px;
          font-weight: 300;
          line-height: 1.6;
          max-width: 360px;
          margin-bottom: 36px;
        }

        .left-stats {
          display: flex;
          gap: 32px;
        }
        .stat-item { }
        .stat-num {
          font-family: 'Playfair Display', serif;
          font-size: 26px;
          font-weight: 700;
          color: #e8c86a;
        }
        .stat-label {
          font-size: 12px;
          color: rgba(255,255,255,0.5);
          margin-top: 2px;
          letter-spacing: 0.04em;
        }

        /* ─── RIGHT PANEL ─── */
        .login-right {
          flex: 0.9;
          background: #faf9f6;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 48px 56px;
        }

        .login-form-box {
          width: 100%;
          max-width: 400px;
          animation: fadeUp 0.6s ease both;
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .form-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 40px;
        }
        .form-logo-icon {
          width: 38px; height: 38px;
          background: #1a1a18;
          border-radius: 10px;
          display: flex; align-items: center; justify-content: center;
          font-size: 18px;
        }
        .form-logo-name {
          font-family: 'Playfair Display', serif;
          font-size: 20px;
          font-weight: 700;
          color: #1a1a18;
        }

        .form-title {
          font-family: 'Playfair Display', serif;
          font-size: 30px;
          font-weight: 700;
          color: #1a1a18;
          margin-bottom: 6px;
        }
        .form-sub {
          font-size: 14px;
          color: #8a8880;
          margin-bottom: 32px;
        }

        .error-banner {
          background: #fff0f0;
          border: 1px solid #ffc9c9;
          border-radius: 10px;
          padding: 12px 16px;
          color: #c0392b;
          font-size: 13.5px;
          margin-bottom: 18px;
        }

        .field-group {
          margin-bottom: 18px;
        }
        .field-label {
          display: block;
          font-size: 13px;
          font-weight: 500;
          color: #3a3a38;
          margin-bottom: 7px;
          letter-spacing: 0.02em;
        }
        .field-input-wrap {
          position: relative;
        }
        .field-input {
          width: 100%;
          height: 50px;
          padding: 0 44px 0 16px;
          border: 1.5px solid #e4e2dc;
          border-radius: 12px;
          font-size: 14.5px;
          font-family: 'DM Sans', sans-serif;
          color: #1a1a18;
          background: #fff;
          outline: none;
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        .field-input:focus {
          border-color: #c8a84b;
          box-shadow: 0 0 0 3px rgba(200,168,75,0.12);
        }
        .field-input.has-error {
          border-color: #e74c3c;
        }
        .field-icon {
          position: absolute;
          right: 14px;
          top: 50%;
          transform: translateY(-50%);
          color: #aaa;
          cursor: pointer;
          font-size: 16px;
          user-select: none;
        }
        .field-error {
          font-size: 12px;
          color: #e74c3c;
          margin-top: 5px;
        }

        .forgot-row {
          text-align: right;
          margin-bottom: 24px;
        }
        .forgot-link {
          font-size: 13px;
          color: #c8a84b;
          text-decoration: none;
          font-weight: 500;
        }
        .forgot-link:hover { text-decoration: underline; }

        .submit-btn {
          width: 100%;
          height: 52px;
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
          position: relative;
          overflow: hidden;
        }
        .submit-btn:hover { background: #2d2d2a; }
        .submit-btn:active { transform: scale(0.985); }
        .submit-btn:disabled { opacity: 0.6; cursor: not-allowed; }

        .submit-btn-inner {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }
        .loading-dot {
          width: 6px; height: 6px;
          border-radius: 50%;
          background: #fff;
          animation: pulse 0.9s infinite alternate;
        }
        .loading-dot:nth-child(2) { animation-delay: 0.3s; }
        .loading-dot:nth-child(3) { animation-delay: 0.6s; }
        @keyframes pulse { from { opacity: 0.3; } to { opacity: 1; } }

        .divider {
          display: flex;
          align-items: center;
          gap: 14px;
          margin: 24px 0;
        }
        .divider-line { flex: 1; height: 1px; background: #e4e2dc; }
        .divider-text { font-size: 12px; color: #b0ada8; letter-spacing: 0.06em; white-space: nowrap; }

        .social-row {
          display: flex;
          gap: 12px;
          margin-bottom: 28px;
        }
        .social-btn {
          flex: 1;
          height: 48px;
          border: 1.5px solid #e4e2dc;
          border-radius: 12px;
          background: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          cursor: pointer;
          font-size: 13.5px;
          font-weight: 500;
          color: #3a3a38;
          font-family: 'DM Sans', sans-serif;
          transition: border-color 0.2s, background 0.2s;
        }
        .social-btn:hover { border-color: #c8a84b; background: #fdf8ee; }
        .social-btn svg { width: 18px; height: 18px; }

        .register-row {
          text-align: center;
          font-size: 13.5px;
          color: #8a8880;
        }
        .register-link {
          color: #c8a84b;
          font-weight: 600;
          text-decoration: none;
        }
        .register-link:hover { text-decoration: underline; }

        @media (max-width: 768px) {
          .login-left { display: none; }
          .login-right { padding: 32px 24px; }
        }
      `}</style>

      <div className="login-wrapper">
        {/* LEFT */}
        <div className="login-left">
          <div className="login-left-bg" />
          <div className="login-left-overlay" />
          <div className="login-left-content">
            <div className="left-badge"><span />Nền tảng thuê đồ #1 Việt Nam</div>
            <h1 className="left-headline">
              Thuê bất cứ thứ gì,<br/><em>mọi lúc mọi nơi</em>
            </h1>
            <p className="left-sub">
              Hàng ngàn sản phẩm chờ bạn khám phá — từ thiết bị điện tử, thời trang đến dụng cụ chuyên nghiệp.
            </p>
            <div className="left-stats">
              <div className="stat-item">
                <div className="stat-num">50K+</div>
                <div className="stat-label">Sản phẩm</div>
              </div>
              <div className="stat-item">
                <div className="stat-num">200K+</div>
                <div className="stat-label">Khách hàng</div>
              </div>
              <div className="stat-item">
                <div className="stat-num">4.9★</div>
                <div className="stat-label">Đánh giá</div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="login-right">
          <div className="login-form-box">
            <div className="form-logo">
              <div className="form-logo-icon">🏷️</div>
              <div className="form-logo-name">Build Lab</div>
            </div>

            <h2 className="form-title">Chào mừng trở lại</h2>
            <p className="form-sub">Đăng nhập để tiếp tục trải nghiệm</p>

            {errors.general && <div className="error-banner">{errors.general}</div>}

            <form onSubmit={handleSubmit}>
              <div className="field-group">
                <label className="field-label">Email</label>
                <div className="field-input-wrap">
                  <input
                    className={`field-input${errors.email ? ' has-error' : ''}`}
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                  />
                  <span className="field-icon">✉️</span>
                </div>
                {errors.email && <div className="field-error">{errors.email}</div>}
              </div>

              <div className="field-group">
                <label className="field-label">Mật khẩu</label>
                <div className="field-input-wrap">
                  <input
                    className={`field-input${errors.password ? ' has-error' : ''}`}
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={handleChange}
                  />
                  <span className="field-icon" onClick={() => setShowPassword(!showPassword)}>
                    {showPassword ? '🙈' : '👁️'}
                  </span>
                </div>
                {errors.password && <div className="field-error">{errors.password}</div>}
              </div>

              <div className="forgot-row">
                <Link to="/forgot-password" className="forgot-link">Quên mật khẩu?</Link>
              </div>

              <button type="submit" className="submit-btn" disabled={loading}>
                <div className="submit-btn-inner">
                  {loading ? (
                    <>
                      <span className="loading-dot" />
                      <span className="loading-dot" />
                      <span className="loading-dot" />
                    </>
                  ) : 'Đăng nhập →'}
                </div>
              </button>
            </form>

            <div className="divider">
              <div className="divider-line" />
              <span className="divider-text">HOẶC TIẾP TỤC VỚI</span>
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

            <div className="register-row">
              Chưa có tài khoản?{' '}
              <Link to="/register" className="register-link">Đăng ký ngay</Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default LoginPage;