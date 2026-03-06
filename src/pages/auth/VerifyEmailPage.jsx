import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import Button from '../../components/ui/Button';

const VerifyEmailPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');
  
  const [status, setStatus] = useState('verifying'); // verifying, success, error
  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    if (!token) {
      setStatus('error');
      return;
    }

    // Simulate verification
    setTimeout(() => {
      setStatus('success');
    }, 2000);
  }, [token]);

  useEffect(() => {
    if (status === 'success') {
      const timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            navigate('/login');
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [status, navigate]);

  const styles = {
    container: {
      textAlign: 'center',
      padding: '20px 0'
    },
    icon: {
      fontSize: '80px',
      marginBottom: '20px'
    },
    title: {
      fontSize: '24px',
      fontWeight: 'bold',
      marginBottom: '15px'
    },
    message: {
      color: '#666',
      marginBottom: '30px',
      lineHeight: '1.6'
    },
    spinner: {
      width: '50px',
      height: '50px',
      border: '3px solid #f3f3f3',
      borderTop: '3px solid #4DB8FF',
      borderRadius: '50%',
      animation: 'spin 1s linear infinite',
      margin: '0 auto 20px'
    },
    button: {
      marginTop: '20px'
    },
    resendLink: {
      color: '#4DB8FF',
      cursor: 'pointer',
      textDecoration: 'underline',
      marginTop: '15px',
      display: 'inline-block'
    },
    countdown: {
      fontSize: '14px',
      color: '#666',
      marginTop: '10px'
    },
    errorBox: {
      backgroundColor: '#FFEBEE',
      padding: '20px',
      borderRadius: '8px',
      marginBottom: '20px'
    }
  };

  // Add keyframes for spinner
  const styleTag = document.createElement('style');
  styleTag.textContent = `
    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
  `;
  document.head.appendChild(styleTag);

  return (
    <div style={styles.container}>
      {status === 'verifying' && (
        <>
          <div style={styles.spinner}></div>
          <h2 style={styles.title}>Đang xác thực email...</h2>
          <p style={styles.message}>
            Vui lòng đợi trong giây lát
          </p>
        </>
      )}

      {status === 'success' && (
        <>
          <div style={styles.icon}>✅</div>
          <h2 style={styles.title}>Xác thực email thành công!</h2>
          <p style={styles.message}>
            Email của bạn đã được xác thực. Bạn có thể đăng nhập và sử dụng tài khoản ngay bây giờ.
          </p>
          <Button 
            variant="primary" 
            onClick={() => navigate('/login')}
            style={styles.button}
          >
            Đăng nhập ngay ({countdown}s)
          </Button>
        </>
      )}

      {status === 'error' && (
        <>
          <div style={styles.icon}>❌</div>
          <h2 style={styles.title}>Xác thực thất bại</h2>
          <div style={styles.errorBox}>
            <p style={{ marginBottom: '10px' }}>
              Liên kết xác thực không hợp lệ hoặc đã hết hạn.
            </p>
            <p style={{ fontSize: '14px', color: '#666' }}>
              Vui lòng đăng nhập để nhận email xác thực mới.
            </p>
          </div>
          <Button 
            variant="primary" 
            onClick={() => navigate('/login')}
          >
            Đăng nhập
          </Button>
          <div>
            <span 
              style={styles.resendLink}
              onClick={() => alert('Đã gửi lại email xác thực!')}
            >
              Gửi lại email xác thực
            </span>
          </div>
        </>
      )}
    </div>
  );
};

export default VerifyEmailPage;