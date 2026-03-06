import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { MOCK_ORDERS } from '../../constants/mockData';
import Button from '../../components/ui/Button';
import Rating from '../../components/ui/Rating';

const OrderDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Find order by id
    const allOrders = [
      ...MOCK_ORDERS.pending,
      ...MOCK_ORDERS.confirmed,
      ...MOCK_ORDERS.renting,
      ...MOCK_ORDERS.returned,
      ...MOCK_ORDERS.cancelled
    ];
    const found = allOrders.find(o => o.id === id);
    setOrder(found);
    setLoading(false);
  }, [id]);

  const getStatusBadge = (status) => {
    const badges = {
      pending: { color: '#FFC107', bg: '#FFF3CD', text: 'Chờ xác nhận' },
      confirmed: { color: '#2196F3', bg: '#E3F2FD', text: 'Đã xác nhận' },
      renting: { color: '#4CAF50', bg: '#E8F5E9', text: 'Đang thuê' },
      returned: { color: '#9E9E9E', bg: '#F5F5F5', text: 'Đã trả' },
      cancelled: { color: '#F44336', bg: '#FFEBEE', text: 'Đã hủy' }
    };
    return badges[status] || { color: '#666', bg: '#F5F5F5', text: status };
  };

  const handleExtend = () => {
    // Handle extend rental
    alert('Tính năng gia hạn đang phát triển');
  };

  const handleCancel = () => {
    if (window.confirm('Bạn có chắc muốn hủy đơn hàng này?')) {
      // Handle cancel order
      alert('Đã gửi yêu cầu hủy đơn');
    }
  };

  const handleReview = () => {
    navigate(`/review/${id}`);
  };

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '50px' }}>Đang tải...</div>;
  }

  if (!order) {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <h2>Không tìm thấy đơn hàng</h2>
        <Button variant="primary" onClick={() => navigate('/orders')}>
          Quay lại đơn hàng
        </Button>
      </div>
    );
  }

  const status = getStatusBadge(order.status);

  const styles = {
    container: {
      maxWidth: '800px',
      margin: '0 auto'
    },
    header: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '30px'
    },
    title: {
      fontSize: '24px',
      fontWeight: 'bold'
    },
    statusBadge: {
      padding: '6px 12px',
      borderRadius: '20px',
      fontSize: '14px',
      fontWeight: '500',
      backgroundColor: status.bg,
      color: status.color
    },
    section: {
      backgroundColor: '#fff',
      borderRadius: '8px',
      padding: '20px',
      marginBottom: '20px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    },
    sectionTitle: {
      fontSize: '18px',
      fontWeight: 'bold',
      marginBottom: '15px',
      paddingBottom: '10px',
      borderBottom: '1px solid #f0f0f0'
    },
    infoRow: {
      display: 'flex',
      marginBottom: '10px'
    },
    infoLabel: {
      width: '120px',
      color: '#666'
    },
    infoValue: {
      flex: 1,
      fontWeight: '500'
    },
    shopInfo: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      marginBottom: '20px'
    },
    shopAvatar: {
      width: '50px',
      height: '50px',
      borderRadius: '50%',
      backgroundColor: '#f0f0f0'
    },
    shopName: {
      fontSize: '16px',
      fontWeight: 'bold'
    },
    productItem: {
      display: 'flex',
      gap: '15px',
      padding: '15px 0',
      borderBottom: '1px solid #f0f0f0'
    },
    productImage: {
      width: '80px',
      height: '80px',
      backgroundColor: '#f0f0f0',
      borderRadius: '4px'
    },
    productInfo: {
      flex: 1
    },
    productName: {
      fontSize: '16px',
      fontWeight: '500',
      marginBottom: '5px'
    },
    productMeta: {
      fontSize: '14px',
      color: '#666',
      marginBottom: '3px'
    },
    productPrice: {
      fontSize: '16px',
      fontWeight: 'bold',
      color: '#4DB8FF'
    },
    timeline: {
      marginTop: '20px'
    },
    timelineItem: {
      display: 'flex',
      gap: '15px',
      marginBottom: '15px'
    },
    timelineDot: {
      width: '12px',
      height: '12px',
      borderRadius: '50%',
      backgroundColor: '#4CAF50',
      marginTop: '4px'
    },
    timelineContent: {
      flex: 1
    },
    timelineTitle: {
      fontWeight: '500',
      marginBottom: '3px'
    },
    timelineTime: {
      fontSize: '12px',
      color: '#999'
    },
    summaryRow: {
      display: 'flex',
      justifyContent: 'space-between',
      marginBottom: '10px'
    },
    total: {
      display: 'flex',
      justifyContent: 'space-between',
      marginTop: '20px',
      paddingTop: '20px',
      borderTop: '2px solid #f0f0f0',
      fontSize: '18px',
      fontWeight: 'bold'
    },
    actions: {
      display: 'flex',
      gap: '15px',
      marginTop: '20px'
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Chi tiết đơn hàng #{order.id}</h1>
        <span style={styles.statusBadge}>{status.text}</span>
      </div>

      {/* Order Info */}
      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>Thông tin đơn hàng</h3>
        <div style={styles.infoRow}>
          <span style={styles.infoLabel}>Ngày đặt:</span>
          <span style={styles.infoValue}>
            {new Date(order.createdAt).toLocaleString('vi-VN')}
          </span>
        </div>
        <div style={styles.infoRow}>
          <span style={styles.infoLabel}>Phương thức:</span>
          <span style={styles.infoValue}>
            {order.paymentMethod === 'vnpay' ? 'VNPay' : 
             order.paymentMethod === 'momo' ? 'MoMo' : 'Chuyển khoản'}
          </span>
        </div>
        <div style={styles.infoRow}>
          <span style={styles.infoLabel}>Thanh toán:</span>
          <span style={styles.infoValue}>
            {order.paymentStatus === 'paid' ? 'Đã thanh toán' : 
             order.paymentStatus === 'deposit_paid' ? 'Đã cọc' : 'Chưa thanh toán'}
          </span>
        </div>
      </div>

      {/* Shop Info */}
      <div style={styles.section}>
        <div style={styles.shopInfo}>
          <div style={styles.shopAvatar}></div>
          <div>
            <div style={styles.shopName}>{order.shopName}</div>
            <Link to={`/shop/${order.shopId}`} style={{ color: '#4DB8FF', fontSize: '14px' }}>
              Xem trang shop
            </Link>
          </div>
        </div>
      </div>

      {/* Products */}
      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>Sản phẩm đã thuê</h3>
        {order.products.map((product, idx) => (
          <div key={idx} style={styles.productItem}>
            <div style={styles.productImage}></div>
            <div style={styles.productInfo}>
              <div style={styles.productName}>{product.name}</div>
              <div style={styles.productMeta}>Size: {product.size}</div>
              <div style={styles.productMeta}>Số lượng: {product.quantity}</div>
              <div style={styles.productMeta}>
                {new Date(order.dates.startDate).toLocaleDateString('vi-VN')} - {new Date(order.dates.endDate).toLocaleDateString('vi-VN')}
              </div>
            </div>
            <div style={styles.productPrice}>
              {product.total.toLocaleString()}đ
            </div>
          </div>
        ))}
      </div>

      {/* Shipping Info */}
      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>Thông tin giao hàng</h3>
        <div style={styles.infoRow}>
          <span style={styles.infoLabel}>Người nhận:</span>
          <span style={styles.infoValue}>{order.shippingAddress.name}</span>
        </div>
        <div style={styles.infoRow}>
          <span style={styles.infoLabel}>SĐT:</span>
          <span style={styles.infoValue}>{order.shippingAddress.phone}</span>
        </div>
        <div style={styles.infoRow}>
          <span style={styles.infoLabel}>Địa chỉ:</span>
          <span style={styles.infoValue}>{order.shippingAddress.address}</span>
        </div>
      </div>

      {/* Timeline */}
      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>Lịch sử đơn hàng</h3>
        <div style={styles.timeline}>
          <div style={styles.timelineItem}>
            <div style={styles.timelineDot}></div>
            <div style={styles.timelineContent}>
              <div style={styles.timelineTitle}>Đặt hàng thành công</div>
              <div style={styles.timelineTime}>
                {new Date(order.createdAt).toLocaleString('vi-VN')}
              </div>
            </div>
          </div>
          {order.confirmedAt && (
            <div style={styles.timelineItem}>
              <div style={styles.timelineDot}></div>
              <div style={styles.timelineContent}>
                <div style={styles.timelineTitle}>Shop đã xác nhận</div>
                <div style={styles.timelineTime}>
                  {new Date(order.confirmedAt).toLocaleString('vi-VN')}
                </div>
              </div>
            </div>
          )}
          {order.receivedDate && (
            <div style={styles.timelineItem}>
              <div style={styles.timelineDot}></div>
              <div style={styles.timelineContent}>
                <div style={styles.timelineTitle}>Đã nhận hàng</div>
                <div style={styles.timelineTime}>
                  {new Date(order.receivedDate).toLocaleString('vi-VN')}
                </div>
              </div>
            </div>
          )}
          {order.returnDate && (
            <div style={styles.timelineItem}>
              <div style={styles.timelineDot}></div>
              <div style={styles.timelineContent}>
                <div style={styles.timelineTitle}>Đã trả hàng</div>
                <div style={styles.timelineTime}>
                  {new Date(order.returnDate).toLocaleString('vi-VN')}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Payment Summary */}
      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>Chi tiết thanh toán</h3>
        <div style={styles.summaryRow}>
          <span>Tạm tính:</span>
          <span>{order.totals.subtotal.toLocaleString()}đ</span>
        </div>
        <div style={styles.summaryRow}>
          <span>Phí vận chuyển:</span>
          <span>{order.totals.shippingFee?.toLocaleString() || 0}đ</span>
        </div>
        <div style={styles.summaryRow}>
          <span>Phí vệ sinh:</span>
          <span>{order.totals.cleaningFee?.toLocaleString() || 0}đ</span>
        </div>
        <div style={styles.total}>
          <span>Tổng thanh toán:</span>
          <span style={{ color: '#4DB8FF' }}>{order.totals.total.toLocaleString()}đ</span>
        </div>
        <div style={styles.summaryRow}>
          <span>Đã cọc:</span>
          <span>{order.totals.deposit?.toLocaleString() || 0}đ</span>
        </div>
        <div style={styles.summaryRow}>
          <span>Còn lại:</span>
          <span>{(order.totals.total - (order.totals.deposit || 0)).toLocaleString()}đ</span>
        </div>
      </div>

      {/* Actions */}
      <div style={styles.actions}>
        {order.status === 'renting' && (
          <>
            <Button variant="primary" onClick={handleExtend}>
              Gia hạn thuê
            </Button>
            <Button variant="outline">
              Báo cáo sự cố
            </Button>
          </>
        )}
        {order.status === 'pending' && (
          <Button variant="outline" onClick={handleCancel} style={{ color: '#F44336' }}>
            Hủy đơn hàng
          </Button>
        )}
        {order.status === 'returned' && !order.review && (
          <Button variant="primary" onClick={handleReview}>
            Đánh giá sản phẩm
          </Button>
        )}
        <Button variant="outline" onClick={() => navigate('/orders')}>
          Quay lại
        </Button>
      </div>
    </div>
  );
};

export default OrderDetailPage;