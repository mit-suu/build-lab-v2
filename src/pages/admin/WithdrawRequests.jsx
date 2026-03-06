import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Modal from '../../components/ui/Modal';

const WithdrawRequests = () => {
  const [requests, setRequests] = useState([]);
  const [filteredRequests, setFilteredRequests] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [approvalNote, setApprovalNote] = useState('');

  useEffect(() => {
    // Mock data
    setRequests([
      {
        id: 'WD001',
        shopId: 101,
        shopName: 'Minh Anh Style',
        ownerName: 'Bích Nhân',
        amount: 5000000,
        bankName: 'Vietcombank',
        accountNumber: '1234567890',
        accountHolder: 'CÔNG TY TNHH MINH ANH STYLE',
        status: 'pending',
        requestedAt: '15/03/2024 10:30',
        processedAt: null,
        note: 'Rút tiền tháng 2/2024'
      },
      {
        id: 'WD002',
        shopId: 102,
        shopName: 'Cosplay Factory',
        ownerName: 'Trần Văn Nam',
        amount: 3500000,
        bankName: 'Techcombank',
        accountNumber: '0987654321',
        accountHolder: 'TRẦN VĂN NAM',
        status: 'pending',
        requestedAt: '15/03/2024 09:15',
        processedAt: null,
        note: ''
      },
      {
        id: 'WD003',
        shopId: 101,
        shopName: 'Minh Anh Style',
        ownerName: 'Bích Nhân',
        amount: 2000000,
        bankName: 'Vietcombank',
        accountNumber: '1234567890',
        accountHolder: 'CÔNG TY TNHH MINH ANH STYLE',
        status: 'completed',
        requestedAt: '14/03/2024 16:20',
        processedAt: '15/03/2024 08:30',
        approvedBy: 'Admin',
        note: 'Đã chuyển tiền thành công'
      },
      {
        id: 'WD004',
        shopId: 103,
        shopName: 'Áo Dài Xinh',
        ownerName: 'Lê Thị Mai',
        amount: 1500000,
        bankName: 'BIDV',
        accountNumber: '5678901234',
        accountHolder: 'LÊ THỊ MAI',
        status: 'completed',
        requestedAt: '13/03/2024 14:20',
        processedAt: '14/03/2024 09:45',
        approvedBy: 'Admin',
        note: 'Đã xử lý'
      },
      {
        id: 'WD005',
        shopId: 102,
        shopName: 'Cosplay Factory',
        ownerName: 'Trần Văn Nam',
        amount: 4000000,
        bankName: 'Techcombank',
        accountNumber: '0987654321',
        accountHolder: 'TRẦN VĂN NAM',
        status: 'rejected',
        requestedAt: '12/03/2024 11:30',
        processedAt: '13/03/2024 10:15',
        approvedBy: 'Admin',
        note: 'Số dư không đủ để rút',
        rejectReason: 'Tài khoản không đủ số dư khả dụng'
      },
      {
        id: 'WD006',
        shopId: 104,
        shopName: 'Vintage Rental',
        ownerName: 'Nguyễn Thị Hồng',
        amount: 2500000,
        bankName: 'Agribank',
        accountNumber: '3456789012',
        accountHolder: 'NGUYỄN THỊ HỒNG',
        status: 'pending',
        requestedAt: '15/03/2024 14:45',
        processedAt: null,
        note: 'Cần rút gấp'
      }
    ]);
  }, []);

  useEffect(() => {
    let filtered = [...requests];
    
    if (searchQuery) {
      filtered = filtered.filter(r => 
        r.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.shopName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.ownerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.accountNumber.includes(searchQuery)
      );
    }
    
    if (statusFilter !== 'all') {
      filtered = filtered.filter(r => r.status === statusFilter);
    }
    
    setFilteredRequests(filtered);
  }, [searchQuery, statusFilter, requests]);

  const handleApprove = (request) => {
    setSelectedRequest(request);
    setShowDetailModal(true);
  };

  const confirmApprove = () => {
    setRequests(requests.map(r => 
      r.id === selectedRequest.id 
        ? { 
            ...r, 
            status: 'completed', 
            processedAt: new Date().toLocaleString('vi-VN'),
            approvedBy: 'Admin',
            note: approvalNote || 'Đã duyệt'
          } 
        : r
    ));
    setShowDetailModal(false);
    setSelectedRequest(null);
    setApprovalNote('');
    alert('Đã duyệt yêu cầu rút tiền!');
  };

  const handleReject = (id) => {
    const reason = prompt('Nhập lý do từ chối:');
    if (reason) {
      setRequests(requests.map(r => 
        r.id === id 
          ? { 
              ...r, 
              status: 'rejected', 
              processedAt: new Date().toLocaleString('vi-VN'),
              approvedBy: 'Admin',
              rejectReason: reason 
            } 
          : r
      ));
    }
  };

  const getStatusBadge = (status) => {
    const badges = {
      pending: { color: '#FFC107', bg: '#FFF3CD', text: 'Chờ duyệt' },
      completed: { color: '#4CAF50', bg: '#E8F5E9', text: 'Đã duyệt' },
      rejected: { color: '#F44336', bg: '#FFEBEE', text: 'Từ chối' }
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
    stats: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: '20px',
      marginBottom: '30px'
    },
    statCard: {
      backgroundColor: '#f5f5f5',
      borderRadius: '8px',
      padding: '20px',
      textAlign: 'center'
    },
    statValue: {
      fontSize: '28px',
      fontWeight: 'bold',
      color: '#4DB8FF',
      marginBottom: '5px'
    },
    statLabel: {
      fontSize: '14px',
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
      whiteSpace: 'nowrap',
      border: 'none',
      fontSize: '14px'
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
    requestId: {
      fontWeight: 'bold',
      color: '#4DB8FF'
    },
    shopInfo: {
      fontWeight: '500'
    },
    bankInfo: {
      fontSize: '12px',
      color: '#666'
    },
    amount: {
      fontWeight: 'bold',
      fontSize: '16px'
    },
    statusBadge: {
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
    approveButton: {
      backgroundColor: '#4CAF50',
      color: '#fff',
      borderColor: '#4CAF50'
    },
    rejectButton: {
      backgroundColor: '#F44336',
      color: '#fff',
      borderColor: '#F44336'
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
    },
    summary: {
      display: 'flex',
      justifyContent: 'space-between',
      padding: '15px',
      backgroundColor: '#f9f9f9',
      borderRadius: '4px',
      marginBottom: '20px'
    },
    summaryItem: {
      textAlign: 'center'
    },
    summaryLabel: {
      fontSize: '12px',
      color: '#666',
      marginBottom: '3px'
    },
    summaryValue: {
      fontSize: '18px',
      fontWeight: 'bold',
      color: '#333'
    },
    modalContent: {
      padding: '20px'
    },
    detailRow: {
      display: 'flex',
      marginBottom: '15px',
      padding: '10px',
      backgroundColor: '#f9f9f9',
      borderRadius: '4px'
    },
    detailLabel: {
      width: '120px',
      color: '#666',
      fontWeight: '500'
    },
    detailValue: {
      flex: 1,
      fontWeight: 'bold'
    },
    noteInput: {
      width: '100%',
      padding: '12px',
      border: '1px solid #e0e0e0',
      borderRadius: '4px',
      marginTop: '15px',
      marginBottom: '20px',
      resize: 'vertical'
    }
  };

  // Calculate stats
  const pendingCount = requests.filter(r => r.status === 'pending').length;
  const pendingAmount = requests
    .filter(r => r.status === 'pending')
    .reduce((sum, r) => sum + r.amount, 0);
  
  const completedCount = requests.filter(r => r.status === 'completed').length;
  const completedAmount = requests
    .filter(r => r.status === 'completed')
    .reduce((sum, r) => sum + r.amount, 0);
  
  const totalAmount = requests.reduce((sum, r) => sum + r.amount, 0);

  return (
    <div>
      <div style={styles.header}>
        <h1 style={styles.title}>Quản lý yêu cầu rút tiền</h1>
        <Button variant="primary">Xuất báo cáo</Button>
      </div>

      {/* Stats Cards */}
      <div style={styles.stats}>
        <div style={styles.statCard}>
          <div style={styles.statValue}>{requests.length}</div>
          <div style={styles.statLabel}>Tổng yêu cầu</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statValue}>{pendingCount}</div>
          <div style={styles.statLabel}>Chờ duyệt</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statValue}>{completedCount}</div>
          <div style={styles.statLabel}>Đã duyệt</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statValue}>{totalAmount.toLocaleString()}đ</div>
          <div style={styles.statLabel}>Tổng tiền</div>
        </div>
      </div>

      {/* Summary */}
      <div style={styles.summary}>
        <div style={styles.summaryItem}>
          <div style={styles.summaryLabel}>Đang chờ duyệt</div>
          <div style={styles.summaryValue}>{pendingAmount.toLocaleString()}đ</div>
        </div>
        <div style={styles.summaryItem}>
          <div style={styles.summaryLabel}>Đã duyệt</div>
          <div style={styles.summaryValue}>{completedAmount.toLocaleString()}đ</div>
        </div>
        <div style={styles.summaryItem}>
          <div style={styles.summaryLabel}>Số lượng shop</div>
          <div style={styles.summaryValue}>
            {new Set(requests.map(r => r.shopId)).size}
          </div>
        </div>
      </div>

      <div style={styles.container}>
        {/* Filters */}
        <div style={styles.filters}>
          <div style={styles.searchBox}>
            <Input
              placeholder="Tìm kiếm theo mã, shop, chủ shop..."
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
              style={{...styles.filterTab, ...(statusFilter === 'pending' ? styles.activeFilter : {})}}
              onClick={() => setStatusFilter('pending')}
            >
              Chờ duyệt
            </button>
            <button 
              style={{...styles.filterTab, ...(statusFilter === 'completed' ? styles.activeFilter : {})}}
              onClick={() => setStatusFilter('completed')}
            >
              Đã duyệt
            </button>
            <button 
              style={{...styles.filterTab, ...(statusFilter === 'rejected' ? styles.activeFilter : {})}}
              onClick={() => setStatusFilter('rejected')}
            >
              Từ chối
            </button>
          </div>
        </div>

        {/* Requests Table */}
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Mã yêu cầu</th>
              <th style={styles.th}>Shop</th>
              <th style={styles.th}>Chủ shop</th>
              <th style={styles.th}>Số tiền</th>
              <th style={styles.th}>Tài khoản</th>
              <th style={styles.th}>Ngày yêu cầu</th>
              <th style={styles.th}>Trạng thái</th>
              <th style={styles.th}>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {filteredRequests.map(request => {
              const status = getStatusBadge(request.status);
              return (
                <tr key={request.id}>
                  <td style={styles.td}>
                    <span style={styles.requestId}>{request.id}</span>
                  </td>
                  <td style={styles.td}>
                    <div style={styles.shopInfo}>{request.shopName}</div>
                    <div style={styles.bankInfo}>ID: {request.shopId}</div>
                  </td>
                  <td style={styles.td}>{request.ownerName}</td>
                  <td style={styles.td}>
                    <span style={styles.amount}>{request.amount.toLocaleString()}đ</span>
                  </td>
                  <td style={styles.td}>
                    <div>{request.bankName}</div>
                    <div style={styles.bankInfo}>{request.accountNumber}</div>
                    <div style={styles.bankInfo}>{request.accountHolder}</div>
                  </td>
                  <td style={styles.td}>
                    <div>{request.requestedAt}</div>
                    {request.processedAt && (
                      <div style={{ fontSize: '11px', color: '#999' }}>
                        Xử lý: {request.processedAt}
                      </div>
                    )}
                  </td>
                  <td style={styles.td}>
                    <span style={{...styles.statusBadge, backgroundColor: status.bg, color: status.color}}>
                      {status.text}
                    </span>
                    {request.rejectReason && (
                      <div style={{ fontSize: '10px', color: '#F44336', marginTop: '3px' }}>
                        {request.rejectReason}
                      </div>
                    )}
                  </td>
                  <td style={styles.td}>
                    <div style={styles.actions}>
                      {request.status === 'pending' && (
                        <>
                          <button 
                            style={{...styles.actionButton, ...styles.approveButton}}
                            onClick={() => handleApprove(request)}
                          >
                            Duyệt
                          </button>
                          <button 
                            style={{...styles.actionButton, ...styles.rejectButton}}
                            onClick={() => handleReject(request.id)}
                          >
                            Từ chối
                          </button>
                        </>
                      )}
                      <button style={styles.actionButton}>
                        Chi tiết
                      </button>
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

      {/* Approval Modal */}
      <Modal
        isOpen={showDetailModal}
        onClose={() => {
          setShowDetailModal(false);
          setSelectedRequest(null);
          setApprovalNote('');
        }}
        title="Duyệt yêu cầu rút tiền"
      >
        {selectedRequest && (
          <div style={styles.modalContent}>
            <div style={styles.detailRow}>
              <span style={styles.detailLabel}>Mã yêu cầu:</span>
              <span style={styles.detailValue}>{selectedRequest.id}</span>
            </div>
            <div style={styles.detailRow}>
              <span style={styles.detailLabel}>Shop:</span>
              <span style={styles.detailValue}>{selectedRequest.shopName}</span>
            </div>
            <div style={styles.detailRow}>
              <span style={styles.detailLabel}>Chủ shop:</span>
              <span style={styles.detailValue}>{selectedRequest.ownerName}</span>
            </div>
            <div style={styles.detailRow}>
              <span style={styles.detailLabel}>Số tiền:</span>
              <span style={{...styles.detailValue, color: '#4DB8FF', fontSize: '20px'}}>
                {selectedRequest.amount.toLocaleString()}đ
              </span>
            </div>
            <div style={styles.detailRow}>
              <span style={styles.detailLabel}>Ngân hàng:</span>
              <span style={styles.detailValue}>{selectedRequest.bankName}</span>
            </div>
            <div style={styles.detailRow}>
              <span style={styles.detailLabel}>Số tài khoản:</span>
              <span style={styles.detailValue}>{selectedRequest.accountNumber}</span>
            </div>
            <div style={styles.detailRow}>
              <span style={styles.detailLabel}>Chủ tài khoản:</span>
              <span style={styles.detailValue}>{selectedRequest.accountHolder}</span>
            </div>
            <div style={styles.detailRow}>
              <span style={styles.detailLabel}>Ngày yêu cầu:</span>
              <span style={styles.detailValue}>{selectedRequest.requestedAt}</span>
            </div>
            <div style={styles.detailRow}>
              <span style={styles.detailLabel}>Ghi chú:</span>
              <span style={styles.detailValue}>{selectedRequest.note || 'Không có'}</span>
            </div>

            <textarea
              placeholder="Thêm ghi chú khi duyệt (tùy chọn)..."
              style={styles.noteInput}
              rows={3}
              value={approvalNote}
              onChange={(e) => setApprovalNote(e.target.value)}
            />

            <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
              <Button variant="primary" fullWidth onClick={confirmApprove}>
                Xác nhận duyệt
              </Button>
              <Button 
                variant="outline" 
                fullWidth 
                onClick={() => {
                  setShowDetailModal(false);
                  setSelectedRequest(null);
                  setApprovalNote('');
                }}
              >
                Hủy
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default WithdrawRequests;