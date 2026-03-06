import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

const ShopApprovalPage = () => {
  const navigate = useNavigate();
  const [pendingShops, setPendingShops] = useState([]);
  const [selectedShop, setSelectedShop] = useState(null);
  const [rejectionReason, setRejectionReason] = useState('');

  useEffect(() => {
    // Mock data
    setPendingShops([
      {
        id: 103,
        shopName: 'Áo Dài Xinh',
        ownerName: 'Lê Thị Mai',
        email: 'aodaixinh@email.com',
        phone: '0934567890',
        address: '123 Nguyễn Văn Linh, Đà Nẵng',
        taxCode: '123456789',
        description: 'Chuyên cho thuê áo dài truyền thống và cách tân',
        documents: [
          { name: 'CMND/CCCD', url: '#' },
          { name: 'Giấy đăng ký kinh doanh', url: '#' }
        ],
        submittedAt: '14/03/2024 09:30',
        status: 'pending'
      },
      {
        id: 105,
        shopName: 'Vintage Rental',
        ownerName: 'Nguyễn Thị Hồng',
        email: 'vintage@email.com',
        phone: '0956789012',
        address: '45 Lê Lợi, Hà Nội',
        taxCode: '987654321',
        description: 'Cho thuê trang phục vintage, phong cách cổ điển',
        documents: [
          { name: 'CMND/CCCD', url: '#' },
          { name: 'Giấy đăng ký kinh doanh', url: '#' }
        ],
        submittedAt: '13/03/2024 14:20',
        status: 'pending'
      },
      {
        id: 106,
        shopName: 'Cosplay Đà Nẵng',
        ownerName: 'Trần Văn Hùng',
        email: 'cosplay.dn@email.com',
        phone: '0967890123',
        address: '78 Bạch Đằng, Đà Nẵng',
        taxCode: '456789123',
        description: 'Shop chuyên cosplay các nhân vật anime, game',
        documents: [
          { name: 'CMND/CCCD', url: '#' },
          { name: 'Giấy đăng ký kinh doanh', url: '#' }
        ],
        submittedAt: '12/03/2024 10:15',
        status: 'pending'
      }
    ]);
  }, []);

  const handleApprove = (shopId) => {
    if (window.confirm('Xác nhận duyệt shop này?')) {
      setPendingShops(pendingShops.filter(shop => shop.id !== shopId));
      setSelectedShop(null);
      alert('Đã duyệt shop thành công!');
    }
  };

  const handleReject = (shopId) => {
    if (!rejectionReason.trim()) {
      alert('Vui lòng nhập lý do từ chối');
      return;
    }
    
    if (window.confirm('Xác nhận từ chối shop này?')) {
      setPendingShops(pendingShops.filter(shop => shop.id !== shopId));
      setSelectedShop(null);
      setRejectionReason('');
      alert('Đã từ chối shop!');
    }
  };

  const styles = {
    container: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '20px'
    },
    listCard: {
      backgroundColor: '#fff',
      borderRadius: '8px',
      padding: '20px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    },
    detailCard: {
      backgroundColor: '#fff',
      borderRadius: '8px',
      padding: '20px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      height: 'fit-content'
    },
    title: {
      fontSize: '20px',
      fontWeight: 'bold',
      marginBottom: '20px'
    },
    shopItem: {
      padding: '15px',
      border: '1px solid #e0e0e0',
      borderRadius: '4px',
      marginBottom: '10px',
      cursor: 'pointer',
      transition: 'all 0.2s'
    },
    selectedItem: {
      borderColor: '#4DB8FF',
      backgroundColor: '#fff5f5'
    },
    shopName: {
      fontSize: '16px',
      fontWeight: 'bold',
      marginBottom: '5px'
    },
    shopOwner: {
      fontSize: '14px',
      color: '#666',
      marginBottom: '5px'
    },
    shopDate: {
      fontSize: '12px',
      color: '#999'
    },
    badge: {
      display: 'inline-block',
      padding: '4px 8px',
      borderRadius: '4px',
      fontSize: '11px',
      backgroundColor: '#FFF3CD',
      color: '#FFC107',
      marginTop: '5px'
    },
    section: {
      marginBottom: '25px'
    },
    sectionTitle: {
      fontSize: '16px',
      fontWeight: 'bold',
      marginBottom: '15px',
      paddingBottom: '5px',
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
    documentList: {
      listStyle: 'none',
      padding: 0
    },
    documentItem: {
      padding: '10px',
      backgroundColor: '#f5f5f5',
      borderRadius: '4px',
      marginBottom: '5px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    },
    documentLink: {
      color: '#4DB8FF',
      textDecoration: 'none'
    },
    rejectionInput: {
      width: '100%',
      padding: '10px',
      border: '1px solid #e0e0e0',
      borderRadius: '4px',
      marginBottom: '10px',
      resize: 'vertical'
    },
    buttonGroup: {
      display: 'flex',
      gap: '10px',
      marginTop: '20px'
    },
    emptyState: {
      textAlign: 'center',
      padding: '40px 20px',
      color: '#999'
    }
  };

  return (
    <div>
      <h1 style={styles.title}>Duyệt Shop mới</h1>

      <div style={styles.container}>
        {/* Shop List */}
        <div style={styles.listCard}>
          <h2 style={{ fontSize: '18px', marginBottom: '15px' }}>
            Danh sách chờ duyệt ({pendingShops.length})
          </h2>
          
          {pendingShops.length > 0 ? (
            pendingShops.map(shop => (
              <div
                key={shop.id}
                style={{
                  ...styles.shopItem,
                  ...(selectedShop?.id === shop.id ? styles.selectedItem : {})
                }}
                onClick={() => setSelectedShop(shop)}
              >
                <div style={styles.shopName}>{shop.shopName}</div>
                <div style={styles.shopOwner}>Chủ: {shop.ownerName}</div>
                <div style={styles.shopDate}>Đăng ký: {shop.submittedAt}</div>
                <span style={styles.badge}>Chờ duyệt</span>
              </div>
            ))
          ) : (
            <div style={styles.emptyState}>
              <p>Không có shop nào chờ duyệt</p>
            </div>
          )}
        </div>

        {/* Shop Details */}
        <div style={styles.detailCard}>
          {selectedShop ? (
            <div>
              <h2 style={{ fontSize: '18px', marginBottom: '20px' }}>
                Thông tin chi tiết
              </h2>

              <div style={styles.section}>
                <h3 style={styles.sectionTitle}>Thông tin cơ bản</h3>
                <div style={styles.infoRow}>
                  <span style={styles.infoLabel}>Tên shop:</span>
                  <span style={styles.infoValue}>{selectedShop.shopName}</span>
                </div>
                <div style={styles.infoRow}>
                  <span style={styles.infoLabel}>Chủ shop:</span>
                  <span style={styles.infoValue}>{selectedShop.ownerName}</span>
                </div>
                <div style={styles.infoRow}>
                  <span style={styles.infoLabel}>Email:</span>
                  <span style={styles.infoValue}>{selectedShop.email}</span>
                </div>
                <div style={styles.infoRow}>
                  <span style={styles.infoLabel}>SĐT:</span>
                  <span style={styles.infoValue}>{selectedShop.phone}</span>
                </div>
                <div style={styles.infoRow}>
                  <span style={styles.infoLabel}>Mã số thuế:</span>
                  <span style={styles.infoValue}>{selectedShop.taxCode}</span>
                </div>
                <div style={styles.infoRow}>
                  <span style={styles.infoLabel}>Địa chỉ:</span>
                  <span style={styles.infoValue}>{selectedShop.address}</span>
                </div>
              </div>

              <div style={styles.section}>
                <h3 style={styles.sectionTitle}>Mô tả shop</h3>
                <p style={{ lineHeight: '1.6', color: '#666' }}>
                  {selectedShop.description}
                </p>
              </div>

              <div style={styles.section}>
                <h3 style={styles.sectionTitle}>Tài liệu đính kèm</h3>
                <ul style={styles.documentList}>
                  {selectedShop.documents.map((doc, index) => (
                    <li key={index} style={styles.documentItem}>
                      <span>{doc.name}</span>
                      <a href={doc.url} style={styles.documentLink} target="_blank" rel="noreferrer">
                        Xem
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div style={styles.section}>
                <h3 style={styles.sectionTitle}>Lý do từ chối (nếu có)</h3>
                <textarea
                  placeholder="Nhập lý do nếu từ chối shop..."
                  style={styles.rejectionInput}
                  rows={3}
                  value={rejectionReason}
                  onChange={(e) => setRejectionReason(e.target.value)}
                />
              </div>

              <div style={styles.buttonGroup}>
                <Button 
                  variant="primary" 
                  onClick={() => handleApprove(selectedShop.id)}
                >
                  ✓ Duyệt shop
                </Button>
                <Button 
                  variant="outline" 
                  style={{ color: '#F44336' }}
                  onClick={() => handleReject(selectedShop.id)}
                >
                  ✗ Từ chối
                </Button>
                <Button 
                  variant="text" 
                  onClick={() => setSelectedShop(null)}
                >
                  Hủy
                </Button>
              </div>
            </div>
          ) : (
            <div style={styles.emptyState}>
              <p>Chọn một shop để xem chi tiết</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ShopApprovalPage;