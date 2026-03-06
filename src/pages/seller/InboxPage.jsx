import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';

const InboxPage = () => {
  const [conversations, setConversations] = useState([]);
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');

  useEffect(() => {
    // Mock conversations
    setConversations([
      {
        id: 1,
        customerName: 'Nguyễn Thị Thu Hương',
        customerAvatar: '',
        lastMessage: 'Cho em hỏi váy này còn size M không?',
        lastTime: '2024-03-15T14:30:00',
        unread: 2,
        orderId: 'ORD001',
        productName: 'Đầm dạ hội đỏ'
      },
      {
        id: 2,
        customerName: 'Ngô Hằng',
        customerAvatar: '',
        lastMessage: 'Đã nhận được đồ rồi ạ, cảm ơn shop!',
        lastTime: '2024-03-14T09:15:00',
        unread: 0,
        orderId: 'ORD002',
        productName: 'Cosplay Nezuko'
      },
      {
        id: 3,
        customerName: 'Trần Văn Nam',
        customerAvatar: '',
        lastMessage: 'Shop ơi cho em hỏi phí ship?',
        lastTime: '2024-03-13T16:20:00',
        unread: 1,
        orderId: 'ORD003',
        productName: 'Váy đen cổ điển'
      },
      {
        id: 4,
        customerName: 'Lê Thị Mai',
        customerAvatar: '',
        lastMessage: 'Cảm ơn shop, đồ đẹp lắm ạ!',
        lastTime: '2024-03-12T11:45:00',
        unread: 0,
        orderId: 'ORD004',
        productName: 'Đầm ren trắng'
      }
    ]);

    // Mock messages for selected conversation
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
  }, []);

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
    const now = new Date();
    const diff = now - date;
    
    if (diff < 86400000) { // < 1 day
      return date.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
    } else if (diff < 604800000) { // < 1 week
      const days = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
      return days[date.getDay()];
    } else {
      return date.toLocaleDateString('vi-VN');
    }
  };

  const styles = {
    container: {
      display: 'grid',
      gridTemplateColumns: '350px 1fr',
      gap: '20px',
      height: 'calc(100vh - 200px)',
      minHeight: '600px'
    },
    conversationList: {
      backgroundColor: '#fff',
      borderRadius: '8px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column'
    },
    searchBox: {
      padding: '15px',
      borderBottom: '1px solid #f0f0f0'
    },
    conversations: {
      flex: 1,
      overflowY: 'auto'
    },
    conversationItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      padding: '15px',
      cursor: 'pointer',
      borderBottom: '1px solid #f0f0f0',
      transition: 'background-color 0.2s'
    },
    selectedConversation: {
      backgroundColor: '#fff5f5'
    },
    avatar: {
      width: '50px',
      height: '50px',
      borderRadius: '50%',
      backgroundColor: '#f0f0f0',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '20px',
      fontWeight: 'bold',
      color: '#666',
      flexShrink: 0
    },
    conversationInfo: {
      flex: 1,
      minWidth: 0
    },
    conversationHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      marginBottom: '5px'
    },
    customerName: {
      fontWeight: 'bold',
      fontSize: '14px'
    },
    time: {
      fontSize: '11px',
      color: '#999'
    },
    lastMessage: {
      fontSize: '13px',
      color: '#666',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    },
    unreadBadge: {
      backgroundColor: '#4DB8FF',
      color: '#fff',
      fontSize: '11px',
      padding: '2px 6px',
      borderRadius: '10px',
      marginLeft: '5px'
    },
    orderInfo: {
      fontSize: '11px',
      color: '#999',
      marginTop: '3px'
    },
    chatArea: {
      backgroundColor: '#fff',
      borderRadius: '8px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden'
    },
    chatHeader: {
      padding: '20px',
      borderBottom: '1px solid #f0f0f0',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    },
    chatCustomerInfo: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px'
    },
    chatCustomerName: {
      fontSize: '16px',
      fontWeight: 'bold'
    },
    viewOrderLink: {
      color: '#4DB8FF',
      textDecoration: 'none',
      fontSize: '14px'
    },
    messages: {
      flex: 1,
      padding: '20px',
      overflowY: 'auto',
      display: 'flex',
      flexDirection: 'column',
      gap: '15px'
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
      maxWidth: '70%',
      padding: '12px 16px',
      borderRadius: '18px',
      position: 'relative'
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
      gap: '10px'
    },
    messageInput: {
      flex: 1,
      padding: '12px',
      border: '1px solid #e0e0e0',
      borderRadius: '24px',
      outline: 'none',
      fontSize: '14px'
    },
    sendButton: {
      width: '40px',
      height: '40px',
      borderRadius: '50%',
      backgroundColor: '#4DB8FF',
      color: '#fff',
      border: 'none',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '18px'
    },
    emptyState: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      height: '100%',
      color: '#999',
      gap: '15px'
    }
  };

  return (
    <div style={styles.container}>
      {/* Conversation List */}
      <div style={styles.conversationList}>
        <div style={styles.searchBox}>
          <Input
            placeholder="Tìm kiếm tin nhắn..."
            prefix="🔍"
          />
        </div>
        <div style={styles.conversations}>
          {conversations.map(conv => (
            <div
              key={conv.id}
              style={{
                ...styles.conversationItem,
                ...(selectedConversation?.id === conv.id ? styles.selectedConversation : {})
              }}
              onClick={() => setSelectedConversation(conv)}
            >
              <div style={styles.avatar}>
                {conv.customerName.charAt(0)}
              </div>
              <div style={styles.conversationInfo}>
                <div style={styles.conversationHeader}>
                  <span style={styles.customerName}>{conv.customerName}</span>
                  <span style={styles.time}>{formatTime(conv.lastTime)}</span>
                </div>
                <div style={styles.lastMessage}>
                  {conv.lastMessage}
                  {conv.unread > 0 && (
                    <span style={styles.unreadBadge}>{conv.unread}</span>
                  )}
                </div>
                <div style={styles.orderInfo}>
                  Đơn hàng: {conv.orderId} - {conv.productName}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      <div style={styles.chatArea}>
        {selectedConversation ? (
          <>
            <div style={styles.chatHeader}>
              <div style={styles.chatCustomerInfo}>
                <div style={styles.avatar}>
                  {selectedConversation.customerName.charAt(0)}
                </div>
                <div>
                  <div style={styles.chatCustomerName}>
                    {selectedConversation.customerName}
                  </div>
                  <Link to={`/seller/orders/${selectedConversation.orderId}`} style={styles.viewOrderLink}>
                    Xem đơn hàng {selectedConversation.orderId}
                  </Link>
                </div>
              </div>
            </div>

            <div style={styles.messages}>
              {messages.map(msg => (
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
          </>
        ) : (
          <div style={styles.emptyState}>
            <div style={{ fontSize: '48px' }}>💬</div>
            <div>Chọn một cuộc trò chuyện để bắt đầu</div>
          </div>
        )}
      </div>
    </div>
  );
};

export default InboxPage;