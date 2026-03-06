import React, { useState } from 'react';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

const SellerReportsPage = () => {
  const [reportType, setReportType] = useState('revenue');
  const [dateRange, setDateRange] = useState({
    from: '',
    to: ''
  });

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
      fontWeight: '500',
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
    previewSection: {
      border: '1px solid #e0e0e0',
      borderRadius: '8px',
      padding: '20px',
      marginBottom: '30px'
    },
    previewHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '20px'
    },
    previewTitle: {
      fontSize: '16px',
      fontWeight: 'bold'
    },
    chart: {
      height: '400px',
      backgroundColor: '#f9f9f9',
      borderRadius: '4px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: '20px'
    },
    summary: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: '15px',
      marginBottom: '20px'
    },
    summaryItem: {
      textAlign: 'center',
      padding: '15px',
      backgroundColor: '#f5f5f5',
      borderRadius: '4px'
    },
    summaryLabel: {
      fontSize: '12px',
      color: '#666',
      marginBottom: '5px'
    },
    summaryValue: {
      fontSize: '20px',
      fontWeight: 'bold',
      color: '#4DB8FF'
    },
    table: {
      width: '100%',
      borderCollapse: 'collapse',
      marginTop: '20px'
    },
    th: {
      textAlign: 'left',
      padding: '10px',
      backgroundColor: '#f5f5f5',
      fontWeight: '500'
    },
    td: {
      padding: '10px',
      borderBottom: '1px solid #f0f0f0'
    },
    exportButtons: {
      display: 'flex',
      gap: '15px',
      justifyContent: 'flex-end',
      marginTop: '20px'
    }
  };

  const renderRevenueReport = () => (
    <div>
      <div style={styles.summary}>
        <div style={styles.summaryItem}>
          <div style={styles.summaryLabel}>Tổng doanh thu</div>
          <div style={styles.summaryValue}>32.450.000đ</div>
        </div>
        <div style={styles.summaryItem}>
          <div style={styles.summaryLabel}>Số đơn hàng</div>
          <div style={styles.summaryValue}>156</div>
        </div>
        <div style={styles.summaryItem}>
          <div style={styles.summaryLabel}>Trung bình/đơn</div>
          <div style={styles.summaryValue}>208.000đ</div>
        </div>
      </div>

      <div style={styles.chart}>
        [Biểu đồ doanh thu theo ngày]
      </div>

      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>Ngày</th>
            <th style={styles.th}>Số đơn</th>
            <th style={styles.th}>Doanh thu</th>
            <th style={styles.th}>Hoa hồng</th>
            <th style={styles.th}>Thực nhận</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={styles.td}>01/03/2024</td>
            <td style={styles.td}>5</td>
            <td style={styles.td}>2.150.000đ</td>
            <td style={styles.td}>215.000đ</td>
            <td style={styles.td}>1.935.000đ</td>
          </tr>
          <tr>
            <td style={styles.td}>02/03/2024</td>
            <td style={styles.td}>3</td>
            <td style={styles.td}>1.250.000đ</td>
            <td style={styles.td}>125.000đ</td>
            <td style={styles.td}>1.125.000đ</td>
          </tr>
          <tr>
            <td style={styles.td}>03/03/2024</td>
            <td style={styles.td}>7</td>
            <td style={styles.td}>3.450.000đ</td>
            <td style={styles.td}>345.000đ</td>
            <td style={styles.td}>3.105.000đ</td>
          </tr>
        </tbody>
      </table>
    </div>
  );

  const renderProductReport = () => (
    <div>
      <div style={styles.summary}>
        <div style={styles.summaryItem}>
          <div style={styles.summaryLabel}>Tổng sản phẩm</div>
          <div style={styles.summaryValue}>45</div>
        </div>
        <div style={styles.summaryItem}>
          <div style={styles.summaryLabel}>Đã cho thuê</div>
          <div style={styles.summaryValue}>156 lượt</div>
        </div>
        <div style={styles.summaryItem}>
          <div style={styles.summaryLabel}>Tỉ lệ lấp đầy</div>
          <div style={styles.summaryValue}>68%</div>
        </div>
      </div>

      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>Sản phẩm</th>
            <th style={styles.th}>Danh mục</th>
            <th style={styles.th}>Lượt thuê</th>
            <th style={styles.th}>Doanh thu</th>
            <th style={styles.th}>Tỉ lệ</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={styles.td}>Đầm dạ hội đỏ</td>
            <td style={styles.td}>Váy dạ hội</td>
            <td style={styles.td}>23</td>
            <td style={styles.td}>11.500.000đ</td>
            <td style={styles.td}>35%</td>
          </tr>
          <tr>
            <td style={styles.td}>Váy đen cổ điển</td>
            <td style={styles.td}>Váy dạ hội</td>
            <td style={styles.td}>21</td>
            <td style={styles.td}>9.450.000đ</td>
            <td style={styles.td}>29%</td>
          </tr>
          <tr>
            <td style={styles.td}>Đầm ren trắng</td>
            <td style={styles.td}>Váy dạ hội</td>
            <td style={styles.td}>15</td>
            <td style={styles.td}>8.250.000đ</td>
            <td style={styles.td}>25%</td>
          </tr>
        </tbody>
      </table>
    </div>
  );

  const renderCustomerReport = () => (
    <div>
      <div style={styles.summary}>
        <div style={styles.summaryItem}>
          <div style={styles.summaryLabel}>Tổng khách hàng</div>
          <div style={styles.summaryValue}>89</div>
        </div>
        <div style={styles.summaryItem}>
          <div style={styles.summaryLabel}>Khách mới</div>
          <div style={styles.summaryValue}>12</div>
        </div>
        <div style={styles.summaryItem}>
          <div style={styles.summaryLabel}>Tỉ lệ quay lại</div>
          <div style={styles.summaryValue}>35%</div>
        </div>
      </div>

      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>Khách hàng</th>
            <th style={styles.th}>Số đơn</th>
            <th style={styles.th}>Tổng chi tiêu</th>
            <th style={styles.th}>Lần cuối</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={styles.td}>Nguyễn Thị Thu Hương</td>
            <td style={styles.td}>3</td>
            <td style={styles.td}>2.850.000đ</td>
            <td style={styles.td}>15/03/2024</td>
          </tr>
          <tr>
            <td style={styles.td}>Ngô Hằng</td>
            <td style={styles.td}>2</td>
            <td style={styles.td}>3.820.000đ</td>
            <td style={styles.td}>10/03/2024</td>
          </tr>
          <tr>
            <td style={styles.td}>Trần Văn Nam</td>
            <td style={styles.td}>1</td>
            <td style={styles.td}>980.000đ</td>
            <td style={styles.td}>05/03/2024</td>
          </tr>
        </tbody>
      </table>
    </div>
  );

  return (
    <div>
      <div style={styles.header}>
        <h2 style={styles.title}>Báo cáo & Thống kê</h2>
        <p style={styles.subtitle}>Xem báo cáo chi tiết về hoạt động kinh doanh của shop</p>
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
            <div style={styles.typeDesc}>Báo cáo doanh thu theo thời gian</div>
          </div>
          <div 
            style={{...styles.typeCard, ...(reportType === 'product' ? styles.selectedType : {})}}
            onClick={() => setReportType('product')}
          >
            <div style={styles.typeIcon}>📦</div>
            <div style={styles.typeName}>Sản phẩm</div>
            <div style={styles.typeDesc}>Hiệu suất từng sản phẩm</div>
          </div>
          <div 
            style={{...styles.typeCard, ...(reportType === 'customer' ? styles.selectedType : {})}}
            onClick={() => setReportType('customer')}
          >
            <div style={styles.typeIcon}>👥</div>
            <div style={styles.typeName}>Khách hàng</div>
            <div style={styles.typeDesc}>Phân tích khách hàng</div>
          </div>
          <div 
            style={{...styles.typeCard, ...(reportType === 'inventory' ? styles.selectedType : {})}}
            onClick={() => setReportType('inventory')}
          >
            <div style={styles.typeIcon}>📊</div>
            <div style={styles.typeName}>Tồn kho</div>
            <div style={styles.typeDesc}>Tình trạng kho hàng</div>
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

        {/* Report Preview */}
        <div style={styles.previewSection}>
          <div style={styles.previewHeader}>
            <h3 style={styles.previewTitle}>
              {reportType === 'revenue' && 'Báo cáo doanh thu'}
              {reportType === 'product' && 'Báo cáo sản phẩm'}
              {reportType === 'customer' && 'Báo cáo khách hàng'}
              {reportType === 'inventory' && 'Báo cáo tồn kho'}
            </h3>
            <div style={{ display: 'flex', gap: '10px' }}>
              <Button variant="outline" size="sm">Xem chi tiết</Button>
            </div>
          </div>

          {reportType === 'revenue' && renderRevenueReport()}
          {reportType === 'product' && renderProductReport()}
          {reportType === 'customer' && renderCustomerReport()}
          {reportType === 'inventory' && (
            <div style={{ textAlign: 'center', padding: '50px' }}>
              <p>Báo cáo tồn kho đang được phát triển</p>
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
    </div>
  );
};

export default SellerReportsPage;