import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MOCK_PRODUCTS } from '../../constants/mockData';
import Button from '../../components/ui/Button';
import Rating from '../../components/ui/Rating';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('info');

  useEffect(() => {
    // Find product by id
    const allProducts = [
      ...MOCK_PRODUCTS.dresses,
      ...MOCK_PRODUCTS.cosplay,
      ...MOCK_PRODUCTS.aodai
    ];
    const found = allProducts.find(p => p.id === id);
    setProduct(found);
    setLoading(false);
  }, [id]);

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '50px' }}>Đang tải...</div>;
  }

  if (!product) {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <h2>Không tìm thấy sản phẩm</h2>
        <Button variant="primary" onClick={() => navigate('/seller/products')}>
          Quay lại
        </Button>
      </div>
    );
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
      fontSize: '24px',
      fontWeight: 'bold'
    },
    actions: {
      display: 'flex',
      gap: '15px'
    },
    main: {
      display: 'grid',
      gridTemplateColumns: '300px 1fr',
      gap: '30px',
      marginBottom: '30px'
    },
    imageGallery: {
      backgroundColor: '#f5f5f5',
      borderRadius: '8px',
      overflow: 'hidden'
    },
    mainImage: {
      width: '100%',
      height: '300px',
      backgroundColor: '#e0e0e0',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '24px',
      color: '#999'
    },
    thumbnailList: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: '10px',
      padding: '10px'
    },
    thumbnail: {
      height: '60px',
      backgroundColor: '#e0e0e0',
      borderRadius: '4px',
      cursor: 'pointer'
    },
    info: {
      padding: '20px',
      backgroundColor: '#f9f9f9',
      borderRadius: '8px'
    },
    productName: {
      fontSize: '28px',
      fontWeight: 'bold',
      marginBottom: '10px'
    },
    productId: {
      fontSize: '14px',
      color: '#666',
      marginBottom: '15px'
    },
    priceSection: {
      backgroundColor: '#fff',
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
    deposit: {
      fontSize: '16px',
      color: '#666'
    },
    stats: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: '15px',
      marginBottom: '20px'
    },
    statItem: {
      textAlign: 'center',
      padding: '10px',
      backgroundColor: '#fff',
      borderRadius: '4px'
    },
    statValue: {
      fontSize: '20px',
      fontWeight: 'bold',
      color: '#333'
    },
    statLabel: {
      fontSize: '12px',
      color: '#666'
    },
    statusBadge: {
      display: 'inline-block',
      padding: '6px 12px',
      borderRadius: '20px',
      fontSize: '14px',
      fontWeight: '500',
      backgroundColor: product.available ? '#E8F5E9' : '#FFEBEE',
      color: product.available ? '#4CAF50' : '#F44336',
      marginBottom: '15px'
    },
    tabs: {
      display: 'flex',
      gap: '20px',
      borderBottom: '1px solid #f0f0f0',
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
    tabContent: {
      padding: '20px 0'
    },
    infoGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      gap: '15px'
    },
    infoRow: {
      marginBottom: '10px'
    },
    infoLabel: {
      fontSize: '14px',
      color: '#666',
      marginBottom: '3px'
    },
    infoValue: {
      fontSize: '16px',
      fontWeight: '500'
    },
    sizeTable: {
      width: '100%',
      borderCollapse: 'collapse',
      marginTop: '20px'
    },
    th: {
      textAlign: 'left',
      padding: '12px',
      backgroundColor: '#f5f5f5',
      fontWeight: '500'
    },
    td: {
      padding: '12px',
      borderBottom: '1px solid #f0f0f0'
    },
    reviewItem: {
      padding: '20px 0',
      borderBottom: '1px solid #f0f0f0'
    },
    reviewHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      marginBottom: '10px'
    },
    reviewer: {
      fontWeight: 'bold'
    },
    reviewDate: {
      fontSize: '12px',
      color: '#999'
    },
    reviewContent: {
      color: '#666',
      lineHeight: '1.6'
    }
  };

  return (
    <div>
      <div style={styles.header}>
        <h1 style={styles.title}>Chi tiết sản phẩm</h1>
        <div style={styles.actions}>
          <Button variant="outline" onClick={() => navigate(`/seller/products/edit/${product.id}`)}>
            Chỉnh sửa
          </Button>
          <Button variant="primary" onClick={() => navigate('/seller/products')}>
            Quay lại
          </Button>
        </div>
      </div>

      <div style={styles.container}>
        <div style={styles.main}>
          {/* Image Gallery */}
          <div style={styles.imageGallery}>
            <div style={styles.mainImage}>
              📷 Hình ảnh sản phẩm
            </div>
            <div style={styles.thumbnailList}>
              <div style={styles.thumbnail}></div>
              <div style={styles.thumbnail}></div>
              <div style={styles.thumbnail}></div>
              <div style={styles.thumbnail}></div>
            </div>
          </div>

          {/* Product Info */}
          <div style={styles.info}>
            <span style={styles.statusBadge}>
              {product.available ? 'Đang cho thuê' : 'Tạm ngưng'}
            </span>
            <h2 style={styles.productName}>{product.name}</h2>
            <div style={styles.productId}>Mã SP: {product.id}</div>

            <div style={styles.priceSection}>
              <div style={styles.price}>{product.price.toLocaleString()}đ</div>
              <div style={styles.deposit}>Tiền cọc: {product.deposit}%</div>
            </div>

            <div style={styles.stats}>
              <div style={styles.statItem}>
                <div style={styles.statValue}>{product.totalReviews || 0}</div>
                <div style={styles.statLabel}>Lượt thuê</div>
              </div>
              <div style={styles.statItem}>
                <div style={styles.statValue}>4.8</div>
                <div style={styles.statLabel}>Đánh giá</div>
              </div>
              <div style={styles.statItem}>
                <div style={styles.statValue}>{product.quantity || 3}</div>
                <div style={styles.statLabel}>Tồn kho</div>
              </div>
            </div>

            <div style={styles.infoRow}>
              <div style={styles.infoLabel}>Danh mục:</div>
              <div style={styles.infoValue}>
                {product.category === 'dress' ? 'Váy dạ hội' :
                 product.category === 'cosplay' ? 'Cosplay' : 'Áo dài'}
              </div>
            </div>
            <div style={styles.infoRow}>
              <div style={styles.infoLabel}>Shop:</div>
              <div style={styles.infoValue}>{product.shopName}</div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div>
          <div style={styles.tabs}>
            <div 
              style={{...styles.tab, ...(activeTab === 'info' ? styles.activeTab : {})}}
              onClick={() => setActiveTab('info')}
            >
              Thông tin chi tiết
            </div>
            <div 
              style={{...styles.tab, ...(activeTab === 'size' ? styles.activeTab : {})}}
              onClick={() => setActiveTab('size')}
            >
              Kích thước
            </div>
            <div 
              style={{...styles.tab, ...(activeTab === 'reviews' ? styles.activeTab : {})}}
              onClick={() => setActiveTab('reviews')}
            >
              Đánh giá
            </div>
          </div>

          <div style={styles.tabContent}>
            {activeTab === 'info' && (
              <div style={styles.infoGrid}>
                <div>
                  <div style={styles.infoRow}>
                    <div style={styles.infoLabel}>Mô tả:</div>
                    <div style={styles.infoValue}>{product.description}</div>
                  </div>
                  <div style={styles.infoRow}>
                    <div style={styles.infoLabel}>Chất liệu:</div>
                    <div style={styles.infoValue}>{product.material || 'Chưa cập nhật'}</div>
                  </div>
                  <div style={styles.infoRow}>
                    <div style={styles.infoLabel}>Phong cách:</div>
                    <div style={styles.infoValue}>{product.style || 'Chưa cập nhật'}</div>
                  </div>
                </div>
                <div>
                  <div style={styles.infoRow}>
                    <div style={styles.infoLabel}>Phù hợp:</div>
                    <div style={styles.infoValue}>
                      {product.occasion?.join(', ') || 'Chưa cập nhật'}
                    </div>
                  </div>
                  <div style={styles.infoRow}>
                    <div style={styles.infoLabel}>Màu sắc:</div>
                    <div style={styles.infoValue}>
                      {product.colors?.join(', ') || 'Chưa cập nhật'}
                    </div>
                  </div>
                  <div style={styles.infoRow}>
                    <div style={styles.infoLabel}>Ngày đăng:</div>
                    <div style={styles.infoValue}>
                      {new Date(product.createdAt).toLocaleDateString('vi-VN')}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'size' && (
              <div>
                <table style={styles.sizeTable}>
                  <thead>
                    <tr>
                      <th style={styles.th}>Size</th>
                      <th style={styles.th}>Chiều cao</th>
                      <th style={styles.th}>Cân nặng</th>
                      <th style={styles.th}>Ngực</th>
                      <th style={styles.th}>Eo</th>
                      <th style={styles.th}>Hông</th>
                      <th style={styles.th}>Trạng thái</th>
                    </tr>
                  </thead>
                  <tbody>
                    {product.sizes?.map((size, index) => (
                      <tr key={index}>
                        <td style={styles.td}><strong>{size.size}</strong></td>
                        <td style={styles.td}>{size.height || '1m50-1m55'}</td>
                        <td style={styles.td}>{size.weight || '40-45kg'}</td>
                        <td style={styles.td}>{size.chest || '80-84'} cm</td>
                        <td style={styles.td}>{size.waist || '60-64'} cm</td>
                        <td style={styles.td}>{size.hip || '86-90'} cm</td>
                        <td style={styles.td}>
                          <span style={{
                            padding: '4px 8px',
                            borderRadius: '4px',
                            fontSize: '12px',
                            backgroundColor: size.available ? '#E8F5E9' : '#FFEBEE',
                            color: size.available ? '#4CAF50' : '#F44336'
                          }}>
                            {size.available ? 'Còn' : 'Hết'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div>
                <div style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '20px' }}>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '48px', fontWeight: 'bold', color: '#4DB8FF' }}>4.8</div>
                    <Rating value={4.8} />
                    <div style={{ fontSize: '14px', color: '#666' }}>123 đánh giá</div>
                  </div>
                  <div style={{ flex: 1 }}>
                    {[5,4,3,2,1].map(star => (
                      <div key={star} style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '5px' }}>
                        <span style={{ width: '30px' }}>{star}★</span>
                        <div style={{
                          flex: 1,
                          height: '8px',
                          backgroundColor: '#f0f0f0',
                          borderRadius: '4px',
                          overflow: 'hidden'
                        }}>
                          <div style={{
                            width: `${star === 5 ? 70 : star === 4 ? 20 : 5}%`,
                            height: '100%',
                            backgroundColor: '#FFC107'
                          }} />
                        </div>
                        <span style={{ width: '40px', color: '#666' }}>{star === 5 ? 86 : star === 4 ? 25 : 12}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div style={styles.reviewItem}>
                  <div style={styles.reviewHeader}>
                    <span style={styles.reviewer}>Nguyễn Thị Thu Hương</span>
                    <span style={styles.reviewDate}>15/03/2024</span>
                  </div>
                  <Rating value={5} size="sm" />
                  <div style={styles.reviewContent}>
                    Váy rất đẹp, chất vải sang, mặc lên cực kỳ ưng. Shop giao hàng nhanh, đồ sạch sẽ thơm tho.
                  </div>
                </div>

                <div style={styles.reviewItem}>
                  <div style={styles.reviewHeader}>
                    <span style={styles.reviewer}>Ngô Hằng</span>
                    <span style={styles.reviewDate}>10/03/2024</span>
                  </div>
                  <Rating value={5} size="sm" />
                  <div style={styles.reviewContent}>
                    Cosplay chuẩn từng chi tiết, có đủ phụ kiện. Đi event được nhiều bạn khen!
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;