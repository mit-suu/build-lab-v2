import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

const ResetPasswordPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');

  const [formData, setFormData] = useState({
    password: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    // Clear error when user types
    if (errors[e.target.name]) {
      setErrors({
        ...errors,
        [e.target.name]: ''
      });
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.password) {
      newErrors.password = 'Mật khẩu không được để trống';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Mật khẩu phải có ít nhất 6 ký tự';
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Vui lòng xác nhận mật khẩu';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Mật khẩu xác nhận không khớp';
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      alert('Đặt lại mật khẩu thành công!');
      navigate('/login');
    }, 1500);
  };

  const styles = {
    form: {
      display: 'flex',
      flexDirection: 'column',
      gap: '20px'
    },
    title: {
      fontSize: '24px',
      fontWeight: 'bold',
      textAlign: 'center',
      marginBottom: '10px'
    },
    subtitle: {
      textAlign: 'center',
      color: '#666',
      marginBottom: '30px',
      lineHeight: '1.6'
    },
    passwordInput: {
      position: 'relative'
    },
    togglePassword: {
      position: 'absolute',
      right: '12px',
      top: '38px',
      cursor: 'pointer',
      color: '#666',
      fontSize: '14px'
    },
    error: {
      color: '#F44336',
      fontSize: '12px',
      marginTop: '5px'
    },
    requirements: {
      backgroundColor: '#f5f5f5',
      padding: '15px',
      borderRadius: '4px',
      marginBottom: '20px'
    },
    requirementTitle: {
      fontSize: '14px',
      fontWeight: '500',
      marginBottom: '10px'
    },
    requirementList: {
      listStyle: 'none',
      padding: 0,
      margin: 0,
      fontSize: '13px',
      color: '#666'
    },
    requirementItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      marginBottom: '5px'
    },
    validRequirement: {
      color: '#4CAF50'
    },
    invalidRequirement: {
      color: '#F44336'
    },
    backToLogin: {
      marginTop: '20px',
      textAlign: 'center'
    },
    link: {
      color: '#4DB8FF',
      textDecoration: 'none',
      fontWeight: '500'
    }
  };

  // Password requirements check
  const hasMinLength = formData.password.length >= 6;
  const hasUpperCase = /[A-Z]/.test(formData.password);
  const hasNumber = /\d/.test(formData.password);
  const passwordsMatch = formData.password === formData.confirmPassword && formData.password !== '';

  return (
    <div>
      <h2 style={styles.title}>Đặt lại mật khẩu</h2>
      <p style={styles.subtitle}>
        Nhập mật khẩu mới cho tài khoản của bạn
      </p>

      {!token && (
        <div style={{ 
          backgroundColor: '#FFEBEE', 
          padding: '15px', 
          borderRadius: '4px',
          color: '#F44336',
          marginBottom: '20px',
          textAlign: 'center'
        }}>
          Liên kết không hợp lệ hoặc đã hết hạn. Vui lòng thử lại.
        </div>
      )}

      {token && (
        <form onSubmit={handleSubmit} style={styles.form}>
          {/* Password Requirements */}
          <div style={styles.requirements}>
            <div style={styles.requirementTitle}>Yêu cầu mật khẩu:</div>
            <ul style={styles.requirementList}>
              <li style={styles.requirementItem}>
                <span style={hasMinLength ? styles.validRequirement : styles.invalidRequirement}>
                  {hasMinLength ? '✓' : '✗'}
                </span>
                <span>Có ít nhất 6 ký tự</span>
              </li>
              <li style={styles.requirementItem}>
                <span style={hasUpperCase ? styles.validRequirement : styles.invalidRequirement}>
                  {hasUpperCase ? '✓' : '✗'}
                </span>
                <span>Bao gồm ít nhất 1 chữ hoa</span>
              </li>
              <li style={styles.requirementItem}>
                <span style={hasNumber ? styles.validRequirement : styles.invalidRequirement}>
                  {hasNumber ? '✓' : '✗'}
                </span>
                <span>Bao gồm ít nhất 1 số</span>
              </li>
              <li style={styles.requirementItem}>
                <span style={passwordsMatch ? styles.validRequirement : styles.invalidRequirement}>
                  {passwordsMatch ? '✓' : '✗'}
                </span>
                <span>Mật khẩu xác nhận khớp</span>
              </li>
            </ul>
          </div>

          {/* Password Field */}
          <div style={styles.passwordInput}>
            <Input
              type={showPassword ? 'text' : 'password'}
              name="password"
              label="Mật khẩu mới"
              placeholder="Nhập mật khẩu mới"
              value={formData.password}
              onChange={handleChange}
              error={errors.password}
            />
            <span 
              style={styles.togglePassword}
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? '👁️' : '👁️‍🗨️'}
            </span>
          </div>

          {/* Confirm Password Field */}
          <div style={styles.passwordInput}>
            <Input
              type={showConfirmPassword ? 'text' : 'password'}
              name="confirmPassword"
              label="Xác nhận mật khẩu"
              placeholder="Nhập lại mật khẩu mới"
              value={formData.confirmPassword}
              onChange={handleChange}
              error={errors.confirmPassword}
            />
            <span 
              style={styles.togglePassword}
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            >
              {showConfirmPassword ? '👁️' : '👁️‍🗨️'}
            </span>
          </div>

          <Button 
            type="submit" 
            variant="primary" 
            fullWidth 
            size="lg"
            disabled={loading || !hasMinLength || !hasUpperCase || !hasNumber || !passwordsMatch}
          >
            {loading ? 'Đang xử lý...' : 'Đặt lại mật khẩu'}
          </Button>
        </form>
      )}

      <div style={styles.backToLogin}>
        <Link to="/login" style={styles.link}>
          ← Quay lại đăng nhập
        </Link>
      </div>
    </div>
  );
};

export default ResetPasswordPage;