import React, { useState } from 'react';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Modal from '../../components/ui/Modal';

const AddressBookPage = () => {
  const [addresses, setAddresses] = useState([
    {
      id: 1,
      name: 'Nguyễn Thị Thu Hương',
      phone: '0901234567',
      address: '123 Nguyễn Văn Cừ',
      ward: 'Phường 2',
      district: 'Quận 5',
      city: 'TP.HCM',
      isDefault: true
    },
    {
      id: 2,
      name: 'Nguyễn Thị Thu Hương',
      phone: '0901234567',
      address: '45 Lê Lợi',
      ward: 'Phường Bến Nghé',
      district: 'Quận 1',
      city: 'TP.HCM',
      isDefault: false
    }
  ]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);

  const handleSetDefault = (id) => {
    setAddresses(addresses.map(addr => ({
      ...addr,
      isDefault: addr.id === id
    })));
  };

  const handleDelete = (id) => {
    if (window.confirm('Bạn có chắc muốn xóa địa chỉ này?')) {
      setAddresses(addresses.filter(addr => addr.id !== id));
    }
  };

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
    addressCard: {
      backgroundColor: '#fff',
      borderRadius: '8px',
      padding: '20px',
      marginBottom: '15px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      position: 'relative'
    },
    defaultBadge: {
      position: 'absolute',
      top: '20px',
      right: '20px',
      backgroundColor: '#4DB8FF',
      color: '#fff',
      padding: '4px 8px',
      borderRadius: '4px',
      fontSize: '12px'
    },
    name: {
      fontSize: '16px',
      fontWeight: 'bold',
      marginBottom: '5px'
    },
    phone: {
      fontSize: '14px',
      color: '#666',
      marginBottom: '5px'
    },
    address: {
      fontSize: '14px',
      color: '#666',
      marginBottom: '15px',
      lineHeight: '1.6'
    },
    actions: {
      display: 'flex',
      gap: '15px',
      marginTop: '15px'
    },
    actionButton: {
      color: '#666',
      cursor: 'pointer',
      fontSize: '14px'
    },
    defaultButton: {
      color: '#4DB8FF',
      cursor: 'pointer',
      fontSize: '14px'
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Sổ địa chỉ</h1>
        <Button variant="primary" onClick={() => setShowAddModal(true)}>
          + Thêm địa chỉ mới
        </Button>
      </div>

      {addresses.map(addr => (
        <div key={addr.id} style={styles.addressCard}>
          {addr.isDefault && <span style={styles.defaultBadge}>Mặc định</span>}
          <div style={styles.name}>{addr.name}</div>
          <div style={styles.phone}>{addr.phone}</div>
          <div style={styles.address}>
            {addr.address}, {addr.ward}, {addr.district}, {addr.city}
          </div>
          <div style={styles.actions}>
            <button 
              style={styles.actionButton}
              onClick={() => setEditingAddress(addr)}
            >
              Sửa
            </button>
            <button 
              style={styles.actionButton}
              onClick={() => handleDelete(addr.id)}
            >
              Xóa
            </button>
            {!addr.isDefault && (
              <button 
                style={styles.defaultButton}
                onClick={() => handleSetDefault(addr.id)}
              >
                Đặt làm mặc định
              </button>
            )}
          </div>
        </div>
      ))}

      {/* Add/Edit Address Modal */}
      <Modal
        isOpen={showAddModal || editingAddress}
        onClose={() => {
          setShowAddModal(false);
          setEditingAddress(null);
        }}
        title={editingAddress ? 'Sửa địa chỉ' : 'Thêm địa chỉ mới'}
      >
        <form>
          <Input label="Họ và tên" placeholder="Nhập họ tên" required />
          <Input label="Số điện thoại" placeholder="Nhập số điện thoại" required />
          <Input label="Địa chỉ" placeholder="Số nhà, tên đường" required />
          <Input label="Phường/Xã" placeholder="Nhập phường/xã" required />
          <Input label="Quận/Huyện" placeholder="Nhập quận/huyện" required />
          <Input label="Tỉnh/Thành phố" placeholder="Nhập tỉnh/thành phố" required />
          
          <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
            <Button type="submit" variant="primary" fullWidth>
              {editingAddress ? 'Cập nhật' : 'Thêm mới'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default AddressBookPage;