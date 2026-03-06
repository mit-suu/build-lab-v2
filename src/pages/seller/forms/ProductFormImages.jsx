import React, { useState } from 'react';
import Button from '../../../components/ui/Button';

const ProductFormImages = ({ data, onChange }) => {
  const [uploading, setUploading] = useState(false);

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    setUploading(true);
    
    // Simulate upload
    setTimeout(() => {
      onChange('images', [...data.images, ...files]);
      setUploading(false);
    }, 1000);
  };

  const removeImage = (index, isExisting = false) => {
    if (isExisting) {
      // Remove existing image
      const newImages = data.existingImages.filter((_, i) => i !== index);
      onChange('existingImages', newImages);
    } else {
      // Remove new image
      const newImages = data.images.filter((_, i) => i !== index);
      onChange('images', newImages);
    }
  };

  const styles = {
    section: {
      marginBottom: '25px'
    },
    sectionTitle: {
      fontSize: '18px',
      fontWeight: 'bold',
      marginBottom: '20px',
      paddingBottom: '10px',
      borderBottom: '1px solid #f0f0f0'
    },
    currentImages: {
      marginBottom: '30px'
    },
    subtitle: {
      fontSize: '16px',
      fontWeight: '500',
      marginBottom: '15px',
      color: '#666'
    },
    imageGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: '15px',
      marginBottom: '20px'
    },
    imageItem: {
      position: 'relative',
      paddingTop: '100%',
      backgroundColor: '#f0f0f0',
      borderRadius: '4px',
      overflow: 'hidden'
    },
    image: {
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
      width: '24px',
      height: '24px',
      borderRadius: '50%',
      backgroundColor: '#F44336',
      color: '#fff',
      border: 'none',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '14px',
      zIndex: 1
    },
    uploadArea: {
      border: '2px dashed #e0e0e0',
      borderRadius: '8px',
      padding: '40px',
      textAlign: 'center',
      cursor: 'pointer',
      transition: 'all 0.2s',
      ':hover': {
        borderColor: '#4DB8FF',
        backgroundColor: '#fff5f5'
      }
    },
    uploadIcon: {
      fontSize: '48px',
      marginBottom: '15px',
      color: '#999'
    },
    uploadText: {
      fontSize: '16px',
      fontWeight: '500',
      marginBottom: '5px',
      color: '#333'
    },
    uploadHint: {
      fontSize: '14px',
      color: '#999'
    },
    loadingOverlay: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#fff',
      borderRadius: '4px'
    },
    mainImageBadge: {
      position: 'absolute',
      bottom: '5px',
      left: '5px',
      padding: '2px 6px',
      backgroundColor: '#4DB8FF',
      color: '#fff',
      fontSize: '10px',
      borderRadius: '2px'
    },
    setMainButton: {
      position: 'absolute',
      bottom: '5px',
      right: '5px',
      padding: '2px 6px',
      backgroundColor: '#fff',
      border: '1px solid #4DB8FF',
      color: '#4DB8FF',
      fontSize: '10px',
      borderRadius: '2px',
      cursor: 'pointer'
    }
  };

  return (
    <div>
      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>Hình ảnh sản phẩm</h3>

        {/* Existing Images */}
        {data.existingImages.length > 0 && (
          <div style={styles.currentImages}>
            <h4 style={styles.subtitle}>Ảnh hiện tại</h4>
            <div style={styles.imageGrid}>
              {data.existingImages.map((img, index) => (
                <div key={index} style={styles.imageItem}>
                  <img src={img} alt={`product-${index}`} style={styles.image} />
                  <button 
                    style={styles.removeButton}
                    onClick={() => removeImage(index, true)}
                  >
                    ×
                  </button>
                  {index === 0 && (
                    <span style={styles.mainImageBadge}>Ảnh chính</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* New Images */}
        {data.images.length > 0 && (
          <div style={styles.currentImages}>
            <h4 style={styles.subtitle}>Ảnh mới</h4>
            <div style={styles.imageGrid}>
              {data.images.map((file, index) => (
                <div key={index} style={styles.imageItem}>
                  <img 
                    src={URL.createObjectURL(file)} 
                    alt={`new-${index}`}
                    style={styles.image}
                  />
                  <button 
                    style={styles.removeButton}
                    onClick={() => removeImage(index)}
                  >
                    ×
                  </button>
                  {data.existingImages.length === 0 && index === 0 && (
                    <span style={styles.mainImageBadge}>Ảnh chính</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Upload Area */}
        <input
          type="file"
          accept="image/*"
          multiple
          onChange={handleImageUpload}
          style={{ display: 'none' }}
          id="image-upload"
          disabled={uploading}
        />
        
        <label htmlFor="image-upload" style={styles.uploadArea}>
          {uploading ? (
            <div style={{ position: 'relative' }}>
              <div style={styles.uploadIcon}>⏳</div>
              <div style={styles.uploadText}>Đang tải lên...</div>
            </div>
          ) : (
            <>
              <div style={styles.uploadIcon}>📷</div>
              <div style={styles.uploadText}>Click để tải ảnh lên</div>
              <div style={styles.uploadHint}>
                Hỗ trợ JPG, PNG (tối đa 5MB/ảnh)
              </div>
            </>
          )}
        </label>

        <p style={{ fontSize: '12px', color: '#999', marginTop: '10px' }}>
          * Ảnh đầu tiên sẽ được sử dụng làm ảnh đại diện
        </p>
      </div>

      {/* Video Link */}
      <div style={styles.section}>
        <h4 style={styles.subtitle}>Video sản phẩm (tùy chọn)</h4>
        <input
          type="text"
          placeholder="Link YouTube hoặc TikTok"
          style={{
            width: '100%',
            padding: '12px',
            border: '1px solid #e0e0e0',
            borderRadius: '4px',
            fontSize: '14px'
          }}
        />
      </div>
    </div>
  );
};

export default ProductFormImages;