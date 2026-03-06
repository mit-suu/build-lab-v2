import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

const DisputeDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [dispute, setDispute] = useState(null);
  const [loading, setLoading] = useState(true);
  const [resolution, setResolution] = useState('');
  const [decision, setDecision] = useState('');

  useEffect(() => {
    // Mock data - find dispute by id
    setTimeout(() => {
      const mockDispute = {
        id: 'DSP001',
        orderId: 'ORD003',
        customer: {
          id: 1,
          name: 'Nguyễn Thị Thu Hương',
          email: 'huong.nguyen@email.com',
          phone: '0901234567'
        },
        shop: {
          id: 101,
          name: 'Minh Anh Style',
          owner: 'Bích Nhân',
          email: 'minhanh.style@email.com',
          phone: '0912345678'
        },
        type: 'damage',
        typeText: 'Hư hỏng',
        description: 'Khách hàng báo rách váy sau khi nhận hàng. Shop cho rằng khách làm rách và yêu cầu bồi thường 200.000đ. Khách không đồng ý vì cho rằng đồ đã cũ.',
        amount: 200000,
        status: 'pending',
        createdAt: '15/03/2024 14:30',
        updatedAt: '15/03/2024 16:45',
        evidence: [
          { url: '/evidence/1.jpg', description: 'Ảnh vết rách do shop cung cấp' },
          { url: '/evidence/2.jpg', description: 'Ảnh sản phẩm trước khi giao' }
        ],
        messages: [
          {
            id: 1,
            sender: 'customer',
            name: 'Nguyễn Thị Thu Hương',
            content: 'Em nhận được váy thì thấy bị rách ở gấu, lúc nhận không kiểm tra kỹ. Shop nói em làm rách nhưng em nghĩ đồ đã cũ sẵn rồi.',
            time: '15/03/2024 14:35'
          },
          {
            id: 2,
            sender: 'shop',
            name: 'Minh Anh Style',
            content: 'Trước khi giao chúng tôi đã kiểm tra kỹ, váy hoàn toàn mới. Khách hàng đã nhận hàng và ký xác nhận, bây giờ mới báo rách là không hợp lý.',
            time: '15/03/2024 15:20'
          },
          {
            id: 3,
            sender: 'customer',
            name: 'Nguyễn Thị Thu Hương',
            content: 'Em có chụp ảnh lúc mở hàng, nhưng lúc đó trời tối nên không thấy rõ. Sáng hôm sau mới phát hiện.',
            time: '15/03/2024 15:45'
          },
          {
            id: 4,
            sender: 'shop',
            name: 'Minh Anh Style',
            content: 'Chúng tôi có ảnh chụp sản phẩm trước khi giao, hoàn toàn không có vết rách. Đề nghị khách bồi thường.',
            time: '15/03/2024 16:00'
          }
        ]
      };
      setDispute(mockDispute);
      setLoading(false);
    }, 500);
  }, [id]);

  const handleResolve = () => {
    if (!resolution) {
      alert('Vui lòng nhập hướng giải quyết');
      return;
    }
    alert(`Đã giải quyết khiếu nại: ${resolution}`);
    navigate('/admin/disputes');
  };

  const handleReject = () => {
    if (!decision) {
      alert('Vui lòng nhập lý do từ chối');
      return;
    }
    alert('Đã từ chối khiếu nại');
    navigate('/admin/disputes');
  };

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '50px' }}>Đang tải...</div>;
  }

  if (!dispute) {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <h2>Không tìm thấy khiếu nại</h2>
        <Button variant="primary" onClick={() => navigate('/admin/disputes')}>
          Quay lại
        </Button>
      </div>
    );
  }

  const styles = {
    container: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '20px'
    },
    card: {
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
    statusBadge: {
      padding: '6px 12px',
      borderRadius: '4px',
      fontSize: '14px',
      fontWeight: '500'
    },
    section: {
      marginBottom: '25px'
    },
    sectionTitle: {
      fontSize: '18px',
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
    partyCard: {
      backgroundColor: '#f9f9f9',
      borderRadius: '8px',
      padding: '15px',
      marginBottom: '15px'
    },
    partyName: {
      fontSize: '16px',
      fontWeight: 'bold',
      marginBottom: '5px'
    },
    partyContact: {
      fontSize: '14px',
      color: '#666',
      marginBottom: '3px'
    },
    evidenceList: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      gap: '15px',
      marginTop: '10px'
    },
    evidenceItem: {
      border: '1px solid #e0e0e0',
      borderRadius: '4px',
      overflow: 'hidden'
    },
    evidenceImage: {
      height: '150px',
      backgroundColor: '#f0f0f0',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#999'
    },
    evidenceDesc: {
      padding: '8px',
      fontSize: '12px',
      color: '#666',
      backgroundColor: '#f9f9f9'
    },
    messageList: {
      maxHeight: '400px',
      overflowY: 'auto',
      padding: '10px'
    },
    messageItem: {
      marginBottom: '15px'
    },
    messageHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      marginBottom: '5px'
    },
    messageSender: {
      fontWeight: 'bold',
      fontSize: '14px'
    },
    messageTime: {
      fontSize: '11px',
      color: '#999'
    },
    messageContent: {
      padding: '10px',
      backgroundColor: '#f5f5f5',
      borderRadius: '4px',
      fontSize: '14px',
      lineHeight: '1.5'
    },
    customerMessage: {
      backgroundColor: '#E3F2FD'
    },
    shopMessage: {
      backgroundColor: '#FFF3E0'
    },
    resolutionForm: {
      marginTop: '20px'
    },
    resolutionInput: {
      width: '100%',
      padding: '12px',
      border: '1px solid #e0e0e0',
      borderRadius: '4px',
      marginBottom: '15px',
      resize: 'vertical'
    },
    decisionInput: {
      width: '100%',
      padding: '12px',
      border: '1px solid #e0e0e0',
      borderRadius: '4px',
      marginBottom: '15px',
      resize: 'vertical'
    },
    buttonGroup: {
      display: 'flex',
      gap: '15px',
      marginTop: '20px'
    },
    backButton: {
      marginBottom: '20px'
    }
  };

  return (
    <div>
      <div style={styles.backButton}>
        <Button variant="text" onClick={() => navigate('/admin/disputes')}>
          ← Quay lại danh sách
        </Button>
      </div>

      <div style={styles.header}>
        <h1 style={styles.title}>Xử lý khiếu nại #{dispute.id}</h1>
        <span style={{
          ...styles.statusBadge,
          backgroundColor: '#FFF3CD',
          color: '#FFC107'
        }}>
          Chờ xử lý
        </span>
      </div>

      <div style={styles.container}>
        {/* Left Column - Dispute Details */}
        <div style={styles.card}>
          <div style={styles.section}>
            <h3 style={styles.sectionTitle}>Thông tin khiếu nại</h3>
            <div style={styles.infoRow}>
              <span style={styles.infoLabel}>Đơn hàng:</span>
              <span style={styles.infoValue}>
                <a href={`/admin/orders/${dispute.orderId}`} style={{ color: '#4DB8FF' }}>
                  {dispute.orderId}
                </a>
              </span>
            </div>
            <div style={styles.infoRow}>
              <span style={styles.infoLabel}>Loại:</span>
              <span style={styles.infoValue}>{dispute.typeText}</span>
            </div>
            <div style={styles.infoRow}>
              <span style={styles.infoLabel}>Số tiền:</span>
              <span style={{...styles.infoValue, color: '#F44336', fontWeight: 'bold'}}>
                {dispute.amount.toLocaleString()}đ
              </span>
            </div>
            <div style={styles.infoRow}>
              <span style={styles.infoLabel}>Ngày tạo:</span>
              <span style={styles.infoValue}>{dispute.createdAt}</span>
            </div>
          </div>

          <div style={styles.section}>
            <h3 style={styles.sectionTitle}>Các bên liên quan</h3>
            
            <div style={styles.partyCard}>
              <div style={styles.partyName}>👤 Khách hàng: {dispute.customer.name}</div>
              <div style={styles.partyContact}>📧 {dispute.customer.email}</div>
              <div style={styles.partyContact}>📞 {dispute.customer.phone}</div>
            </div>

            <div style={styles.partyCard}>
              <div style={styles.partyName}>🏪 Shop: {dispute.shop.name}</div>
              <div style={styles.partyContact}>Chủ: {dispute.shop.owner}</div>
              <div style={styles.partyContact}>📧 {dispute.shop.email}</div>
              <div style={styles.partyContact}>📞 {dispute.shop.phone}</div>
            </div>
          </div>

          <div style={styles.section}>
            <h3 style={styles.sectionTitle}>Mô tả chi tiết</h3>
            <p style={{ lineHeight: '1.6', color: '#666' }}>{dispute.description}</p>
          </div>

          <div style={styles.section}>
            <h3 style={styles.sectionTitle}>Bằng chứng</h3>
            <div style={styles.evidenceList}>
              {dispute.evidence.map((ev, index) => (
                <div key={index} style={styles.evidenceItem}>
                  <div style={styles.evidenceImage}>
                    [Hình ảnh]
                  </div>
                  <div style={styles.evidenceDesc}>{ev.description}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column - Messages & Resolution */}
        <div style={styles.card}>
          <div style={styles.section}>
            <h3 style={styles.sectionTitle}>Tin nhắn trao đổi</h3>
            <div style={styles.messageList}>
              {dispute.messages.map(msg => (
                <div key={msg.id} style={styles.messageItem}>
                  <div style={styles.messageHeader}>
                    <span style={styles.messageSender}>{msg.name}</span>
                    <span style={styles.messageTime}>{msg.time}</span>
                  </div>
                  <div style={{
                    ...styles.messageContent,
                    ...(msg.sender === 'customer' ? styles.customerMessage : styles.shopMessage)
                  }}>
                    {msg.content}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={styles.section}>
            <h3 style={styles.sectionTitle}>Giải quyết khiếu nại</h3>
            
            <div style={styles.resolutionForm}>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>
                Hướng giải quyết
              </label>
              <textarea
                placeholder="Nhập hướng giải quyết (VD: Hoàn trả 50% tiền cọc...)"
                style={styles.resolutionInput}
                rows={3}
                value={resolution}
                onChange={(e) => setResolution(e.target.value)}
              />

              <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>
                Quyết định
              </label>
              <select
                style={{
                  width: '100%',
                  padding: '12px',
                  border: '1px solid #e0e0e0',
                  borderRadius: '4px',
                  marginBottom: '15px'
                }}
                value={decision}
                onChange={(e) => setDecision(e.target.value)}
              >
                <option value="">-- Chọn quyết định --</option>
                <option value="customer">Ủng hộ khách hàng</option>
                <option value="shop">Ủng hộ shop</option>
                <option value="partial">Giải quyết theo tỷ lệ</option>
                <option value="reject">Từ chối khiếu nại</option>
              </select>

              {decision === 'reject' && (
                <textarea
                  placeholder="Lý do từ chối..."
                  style={styles.decisionInput}
                  rows={2}
                />
              )}

              <div style={styles.buttonGroup}>
                <Button variant="primary" onClick={handleResolve}>
                  Xác nhận giải quyết
                </Button>
                <Button variant="outline" onClick={handleReject}>
                  Từ chối khiếu nại
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DisputeDetailPage;