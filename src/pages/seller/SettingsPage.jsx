import React, { useState } from 'react';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

const SettingsPage = () => {
  const [activeTab, setActiveTab] = useState('shop');
  const [shopInfo, setShopInfo] = useState({
    shopName: 'Minh Anh Style',
    ownerName: 'Bích Nhân',
    email: 'minhanh.style@email.com',
    phone: '0912345678',
    description: 'Chuyên cho thuê váy dạ hội, áo dài cao cấp tại Hà Nội',
    address: '78 Nguyễn Khang, Phường Yên Hòa, Quận Cầu Giấy, Hà Nội',
    taxCode: '0123456789',
    website: '',
    facebook: 'https://facebook.com/minhanhstyle',
    instagram: 'https://instagram.com/minhanhstyle'
  });

  const [shippingSettings, setShippingSettings] = useState({
    freeShipThreshold: 1000000,
    defaultShipFee: 30000,
    shipFeePerKm: 5000,
    maxShipDistance: 20,
    allowPickup: true,
    shippingPartners: ['GHN', 'GHTK', 'Viettel Post']
  });

  const [paymentSettings, setPaymentSettings] = useState({
    bankName: 'Vietcombank',
    bankAccount: '1234567890',
    bankHolder: 'CÔNG TY TNHH MINH ANH STYLE',
    momo: '0912345678',
    vnpay: true,
    cod: true
  });

  const [notificationSettings, setNotificationSettings] = useState({
    emailNewOrder: true,
    emailOrderUpdate: true,
    emailPayment: true,
    smsNewOrder: false,
    smsOrderUpdate: true,
    webNewOrder: true,
    webMessage: true
  });

  const [staff, setStaff] = useState([
    { id: 1, name: 'Nguyễn Văn An', email: 'an.nguyen@email.com', role: 'Quản lý kho', permissions: ['products', 'inventory'] },
    { id: 2, name: 'Trần Thị Bình', email: 'binh.tran@email.com', role: 'CSKH', permissions: ['orders', 'messages'] },
    { id: 3, name: 'Lê Văn Cường', email: 'cuong.le@email.com', role: 'Kế toán', permissions: ['finance'] }
  ]);

  const handleShopInfoChange = (e) => {
    setShopInfo({
      ...shopInfo,
      [e.target.name]: e.target.value
    });
  };

  const handleSave = () => {
    alert('Đã lưu cài đặt!');
  };

  const styles = {
    container: {
      backgroundColor: '#fff',
      borderRadius: '8px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    },
    tabs: {
      display: 'flex',
      borderBottom: '1px solid #e0e0e0',
      padding: '0 20px'
    },
    tab: {
      padding: '15px 20px',
      cursor: 'pointer',
      fontWeight: '500',
      color: '#666',
      borderBottom: '2px solid transparent'
    },
    activeTab: {
      color: '#4DB8FF',
      borderBottomColor: '#4DB8FF'
    },
    content: {
      padding: '30px'
    },
    section: {
      marginBottom: '30px'
    },
    sectionTitle: {
      fontSize: '18px',
      fontWeight: 'bold',
      marginBottom: '20px',
      paddingBottom: '10px',
      borderBottom: '1px solid #f0f0f0'
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      gap: '20px'
    },
    fullWidth: {
      gridColumn: '1 / -1'
    },
    toggleGroup: {
      display: 'flex',
      flexDirection: 'column',
      gap: '10px',
      marginTop: '10px'
    },
    toggleItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px'
    },
    toggleLabel: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      cursor: 'pointer'
    },
    staffTable: {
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
    roleBadge: {
      padding: '4px 8px',
      borderRadius: '4px',
      fontSize: '12px',
      backgroundColor: '#E3F2FD',
      color: '#2196F3'
    },
    addButton: {
      marginTop: '20px'
    },
    buttonGroup: {
      display: 'flex',
      gap: '15px',
      justifyContent: 'flex-end',
      marginTop: '30px'
    }
  };

  const renderShopInfo = () => (
    <div>
      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>Thông tin cơ bản</h3>
        <div style={styles.grid}>
          <Input
            label="Tên shop"
            name="shopName"
            value={shopInfo.shopName}
            onChange={handleShopInfoChange}
          />
          <Input
            label="Tên chủ shop"
            name="ownerName"
            value={shopInfo.ownerName}
            onChange={handleShopInfoChange}
          />
          <Input
            label="Email"
            name="email"
            type="email"
            value={shopInfo.email}
            onChange={handleShopInfoChange}
          />
          <Input
            label="Số điện thoại"
            name="phone"
            value={shopInfo.phone}
            onChange={handleShopInfoChange}
          />
          <div style={styles.fullWidth}>
            <Input
              label="Mô tả shop"
              name="description"
              value={shopInfo.description}
              onChange={handleShopInfoChange}
              multiline
              rows={3}
            />
          </div>
          <div style={styles.fullWidth}>
            <Input
              label="Địa chỉ"
              name="address"
              value={shopInfo.address}
              onChange={handleShopInfoChange}
            />
          </div>
          <Input
            label="Mã số thuế"
            name="taxCode"
            value={shopInfo.taxCode}
            onChange={handleShopInfoChange}
          />
          <Input
            label="Website"
            name="website"
            value={shopInfo.website}
            onChange={handleShopInfoChange}
            placeholder="https://..."
          />
          <Input
            label="Facebook"
            name="facebook"
            value={shopInfo.facebook}
            onChange={handleShopInfoChange}
          />
          <Input
            label="Instagram"
            name="instagram"
            value={shopInfo.instagram}
            onChange={handleShopInfoChange}
          />
        </div>
      </div>

      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>Logo & Hình ảnh</h3>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div style={{
            width: '100px',
            height: '100px',
            backgroundColor: '#f0f0f0',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '36px'
          }}>
            🏪
          </div>
          <div>
            <Button variant="outline" size="sm">Tải lên logo</Button>
            <p style={{ fontSize: '12px', color: '#666', marginTop: '5px' }}>
              Kích thước: 200x200px, tối đa 2MB
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderShipping = () => (
    <div>
      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>Cấu hình vận chuyển</h3>
        <div style={styles.grid}>
          <Input
            label="Miễn phí ship cho đơn từ (VNĐ)"
            type="number"
            value={shippingSettings.freeShipThreshold}
            onChange={(e) => setShippingSettings({...shippingSettings, freeShipThreshold: e.target.value})}
          />
          <Input
            label="Phí ship mặc định (VNĐ)"
            type="number"
            value={shippingSettings.defaultShipFee}
            onChange={(e) => setShippingSettings({...shippingSettings, defaultShipFee: e.target.value})}
          />
          <Input
            label="Phí ship theo km (VNĐ)"
            type="number"
            value={shippingSettings.shipFeePerKm}
            onChange={(e) => setShippingSettings({...shippingSettings, shipFeePerKm: e.target.value})}
          />
          <Input
            label="Bán kính giao hàng (km)"
            type="number"
            value={shippingSettings.maxShipDistance}
            onChange={(e) => setShippingSettings({...shippingSettings, maxShipDistance: e.target.value})}
          />
          <div style={styles.fullWidth}>
            <div style={styles.toggleItem}>
              <label style={styles.toggleLabel}>
                <input
                  type="checkbox"
                  checked={shippingSettings.allowPickup}
                  onChange={(e) => setShippingSettings({...shippingSettings, allowPickup: e.target.checked})}
                />
                <span>Cho phép khách nhận tại shop</span>
              </label>
            </div>
          </div>
        </div>
      </div>

      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>Đối tác vận chuyển</h3>
        <div style={styles.toggleGroup}>
          {['GHN', 'GHTK', 'Viettel Post', 'Ninja Van', 'J&T Express'].map(partner => (
            <label key={partner} style={styles.toggleLabel}>
              <input
                type="checkbox"
                checked={shippingSettings.shippingPartners.includes(partner)}
                onChange={(e) => {
                  const newPartners = e.target.checked
                    ? [...shippingSettings.shippingPartners, partner]
                    : shippingSettings.shippingPartners.filter(p => p !== partner);
                  setShippingSettings({...shippingSettings, shippingPartners: newPartners});
                }}
              />
              <span>{partner}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );

  const renderPayment = () => (
    <div>
      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>Tài khoản ngân hàng</h3>
        <div style={styles.grid}>
          <Input
            label="Tên ngân hàng"
            value={paymentSettings.bankName}
            onChange={(e) => setPaymentSettings({...paymentSettings, bankName: e.target.value})}
          />
          <Input
            label="Số tài khoản"
            value={paymentSettings.bankAccount}
            onChange={(e) => setPaymentSettings({...paymentSettings, bankAccount: e.target.value})}
          />
          <div style={styles.fullWidth}>
            <Input
              label="Chủ tài khoản"
              value={paymentSettings.bankHolder}
              onChange={(e) => setPaymentSettings({...paymentSettings, bankHolder: e.target.value})}
            />
          </div>
        </div>
      </div>

      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>Ví điện tử</h3>
        <Input
          label="Số MoMo"
          value={paymentSettings.momo}
          onChange={(e) => setPaymentSettings({...paymentSettings, momo: e.target.value})}
          placeholder="Nhập số điện thoại MoMo"
        />
      </div>

      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>Phương thức thanh toán</h3>
        <div style={styles.toggleGroup}>
          <label style={styles.toggleLabel}>
            <input
              type="checkbox"
              checked={paymentSettings.vnpay}
              onChange={(e) => setPaymentSettings({...paymentSettings, vnpay: e.target.checked})}
            />
            <span>VNPay</span>
          </label>
          <label style={styles.toggleLabel}>
            <input
              type="checkbox"
              checked={paymentSettings.cod}
              onChange={(e) => setPaymentSettings({...paymentSettings, cod: e.target.checked})}
            />
            <span>Thanh toán khi nhận hàng (COD)</span>
          </label>
        </div>
      </div>
    </div>
  );

  const renderNotifications = () => (
    <div>
      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>Email</h3>
        <div style={styles.toggleGroup}>
          <label style={styles.toggleLabel}>
            <input
              type="checkbox"
              checked={notificationSettings.emailNewOrder}
              onChange={(e) => setNotificationSettings({...notificationSettings, emailNewOrder: e.target.checked})}
            />
            <span>Khi có đơn hàng mới</span>
          </label>
          <label style={styles.toggleLabel}>
            <input
              type="checkbox"
              checked={notificationSettings.emailOrderUpdate}
              onChange={(e) => setNotificationSettings({...notificationSettings, emailOrderUpdate: e.target.checked})}
            />
            <span>Khi đơn hàng cập nhật trạng thái</span>
          </label>
          <label style={styles.toggleLabel}>
            <input
              type="checkbox"
              checked={notificationSettings.emailPayment}
              onChange={(e) => setNotificationSettings({...notificationSettings, emailPayment: e.target.checked})}
            />
            <span>Khi có thanh toán mới</span>
          </label>
        </div>
      </div>

      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>SMS</h3>
        <div style={styles.toggleGroup}>
          <label style={styles.toggleLabel}>
            <input
              type="checkbox"
              checked={notificationSettings.smsNewOrder}
              onChange={(e) => setNotificationSettings({...notificationSettings, smsNewOrder: e.target.checked})}
            />
            <span>Khi có đơn hàng mới</span>
          </label>
          <label style={styles.toggleLabel}>
            <input
              type="checkbox"
              checked={notificationSettings.smsOrderUpdate}
              onChange={(e) => setNotificationSettings({...notificationSettings, smsOrderUpdate: e.target.checked})}
            />
            <span>Khi đơn hàng cập nhật trạng thái</span>
          </label>
        </div>
      </div>

      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>Thông báo trên web</h3>
        <div style={styles.toggleGroup}>
          <label style={styles.toggleLabel}>
            <input
              type="checkbox"
              checked={notificationSettings.webNewOrder}
              onChange={(e) => setNotificationSettings({...notificationSettings, webNewOrder: e.target.checked})}
            />
            <span>Khi có đơn hàng mới</span>
          </label>
          <label style={styles.toggleLabel}>
            <input
              type="checkbox"
              checked={notificationSettings.webMessage}
              onChange={(e) => setNotificationSettings({...notificationSettings, webMessage: e.target.checked})}
            />
            <span>Khi có tin nhắn mới</span>
          </label>
        </div>
      </div>
    </div>
  );

  const renderStaff = () => (
    <div>
      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>Danh sách nhân viên</h3>
        <table style={styles.staffTable}>
          <thead>
            <tr>
              <th style={styles.th}>Tên nhân viên</th>
              <th style={styles.th}>Email</th>
              <th style={styles.th}>Vai trò</th>
              <th style={styles.th}>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {staff.map(member => (
              <tr key={member.id}>
                <td style={styles.td}>{member.name}</td>
                <td style={styles.td}>{member.email}</td>
                <td style={styles.td}>
                  <span style={styles.roleBadge}>{member.role}</span>
                </td>
                <td style={styles.td}>
                  <Button variant="text" size="sm">Sửa</Button>
                  <Button variant="text" size="sm" style={{ color: '#F44336' }}>Xóa</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div style={styles.addButton}>
          <Button variant="outline">+ Thêm nhân viên</Button>
        </div>
      </div>

      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>Phân quyền</h3>
        <p style={{ color: '#666', marginBottom: '10px' }}>
          Mỗi nhân viên có thể được phân quyền truy cập các chức năng khác nhau
        </p>
        <div style={styles.toggleGroup}>
          <label style={styles.toggleLabel}>
            <input type="checkbox" /> Quản lý sản phẩm
          </label>
          <label style={styles.toggleLabel}>
            <input type="checkbox" /> Quản lý đơn hàng
          </label>
          <label style={styles.toggleLabel}>
            <input type="checkbox" /> Quản lý tài chính
          </label>
          <label style={styles.toggleLabel}>
            <input type="checkbox" /> Quản lý khách hàng
          </label>
          <label style={styles.toggleLabel}>
            <input type="checkbox" /> Xem báo cáo
          </label>
          <label style={styles.toggleLabel}>
            <input type="checkbox" /> Cài đặt hệ thống
          </label>
        </div>
      </div>
    </div>
  );

  return (
    <div style={styles.container}>
      <div style={styles.tabs}>
        <div 
          style={{...styles.tab, ...(activeTab === 'shop' ? styles.activeTab : {})}}
          onClick={() => setActiveTab('shop')}
        >
          Thông tin shop
        </div>
        <div 
          style={{...styles.tab, ...(activeTab === 'shipping' ? styles.activeTab : {})}}
          onClick={() => setActiveTab('shipping')}
        >
          Vận chuyển
        </div>
        <div 
          style={{...styles.tab, ...(activeTab === 'payment' ? styles.activeTab : {})}}
          onClick={() => setActiveTab('payment')}
        >
          Thanh toán
        </div>
        <div 
          style={{...styles.tab, ...(activeTab === 'notifications' ? styles.activeTab : {})}}
          onClick={() => setActiveTab('notifications')}
        >
          Thông báo
        </div>
        <div 
          style={{...styles.tab, ...(activeTab === 'staff' ? styles.activeTab : {})}}
          onClick={() => setActiveTab('staff')}
        >
          Nhân viên
        </div>
      </div>

      <div style={styles.content}>
        {activeTab === 'shop' && renderShopInfo()}
        {activeTab === 'shipping' && renderShipping()}
        {activeTab === 'payment' && renderPayment()}
        {activeTab === 'notifications' && renderNotifications()}
        {activeTab === 'staff' && renderStaff()}

        <div style={styles.buttonGroup}>
          <Button variant="outline">Hủy</Button>
          <Button variant="primary" onClick={handleSave}>Lưu thay đổi</Button>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;