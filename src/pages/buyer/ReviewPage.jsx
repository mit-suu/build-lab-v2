import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Rating from '../../components/ui/Rating';

const ReviewPage = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();
  
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [images, setImages] = useState([]);
  const [hoverRating, setHoverRating] = useState(0);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Submit review
    alert('Đánh giá của bạn đã được gửi!');
    navigate('/orders');
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    setImages([...images, ...files]);
  };

  const removeImage = (index) => {
    setImages(images.filter((_, i) => i !== index));
  };

  const styles = {
    container: {
      maxWidth: '600px',
      margin: '0 auto'
    },
    title: {
      fontSize: '24px',
      fontWeight: 'bold',
      marginBottom: '30px'
    },
    form: {
      backgroundColor: '#fff',
      borderRadius: '8px',
      padding: '30px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    },
    productInfo: {
      display: 'flex',
      gap: '15px',
      padding: '15px',
      backgroundColor: '#f5f5f5',
      borderRadius: '4px',
      marginBottom: '20px'
    },
    productImage: {
      width: '60px',
      height: '60px',
      backgroundColor: '#ddd',
      borderRadius: '4px'
    },
    productName: {
      fontWeight: '500',
      marginBottom: '5px'
    },
    ratingSection: {
      textAlign: 'center',
      marginBottom: '30px'
    },
    ratingLabel: {
      fontSize: '16px',
      fontWeight: '500',
      marginBottom: '10px'
    },
    stars: {
      display: 'flex',
      justifyContent: 'center',
      gap: '10px',
      marginBottom: '10px'
    },
    star: {
      fontSize: '40px',
      cursor: 'pointer',
      color: '#ddd',
      transition: 'color 0.2s'
    },
    starActive: {
      color: '#FFC107'
    },
    ratingValue: {
      fontSize: '18px',
      fontWeight: 'bold',
      color: '#4DB8FF'
    },
    imageUpload: {
      border: '2px dashed #e0e0e0',
      borderRadius: '4px',
      padding: '30px',
      textAlign: 'center',
      marginBottom: '20px',
      cursor: 'pointer'
    },
    imagePreview: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: '10px',
      marginBottom: '20px'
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
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Đánh giá sản phẩm</h1>

      <form onSubmit={handleSubmit} style={styles.form}>
        {/* Product Info */}
        <div style={styles.productInfo}>
          <div style={styles.productImage}></div>
          <div>
            <div style={styles.productName}>Đầm dạ hội đỏ sang trọng</div>
            <div style={{ fontSize: '14px', color: '#666' }}>Mã đơn: {orderId}</div>
          </div>
        </div>

        {/* Rating */}
        <div style={styles.ratingSection}>
          <div style={styles.ratingLabel}>Chất lượng sản phẩm</div>
          <div style={styles.stars}>
            {[1, 2, 3, 4, 5].map((star) => (
              <span
                key={star}
                style={{
                  ...styles.star,
                  ...((hoverRating || rating) >= star ? styles.starActive : {})
                }}
                onClick={() => setRating(star)}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
              >
                ★
              </span>
            ))}
          </div>
          <div style={styles.ratingValue}>{rating} / 5 sao</div>
        </div>

        {/* Comment */}
        <Input
          label="Nhận xét của bạn"
          placeholder="Chia sẻ trải nghiệm của bạn về sản phẩm..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          multiline
          rows={4}
        />

        {/* Image Upload */}
        <div style={{ marginTop: '20px', marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '10px', fontWeight: '500' }}>
            Hình ảnh thực tế (tùy chọn)
          </label>
          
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

          {images.length > 0 && (
            <div style={styles.imagePreview}>
              {images.map((image, index) => (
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

        {/* Submit Button */}
        <div style={{ display: 'flex', gap: '15px', marginTop: '30px' }}>
          <Button type="button" variant="outline" onClick={() => navigate('/orders')}>
            Hủy
          </Button>
          <Button type="submit" variant="primary" fullWidth>
            Gửi đánh giá
          </Button>
        </div>
      </form>
    </div>
  );
};

export default ReviewPage;