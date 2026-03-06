import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

const RegisterShopPage = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    // Account info
    email: '',
    password: '',
    confirmPassword: '',
    
    // Shop info
    shopName: '',
    ownerName: '',
    phone: '',
    address: '',
    city: '',
    district: '',
    taxCode: '',
    description: '',
    
    // Documents
    idCard: null,
    businessLicense: null,
    
    // Terms
    agreeTerms: false
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : type === 'file' ? files[0] : value
    });
    // Clear error when user types
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
  };

  const validateStep1 = () => {
    const newErrors = {};

    if (!formData.email) {
      newErrors.email = 'Email không được để trống';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email không hợp lệ';
    }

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

  const validateStep2 = () => {
    const newErrors = {};

    if (!formData.shopName) newErrors.shopName = 'Tên shop không được để trống';
    if (!formData.ownerName) newErrors.ownerName = 'Tên chủ shop không được để trống';
    if (!formData.phone) newErrors.phone = 'Số điện thoại không được để trống';
    if (!formData.address) newErrors.address = 'Địa chỉ không được để trống';
    if (!formData.city) newErrors.city = 'Vui lòng chọn tỉnh/thành phố';
    if (!formData.district) newErrors.district = 'Vui lòng chọn quận/huyện';

    return newErrors;
  };

  const validateStep3 = () => {
    const newErrors = {};

    if (!formData.idCard) newErrors.idCard = 'Vui lòng tải lên CMND/CCCD';
    if (!formData.businessLicense) newErrors.businessLicense = 'Vui lòng tải lên giấy đăng ký kinh doanh';
    if (!formData.agreeTerms) newErrors.agreeTerms = 'Bạn cần đồng ý với điều khoản';

    return newErrors;
  };

  const handleNext = () => {
    let newErrors = {};
    
    if (step === 1) {
      newErrors = validateStep1();
    } else if (step === 2) {
      newErrors = validateStep2();
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setStep(step + 1);
  };

  const handleBack = () => {
    setStep(step - 1);
    setErrors({});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const newErrors = validateStep3();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      alert('Đăng ký shop thành công! Vui lòng chờ admin duyệt.');
      navigate('/login');
    }, 2000);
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
    stepTitle: {
      fontSize: '12px',
      fontWeight: '500'
    },
    section: {
      marginBottom: '20px'
    },
    sectionTitle: {
      fontSize: '16px',
      fontWeight: 'bold',
      marginBottom: '15px',
      paddingBottom: '5px',
      borderBottom: '1px solid #f0f0f0'
    },
    row: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '15px'
    },
    select: {
      width: '100%',
      padding: '12px',
      border: '1px solid #e0e0e0',
      borderRadius: '4px',
      fontSize: '14px',
      marginBottom: '15px'
    },
    fileUpload: {
      border: '2px dashed #e0e0e0',
      borderRadius: '4px',
      padding: '30px',
      textAlign: 'center',
      marginBottom: '15px',
      cursor: 'pointer',
      transition: 'all 0.2s',
      ':hover': {
        borderColor: '#4DB8FF',
        backgroundColor: '#fff5f5'
      }
    },
    fileName: {
      fontSize: '13px',
      color: '#666',
      marginTop: '10px'
    },
    checkboxLabel: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      fontSize: '14px',
      cursor: 'pointer'
    },
    termsLink: {
      color: '#4DB8FF',
      textDecoration: 'none',
      fontWeight: '500'
    },
    buttonGroup: {
      display: 'flex',
      gap: '15px',
      marginTop: '20px'
    },
    error: {
      color: '#F44336',
      fontSize: '12px',
      marginTop: '5px'
    },
    loginLink: {
      marginTop: '20px',
      textAlign: 'center'
    },
    link: {
      color: '#4DB8FF',
      textDecoration: 'none',
      fontWeight: '500'
    }
  };

  return (
    <div>
      <h2 style={styles.title}>Đăng ký trở thành đối tác</h2>
      <p style={styles.subtitle}>
        Mở shop cho thuê trang phục của bạn trên nền tảng của chúng tôi
      </p>

      {/* Progress Steps */}
      <div style={styles.steps}>
        <div style={{...styles.step, ...(step >= 1 ? styles.activeStep : {})}}>
          <div style={styles.stepNumber}>1</div>
          <div style={styles.stepTitle}>Tài khoản</div>
        </div>
        <div style={{...styles.step, ...(step >= 2 ? styles.activeStep : {})}}>
          <div style={styles.stepNumber}>2</div>
          <div style={styles.stepTitle}>Thông tin shop</div>
        </div>
        <div style={{...styles.step, ...(step >= 3 ? styles.activeStep : {})}}>
          <div style={styles.stepNumber}>3</div>
          <div style={styles.stepTitle}>Tài liệu</div>
        </div>
      </div>

      <form onSubmit={handleSubmit} style={styles.form}>
        {/* Step 1: Account Information */}
        {step === 1 && (
          <div>
            <div style={styles.section}>
              <h3 style={styles.sectionTitle}>Thông tin tài khoản</h3>
              
              <Input
                type="email"
                name="email"
                label="Email *"
                placeholder="Nhập email của bạn"
                value={formData.email}
                onChange={handleChange}
                error={errors.email}
              />

              <Input
                type="password"
                name="password"
                label="Mật khẩu *"
                placeholder="Nhập mật khẩu"
                value={formData.password}
                onChange={handleChange}
                error={errors.password}
              />

              <Input
                type="password"
                name="confirmPassword"
                label="Xác nhận mật khẩu *"
                placeholder="Nhập lại mật khẩu"
                value={formData.confirmPassword}
                onChange={handleChange}
                error={errors.confirmPassword}
              />
            </div>
          </div>
        )}

        {/* Step 2: Shop Information */}
        {step === 2 && (
          <div>
            <div style={styles.section}>
              <h3 style={styles.sectionTitle}>Thông tin shop</h3>
              
              <Input
                name="shopName"
                label="Tên shop *"
                placeholder="VD: Minh Anh Style"
                value={formData.shopName}
                onChange={handleChange}
                error={errors.shopName}
              />

              <Input
                name="ownerName"
                label="Tên chủ shop *"
                placeholder="Họ và tên chủ shop"
                value={formData.ownerName}
                onChange={handleChange}
                error={errors.ownerName}
              />

              <Input
                name="phone"
                label="Số điện thoại *"
                placeholder="Nhập số điện thoại"
                value={formData.phone}
                onChange={handleChange}
                error={errors.phone}
              />

              <Input
                name="address"
                label="Địa chỉ *"
                placeholder="Số nhà, tên đường"
                value={formData.address}
                onChange={handleChange}
                error={errors.address}
              />

              <div style={styles.row}>
                <div>
                  <select
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    style={styles.select}
                  >
                    <option value="">Tỉnh/Thành phố *</option>
                    <option value="hanoi">Hà Nội</option>
                    <option value="hcm">TP. Hồ Chí Minh</option>
                    <option value="danang">Đà Nẵng</option>
                  </select>
                  {errors.city && <div style={styles.error}>{errors.city}</div>}
                </div>

                <div>
                  <select
                    name="district"
                    value={formData.district}
                    onChange={handleChange}
                    style={styles.select}
                  >
                    <option value="">Quận/Huyện *</option>
                    <option value="1">Quận 1</option>
                    <option value="2">Quận 2</option>
                    <option value="3">Quận 3</option>
                  </select>
                  {errors.district && <div style={styles.error}>{errors.district}</div>}
                </div>
              </div>

              <Input
                name="taxCode"
                label="Mã số thuế (nếu có)"
                placeholder="Nhập mã số thuế"
                value={formData.taxCode}
                onChange={handleChange}
              />

              <Input
                name="description"
                label="Mô tả shop"
                placeholder="Giới thiệu ngắn về shop của bạn"
                value={formData.description}
                onChange={handleChange}
                multiline
                rows={3}
              />
            </div>
          </div>
        )}

        {/* Step 3: Documents */}
        {step === 3 && (
          <div>
            <div style={styles.section}>
              <h3 style={styles.sectionTitle}>Tài liệu đăng ký</h3>
              
              {/* ID Card Upload */}
              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>
                  CMND/CCCD *
                </label>
                <input
                  type="file"
                  name="idCard"
                  onChange={handleChange}
                  accept=".jpg,.jpeg,.png,.pdf"
                  style={{ display: 'none' }}
                  id="id-card-upload"
                />
                <label htmlFor="id-card-upload" style={styles.fileUpload}>
                  <div style={{ fontSize: '24px', marginBottom: '10px' }}>📄</div>
                  <div>Click để tải lên CMND/CCCD</div>
                  <div style={{ fontSize: '12px', color: '#999', marginTop: '5px' }}>
                    Hỗ trợ JPG, PNG, PDF (tối đa 5MB)
                  </div>
                </label>
                {formData.idCard && (
                  <div style={styles.fileName}>
                    Đã chọn: {formData.idCard.name}
                  </div>
                )}
                {errors.idCard && <div style={styles.error}>{errors.idCard}</div>}
              </div>

              {/* Business License Upload */}
              <div style={{ marginTop: '20px' }}>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>
                  Giấy đăng ký kinh doanh *
                </label>
                <input
                  type="file"
                  name="businessLicense"
                  onChange={handleChange}
                  accept=".jpg,.jpeg,.png,.pdf"
                  style={{ display: 'none' }}
                  id="license-upload"
                />
                <label htmlFor="license-upload" style={styles.fileUpload}>
                  <div style={{ fontSize: '24px', marginBottom: '10px' }}>📋</div>
                  <div>Click để tải lên giấy đăng ký kinh doanh</div>
                  <div style={{ fontSize: '12px', color: '#999', marginTop: '5px' }}>
                    Hỗ trợ JPG, PNG, PDF (tối đa 5MB)
                  </div>
                </label>
                {formData.businessLicense && (
                  <div style={styles.fileName}>
                    Đã chọn: {formData.businessLicense.name}
                  </div>
                )}
                {errors.businessLicense && <div style={styles.error}>{errors.businessLicense}</div>}
              </div>

              {/* Terms Agreement */}
              <div style={{ marginTop: '30px' }}>
                <label style={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    name="agreeTerms"
                    checked={formData.agreeTerms}
                    onChange={handleChange}
                  />
                  <span>
                    Tôi đồng ý với{' '}
                    <Link to="/terms" style={styles.termsLink}>
                      Điều khoản dịch vụ
                    </Link>{' '}
                    và{' '}
                    <Link to="/privacy" style={styles.termsLink}>
                      Chính sách bảo mật
                    </Link>{' '}
                    của nền tảng *
                  </span>
                </label>
                {errors.agreeTerms && <div style={styles.error}>{errors.agreeTerms}</div>}
              </div>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div style={styles.buttonGroup}>
          {step > 1 && (
            <Button type="button" variant="outline" onClick={handleBack} fullWidth>
              Quay lại
            </Button>
          )}
          {step < 3 ? (
            <Button type="button" variant="primary" onClick={handleNext} fullWidth>
              Tiếp theo
            </Button>
          ) : (
            <Button 
              type="submit" 
              variant="primary" 
              fullWidth
              disabled={loading}
            >
              {loading ? 'Đang xử lý...' : 'Hoàn tất đăng ký'}
            </Button>
          )}
        </div>
      </form>

      <div style={styles.loginLink}>
        Đã có tài khoản?{' '}
        <Link to="/login" style={styles.link}>
          Đăng nhập
        </Link>
      </div>
    </div>
  );
};

export default RegisterShopPage;