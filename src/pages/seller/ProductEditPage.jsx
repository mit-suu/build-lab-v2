import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MOCK_PRODUCTS } from '../../constants/mockData';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

const ProductEditPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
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
    images: [],
    available: true
  });

  useEffect(() => {
    // Find product by id
    const allProducts = [
      ...MOCK_PRODUCTS.dresses,
      ...MOCK_PRODUCTS.cosplay,
      ...MOCK_PRODUCTS.aodai
    ];
    const product = allProducts.find(p => p.id === id);
    
    if (product) {
      setFormData({
        name: product.name || '',
        category: product.category || 'dress',
        price: product.price || '',
        deposit: product.deposit || '30',
        description: product.description || '',
        material: product.material || '',
        style: product.style || '',
        occasion: product.occasion?.join(', ') || '',
        quantity: product.quantity || '3',
        sizes: product.sizes?.map(s => s.size) || [],
        images: [],
        available: product.available !== false
      });
    }
    setLoading(false);
  }, [id]);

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
    // Update product
    alert('Cập nhật sản phẩm thành công!');
    navigate('/seller/products');
  };

  const handleDelete = () => {
    if (window.confirm('Bạn có chắc muốn xóa sản phẩm này?')) {
      alert('Đã xóa sản phẩm');
      navigate('/seller/products');
    }
  };

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '50px' }}>Đang tải...</div>;
  }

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
      marginBottom: '15px',
      paddingBottom: '10px',
      borderBottom: '1px solid #f0f0f0'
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
    imageSection: {
      marginBottom: '20px'
    },
    currentImages: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: '10px',
      marginBottom: '15px'
    },
    currentImage: {
      width: '100%',
      paddingTop: '100%',
      backgroundColor: '#f0f0f0',
      borderRadius: '4px',
      position: 'relative',
      overflow: 'hidden'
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
    toggleContainer: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      marginBottom: '20px',
      padding: '10px',
      backgroundColor: '#f5f5f5',
      borderRadius: '4px'
    },
    toggle: {
      position: 'relative',
      display: 'inline-block',
      width: '60px',
      height: '34px'
    },
    toggleInput: {
      opacity: 0,
      width: 0,
      height: 0
    },
    toggleSlider: {
      position: 'absolute',
      cursor: 'pointer',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: '#ccc',
      transition: '.4s',
      borderRadius: '34px',
      '&:before': {
        position: 'absolute',
        content: '""',
        height: '26px',
        width: '26px',
        left: '4px',
        bottom: '4px',
        backgroundColor: 'white',
        transition: '.4s',
        borderRadius: '50%'
      }
    },
    buttonGroup: {
      display: 'flex',
      gap: '15px',
      marginTop: '30px'
    },
    deleteButton: {
      marginLeft: 'auto',
      color: '#F44336'
    }
  };

  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Free'];

  return (
    <div>
      <div style={styles.header}>
        <h2 style={styles.title}>Chỉnh sửa sản phẩm</h2>
      </div>

      <div style={styles.container}>
        <form onSubmit={handleSubmit} style={styles.form}>
          {/* Status Toggle */}
          <div style={styles.toggleContainer}>
            <span style={{ fontWeight: '500' }}>Trạng thái:</span>
            <label style={styles.toggle}>
              <input 
                type="checkbox" 
                style={styles.toggleInput}
                checked={formData.available}
                onChange={(e) => setFormData({...formData, available: e.target.checked})}
              />
              <span style={styles.toggleSlider}></span>
            </label>
            <span>{formData.available ? 'Đang cho thuê' : 'Tạm ngưng'}</span>
          </div>

          {/* Basic Info */}
          <div style={styles.section}>
            <h3 style={styles.sectionTitle}>Thông tin cơ bản</h3>
            
            <Input
              label="Tên sản phẩm *"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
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
            />
          </div>

          {/* Images */}
          <div style={styles.section}>
            <h3 style={styles.sectionTitle}>Hình ảnh sản phẩm</h3>
            
            {/* Current Images */}
            <div style={styles.currentImages}>
              {[1, 2, 3].map(i => (
                <div key={i} style={styles.currentImage}>
                  <img 
                    src={`/product-${i}.jpg`} 
                    alt={`product-${i}`}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
              ))}
            </div>

            {/* Upload New Images */}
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
              <div>Thêm ảnh mới</div>
            </label>

            {/* Preview New Images */}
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

          {/* Size & Quantity */}
          <div style={styles.section}>
            <h3 style={styles.sectionTitle}>Kích thước & Số lượng</h3>
            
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

            <Input
              label="Số lượng tồn kho"
              name="quantity"
              type="number"
              value={formData.quantity}
              onChange={handleChange}
              min="0"
              style={{ marginTop: '15px' }}
            />
          </div>

          {/* Price */}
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

          {/* Details */}
          <div style={styles.section}>
            <h3 style={styles.sectionTitle}>Thông tin chi tiết</h3>
            
            <Input
              label="Chất liệu"
              name="material"
              value={formData.material}
              onChange={handleChange}
            />

            <Input
              label="Phong cách"
              name="style"
              value={formData.style}
              onChange={handleChange}
            />

            <Input
              label="Phù hợp với dịp"
              name="occasion"
              value={formData.occasion}
              onChange={handleChange}
            />
          </div>

          {/* Action Buttons */}
          <div style={styles.buttonGroup}>
            <Button type="button" variant="outline" onClick={() => navigate('/seller/products')}>
              Hủy
            </Button>
            <Button type="submit" variant="primary">
              Cập nhật sản phẩm
            </Button>
            <Button 
              type="button" 
              variant="text" 
              onClick={handleDelete}
              style={styles.deleteButton}
            >
              Xóa sản phẩm
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductEditPage;