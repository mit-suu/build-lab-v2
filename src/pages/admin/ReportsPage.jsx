import React, { useState } from 'react';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

const AdminReportsPage = () => {
  const [reportType, setReportType] = useState('revenue');
  const [dateRange, setDateRange] = useState({
    from: '',
    to: ''
  });
  const [selectedYear, setSelectedYear] = useState('2024');

  const styles = {
    container: {
      backgroundColor: '#fff',
      borderRadius: '8px',
      padding: '30px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    },
    header: {
      marginBottom: '30px'
    },
    title: {
      fontSize: '24px',
      fontWeight: 'bold',
      marginBottom: '10px'
    },
    subtitle: {
      color: '#666',
      fontSize: '14px'
    },
    reportTypes: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: '15px',
      marginBottom: '30px'
    },
    typeCard: {
      padding: '20px',
      border: '1px solid #e0e0e0',
      borderRadius: '8px',
      cursor: 'pointer',
      textAlign: 'center',
      transition: 'all 0.2s'
    },
    selectedType: {
      borderColor: '#4DB8FF',
      backgroundColor: '#fff5f5'
    },
    typeIcon: {
      fontSize: '32px',
      marginBottom: '10px'
    },
    typeName: {
      fontWeight: 'bold',
      marginBottom: '5px'
    },
    typeDesc: {
      fontSize: '12px',
      color: '#666'
    },
    filterSection: {
      backgroundColor: '#f5f5f5',
      borderRadius: '8px',
      padding: '20px',
      marginBottom: '30px'
    },
    filterTitle: {
      fontSize: '16px',
      fontWeight: 'bold',
      marginBottom: '15px'
    },
    filterRow: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr auto',
      gap: '15px',
      alignItems: 'end'
    },
    summaryCards: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: '20px',
      marginBottom: '30px'
    },
    summaryCard: {
      backgroundColor: '#f9f9f9',
      borderRadius: '8px',
      padding: '20px'
    },
    summaryLabel: {
      fontSize: '14px',
      color: '#666',
      marginBottom: '5px'
    },
    summaryValue: {
      fontSize: '28px',
      fontWeight: 'bold',
      color: '#333'
    },
    summaryChange: {
      fontSize: '12px',
      color: '#4CAF50',
      marginTop: '5px'
    },
    chart: {
      height: '400px',
      backgroundColor: '#f9f9f9',
      borderRadius: '8px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: '30px',
      color: '#999'
    },
    tableSection: {
      marginTop: '30px'
    },
    tableHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '20px'
    },
    tableTitle: {
      fontSize: '18px',
      fontWeight: 'bold'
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
    exportButtons: {
      display: 'flex',
      gap: '15px',
      justifyContent: 'flex-end',
      marginTop: '30px'
    },
    yearSelect: {
      padding: '8px 12px',
      border: '1px solid #e0e0e0',
      borderRadius: '4px',
      marginLeft: '15px'
    }
  };

  const renderRevenueReport = () => (
    <div>
      <div style={styles.summaryCards}>
        <div style={styles.summaryCard}>
          <div style={styles.summaryLabel}>Tổng doanh thu</div>
          <div style={styles.summaryValue}>456.789.000đ</div>
          <div style={styles.summaryChange}>+23% so với tháng trước</div>
        </div>
        <div style={styles.summaryCard}>
          <div style={styles.summaryLabel}>Hoa hồng nền tảng</div>
          <div style={styles.summaryValue}>45.678.900đ</div>
          <div style={styles.summaryChange}>10%</div>
        </div>
        <div style={styles.summaryCard}>
          <div style={styles.summaryLabel}>Tổng đơn hàng</div>
          <div style={styles.summaryValue}>1.234</div>
          <div style={styles.summaryChange}>+15%</div>
        </div>
        <div style={styles.summaryCard}>
          <div style={styles.summaryLabel}>Giá trị TB/đơn</div>
          <div style={styles.summaryValue}>370.000đ</div>
        </div>
      </div>

      <div style={styles.chart}>
        [Biểu đồ doanh thu theo tháng]
      </div>

      <div style={styles.tableSection}>
        <div style={styles.tableHeader}>
          <h3 style={styles.tableTitle}>Doanh thu theo tháng</h3>
          <select 
            style={styles.yearSelect}
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
          >
            <option>2024</option>
            <option>2023</option>
            <option>2022</option>
          </select>
        </div>

        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Tháng</th>
              <th style={styles.th}>Số đơn</th>
              <th style={styles.th}>Doanh thu</th>
              <th style={styles.th}>Hoa hồng</th>
              <th style={styles.th}>Tăng trưởng</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={styles.td}>Tháng 1</td>
              <td style={styles.td}>98</td>
              <td style={styles.td}>32.450.000đ</td>
              <td style={styles.td}>3.245.000đ</td>
              <td style={styles.td}>+5%</td>
            </tr>
            <tr>
              <td style={styles.td}>Tháng 2</td>
              <td style={styles.td}>112</td>
              <td style={styles.td}>38.760.000đ</td>
              <td style={styles.td}>3.876.000đ</td>
              <td style={styles.td}>+12%</td>
            </tr>
            <tr>
              <td style={styles.td}>Tháng 3</td>
              <td style={styles.td}>134</td>
              <td style={styles.td}>45.890.000đ</td>
              <td style={styles.td}>4.589.000đ</td>
              <td style={styles.td}>+18%</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderShopReport = () => (
    <div>
      <div style={styles.summaryCards}>
        <div style={styles.summaryCard}>
          <div style={styles.summaryLabel}>Tổng số shop</div>
          <div style={styles.summaryValue}>156</div>
          <div style={styles.summaryChange}>+12 mới</div>
        </div>
        <div style={styles.summaryCard}>
          <div style={styles.summaryLabel}>Shop hoạt động</div>
          <div style={styles.summaryValue}>144</div>
          <div style={styles.summaryChange}>92%</div>
        </div>
        <div style={styles.summaryCard}>
          <div style={styles.summaryLabel}>Shop mới</div>
          <div style={styles.summaryValue}>12</div>
          <div style={styles.summaryChange}>trong tháng</div>
        </div>
        <div style={styles.summaryCard}>
          <div style={styles.summaryLabel}>Shop VIP</div>
          <div style={styles.summaryValue}>23</div>
        </div>
      </div>

      <div style={styles.tableSection}>
        <div style={styles.tableHeader}>
          <h3 style={styles.tableTitle}>Top shop doanh thu</h3>
        </div>

        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Shop</th>
              <th style={styles.th}>Chủ shop</th>
              <th style={styles.th}>Số đơn</th>
              <th style={styles.th}>Doanh thu</th>
              <th style={styles.th}>Hoa hồng</th>
              <th style={styles.th}>Đánh giá</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={styles.td}>Minh Anh Style</td>
              <td style={styles.td}>Bích Nhân</td>
              <td style={styles.td}>156</td>
              <td style={styles.td}>32.450.000đ</td>
              <td style={styles.td}>3.245.000đ</td>
              <td style={styles.td}>4.8 ★</td>
            </tr>
            <tr>
              <td style={styles.td}>Cosplay Factory</td>
              <td style={styles.td}>Trần Văn Nam</td>
              <td style={styles.td}>89</td>
              <td style={styles.td}>25.600.000đ</td>
              <td style={styles.td}>2.560.000đ</td>
              <td style={styles.td}>4.9 ★</td>
            </tr>
            <tr>
              <td style={styles.td}>Áo Dài Xinh</td>
              <td style={styles.td}>Lê Thị Mai</td>
              <td style={styles.td}>45</td>
              <td style={styles.td}>12.300.000đ</td>
              <td style={styles.td}>1.230.000đ</td>
              <td style={styles.td}>4.5 ★</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderUserReport = () => (
    <div>
      <div style={styles.summaryCards}>
        <div style={styles.summaryCard}>
          <div style={styles.summaryLabel}>Tổng người dùng</div>
          <div style={styles.summaryValue}>2.345</div>
          <div style={styles.summaryChange}>+156 mới</div>
        </div>
        <div style={styles.summaryCard}>
          <div style={styles.summaryLabel}>Người thuê</div>
          <div style={styles.summaryValue}>2.189</div>
        </div>
        <div style={styles.summaryCard}>
          <div style={styles.summaryLabel}>Chủ shop</div>
          <div style={styles.summaryValue}>156</div>
        </div>
        <div style={styles.summaryCard}>
          <div style={styles.summaryLabel}>Tỉ lệ quay lại</div>
          <div style={styles.summaryValue}>35%</div>
        </div>
      </div>

      <div style={styles.tableSection}>
        <div style={styles.tableHeader}>
          <h3 style={styles.tableTitle}>Người dùng mới</h3>
        </div>

        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Người dùng</th>
              <th style={styles.th}>Email</th>
              <th style={styles.th}>Vai trò</th>
              <th style={styles.th}>Ngày đăng ký</th>
              <th style={styles.th}>Trạng thái</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={styles.td}>Nguyễn Văn A</td>
              <td style={styles.td}>a.nguyen@email.com</td>
              <td style={styles.td}>Người thuê</td>
              <td style={styles.td}>15/03/2024</td>
              <td style={styles.td}>Hoạt động</td>
            </tr>
            <tr>
              <td style={styles.td}>Trần Thị B</td>
              <td style={styles.td}>b.tran@email.com</td>
              <td style={styles.td}>Người thuê</td>
              <td style={styles.td}>14/03/2024</td>
              <td style={styles.td}>Hoạt động</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <div>
      <div style={styles.header}>
        <h1 style={styles.title}>Báo cáo & Thống kê</h1>
        <p style={styles.subtitle}>Tổng quan hoạt động của nền tảng</p>
      </div>

      <div style={styles.container}>
        {/* Report Types */}
        <div style={styles.reportTypes}>
          <div 
            style={{...styles.typeCard, ...(reportType === 'revenue' ? styles.selectedType : {})}}
            onClick={() => setReportType('revenue')}
          >
            <div style={styles.typeIcon}>💰</div>
            <div style={styles.typeName}>Doanh thu</div>
            <div style={styles.typeDesc}>Báo cáo doanh thu nền tảng</div>
          </div>
          <div 
            style={{...styles.typeCard, ...(reportType === 'shop' ? styles.selectedType : {})}}
            onClick={() => setReportType('shop')}
          >
            <div style={styles.typeIcon}>🏪</div>
            <div style={styles.typeName}>Shop</div>
            <div style={styles.typeDesc}>Hiệu suất các shop</div>
          </div>
          <div 
            style={{...styles.typeCard, ...(reportType === 'user' ? styles.selectedType : {})}}
            onClick={() => setReportType('user')}
          >
            <div style={styles.typeIcon}>👥</div>
            <div style={styles.typeName}>Người dùng</div>
            <div style={styles.typeDesc}>Phân tích người dùng</div>
          </div>
          <div 
            style={{...styles.typeCard, ...(reportType === 'product' ? styles.selectedType : {})}}
            onClick={() => setReportType('product')}
          >
            <div style={styles.typeIcon}>📦</div>
            <div style={styles.typeName}>Sản phẩm</div>
            <div style={styles.typeDesc}>Top sản phẩm, danh mục</div>
          </div>
        </div>

        {/* Date Range Filter */}
        <div style={styles.filterSection}>
          <h3 style={styles.filterTitle}>Chọn khoảng thời gian</h3>
          <div style={styles.filterRow}>
            <Input
              label="Từ ngày"
              type="date"
              value={dateRange.from}
              onChange={(e) => setDateRange({...dateRange, from: e.target.value})}
            />
            <Input
              label="Đến ngày"
              type="date"
              value={dateRange.to}
              onChange={(e) => setDateRange({...dateRange, to: e.target.value})}
            />
            <Button variant="primary" style={{ marginBottom: '15px' }}>
              Xem báo cáo
            </Button>
          </div>
        </div>

        {/* Report Content */}
        {reportType === 'revenue' && renderRevenueReport()}
        {reportType === 'shop' && renderShopReport()}
        {reportType === 'user' && renderUserReport()}
        {reportType === 'product' && (
          <div style={{ textAlign: 'center', padding: '50px' }}>
            <p>Báo cáo sản phẩm đang được phát triển</p>
          </div>
        )}

        {/* Export Buttons */}
        <div style={styles.exportButtons}>
          <Button variant="outline">Xuất PDF</Button>
          <Button variant="outline">Xuất Excel</Button>
          <Button variant="primary">In báo cáo</Button>
        </div>
      </div>
    </div>
  );
};

export default AdminReportsPage;