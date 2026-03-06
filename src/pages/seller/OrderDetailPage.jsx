import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MOCK_ORDERS } from '../../constants/mockData';
import Button from '../../components/ui/Button';

const SellerOrderDetailPage = () => {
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

  const handleUpdateStatus = (newStatus) => {
    setOrder({ ...order, status: newStatus });
    alert(`Đã cập nhật trạng thái đơn hàng thành ${newStatus}`);
  };

  const handleDamageReport = () => {
    // Navigate to damage report page
    navigate(`/seller/damage/new?order=${id}`);
  };

  const handlePrint = () => {
    window.print();
  };

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '50px' }}>Đang tải...</div>;
  }

  if (!order) {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <h2>Không tìm thấy đơn hàng</h2>
        <Button variant="primary" onClick={() => navigate('/seller/orders')}>
          Quay lại
        </Button>
      </div>
    );
  }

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

  const status = getStatusBadge(order.status);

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
      fontSize: '24px',
      fontWeight: 'bold'
    },
    statusBadge: {
      padding: '8px 16px',
      borderRadius: '4px',
      fontSize: '14px',
      fontWeight: '500',
      backgroundColor: status.bg,
      color: status.color
    },
    section: {
      marginBottom: '30px',
      padding: '20px',
      backgroundColor: '#f9f9f9',
      borderRadius: '4px'
    },
    sectionTitle: {
      fontSize: '18px',
      fontWeight: 'bold',
      marginBottom: '15px',
      color: '#333'
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      gap: '20px'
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
    customerInfo: {
      display: 'flex',
      alignItems: 'center',
      gap: '15px',
      marginBottom: '20px'
    },
    customerAvatar: {
      width: '60px',
      height: '60px',
      borderRadius: '50%',
      backgroundColor: '#f0f0f0'
    },
    customerName: {
      fontSize: '18px',
      fontWeight: 'bold',
      marginBottom: '5px'
    },
    productTable: {
      width: '100%',
      borderCollapse: 'collapse',
      marginTop: '15px'
    },
    productTh: {
      textAlign: 'left',
      padding: '10px',
      backgroundColor: '#f0f0f0',
      fontWeight: '500'
    },
    productTd: {
      padding: '10px',
      borderBottom: '1px solid #e0e0e0'
    },
    productImage: {
      width: '50px',
      height: '50px',
      backgroundColor: '#f0f0f0',
      borderRadius: '4px'
    },
    timeline: {
      marginTop: '20px'
    },
    timelineItem: {
      display: 'flex',
      gap: '15px',
      marginBottom: '15px',
      position: 'relative',
      paddingLeft: '20px'
    },
    timelineDot: {
      width: '12px',
      height: '12px',
      borderRadius: '50%',
      backgroundColor: '#4CAF50',
      position: 'absolute',
      left: 0,
      top: '4px'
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
    summary: {
      backgroundColor: '#fff',
      padding: '20px',
      borderRadius: '4px',
      border: '1px solid #e0e0e0'
    },
    summaryRow: {
      display: 'flex',
      justifyContent: 'space-between',
      marginBottom: '10px'
    },
    total: {
      display: 'flex',
      justifyContent: 'space-between',
      marginTop: '15px',
      paddingTop: '15px',
      borderTop: '2px solid #e0e0e0',
      fontSize: '18px',
      fontWeight: 'bold'
    },
    actions: {
      display: 'flex',
      gap: '15px',
      marginTop: '30px',
      flexWrap: 'wrap'
    },
    printButton: {
      marginLeft: 'auto'
    }
  };

  return (
    <div>
      <div style={styles.header}>
        <h1 style={styles.title}>Chi tiết đơn hàng #{order.id}</h1>
        <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
          <span style={styles.statusBadge}>{status.text}</span>
          <Button variant="outline" onClick={handlePrint}>In đơn</Button>
        </div>
      </div>

      <div style={styles.container}>
        {/* Customer Info */}
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>Thông tin khách hàng</h3>
          <div style={styles.customerInfo}>
            <div style={styles.customerAvatar}></div>
            <div>
              <div style={styles.customerName}>{order.userName}</div>
              <div style={{ color: '#666', marginBottom: '5px' }}>ID: {order.userId}</div>
              <div style={{ color: '#666' }}>SĐT: {order.shippingAddress.phone}</div>
            </div>
          </div>
          <div style={styles.infoRow}>
            <span style={styles.infoLabel}>Email:</span>
            <span style={styles.infoValue}>{order.shippingAddress.email || 'Chưa cập nhật'}</span>
          </div>
          <div style={styles.infoRow}>
            <span style={styles.infoLabel}>Địa chỉ:</span>
            <span style={styles.infoValue}>{order.shippingAddress.address}</span>
          </div>
        </div>

        {/* Order Info */}
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>Thông tin đơn hàng</h3>
          <div style={styles.grid}>
            <div>
              <div style={styles.infoRow}>
                <span style={styles.infoLabel}>Ngày đặt:</span>
                <span style={styles.infoValue}>
                  {new Date(order.createdAt).toLocaleString('vi-VN')}
                </span>
              </div>
              <div style={styles.infoRow}>
                <span style={styles.infoLabel}>Ngày nhận:</span>
                <span style={styles.infoValue}>
                  {new Date(order.dates.startDate).toLocaleDateString('vi-VN')}
                </span>
              </div>
              <div style={styles.infoRow}>
                <span style={styles.infoLabel}>Ngày trả:</span>
                <span style={styles.infoValue}>
                  {new Date(order.dates.endDate).toLocaleDateString('vi-VN')}
                </span>
              </div>
            </div>
            <div>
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
              <div style={styles.infoRow}>
                <span style={styles.infoLabel}>Ghi chú:</span>
                <span style={styles.infoValue}>{order.note || 'Không có'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Products */}
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>Sản phẩm đã đặt</h3>
          <table style={styles.productTable}>
            <thead>
              <tr>
                <th style={styles.productTh}>Sản phẩm</th>
                <th style={styles.productTh}>Size</th>
                <th style={styles.productTh}>Số lượng</th>
                <th style={styles.productTh}>Đơn giá</th>
                <th style={styles.productTh}>Thành tiền</th>
              </tr>
            </thead>
            <tbody>
              {order.products.map((product, idx) => (
                <tr key={idx}>
                  <td style={styles.productTd}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <div style={styles.productImage}></div>
                      <div>
                        <div style={{ fontWeight: '500' }}>{product.name}</div>
                        <div style={{ fontSize: '12px', color: '#666' }}>ID: {product.productId}</div>
                      </div>
                    </div>
                  </td>
                  <td style={styles.productTd}>{product.size}</td>
                  <td style={styles.productTd}>{product.quantity}</td>
                  <td style={styles.productTd}>{product.price.toLocaleString()}đ</td>
                  <td style={styles.productTd}><strong>{product.total.toLocaleString()}đ</strong></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Timeline */}
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>Lịch sử đơn hàng</h3>
          <div style={styles.timeline}>
            <div style={styles.timelineItem}>
              <div style={styles.timelineDot}></div>
              <div style={styles.timelineContent}>
                <div style={styles.timelineTitle}>Đơn hàng được tạo</div>
                <div style={styles.timelineTime}>
                  {new Date(order.createdAt).toLocaleString('vi-VN')}
                </div>
              </div>
            </div>
            {order.confirmedAt && (
              <div style={styles.timelineItem}>
                <div style={styles.timelineDot}></div>
                <div style={styles.timelineContent}>
                  <div style={styles.timelineTitle}>Shop xác nhận đơn hàng</div>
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
                  <div style={styles.timelineTitle}>Khách đã nhận hàng</div>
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
                  <div style={styles.timelineTitle}>Khách đã trả hàng</div>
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
          <div style={styles.summary}>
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
            {order.totals.damageFee > 0 && (
              <div style={styles.summaryRow}>
                <span>Phí hư hỏng:</span>
                <span style={{ color: '#F44336' }}>-{order.totals.damageFee.toLocaleString()}đ</span>
              </div>
            )}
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
        </div>

        {/* Actions */}
        <div style={styles.actions}>
          {order.status === 'pending' && (
            <>
              <Button variant="primary" onClick={() => handleUpdateStatus('confirmed')}>
                Xác nhận đơn hàng
              </Button>
              <Button variant="outline" style={{ color: '#F44336' }}>
                Từ chối
              </Button>
            </>
          )}
          {order.status === 'confirmed' && (
            <Button variant="primary" onClick={() => handleUpdateStatus('renting')}>
              Đã giao cho khách
            </Button>
          )}
          {order.status === 'renting' && (
            <>
              <Button variant="primary" onClick={() => handleUpdateStatus('returned')}>
                Đã nhận lại hàng
              </Button>
              <Button variant="outline" onClick={handleDamageReport}>
                Báo cáo hư hỏng
              </Button>
            </>
          )}
          {order.status === 'returned' && (
            <Button variant="primary">
              Hoàn cọc cho khách
            </Button>
          )}
          <Button variant="outline" onClick={() => navigate('/seller/orders')}>
            Quay lại
          </Button>
          <Button variant="text" style={styles.printButton} onClick={handlePrint}>
            🖨️ In đơn
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SellerOrderDetailPage;