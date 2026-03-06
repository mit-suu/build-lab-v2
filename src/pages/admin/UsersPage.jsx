import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

const UsersPage = () => {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  useEffect(() => {
    // Mock data
    setUsers([
      {
        id: 1,
        name: 'Nguyễn Thị Thu Hương',
        email: 'huong.nguyen@email.com',
        phone: '0901234567',
        role: 'buyer',
        status: 'active',
        joinDate: '15/01/2024',
        totalOrders: 3,
        totalSpent: 2850000,
        lastActive: '15/03/2024'
      },
      {
        id: 2,
        name: 'Ngô Hằng',
        email: 'hang.ngo@email.com',
        phone: '0907654321',
        role: 'buyer',
        status: 'active',
        joinDate: '20/01/2024',
        totalOrders: 2,
        totalSpent: 3820000,
        lastActive: '14/03/2024'
      },
      {
        id: 101,
        name: 'Bích Nhân',
        email: 'minhanh.style@email.com',
        phone: '0912345678',
        role: 'seller',
        shopName: 'Minh Anh Style',
        status: 'active',
        joinDate: '15/01/2024',
        totalOrders: 156,
        revenue: 32450000,
        lastActive: '15/03/2024'
      },
      {
        id: 102,
        name: 'Trần Văn Nam',
        email: 'cosplay.factory@email.com',
        phone: '0923456789',
        role: 'seller',
        shopName: 'Cosplay Factory',
        status: 'active',
        joinDate: '20/02/2024',
        totalOrders: 89,
        revenue: 25600000,
        lastActive: '15/03/2024'
      },
      {
        id: 3,
        name: 'Lê Văn Nam',
        email: 'nam.le@email.com',
        phone: '0934567890',
        role: 'buyer',
        status: 'inactive',
        joinDate: '05/02/2024',
        totalOrders: 1,
        totalSpent: 980000,
        lastActive: '01/03/2024'
      },
      {
        id: 4,
        name: 'Phạm Thị Lan',
        email: 'lan.pham@email.com',
        phone: '0945678901',
        role: 'buyer',
        status: 'banned',
        joinDate: '10/01/2024',
        totalOrders: 0,
        totalSpent: 0,
        lastActive: '20/02/2024',
        banReason: 'Spam bình luận'
      }
    ]);
  }, []);

  useEffect(() => {
    let filtered = [...users];
    
    if (searchQuery) {
      filtered = filtered.filter(user => 
        user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.phone.includes(searchQuery)
      );
    }
    
    if (roleFilter !== 'all') {
      filtered = filtered.filter(user => user.role === roleFilter);
    }
    
    if (statusFilter !== 'all') {
      filtered = filtered.filter(user => user.status === statusFilter);
    }
    
    setFilteredUsers(filtered);
  }, [searchQuery, roleFilter, statusFilter, users]);

  const handleStatusChange = (userId, newStatus) => {
    setUsers(users.map(user => 
      user.id === userId ? { ...user, status: newStatus } : user
    ));
  };

  const getStatusBadge = (status) => {
    const badges = {
      active: { color: '#4CAF50', bg: '#E8F5E9', text: 'Hoạt động' },
      inactive: { color: '#9E9E9E', bg: '#F5F5F5', text: 'Không hoạt động' },
      banned: { color: '#F44336', bg: '#FFEBEE', text: 'Đã khóa' }
    };
    return badges[status] || { color: '#666', bg: '#F5F5F5', text: status };
  };

  const getRoleBadge = (role) => {
    const badges = {
      buyer: { color: '#2196F3', bg: '#E3F2FD', text: 'Người dùng' },
      seller: { color: '#FF9800', bg: '#FFF3E0', text: 'Chủ shop' },
      admin: { color: '#F44336', bg: '#FFEBEE', text: 'Admin' }
    };
    return badges[role] || { color: '#666', bg: '#F5F5F5', text: role };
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
    stats: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: '15px',
      marginBottom: '20px'
    },
    statCard: {
      backgroundColor: '#f5f5f5',
      borderRadius: '8px',
      padding: '15px',
      textAlign: 'center'
    },
    statValue: {
      fontSize: '24px',
      fontWeight: 'bold',
      color: '#4DB8FF',
      marginBottom: '5px'
    },
    statLabel: {
      fontSize: '12px',
      color: '#666'
    },
    filters: {
      display: 'flex',
      gap: '15px',
      marginBottom: '20px',
      flexWrap: 'wrap'
    },
    searchBox: {
      flex: 1,
      minWidth: '250px'
    },
    filterTabs: {
      display: 'flex',
      gap: '10px',
      flexWrap: 'wrap'
    },
    filterSelect: {
      padding: '8px 12px',
      border: '1px solid #e0e0e0',
      borderRadius: '4px',
      backgroundColor: '#fff',
      minWidth: '140px'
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
    userInfo: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px'
    },
    userAvatar: {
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
      fontSize: '11px',
      fontWeight: '500',
      display: 'inline-block'
    },
    roleBadge: {
      padding: '4px 8px',
      borderRadius: '4px',
      fontSize: '11px',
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

  // Calculate stats
  const totalUsers = users.length;
  const activeUsers = users.filter(u => u.status === 'active').length;
  const totalBuyers = users.filter(u => u.role === 'buyer').length;
  const totalSellers = users.filter(u => u.role === 'seller').length;

  return (
    <div>
      <div style={styles.header}>
        <h1 style={styles.title}>Quản lý người dùng</h1>
        <Button variant="primary">Gửi thông báo</Button>
      </div>

      {/* Stats */}
      <div style={styles.stats}>
        <div style={styles.statCard}>
          <div style={styles.statValue}>{totalUsers}</div>
          <div style={styles.statLabel}>Tổng người dùng</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statValue}>{activeUsers}</div>
          <div style={styles.statLabel}>Đang hoạt động</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statValue}>{totalBuyers}</div>
          <div style={styles.statLabel}>Người thuê</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statValue}>{totalSellers}</div>
          <div style={styles.statLabel}>Chủ shop</div>
        </div>
      </div>

      <div style={styles.container}>
        {/* Filters */}
        <div style={styles.filters}>
          <div style={styles.searchBox}>
            <Input
              placeholder="Tìm kiếm theo tên, email, SĐT..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <select 
            style={styles.filterSelect}
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
          >
            <option value="all">Tất cả vai trò</option>
            <option value="buyer">Người thuê</option>
            <option value="seller">Chủ shop</option>
            <option value="admin">Admin</option>
          </select>
          <select 
            style={styles.filterSelect}
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">Tất cả trạng thái</option>
            <option value="active">Hoạt động</option>
            <option value="inactive">Không hoạt động</option>
            <option value="banned">Đã khóa</option>
          </select>
        </div>

        {/* Users Table */}
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Người dùng</th>
              <th style={styles.th}>Liên hệ</th>
              <th style={styles.th}>Vai trò</th>
              <th style={styles.th}>Hoạt động</th>
              <th style={styles.th}>Trạng thái</th>
              <th style={styles.th}>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map(user => {
              const status = getStatusBadge(user.status);
              const role = getRoleBadge(user.role);
              return (
                <tr key={user.id}>
                  <td style={styles.td}>
                    <div style={styles.userInfo}>
                      <div style={styles.userAvatar}>
                        {user.name.charAt(0)}
                      </div>
                      <div>
                        <div style={{ fontWeight: 'bold' }}>{user.name}</div>
                        <div style={{ fontSize: '11px', color: '#666' }}>ID: {user.id}</div>
                        {user.shopName && (
                          <div style={{ fontSize: '11px', color: '#4DB8FF' }}>{user.shopName}</div>
                        )}
                      </div>
                    </div>
                  </td>
                  <td style={styles.td}>
                    <div>{user.email}</div>
                    <div style={{ fontSize: '11px', color: '#666' }}>{user.phone}</div>
                  </td>
                  <td style={styles.td}>
                    <span style={{...styles.roleBadge, backgroundColor: role.bg, color: role.color}}>
                      {role.text}
                    </span>
                  </td>
                  <td style={styles.td}>
                    {user.role === 'buyer' ? (
                      <>
                        <div>{user.totalOrders} đơn</div>
                        <div style={{ fontSize: '11px', color: '#666' }}>
                          {user.totalSpent.toLocaleString()}đ
                        </div>
                      </>
                    ) : (
                      <>
                        <div>{user.totalOrders} đơn</div>
                        <div style={{ fontSize: '11px', color: '#666' }}>
                          {user.revenue?.toLocaleString()}đ
                        </div>
                      </>
                    )}
                  </td>
                  <td style={styles.td}>
                    <span style={{...styles.statusBadge, backgroundColor: status.bg, color: status.color}}>
                      {status.text}
                    </span>
                    {user.status === 'banned' && user.banReason && (
                      <div style={{ fontSize: '10px', color: '#999', marginTop: '3px' }}>
                        {user.banReason}
                      </div>
                    )}
                  </td>
                  <td style={styles.td}>
                    <div style={styles.actions}>
                      <Link to={`/admin/users/${user.id}`}>
                        <button style={styles.actionButton}>Chi tiết</button>
                      </Link>
                      {user.status === 'active' && user.role !== 'admin' && (
                        <button 
                          style={{...styles.actionButton, color: '#F44336'}}
                          onClick={() => handleStatusChange(user.id, 'banned')}
                        >
                          Khóa
                        </button>
                      )}
                      {user.status === 'banned' && (
                        <button 
                          style={{...styles.actionButton, color: '#4CAF50'}}
                          onClick={() => handleStatusChange(user.id, 'active')}
                        >
                          Mở khóa
                        </button>
                      )}
                      {user.status === 'inactive' && (
                        <button 
                          style={{...styles.actionButton, color: '#4CAF50'}}
                          onClick={() => handleStatusChange(user.id, 'active')}
                        >
                          Kích hoạt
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

export default UsersPage;