import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

const ShopsPage = () => {
  const [shops, setShops] = useState([]);
  const [filteredShops, setFilteredShops] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  useEffect(() => {
    // Mock data
    setShops([
      {
        id: 101,
        shopName: 'Minh Anh Style',
        ownerName: 'Bích Nhân',
        email: 'minhanh.style@email.com',
        phone: '0912345678',
        address: 'Hà Nội',
        status: 'active',
        joinDate: '15/01/2024',
        totalProducts: 45,
        totalOrders: 156,
        revenue: 32450000,
        rating: 4.8
      },
      {
        id: 102,
        shopName: 'Cosplay Factory',
        ownerName: 'Trần Văn Nam',
        email: 'cosplay.factory@email.com',
        phone: '0923456789',
        address: 'TP.HCM',
        status: 'active',
        joinDate: '20/02/2024',
        totalProducts: 32,
        totalOrders: 89,
        revenue: 25600000,
        rating: 4.9
      },
      {
        id: 103,
        shopName: 'Áo Dài Xinh',
        ownerName: 'Lê Thị Mai',
        email: 'aodaixinh@email.com',
        phone: '0934567890',
        address: 'Đà Nẵng',
        status: 'pending',
        joinDate: '14/03/2024',
        totalProducts: 0,
        totalOrders: 0,
        revenue: 0,
        rating: 0
      },
      {
        id: 104,
        shopName: 'Váy Đẹp Sài Gòn',
        ownerName: 'Phạm Văn An',
        email: 'vaydep@email.com',
        phone: '0945678901',
        address: 'TP.HCM',
        status: 'suspended',
        joinDate: '10/01/2024',
        totalProducts: 23,
        totalOrders: 67,
        revenue: 12300000,
        rating: 3.5
      },
      {
        id: 105,
        shopName: 'Vintage Rental',
        ownerName: 'Nguyễn Thị Hồng',
        email: 'vintage@email.com',
        phone: '0956789012',
        address: 'Hà Nội',
        status: 'pending',
        joinDate: '13/03/2024',
        totalProducts: 0,
        totalOrders: 0,
        revenue: 0,
        rating: 0
      }
    ]);
  }, []);

  useEffect(() => {
    let filtered = [...shops];
    
    if (searchQuery) {
      filtered = filtered.filter(shop => 
        shop.shopName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        shop.ownerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        shop.email.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    if (statusFilter !== 'all') {
      filtered = filtered.filter(shop => shop.status === statusFilter);
    }
    
    setFilteredShops(filtered);
  }, [searchQuery, statusFilter, shops]);

  const handleStatusChange = (shopId, newStatus) => {
    setShops(shops.map(shop => 
      shop.id === shopId ? { ...shop, status: newStatus } : shop
    ));
  };

  const getStatusBadge = (status) => {
    const badges = {
      active: { color: '#4CAF50', bg: '#E8F5E9', text: 'Hoạt động' },
      pending: { color: '#FFC107', bg: '#FFF3CD', text: 'Chờ duyệt' },
      suspended: { color: '#F44336', bg: '#FFEBEE', text: 'Tạm khóa' },
      rejected: { color: '#9E9E9E', bg: '#F5F5F5', text: 'Từ chối' }
    };
    return badges[status] || { color: '#666', bg: '#F5F5F5', text: status };
  };

  const styles = {
    container: {
      backgroundColor: '#fff',
      borderRadius: '8px',
      padding: '20px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    },
    header: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '20px'
    },
    title: {
      fontSize: '24px',
      fontWeight: 'bold'
    },
    filters: {
      display: 'flex',
      gap: '15px',
      marginBottom: '20px',
      flexWrap: 'wrap'
    },
    searchBox: {
      flex: 1,
      minWidth: '300px'
    },
    filterTabs: {
      display: 'flex',
      gap: '10px'
    },
    filterTab: {
      padding: '8px 16px',
      borderRadius: '4px',
      cursor: 'pointer',
      backgroundColor: '#f5f5f5',
      whiteSpace: 'nowrap'
    },
    activeFilter: {
      backgroundColor: '#4DB8FF',
      color: '#fff'
    },
    table: {
      width: '100%',
      borderCollapse: 'collapse'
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
    shopInfo: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px'
    },
    shopAvatar: {
      width: '40px',
      height: '40px',
      borderRadius: '50%',
      backgroundColor: '#f0f0f0',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '16px',
      fontWeight: 'bold',
      color: '#666'
    },
    statusBadge: {
      padding: '4px 8px',
      borderRadius: '4px',
      fontSize: '12px',
      fontWeight: '500',
      display: 'inline-block'
    },
    actions: {
      display: 'flex',
      gap: '5px'
    },
    actionButton: {
      padding: '4px 8px',
      borderRadius: '4px',
      border: '1px solid #e0e0e0',
      backgroundColor: '#fff',
      cursor: 'pointer',
      fontSize: '12px'
    },
    pagination: {
      display: 'flex',
      justifyContent: 'center',
      gap: '10px',
      marginTop: '20px'
    },
    pageButton: {
      padding: '8px 12px',
      border: '1px solid #e0e0e0',
      borderRadius: '4px',
      cursor: 'pointer',
      backgroundColor: '#fff'
    },
    activePage: {
      backgroundColor: '#4DB8FF',
      color: '#fff',
      borderColor: '#4DB8FF'
    }
  };

  return (
    <div>
      <div style={styles.header}>
        <h1 style={styles.title}>Quản lý Shop</h1>
        <Button variant="primary" onClick={() => window.location.href='/admin/shops/export'}>
          Xuất danh sách
        </Button>
      </div>

      <div style={styles.container}>
        {/* Filters */}
        <div style={styles.filters}>
          <div style={styles.searchBox}>
            <Input
              placeholder="Tìm kiếm theo tên shop, chủ shop, email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div style={styles.filterTabs}>
            <button 
              style={{...styles.filterTab, ...(statusFilter === 'all' ? styles.activeFilter : {})}}
              onClick={() => setStatusFilter('all')}
            >
              Tất cả
            </button>
            <button 
              style={{...styles.filterTab, ...(statusFilter === 'active' ? styles.activeFilter : {})}}
              onClick={() => setStatusFilter('active')}
            >
              Hoạt động
            </button>
            <button 
              style={{...styles.filterTab, ...(statusFilter === 'pending' ? styles.activeFilter : {})}}
              onClick={() => setStatusFilter('pending')}
            >
              Chờ duyệt
            </button>
            <button 
              style={{...styles.filterTab, ...(statusFilter === 'suspended' ? styles.activeFilter : {})}}
              onClick={() => setStatusFilter('suspended')}
            >
              Tạm khóa
            </button>
          </div>
        </div>

        {/* Shops Table */}
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Shop</th>
              <th style={styles.th}>Chủ shop</th>
              <th style={styles.th}>Liên hệ</th>
              <th style={styles.th}>Sản phẩm</th>
              <th style={styles.th}>Doanh thu</th>
              <th style={styles.th}>Đánh giá</th>
              <th style={styles.th}>Trạng thái</th>
              <th style={styles.th}>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {filteredShops.map(shop => {
              const status = getStatusBadge(shop.status);
              return (
                <tr key={shop.id}>
                  <td style={styles.td}>
                    <div style={styles.shopInfo}>
                      <div style={styles.shopAvatar}>
                        {shop.shopName.charAt(0)}
                      </div>
                      <div>
                        <div style={{ fontWeight: 'bold' }}>{shop.shopName}</div>
                        <div style={{ fontSize: '11px', color: '#666' }}>ID: {shop.id}</div>
                      </div>
                    </div>
                  </td>
                  <td style={styles.td}>{shop.ownerName}</td>
                  <td style={styles.td}>
                    <div>{shop.email}</div>
                    <div style={{ fontSize: '11px', color: '#666' }}>{shop.phone}</div>
                  </td>
                  <td style={styles.td}>{shop.totalProducts}</td>
                  <td style={styles.td}>{shop.revenue.toLocaleString()}đ</td>
                  <td style={styles.td}>
                    {shop.rating > 0 ? (
                      <span style={{ color: '#FFC107' }}>{'★'.repeat(Math.floor(shop.rating))}</span>
                    ) : 'Chưa có'}
                  </td>
                  <td style={styles.td}>
                    <span style={{...styles.statusBadge, backgroundColor: status.bg, color: status.color}}>
                      {status.text}
                    </span>
                  </td>
                  <td style={styles.td}>
                    <div style={styles.actions}>
                      <Link to={`/admin/shops/${shop.id}`}>
                        <button style={styles.actionButton}>Chi tiết</button>
                      </Link>
                      {shop.status === 'pending' && (
                        <>
                          <button 
                            style={{...styles.actionButton, backgroundColor: '#4CAF50', color: '#fff'}}
                            onClick={() => handleStatusChange(shop.id, 'active')}
                          >
                            Duyệt
                          </button>
                          <button 
                            style={{...styles.actionButton, backgroundColor: '#F44336', color: '#fff'}}
                            onClick={() => handleStatusChange(shop.id, 'rejected')}
                          >
                            Từ chối
                          </button>
                        </>
                      )}
                      {shop.status === 'active' && (
                        <button 
                          style={{...styles.actionButton, color: '#F44336'}}
                          onClick={() => handleStatusChange(shop.id, 'suspended')}
                        >
                          Khóa
                        </button>
                      )}
                      {shop.status === 'suspended' && (
                        <button 
                          style={{...styles.actionButton, color: '#4CAF50'}}
                          onClick={() => handleStatusChange(shop.id, 'active')}
                        >
                          Mở khóa
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {/* Pagination */}
        <div style={styles.pagination}>
          <button style={styles.pageButton}>‹</button>
          <button style={{...styles.pageButton, ...styles.activePage}}>1</button>
          <button style={styles.pageButton}>2</button>
          <button style={styles.pageButton}>3</button>
          <button style={styles.pageButton}>4</button>
          <button style={styles.pageButton}>5</button>
          <button style={styles.pageButton}>›</button>
        </div>
      </div>
    </div>
  );
};

export default ShopsPage;