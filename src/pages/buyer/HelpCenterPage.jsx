import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';

const HelpCenterPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFaq, setActiveFaq] = useState(null);

  const faqs = [
    {
      category: 'Đặt hàng',
      questions: [
        {
          q: 'Làm thế nào để đặt thuê trang phục?',
          a: 'Bạn có thể tìm kiếm sản phẩm mong muốn, chọn size và ngày thuê, sau đó thêm vào giỏ hàng và tiến hành thanh toán. Sau khi đặt cọc thành công, shop sẽ xác nhận đơn hàng của bạn.'
        },
        {
          q: 'Tôi có thể thay đổi ngày thuê sau khi đặt không?',
          a: 'Có, bạn có thể yêu cầu thay đổi ngày thuê nếu sản phẩm còn trống. Vui lòng liên hệ với shop qua tin nhắn để được hỗ trợ.'
        },
        {
          q: 'Làm sao để hủy đơn hàng?',
          a: 'Bạn có thể hủy đơn hàng trong mục "Đơn hàng của tôi". Chính sách hoàn tiền sẽ áp dụng tùy theo thời điểm hủy.'
        }
      ]
    },
    {
      category: 'Thanh toán',
      questions: [
        {
          q: 'Có những phương thức thanh toán nào?',
          a: 'Chúng tôi hỗ trợ thanh toán qua chuyển khoản ngân hàng, ví MoMo và cổng thanh toán VNPay.'
        },
        {
          q: 'Tiền cọc được tính như thế nào?',
          a: 'Tiền cọc thường là 30% giá trị đơn hàng. Số tiền này sẽ được hoàn lại sau khi bạn trả đồ và không có hư hỏng.'
        },
        {
          q: 'Khi nào tôi phải thanh toán phần còn lại?',
          a: 'Phần còn lại sẽ được thanh toán khi bạn nhận hàng (đối với thanh toán tiền mặt) hoặc tự động trừ khi bạn đã thanh toán online.'
        }
      ]
    },
    {
      category: 'Vận chuyển',
      questions: [
        {
          q: 'Phí vận chuyển tính thế nào?',
          a: 'Phí vận chuyển được tính dựa trên khoảng cách và trọng lượng sản phẩm. Bạn sẽ thấy phí ship cụ thể trước khi thanh toán.'
        },
        {
          q: 'Tôi có thể nhận hàng tại shop không?',
          a: 'Có, bạn có thể chọn hình thức "Nhận tại shop" khi đặt hàng để tiết kiệm phí ship.'
        },
        {
          q: 'Thời gian giao hàng mất bao lâu?',
          a: 'Thời gian giao hàng thường từ 1-3 ngày tùy khu vực. Bạn sẽ nhận được thông báo khi đơn hàng được giao.'
        }
      ]
    },
    {
      category: 'Trả hàng & Hoàn tiền',
      questions: [
        {
          q: 'Quy trình trả hàng như thế nào?',
          a: 'Bạn đóng gói sản phẩm và gửi trả lại shop theo địa chỉ đã được cung cấp. Có thể sử dụng dịch vụ ship ngược hoặc mang trực tiếp đến shop.'
        },
        {
          q: 'Tôi có được hoàn tiền cọc không?',
          a: 'Tiền cọc sẽ được hoàn lại sau khi shop kiểm tra sản phẩm và xác nhận không có hư hỏng.'
        },
        {
          q: 'Nếu sản phẩm bị hư hỏng thì sao?',
          a: 'Nếu sản phẩm bị hư hỏng trong quá trình sử dụng, shop sẽ thông báo và có thể trừ một phần tiền cọc để sửa chữa.'
        }
      ]
    }
  ];

  const filteredFaqs = searchQuery
    ? faqs.map(cat => ({
        ...cat,
        questions: cat.questions.filter(q => 
          q.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
          q.a.toLowerCase().includes(searchQuery.toLowerCase())
        )
      })).filter(cat => cat.questions.length > 0)
    : faqs;

  const styles = {
    container: {
      maxWidth: '900px',
      margin: '0 auto'
    },
    header: {
      textAlign: 'center',
      marginBottom: '40px'
    },
    title: {
      fontSize: '32px',
      fontWeight: 'bold',
      marginBottom: '15px'
    },
    subtitle: {
      fontSize: '16px',
      color: '#666',
      marginBottom: '30px'
    },
    searchBox: {
      maxWidth: '500px',
      margin: '0 auto',
      display: 'flex',
      gap: '10px'
    },
    searchInput: {
      flex: 1,
      padding: '15px',
      border: '1px solid #e0e0e0',
      borderRadius: '4px',
      fontSize: '16px'
    },
    categoryGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      gap: '20px',
      marginBottom: '40px'
    },
    categoryCard: {
      backgroundColor: '#fff',
      borderRadius: '8px',
      padding: '20px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      cursor: 'pointer',
      transition: 'transform 0.2s'
    },
    categoryIcon: {
      fontSize: '32px',
      marginBottom: '10px'
    },
    categoryName: {
      fontSize: '18px',
      fontWeight: 'bold',
      marginBottom: '5px'
    },
    categoryDesc: {
      fontSize: '14px',
      color: '#666'
    },
    faqSection: {
      marginBottom: '30px'
    },
    faqCategory: {
      fontSize: '20px',
      fontWeight: 'bold',
      marginBottom: '15px',
      paddingBottom: '10px',
      borderBottom: '2px solid #f0f0f0'
    },
    faqItem: {
      backgroundColor: '#fff',
      borderRadius: '8px',
      marginBottom: '10px',
      overflow: 'hidden'
    },
    faqQuestion: {
      padding: '15px',
      cursor: 'pointer',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      fontWeight: '500'
    },
    faqAnswer: {
      padding: '0 15px 15px 15px',
      color: '#666',
      lineHeight: '1.6'
    },
    contactSection: {
      backgroundColor: '#fff',
      borderRadius: '8px',
      padding: '30px',
      textAlign: 'center',
      marginTop: '40px'
    },
    contactTitle: {
      fontSize: '18px',
      fontWeight: 'bold',
      marginBottom: '15px'
    },
    contactButtons: {
      display: 'flex',
      gap: '15px',
      justifyContent: 'center',
      marginTop: '20px'
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Trung tâm trợ giúp</h1>
        <p style={styles.subtitle}>
          Bạn có thắc mắc? Chúng tôi có câu trả lời cho bạn!
        </p>
        
        <div style={styles.searchBox}>
          <input
            type="text"
            placeholder="Tìm kiếm câu hỏi..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={styles.searchInput}
          />
          <Button variant="primary">Tìm</Button>
        </div>
      </div>

      {/* Quick Categories */}
      <div style={styles.categoryGrid}>
        {['Đặt hàng', 'Thanh toán', 'Vận chuyển', 'Trả hàng'].map((cat, idx) => (
          <div key={idx} style={styles.categoryCard}>
            <div style={styles.categoryIcon}>📦</div>
            <div style={styles.categoryName}>{cat}</div>
            <div style={styles.categoryDesc}>
              {idx === 0 && 'Hướng dẫn đặt thuê, hủy đơn'}
              {idx === 1 && 'Phương thức, tiền cọc, hoàn tiền'}
              {idx === 2 && 'Phí ship, thời gian, nhận hàng'}
              {idx === 3 && 'Quy trình trả, bồi thường'}
            </div>
          </div>
        ))}
      </div>

      {/* FAQs */}
      {filteredFaqs.map((category, catIdx) => (
        <div key={catIdx} style={styles.faqSection}>
          <h2 style={styles.faqCategory}>{category.category}</h2>
          {category.questions.map((faq, qIdx) => (
            <div key={qIdx} style={styles.faqItem}>
              <div 
                style={styles.faqQuestion}
                onClick={() => setActiveFaq(activeFaq === `${catIdx}-${qIdx}` ? null : `${catIdx}-${qIdx}`)}
              >
                <span>{faq.q}</span>
                <span style={{ fontSize: '20px' }}>
                  {activeFaq === `${catIdx}-${qIdx}` ? '−' : '+'}
                </span>
              </div>
              {activeFaq === `${catIdx}-${qIdx}` && (
                <div style={styles.faqAnswer}>
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      ))}

      {/* Contact Support */}
      <div style={styles.contactSection}>
        <h3 style={styles.contactTitle}>Không tìm thấy câu trả lời?</h3>
        <p style={{ color: '#666', marginBottom: '20px' }}>
          Đội ngũ hỗ trợ của chúng tôi luôn sẵn sàng giúp đỡ bạn
        </p>
        <div style={styles.contactButtons}>
          <Button variant="primary">Chat hỗ trợ</Button>
          <Button variant="outline">Gửi email</Button>
        </div>
        <p style={{ marginTop: '20px', fontSize: '14px', color: '#666' }}>
          Hotline: 1900 1234 (8:00 - 22:00 hàng ngày)
        </p>
      </div>
    </div>
  );
};

export default HelpCenterPage;