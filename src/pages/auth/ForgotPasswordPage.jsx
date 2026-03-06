import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!email) {
      setError('Vui lòng nhập email');
      return;
    }

    setLoading(true);
    setError('');

    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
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
    successContainer: {
      textAlign: 'center',
      padding: '20px 0'
    },
    successIcon: {
      fontSize: '64px',
      color: '#4CAF50',
      marginBottom: '20px'
    },
    successTitle: {
      fontSize: '20px',
      fontWeight: 'bold',
      marginBottom: '10px'
    },
    successMessage: {
      color: '#666',
      marginBottom: '30px',
      lineHeight: '1.6'
    },
    emailHighlight: {
      fontWeight: 'bold',
      color: '#4DB8FF'
    },
    backToLogin: {
      marginTop: '20px',
      textAlign: 'center'
    },
    link: {
      color: '#4DB8FF',
      textDecoration: 'none',
      fontWeight: '500'
    },
    error: {
      color: '#F44336',
      fontSize: '14px',
      textAlign: 'center',
      marginBottom: '10px'
    }
  };

  if (submitted) {
    return (
      <div style={styles.successContainer}>
        <div style={styles.successIcon}>✉️</div>
        <h2 style={styles.successTitle}>Kiểm tra email của bạn</h2>
        <p style={styles.successMessage}>
          Chúng tôi đã gửi hướng dẫn đặt lại mật khẩu đến<br />
          <span style={styles.emailHighlight}>{email}</span>
        </p>
        <p style={{ color: '#666', fontSize: '14px', marginBottom: '30px' }}>
          Vui lòng kiểm tra hộp thư đến (hoặc thư mục spam)
        </p>
        <Link to="/login" style={styles.link}>
          Quay lại đăng nhập
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h2 style={styles.title}>Quên mật khẩu?</h2>
      <p style={styles.subtitle}>
        Nhập email của bạn để nhận hướng dẫn đặt lại mật khẩu
      </p>

      <form onSubmit={handleSubmit} style={styles.form}>
        {error && <div style={styles.error}>{error}</div>}

        <Input
          type="email"
          placeholder="Email của bạn"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <Button 
          type="submit" 
          variant="primary" 
          fullWidth 
          size="lg"
          disabled={loading}
        >
          {loading ? 'Đang gửi...' : 'Gửi yêu cầu'}
        </Button>
      </form>

      <div style={styles.backToLogin}>
        <Link to="/login" style={styles.link}>
          ← Quay lại đăng nhập
        </Link>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;