import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Button from '../../components/ui/Button';

const ChatDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [customerInfo, setCustomerInfo] = useState(null);

  useEffect(() => {
    // Mock data
    setCustomerInfo({
      id: 1,
      name: 'Nguyễn Thị Thu Hương',
      email: 'huong.nguyen@email.com',
      phone: '0901234567',
      avatar: ''
    });

    setMessages([
      {
        id: 1,
        sender: 'customer',
        content: 'Chào shop, cho em hỏi váy này còn size M không ạ?',
        time: '2024-03-15T14:30:00',
        read: true
      },
      {
        id: 2,
        sender: 'shop',
        content: 'Chào bạn, còn ạ. Bạn cần đặt ngày nào?',
        time: '2024-03-15T14:32:00',
        read: true
      },
      {
        id: 3,
        sender: 'customer',
        content: 'Em muốn đặt từ ngày 20-22/03 ạ',
        time: '2024-03-15T14:35:00',
        read: true
      },
      {
        id: 4,
        sender: 'customer',
        content: 'Và cho em hỏi phí ship về Đà Nẵng bao nhiêu ạ?',
        time: '2024-03-15T14:36:00',
        read: false
      }
    ]);
  }, [id]);

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;
    
    const newMsg = {
      id: messages.length + 1,
      sender: 'shop',
      content: newMessage,
      time: new Date().toISOString(),
      read: true
    };
    
    setMessages([...messages, newMsg]);
    setNewMessage('');
  };

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
  };

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Hôm nay';
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Hôm qua';
    } else {
      return date.toLocaleDateString('vi-VN');
    }
  };

  // Group messages by date
  const groupedMessages = messages.reduce((groups, message) => {
    const date = formatDate(message.time);
    if (!groups[date]) {
      groups[date] = [];
    }
    groups[date].push(message);
    return groups;
  }, {});

  const styles = {
    container: {
      backgroundColor: '#fff',
      borderRadius: '8px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      display: 'flex',
      flexDirection: 'column',
      height: 'calc(100vh - 200px)',
      minHeight: '600px'
    },
    header: {
      padding: '20px',
      borderBottom: '1px solid #f0f0f0',
      display: 'flex',
      alignItems: 'center',
      gap: '15px'
    },
    backButton: {
      width: '36px',
      height: '36px',
      borderRadius: '50%',
      backgroundColor: '#f5f5f5',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      border: 'none',
      fontSize: '18px'
    },
    customerAvatar: {
      width: '50px',
      height: '50px',
      borderRadius: '50%',
      backgroundColor: '#f0f0f0',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '20px',
      fontWeight: 'bold',
      color: '#666'
    },
    customerInfo: {
      flex: 1
    },
    customerName: {
      fontSize: '18px',
      fontWeight: 'bold',
      marginBottom: '5px'
    },
    customerContact: {
      fontSize: '14px',
      color: '#666'
    },
    messagesContainer: {
      flex: 1,
      padding: '20px',
      overflowY: 'auto',
      backgroundColor: '#f9f9f9'
    },
    dateDivider: {
      textAlign: 'center',
      margin: '20px 0',
      position: 'relative'
    },
    dateText: {
      backgroundColor: '#f9f9f9',
      padding: '0 10px',
      color: '#999',
      fontSize: '12px',
      position: 'relative',
      zIndex: 1
    },
    messageGroup: {
      marginBottom: '20px'
    },
    messageRow: {
      display: 'flex',
      marginBottom: '10px'
    },
    customerMessage: {
      justifyContent: 'flex-start'
    },
    shopMessage: {
      justifyContent: 'flex-end'
    },
    messageBubble: {
      maxWidth: '60%',
      padding: '12px 16px',
      borderRadius: '18px',
      position: 'relative',
      wordWrap: 'break-word'
    },
    customerBubble: {
      backgroundColor: '#f0f0f0',
      color: '#333',
      borderBottomLeftRadius: '4px'
    },
    shopBubble: {
      backgroundColor: '#4DB8FF',
      color: '#fff',
      borderBottomRightRadius: '4px'
    },
    messageTime: {
      fontSize: '10px',
      color: '#999',
      marginTop: '4px',
      textAlign: 'right'
    },
    shopTime: {
      color: 'rgba(255,255,255,0.7)'
    },
    messageStatus: {
      fontSize: '10px',
      marginLeft: '5px'
    },
    inputArea: {
      padding: '20px',
      borderTop: '1px solid #f0f0f0',
      display: 'flex',
      gap: '10px',
      backgroundColor: '#fff'
    },
    messageInput: {
      flex: 1,
      padding: '12px 16px',
      border: '1px solid #e0e0e0',
      borderRadius: '24px',
      outline: 'none',
      fontSize: '14px',
      transition: 'border-color 0.2s',
      ':focus': {
        borderColor: '#4DB8FF'
      }
    },
    sendButton: {
      width: '44px',
      height: '44px',
      borderRadius: '50%',
      backgroundColor: '#4DB8FF',
      color: '#fff',
      border: 'none',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '20px',
      transition: 'background-color 0.2s',
      ':hover': {
        backgroundColor: '#E63E3E'
      }
    },
    quickReplies: {
      display: 'flex',
      gap: '10px',
      padding: '10px 20px',
      borderTop: '1px solid #f0f0f0',
      backgroundColor: '#f9f9f9',
      overflowX: 'auto'
    },
    quickReply: {
      padding: '8px 12px',
      backgroundColor: '#fff',
      border: '1px solid #e0e0e0',
      borderRadius: '20px',
      fontSize: '13px',
      cursor: 'pointer',
      whiteSpace: 'nowrap',
      transition: 'all 0.2s',
      ':hover': {
        borderColor: '#4DB8FF',
        color: '#4DB8FF'
      }
    }
  };

  const quickReplies = [
    'Còn size bạn nhé!',
    'Dạ vâng ạ!',
    'Phí ship là 30.000đ',
    'Vui lòng cho shop xin mã đơn hàng ạ',
    'Cảm ơn bạn đã quan tâm!'
  ];

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <button style={styles.backButton} onClick={() => navigate('/seller/inbox')}>
          ←
        </button>
        <div style={styles.customerAvatar}>
          {customerInfo?.name?.charAt(0) || 'U'}
        </div>
        <div style={styles.customerInfo}>
          <div style={styles.customerName}>{customerInfo?.name}</div>
          <div style={styles.customerContact}>
            {customerInfo?.phone} • {customerInfo?.email}
          </div>
        </div>
        <Button variant="outline" size="sm">
          Xem đơn hàng
        </Button>
      </div>

      <div style={styles.messagesContainer}>
        {Object.entries(groupedMessages).map(([date, msgs]) => (
          <div key={date}>
            <div style={styles.dateDivider}>
              <span style={{ backgroundColor: '#f9f9f9', padding: '0 10px', color: '#999', fontSize: '12px' }}>
                {date}
              </span>
            </div>
            {msgs.map(msg => (
              <div
                key={msg.id}
                style={{
                  ...styles.messageRow,
                  ...(msg.sender === 'customer' ? styles.customerMessage : styles.shopMessage)
                }}
              >
                <div>
                  <div
                    style={{
                      ...styles.messageBubble,
                      ...(msg.sender === 'customer' ? styles.customerBubble : styles.shopBubble)
                    }}
                  >
                    {msg.content}
                  </div>
                  <div style={{
                    ...styles.messageTime,
                    ...(msg.sender === 'shop' ? styles.shopTime : {})
                  }}>
                    {formatTime(msg.time)}
                    {msg.sender === 'shop' && (
                      <span style={styles.messageStatus}>
                        {msg.read ? '✓✓' : '✓'}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>

      <div style={styles.quickReplies}>
        {quickReplies.map((reply, index) => (
          <button
            key={index}
            style={styles.quickReply}
            onClick={() => setNewMessage(reply)}
          >
            {reply}
          </button>
        ))}
      </div>

      <div style={styles.inputArea}>
        <input
          type="text"
          placeholder="Nhập tin nhắn..."
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
          style={styles.messageInput}
        />
        <button style={styles.sendButton} onClick={handleSendMessage}>
          📤
        </button>
      </div>
    </div>
  );
};

export default ChatDetailPage;