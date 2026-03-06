import React, { useState } from 'react';
import ProductFormBasic from './ProductFormBasic';
import ProductFormImages from './ProductFormImages';
import ProductFormPricing from './ProductFormPricing';
import ProductFormSize from './ProductFormSize';
import Button from '../../../components/ui/Button';

const ProductForm = ({ mode = 'add', initialData = {}, onSubmit, onCancel }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    name: initialData.name || '',
    category: initialData.category || 'dress',
    description: initialData.description || '',
    material: initialData.material || '',
    style: initialData.style || '',
    occasion: initialData.occasion || '',
    price: initialData.price || '',
    deposit: initialData.deposit || '30',
    quantity: initialData.quantity || '1',
    sizes: initialData.sizes || [],
    images: [],
    existingImages: initialData.images || []
  });

  const handleChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleNext = () => {
    setCurrentStep(currentStep + 1);
  };

  const handlePrev = () => {
    setCurrentStep(currentStep - 1);
  };

  const handleSubmit = () => {
    onSubmit(formData);
  };

  const styles = {
    container: {
      maxWidth: '800px',
      margin: '0 auto'
    },
    steps: {
      display: 'flex',
      gap: '10px',
      marginBottom: '30px'
    },
    step: {
      flex: 1,
      padding: '15px',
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
      fontSize: '14px',
      fontWeight: '500'
    },
    content: {
      backgroundColor: '#fff',
      borderRadius: '8px',
      padding: '30px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      marginBottom: '20px'
    },
    buttonGroup: {
      display: 'flex',
      gap: '15px',
      justifyContent: 'flex-end'
    }
  };

  return (
    <div style={styles.container}>
      {/* Progress Steps */}
      <div style={styles.steps}>
        <div style={{...styles.step, ...(currentStep >= 1 ? styles.activeStep : {})}}>
          <div style={styles.stepNumber}>1</div>
          <div style={styles.stepTitle}>Thông tin cơ bản</div>
        </div>
        <div style={{...styles.step, ...(currentStep >= 2 ? styles.activeStep : {})}}>
          <div style={styles.stepNumber}>2</div>
          <div style={styles.stepTitle}>Hình ảnh</div>
        </div>
        <div style={{...styles.step, ...(currentStep >= 3 ? styles.activeStep : {})}}>
          <div style={styles.stepNumber}>3</div>
          <div style={styles.stepTitle}>Kích thước</div>
        </div>
        <div style={{...styles.step, ...(currentStep >= 4 ? styles.activeStep : {})}}>
          <div style={styles.stepNumber}>4</div>
          <div style={styles.stepTitle}>Giá cả</div>
        </div>
      </div>

      {/* Step Content */}
      <div style={styles.content}>
        {currentStep === 1 && (
          <ProductFormBasic 
            data={formData} 
            onChange={handleChange}
          />
        )}
        {currentStep === 2 && (
          <ProductFormImages 
            data={formData}
            onChange={handleChange}
          />
        )}
        {currentStep === 3 && (
          <ProductFormSize 
            data={formData}
            onChange={handleChange}
          />
        )}
        {currentStep === 4 && (
          <ProductFormPricing 
            data={formData}
            onChange={handleChange}
          />
        )}
      </div>

      {/* Navigation Buttons */}
      <div style={styles.buttonGroup}>
        {currentStep > 1 && (
          <Button variant="outline" onClick={handlePrev}>
            Quay lại
          </Button>
        )}
        {currentStep < 4 ? (
          <Button variant="primary" onClick={handleNext}>
            Tiếp theo
          </Button>
        ) : (
          <Button variant="primary" onClick={handleSubmit}>
            {mode === 'add' ? 'Thêm sản phẩm' : 'Cập nhật sản phẩm'}
          </Button>
        )}
        <Button variant="text" onClick={onCancel}>
          Hủy
        </Button>
      </div>
    </div>
  );
};

export default ProductForm;