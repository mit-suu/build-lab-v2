import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

const WithdrawPage = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    amount: '',
    bankAccount: '',
    bankName: '',
    accountNumber: '',
    accountHolder: ''
  });
  const [errors, setErrors] = useState({});

  const balance = 24205000; // Mock balance

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const validateStep1 = () => {
    const newErrors = {};
    if (!formData.amount) {
      newErrors.amount = 'Vui lòng nhập số tiền';
    } else if (parseInt(formData.amount) < 50000) {
      newErrors.amount = 'Số tiền rút tối thiểu là 50.000đ';
    } else if (parseInt(formData.amount) > balance) {
      newErrors.amount = 'Số tiền rút không được lớn hơn số dư';
    }
    return newErrors;
  };

  const validateStep2 = () => {
    const newErrors = {};
    if (!formData.bankName) newErrors.bankName = 'Vui lòng chọn ngân hàng';
    if (!formData.accountNumber) newErrors.accountNumber = 'Vui lòng nhập số tài khoản';
    if (!formData.accountHolder) newErrors.accountHolder = 'Vui lòng nhập tên chủ tài khoản';
    return newErrors;
  };

  const handleNext = () => {
    if (step === 1) {
      const newErrors = validateStep1();
      if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors);
        return;
      }
      setStep(2);
    } else if (step === 2) {
      const newErrors = validateStep2();
      if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors);
        return;
      }
      setStep(3);
    }
  };

  const handleBack = () => {
    setStep(step - 1);
    setErrors({});
  };

  const handleSubmit = () => {
    // Submit withdraw request
    alert('Yêu cầu rút tiền đã được gửi!');
    navigate('/seller/finance');
  };

  const styles = {
    container: {
      backgroundColor: '#fff',
      borderRadius: '8px',
      padding: '30px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      maxWidth: '600px',
      margin: '0 auto'
    },
    header: {
      marginBottom: '30px'
    },
    title: {
      fontSize: '24px',
      fontWeight: 'bold',
      marginBottom: '10px'
    },
    steps: {
      display: 'flex',
      gap: '10px',
      marginBottom: '30px'
    },
    step: {
      flex: 1,
      padding: '10px',
      textAlign: 'center',
      backgroundColor: '#f5f5f5',
      borderRadius: '4px',
      position: 'relative'
    },
    activeStep: {
      backgroundColor: '#4DB8FF',
      color: '#fff'
    },
    stepNumber: {
      width: '24px',
      height: '24px',
      borderRadius: '50%',
      backgroundColor: '#fff',
      color: '#333',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      margin: '0 auto 5px'
    },
    balanceCard: {
      backgroundColor: '#f5f5f5',
      borderRadius: '8px',
      padding: '20px',
      marginBottom: '30px',
      textAlign: 'center'
    },
    balanceLabel: {
      fontSize: '14px',
      color: '#666',
      marginBottom: '10px'
    },
    balanceAmount: {
      fontSize: '36px',
      fontWeight: 'bold',
      color: '#4DB8FF'
    },
    form: {
      marginBottom: '30px'
    },
    section: {
      marginBottom: '25px'
    },
    sectionTitle: {
      fontSize: '16px',
      fontWeight: 'bold',
      marginBottom: '15px'
    },
    bankSelect: {
      width: '100%',
      padding: '12px',
      border: '1px solid #e0e0e0',
      borderRadius: '4px',
      fontSize: '14px',
      marginBottom: '15px'
    },
    summary: {
      backgroundColor: '#f9f9f9',
      borderRadius: '8px',
      padding: '20px',
      marginBottom: '30px'
    },
    summaryRow: {
      display: 'flex',
      justifyContent: 'space-between',
      marginBottom: '10px'
    },
    total: {
      display: 'flex',
      justifyContent: 'space-between',
      marginTop: '10px',
      paddingTop: '10px',
      borderTop: '1px solid #e0e0e0',
      fontWeight: 'bold'
    },
    buttonGroup: {
      display: 'flex',
      gap: '15px'
    },
    note: {
      marginTop: '20px',
      padding: '15px',
      backgroundColor: '#FFF3CD',
      borderRadius: '4px',
      color: '#856404',
      fontSize: '14px'
    },
    error: {
      color: '#F44336',
      fontSize: '12px',
      marginTop: '5px'
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.title}>Rút tiền</h2>
      </div>

      {/* Progress Steps */}
      <div style={styles.steps}>
        <div style={{...styles.step, ...(step >= 1 ? styles.activeStep : {})}}>
          <div style={styles.stepNumber}>1</div>
          <div>Số tiền</div>
        </div>
        <div style={{...styles.step, ...(step >= 2 ? styles.activeStep : {})}}>
          <div style={styles.stepNumber}>2</div>
          <div>Tài khoản</div>
        </div>
        <div style={{...styles.step, ...(step >= 3 ? styles.activeStep : {})}}>
          <div style={styles.stepNumber}>3</div>
          <div>Xác nhận</div>
        </div>
      </div>

      {/* Balance Card */}
      <div style={styles.balanceCard}>
        <div style={styles.balanceLabel}>Số dư khả dụng</div>
        <div style={styles.balanceAmount}>{balance.toLocaleString()}đ</div>
      </div>

      {/* Step 1: Enter Amount */}
      {step === 1 && (
        <div style={styles.form}>
          <div style={styles.section}>
            <Input
              label="Số tiền muốn rút"
              name="amount"
              type="number"
              value={formData.amount}
              onChange={handleChange}
              placeholder="Nhập số tiền"
              error={errors.amount}
            />
            <div style={{ fontSize: '12px', color: '#666', marginTop: '5px' }}>
              * Tối thiểu 50.000đ
            </div>
          </div>
        </div>
      )}

      {/* Step 2: Bank Info */}
      {step === 2 && (
        <div style={styles.form}>
          <div style={styles.section}>
            <h3 style={styles.sectionTitle}>Chọn tài khoản nhận</h3>
            
            <select
              name="bankName"
              value={formData.bankName}
              onChange={handleChange}
              style={styles.bankSelect}
            >
              <option value="">-- Chọn ngân hàng --</option>
              <option value="vietcombank">Vietcombank</option>
              <option value="techcombank">Techcombank</option>
              <option value="bidv">BIDV</option>
              <option value="agribank">Agribank</option>
              <option value="momo">Ví MoMo</option>
            </select>
            {errors.bankName && <div style={styles.error}>{errors.bankName}</div>}

            <Input
              label="Số tài khoản"
              name="accountNumber"
              value={formData.accountNumber}
              onChange={handleChange}
              placeholder="Nhập số tài khoản"
              error={errors.accountNumber}
            />

            <Input
              label="Tên chủ tài khoản"
              name="accountHolder"
              value={formData.accountHolder}
              onChange={handleChange}
              placeholder="Nhập tên chủ tài khoản"
              error={errors.accountHolder}
            />
          </div>
        </div>
      )}

      {/* Step 3: Confirm */}
      {step === 3 && (
        <div style={styles.form}>
          <div style={styles.summary}>
            <h3 style={{ marginBottom: '15px' }}>Xác nhận thông tin</h3>
            <div style={styles.summaryRow}>
              <span>Số tiền rút:</span>
              <span style={{ fontWeight: 'bold' }}>{parseInt(formData.amount).toLocaleString()}đ</span>
            </div>
            <div style={styles.summaryRow}>
              <span>Ngân hàng:</span>
              <span>{formData.bankName}</span>
            </div>
            <div style={styles.summaryRow}>
              <span>Số tài khoản:</span>
              <span>{formData.accountNumber}</span>
            </div>
            <div style={styles.summaryRow}>
              <span>Chủ tài khoản:</span>
              <span>{formData.accountHolder}</span>
            </div>
            <div style={styles.total}>
              <span>Số tiền nhận được:</span>
              <span style={{ color: '#4DB8FF' }}>{parseInt(formData.amount).toLocaleString()}đ</span>
            </div>
          </div>

          <div style={styles.note}>
            <strong>Lưu ý:</strong> Thời gian xử lý rút tiền từ 1-2 ngày làm việc. 
            Phí giao dịch: 0đ.
          </div>
        </div>
      )}

      {/* Navigation Buttons */}
      <div style={styles.buttonGroup}>
        {step > 1 && (
          <Button variant="outline" onClick={handleBack} fullWidth>
            Quay lại
          </Button>
        )}
        {step < 3 ? (
          <Button variant="primary" onClick={handleNext} fullWidth>
            Tiếp theo
          </Button>
        ) : (
          <Button variant="primary" onClick={handleSubmit} fullWidth>
            Xác nhận rút tiền
          </Button>
        )}
      </div>
    </div>
  );
};

export default WithdrawPage;