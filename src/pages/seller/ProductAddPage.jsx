import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

const ProductAddPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    category: 'dress',
    price: '',
    deposit: '30',
    description: '',
    material: '',
    style: '',
    occasion: '',
    quantity: '1',
    sizes: [],
    images: []
  });

  const [currentStep, setCurrentStep] = useState(1);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSizeToggle = (size) => {
    setFormData(prev => ({
      ...prev,
      sizes: prev.sizes.includes(size)
        ? prev.sizes.filter(s => s !== size)
        : [...prev.sizes, size]
    }));
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    setFormData(prev => ({
      ...prev,
      images: [...prev.images, ...files]
    }));
  };

  const removeImage = (index) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Submit product
    alert('Thêm sản phẩm thành công!');
    navigate('/seller/products');
  };

  const styles = {
    container: {
      backgroundColor: '#fff',
      borderRadius: '8px',
      padding: '30px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    },
    header: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '30px'
    },
    title: {
      fontSize: '20px',
      fontWeight: 'bold'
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
    form: {
      maxWidth: '600px',
      margin: '0 auto'
    },
    section: {
      marginBottom: '30px'
    },
    sectionTitle: {
      fontSize: '16px',
      fontWeight: 'bold',
      marginBottom: '15px'
    },
    row: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '15px'
    },
    sizeGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: '10px',
      marginTop: '10px'
    },
    sizeButton: {
      padding: '10px',
      border: '1px solid #e0e0e0',
      borderRadius: '4px',
      backgroundColor: '#fff',
      cursor: 'pointer',
      textAlign: 'center'
    },
    selectedSize: {
      backgroundColor: '#4DB8FF',
      color: '#fff',
      borderColor: '#4DB8FF'
    },
    imageUpload: {
      border: '2px dashed #e0e0e0',
      borderRadius: '4px',
      padding: '30px',
      textAlign: 'center',
      marginBottom: '15px',
      cursor: 'pointer'
    },
    imagePreview: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: '10px',
      marginBottom: '15px'
    },
    previewItem: {
      position: 'relative',
      paddingTop: '100%',
      backgroundColor: '#f0f0f0',
      borderRadius: '4px',
      overflow: 'hidden'
    },
    previewImage: {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    },
    removeButton: {
      position: 'absolute',
      top: '5px',
      right: '5px',
      width: '20px',
      height: '20px',
      borderRadius: '50%',
      backgroundColor: '#F44336',
      color: '#fff',
      border: 'none',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '12px'
    },
    buttonGroup: {
      display: 'flex',
      gap: '15px',
      marginTop: '30px'
    }
  };

  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Free'];

  return (
    <div>
      <div style={styles.header}>
        <h2 style={styles.title}>Thêm sản phẩm mới</h2>
      </div>

      <div style={styles.container}>
        {/* Progress Steps */}
        <div style={styles.steps}>
          <div style={{...styles.step, ...(currentStep >= 1 ? styles.activeStep : {})}}>
            <div style={styles.stepNumber}>1</div>
            <div>Thông tin cơ bản</div>
          </div>
          <div style={{...styles.step, ...(currentStep >= 2 ? styles.activeStep : {})}}>
            <div style={styles.stepNumber}>2</div>
            <div>Hình ảnh & Size</div>
          </div>
          <div style={{...styles.step, ...(currentStep >= 3 ? styles.activeStep : {})}}>
            <div style={styles.stepNumber}>3</div>
            <div>Chi tiết & Giá</div>
          </div>
        </div>

        <form onSubmit={handleSubmit} style={styles.form}>
          {/* Step 1: Basic Info */}
          {currentStep === 1 && (
            <div>
              <div style={styles.section}>
                <h3 style={styles.sectionTitle}>Thông tin cơ bản</h3>
                
                <Input
                  label="Tên sản phẩm *"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="VD: Đầm dạ hội đỏ sang trọng"
                />

                <div style={{ marginBottom: '15px' }}>
                  <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>
                    Danh mục *
                  </label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    style={{
                      width: '100%',
                      padding: '10px',
                      border: '1px solid #e0e0e0',
                      borderRadius: '4px'
                    }}
                  >
                    <option value="dress">Váy dạ hội</option>
                    <option value="cosplay">Cosplay</option>
                    <option value="aodai">Áo dài</option>
                  </select>
                </div>

                <Input
                  label="Mô tả sản phẩm"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  multiline
                  rows={4}
                  placeholder="Mô tả chi tiết về sản phẩm..."
                />
              </div>
            </div>
          )}

          {/* Step 2: Images & Size */}
          {currentStep === 2 && (
            <div>
              <div style={styles.section}>
                <h3 style={styles.sectionTitle}>Hình ảnh sản phẩm</h3>
                
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleImageUpload}
                  style={{ display: 'none' }}
                  id="image-upload"
                />
                
                <label htmlFor="image-upload" style={styles.imageUpload}>
                  <div style={{ fontSize: '24px', marginBottom: '10px' }}>📷</div>
                  <div>Click để tải ảnh lên</div>
                  <div style={{ fontSize: '12px', color: '#666', marginTop: '5px' }}>
                    Hỗ trợ JPG, PNG (tối đa 5 ảnh)
                  </div>
                </label>

                {formData.images.length > 0 && (
                  <div style={styles.imagePreview}>
                    {formData.images.map((image, index) => (
                      <div key={index} style={styles.previewItem}>
                        <img 
                          src={URL.createObjectURL(image)} 
                          alt={`preview-${index}`}
                          style={styles.previewImage}
                        />
                        <button 
                          style={styles.removeButton}
                          onClick={() => removeImage(index)}
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div style={styles.section}>
                <h3 style={styles.sectionTitle}>Kích thước (Size)</h3>
                <div style={styles.sizeGrid}>
                  {sizes.map(size => (
                    <button
                      key={size}
                      type="button"
                      style={{
                        ...styles.sizeButton,
                        ...(formData.sizes.includes(size) ? styles.selectedSize : {})
                      }}
                      onClick={() => handleSizeToggle(size)}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <Input
                label="Số lượng tồn kho"
                name="quantity"
                type="number"
                value={formData.quantity}
                onChange={handleChange}
                min="0"
              />
            </div>
          )}

          {/* Step 3: Price & Details */}
          {currentStep === 3 && (
            <div>
              <div style={styles.section}>
                <h3 style={styles.sectionTitle}>Giá cả</h3>
                
                <div style={styles.row}>
                  <Input
                    label="Giá thuê (VNĐ/ngày) *"
                    name="price"
                    type="number"
                    value={formData.price}
                    onChange={handleChange}
                    required
                  />
                  <Input
                    label="Tiền cọc (%)"
                    name="deposit"
                    type="number"
                    value={formData.deposit}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div style={styles.section}>
                <h3 style={styles.sectionTitle}>Thông tin chi tiết</h3>
                
                <Input
                  label="Chất liệu"
                  name="material"
                  value={formData.material}
                  onChange={handleChange}
                  placeholder="VD: Lụa, ren, cotton..."
                />

                <Input
                  label="Phong cách"
                  name="style"
                  value={formData.style}
                  onChange={handleChange}
                  placeholder="VD: Sang trọng, trẻ trung, cổ điển..."
                />

                <Input
                  label="Phù hợp với dịp"
                  name="occasion"
                  value={formData.occasion}
                  onChange={handleChange}
                  placeholder="VD: Tiệc tất niên, đám cưới, cosplay..."
                />
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div style={styles.buttonGroup}>
            {currentStep > 1 && (
              <Button 
                type="button" 
                variant="outline" 
                onClick={() => setCurrentStep(currentStep - 1)}
              >
                Quay lại
              </Button>
            )}
            {currentStep < 3 ? (
              <Button 
                type="button" 
                variant="primary" 
                onClick={() => setCurrentStep(currentStep + 1)}
              >
                Tiếp theo
              </Button>
            ) : (
              <Button type="submit" variant="primary">
                Thêm sản phẩm
              </Button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductAddPage;