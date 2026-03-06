import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../../contexts/CartContext';
import { useAuth } from '../../contexts/AuthContext';
import Button from '../../components/ui/Button';
import Rating from '../../components/ui/Rating';
import Modal from '../../components/ui/Modal';
import ImageGallery from '../../components/common/ImageGallery';
import Calendar from '../../components/common/Calendar';
import LoadingSpinner from '../../components/layout/LoadingSpinner';
import { MOCK_PRODUCTS, MOCK_REVIEWS, MOCK_CALENDAR } from '../../constants/mockData';

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { user } = useAuth();

  const [loading, setLoading] = useState(true);
  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedDates, setSelectedDates] = useState({
    startDate: null,
    endDate: null,
    days: 1
  });
  const [quantity, setQuantity] = useState(1);
  const [showCalendar, setShowCalendar] = useState(false);
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [bookedDates, setBookedDates] = useState([]);

  useEffect(() => {
    // Find product
    const allProducts = [
      ...MOCK_PRODUCTS.dresses,
      ...MOCK_PRODUCTS.cosplay,
      ...MOCK_PRODUCTS.aodai
    ];
    const found = allProducts.find(p => p.id === id);
    
    if (found) {
      setProduct(found);
      setReviews(MOCK_REVIEWS.filter(r => r.productId === id));
      setBookedDates(MOCK_CALENDAR[id] || []);
    }
    
    setLoading(false);
  }, [id]);

  const handleAddToCart = () => {
    if (!user) {
      navigate('/login');
      return;
    }

    if (!selectedSize) {
      alert('Vui lòng chọn size');
      return;
    }

    if (!selectedDates.startDate || !selectedDates.endDate) {
      alert('Vui lòng chọn ngày thuê');
      return;
    }

    addToCart(product, {
      size: selectedSize,
      quantity,
      startDate: selectedDates.startDate,
      endDate: selectedDates.endDate,
      days: selectedDates.days
    });

    navigate('/cart');
  };

  const handleBookNow = () => {
    if (!user) {
      navigate('/login');
      return;
    }

    if (!selectedSize) {
      alert('Vui lòng chọn size');
      return;
    }

    if (!selectedDates.startDate || !selectedDates.endDate) {
      alert('Vui lòng chọn ngày thuê');
      return;
    }

    // Add to cart and go to checkout
    addToCart(product, {
      size: selectedSize,
      quantity,
      startDate: selectedDates.startDate,
      endDate: selectedDates.endDate,
      days: selectedDates.days
    });

    navigate('/checkout');
  };

  const handleDateSelect = (start, end, days) => {
    setSelectedDates({ startDate: start, endDate: end, days });
    setShowCalendar(false);
  };

  const totalPrice = product ? product.price * selectedDates.days * quantity : 0;
  const deposit = totalPrice * (product?.deposit || 30) / 100;

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!product) {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <h2>Không tìm thấy sản phẩm</h2>
        <Button variant="primary" onClick={() => navigate('/search')}>
          Quay lại tìm kiếm
        </Button>
      </div>
    );
  }

  const styles = {
    container: {
      maxWidth: '1200px',
      margin: '0 auto'
    },
    main: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '40px',
      marginBottom: '40px'
    },
    imageSection: {
      backgroundColor: '#fff',
      borderRadius: '8px',
      overflow: 'hidden'
    },
    infoSection: {
      backgroundColor: '#fff',
      borderRadius: '8px',
      padding: '30px'
    },
    shopInfo: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      marginBottom: '15px'
    },
    shopAvatar: {
      width: '40px',
      height: '40px',
      borderRadius: '50%',
      objectFit: 'cover'
    },
    shopName: {
      fontSize: '16px',
      fontWeight: '500',
      color: '#333'
    },
    productName: {
      fontSize: '28px',
      fontWeight: 'bold',
      marginBottom: '15px',
      color: '#333'
    },
    rating: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      marginBottom: '20px'
    },
    priceSection: {
      backgroundColor: '#f5f5f5',
      padding: '20px',
      borderRadius: '8px',
      marginBottom: '20px'
    },
    price: {
      fontSize: '32px',
      fontWeight: 'bold',
      color: '#4DB8FF',
      marginBottom: '5px'
    },
    priceNote: {
      fontSize: '14px',
      color: '#666'
    },
    calendarSection: {
      marginBottom: '20px'
    },
    calendarButton: {
      width: '100%',
      padding: '12px',
      backgroundColor: '#f5f5f5',
      border: '1px solid #e0e0e0',
      borderRadius: '4px',
      textAlign: 'left',
      cursor: 'pointer',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    },
    sizeSection: {
      marginBottom: '20px'
    },
    sizeTitle: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '10px'
    },
    sizeGuide: {
      color: '#4DB8FF',
      cursor: 'pointer',
      fontSize: '14px'
    },
    sizeGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(60px, 1fr))',
      gap: '10px'
    },
    sizeButton: {
      padding: '10px',
      border: '1px solid #e0e0e0',
      borderRadius: '4px',
      backgroundColor: '#fff',
      cursor: 'pointer',
      transition: 'all 0.2s'
    },
    quantitySection: {
      display: 'flex',
      alignItems: 'center',
      gap: '15px',
      marginBottom: '20px'
    },
    quantityControl: {
      display: 'flex',
      alignItems: 'center',
      border: '1px solid #e0e0e0',
      borderRadius: '4px'
    },
    quantityButton: {
      padding: '8px 12px',
      backgroundColor: '#f5f5f5',
      border: 'none',
      cursor: 'pointer'
    },
    quantityInput: {
      width: '50px',
      padding: '8px',
      textAlign: 'center',
      border: 'none',
      borderLeft: '1px solid #e0e0e0',
      borderRight: '1px solid #e0e0e0'
    },
    totalSection: {
      padding: '20px 0',
      borderTop: '1px solid #e0e0e0',
      borderBottom: '1px solid #e0e0e0',
      marginBottom: '20px'
    },
    totalRow: {
      display: 'flex',
      justifyContent: 'space-between',
      marginBottom: '10px',
      fontSize: '14px'
    },
    total: {
      display: 'flex',
      justifyContent: 'space-between',
      fontSize: '18px',
      fontWeight: 'bold',
      marginTop: '10px'
    },
    buttonGroup: {
      display: 'flex',
      gap: '15px'
    },
    tabSection: {
      backgroundColor: '#fff',
      borderRadius: '8px',
      padding: '30px'
    },
    tabs: {
      display: 'flex',
      gap: '30px',
      borderBottom: '1px solid #e0e0e0',
      marginBottom: '20px'
    },
    tab: {
      padding: '10px 0',
      cursor: 'pointer',
      color: '#666',
      borderBottom: '2px solid transparent'
    },
    activeTab: {
      color: '#4DB8FF',
      borderBottomColor: '#4DB8FF',
      fontWeight: 'bold'
    },
    description: {
      lineHeight: '1.8',
      color: '#666'
    },
    sizeTable: {
      width: '100%',
      borderCollapse: 'collapse'
    },
    sizeTableTh: {
      padding: '10px',
      backgroundColor: '#f5f5f5',
      textAlign: 'left'
    },
    sizeTableTd: {
      padding: '10px',
      borderBottom: '1px solid #f0f0f0'
    },
    review: {
      padding: '20px 0',
      borderBottom: '1px solid #f0f0f0'
    },
    reviewHeader: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      marginBottom: '10px'
    },
    reviewAvatar: {
      width: '40px',
      height: '40px',
      borderRadius: '50%',
      objectFit: 'cover'
    },
    reviewName: {
      fontWeight: '500'
    },
    reviewDate: {
      fontSize: '12px',
      color: '#999',
      marginLeft: 'auto'
    },
    reviewComment: {
      color: '#666',
      lineHeight: '1.6'
    }
  };

  return (
    <div style={styles.container}>
      {/* Main Info */}
      <div style={styles.main}>
        <div style={styles.imageSection}>
          <ImageGallery images={product.images} />
        </div>

        <div style={styles.infoSection}>
          <div style={styles.shopInfo}>
            <img 
              src="/shop-avatar.jpg" 
              alt={product.shopName}
              style={styles.shopAvatar}
            />
            <span style={styles.shopName}>{product.shopName}</span>
          </div>

          <h1 style={styles.productName}>{product.name}</h1>

          <div style={styles.rating}>
            <Rating value={product.rating || 4.5} showValue />
            <span style={{ color: '#666' }}>
              ({product.totalReviews || 0} đánh giá)
            </span>
          </div>

          <div style={styles.priceSection}>
            <div style={styles.price}>
              {product.price.toLocaleString()}đ
              <span style={{ fontSize: '16px', color: '#666', fontWeight: 'normal' }}>
                /ngày
              </span>
            </div>
            <div style={styles.priceNote}>
              Tiền cọc: {product.deposit}% ({ (product.price * product.deposit / 100).toLocaleString()}đ)
            </div>
          </div>

          {/* Calendar Selection */}
          <div style={styles.calendarSection}>
            <button 
              style={styles.calendarButton}
              onClick={() => setShowCalendar(true)}
            >
              <span>
                {selectedDates.startDate && selectedDates.endDate ? (
                  `${new Date(selectedDates.startDate).toLocaleDateString('vi-VN')} - ${new Date(selectedDates.endDate).toLocaleDateString('vi-VN')} (${selectedDates.days} ngày)`
                ) : (
                  'Chọn ngày thuê'
                )}
              </span>
              <span>📅</span>
            </button>
          </div>

          {/* Size Selection */}
          <div style={styles.sizeSection}>
            <div style={styles.sizeTitle}>
              <span>Chọn size</span>
              <span 
                style={styles.sizeGuide}
                onClick={() => setShowSizeGuide(true)}
              >
                Hướng dẫn chọn size
              </span>
            </div>
            <div style={styles.sizeGrid}>
              {product.sizes?.map((size, index) => (
                <button
                  key={index}
                  style={{
                    ...styles.sizeButton,
                    backgroundColor: selectedSize === size.size ? '#4DB8FF' : '#fff',
                    color: selectedSize === size.size ? '#fff' : '#333',
                    opacity: size.available ? 1 : 0.5,
                    cursor: size.available ? 'pointer' : 'not-allowed'
                  }}
                  onClick={() => size.available && setSelectedSize(size.size)}
                  disabled={!size.available}
                >
                  {size.size}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div style={styles.quantitySection}>
            <span>Số lượng:</span>
            <div style={styles.quantityControl}>
              <button 
                style={styles.quantityButton}
                onClick={() => quantity > 1 && setQuantity(quantity - 1)}
              >
                -
              </button>
              <input
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                style={styles.quantityInput}
                min="1"
              />
              <button 
                style={styles.quantityButton}
                onClick={() => setQuantity(quantity + 1)}
              >
                +
              </button>
            </div>
          </div>

          {/* Total */}
          <div style={styles.totalSection}>
            <div style={styles.totalRow}>
              <span>Đơn giá:</span>
              <span>{product.price.toLocaleString()}đ x {selectedDates.days} ngày</span>
            </div>
            <div style={styles.totalRow}>
              <span>Tạm tính:</span>
              <span>{totalPrice.toLocaleString()}đ</span>
            </div>
            <div style={styles.totalRow}>
              <span>Tiền cọc (30%):</span>
              <span>{deposit.toLocaleString()}đ</span>
            </div>
            <div style={styles.total}>
              <span>Thành tiền:</span>
              <span style={{ color: '#4DB8FF' }}>{totalPrice.toLocaleString()}đ</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div style={styles.buttonGroup}>
            <Button variant="secondary" size="lg" fullWidth onClick={handleAddToCart}>
              Thêm vào giỏ
            </Button>
            <Button variant="primary" size="lg" fullWidth onClick={handleBookNow}>
              Thuê ngay
            </Button>
          </div>
        </div>
      </div>

      {/* Tabs Section */}
      <div style={styles.tabSection}>
        <div style={styles.tabs}>
          <div style={{...styles.tab, ...styles.activeTab}}>Mô tả</div>
          <div style={styles.tab}>Thông tin size</div>
          <div style={styles.tab}>Phụ kiện</div>
          <div style={styles.tab}>Đánh giá ({reviews.length})</div>
        </div>

        {/* Description Tab */}
        <div style={styles.description}>
          <p>{product.description}</p>
          <p><strong>Chất liệu:</strong> {product.material}</p>
          <p><strong>Phong cách:</strong> {product.style}</p>
          <p><strong>Phù hợp:</strong> {product.occasion?.join(', ')}</p>
        </div>
      </div>

      {/* Calendar Modal */}
      <Modal
        isOpen={showCalendar}
        onClose={() => setShowCalendar(false)}
        title="Chọn ngày thuê"
        size="lg"
      >
        <Calendar
          bookedDates={bookedDates}
          onSelect={handleDateSelect}
          minDays={1}
          maxDays={30}
        />
      </Modal>

      {/* Size Guide Modal */}
      <Modal
        isOpen={showSizeGuide}
        onClose={() => setShowSizeGuide(false)}
        title="Hướng dẫn chọn size"
        size="md"
      >
        <table style={styles.sizeTable}>
          <thead>
            <tr>
              <th style={styles.sizeTableTh}>Size</th>
              <th style={styles.sizeTableTh}>Chiều cao</th>
              <th style={styles.sizeTableTh}>Cân nặng</th>
              <th style={styles.sizeTableTh}>Ngực</th>
              <th style={styles.sizeTableTh}>Eo</th>
              <th style={styles.sizeTableTh}>Hông</th>
            </tr>
          </thead>
          <tbody>
            {product.sizes?.map((size, index) => (
              <tr key={index}>
                <td style={styles.sizeTableTd}><strong>{size.size}</strong></td>
                <td style={styles.sizeTableTd}>{size.height || '1m50-1m55'}</td>
                <td style={styles.sizeTableTd}>{size.weight || '40-45kg'}</td>
                <td style={styles.sizeTableTd}>{size.chest || '80-84'} cm</td>
                <td style={styles.sizeTableTd}>{size.waist || '60-64'} cm</td>
                <td style={styles.sizeTableTd}>{size.hip || '86-90'} cm</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Modal>
    </div>
  );
};

export default ProductDetailPage;