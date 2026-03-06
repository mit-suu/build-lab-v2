import React, { useState, useEffect } from 'react';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Modal from '../../components/ui/Modal';

const EventsPage = () => {
  const [events, setEvents] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    startDate: '',
    endDate: '',
    location: '',
    categories: [],
    image: '',
    status: 'upcoming'
  });

  useEffect(() => {
    // Mock data
    setEvents([
      {
        id: 1,
        name: 'Vietnam Cosplay Festival 2024',
        description: 'Lễ hội cosplay lớn nhất năm tại TP.HCM',
        startDate: '2024-07-15',
        endDate: '2024-07-17',
        location: 'Nhà thi đấu Phú Thọ, TP.HCM',
        categories: ['cosplay'],
        image: '/events/cosplay-fest.jpg',
        status: 'upcoming',
        registeredShops: 45,
        expectedAttendees: 5000
      },
      {
        id: 2,
        name: 'Tết Nguyên Đán 2024',
        description: 'Mùa Tết truyền thống',
        startDate: '2024-02-08',
        endDate: '4-02-14',
        location: 'Toàn quốc',
        categories: ['aodai'],
        image: '/events/tet.jpg',
        status: 'ongoing',
        registeredShops: 123,
        expectedAttendees: 10000
      },
      {
        id: 3,
        name: 'Mùa cưới 2024',
        description: 'Mùa cưới cao điểm',
        startDate: '2024-05-01',
        endDate: '2024-06-30',
        location: 'Toàn quốc',
        categories: ['dress', 'vest'],
        image: '/events/wedding.jpg',
        status: 'upcoming',
        registeredShops: 67,
        expectedAttendees: 0
      },
      {
        id: 4,
        name: 'Halloween 2024',
        description: 'Lễ hội hóa trang ma quái',
        startDate: '2024-10-31',
        endDate: '2024-11-02',
        location: 'Phố đi bộ Nguyễn Huệ, TP.HCM',
        categories: ['cosplay'],
        image: '/events/halloween.jpg',
        status: 'upcoming',
        registeredShops: 23,
        expectedAttendees: 3000
      },
      {
        id: 5,
        name: 'Tất niên 2024',
        description: 'Mùa tiệc cuối năm',
        startDate: '2024-12-20',
        endDate: '2025-01-05',
        location: 'Toàn quốc',
        categories: ['dress', 'aodai', 'vest'],
        image: '/events/year-end.jpg',
        status: 'upcoming',
        registeredShops: 0,
        expectedAttendees: 0
      }
    ]);
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleCategoryChange = (category) => {
    const newCategories = formData.categories.includes(category)
      ? formData.categories.filter(c => c !== category)
      : [...formData.categories, category];
    
    setFormData({
      ...formData,
      categories: newCategories
    });
  };

  const handleAddEvent = () => {
    const newEvent = {
      id: Date.now(),
      ...formData,
      registeredShops: 0,
      expectedAttendees: 0
    };
    setEvents([...events, newEvent]);
    setShowAddModal(false);
    resetForm();
  };

  const handleEditEvent = () => {
    setEvents(events.map(event => 
      event.id === editingEvent.id ? { ...event, ...formData } : event
    ));
    setEditingEvent(null);
    resetForm();
  };

  const handleDeleteEvent = (id) => {
    if (window.confirm('Bạn có chắc muốn xóa sự kiện này?')) {
      setEvents(events.filter(event => event.id !== id));
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      startDate: '',
      endDate: '',
      location: '',
      categories: [],
      image: '',
      status: 'upcoming'
    });
  };

  const getStatusBadge = (status) => {
    const badges = {
      upcoming: { color: '#2196F3', bg: '#E3F2FD', text: 'Sắp diễn ra' },
      ongoing: { color: '#4CAF50', bg: '#E8F5E9', text: 'Đang diễn ra' },
      ended: { color: '#9E9E9E', bg: '#F5F5F5', text: 'Đã kết thúc' }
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
      gridTemplateColumns: 'repeat(3, 1fr)',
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
    eventGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      gap: '20px'
    },
    eventCard: {
      border: '1px solid #e0e0e0',
      borderRadius: '8px',
      overflow: 'hidden',
      transition: 'transform 0.2s, boxShadow 0.2s',
      ':hover': {
        transform: 'translateY(-2px)',
        boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
      }
    },
    eventImage: {
      height: '150px',
      backgroundColor: '#f0f0f0',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      position: 'relative'
    },
    eventBadge: {
      position: 'absolute',
      top: '10px',
      right: '10px',
      padding: '4px 8px',
      borderRadius: '4px',
      fontSize: '11px',
      fontWeight: '500'
    },
    eventContent: {
      padding: '15px'
    },
    eventName: {
      fontSize: '18px',
      fontWeight: 'bold',
      marginBottom: '5px'
    },
    eventDate: {
      fontSize: '13px',
      color: '#666',
      marginBottom: '5px',
      display: 'flex',
      alignItems: 'center',
      gap: '5px'
    },
    eventLocation: {
      fontSize: '13px',
      color: '#666',
      marginBottom: '10px',
      display: 'flex',
      alignItems: 'center',
      gap: '5px'
    },
    eventCategories: {
      display: 'flex',
      gap: '5px',
      marginBottom: '10px',
      flexWrap: 'wrap'
    },
    categoryTag: {
      padding: '2px 8px',
      borderRadius: '12px',
      backgroundColor: '#f0f0f0',
      fontSize: '11px',
      color: '#666'
    },
    eventStats: {
      display: 'flex',
      justifyContent: 'space-between',
      marginBottom: '15px',
      fontSize: '12px',
      color: '#666'
    },
    eventActions: {
      display: 'flex',
      gap: '10px',
      justifyContent: 'flex-end'
    },
    actionButton: {
      padding: '6px 12px',
      borderRadius: '4px',
      border: '1px solid #e0e0e0',
      backgroundColor: '#fff',
      cursor: 'pointer',
      fontSize: '12px'
    },
    form: {
      display: 'flex',
      flexDirection: 'column',
      gap: '15px'
    },
    formRow: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '15px'
    },
    categoryGroup: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      gap: '10px',
      marginTop: '5px'
    },
    categoryCheckbox: {
      display: 'flex',
      alignItems: 'center',
      gap: '5px',
      fontSize: '14px'
    }
  };

  // Calculate stats
  const upcomingEvents = events.filter(e => e.status === 'upcoming').length;
  const ongoingEvents = events.filter(e => e.status === 'ongoing').length;
  const totalShops = events.reduce((sum, e) => sum + (e.registeredShops || 0), 0);

  return (
    <div>
      <div style={styles.header}>
        <h1 style={styles.title}>Quản lý sự kiện</h1>
        <Button variant="primary" onClick={() => setShowAddModal(true)}>
          + Thêm sự kiện
        </Button>
      </div>

      {/* Stats */}
      <div style={styles.stats}>
        <div style={styles.statCard}>
          <div style={styles.statValue}>{events.length}</div>
          <div style={styles.statLabel}>Tổng sự kiện</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statValue}>{upcomingEvents}</div>
          <div style={styles.statLabel}>Sắp diễn ra</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statValue}>{ongoingEvents}</div>
          <div style={styles.statLabel}>Đang diễn ra</div>
        </div>
      </div>

      <div style={styles.container}>
        {/* Events Grid */}
        <div style={styles.eventGrid}>
          {events.map(event => {
            const status = getStatusBadge(event.status);
            return (
              <div key={event.id} style={styles.eventCard}>
                <div style={{
                  ...styles.eventImage,
                  backgroundImage: `url(${event.image || '/event-placeholder.jpg'})`
                }}>
                  <span style={{
                    ...styles.eventBadge,
                    backgroundColor: status.bg,
                    color: status.color
                  }}>
                    {status.text}
                  </span>
                </div>
                <div style={styles.eventContent}>
                  <h3 style={styles.eventName}>{event.name}</h3>
                  <div style={styles.eventDate}>
                    📅 {new Date(event.startDate).toLocaleDateString('vi-VN')} - {new Date(event.endDate).toLocaleDateString('vi-VN')}
                  </div>
                  <div style={styles.eventLocation}>
                    📍 {event.location}
                  </div>
                  <div style={styles.eventCategories}>
                    {event.categories.map(cat => (
                      <span key={cat} style={styles.categoryTag}>
                        {cat === 'dress' ? 'Váy dạ hội' :
                         cat === 'cosplay' ? 'Cosplay' :
                         cat === 'aodai' ? 'Áo dài' :
                         cat === 'vest' ? 'Vest' : cat}
                      </span>
                    ))}
                  </div>
                  <div style={styles.eventStats}>
                    <span>🏪 {event.registeredShops} shop tham gia</span>
                    <span>👥 {event.expectedAttendees} người dự kiến</span>
                  </div>
                  <p style={{ fontSize: '14px', color: '#666', marginBottom: '15px' }}>
                    {event.description}
                  </p>
                  <div style={styles.eventActions}>
                    <button 
                      style={styles.actionButton}
                      onClick={() => {
                        setEditingEvent(event);
                        setFormData(event);
                      }}
                    >
                      Sửa
                    </button>
                    <button 
                      style={{...styles.actionButton, color: '#F44336'}}
                      onClick={() => handleDeleteEvent(event.id)}
                    >
                      Xóa
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Add/Edit Event Modal */}
      <Modal
        isOpen={showAddModal || editingEvent}
        onClose={() => {
          setShowAddModal(false);
          setEditingEvent(null);
          resetForm();
        }}
        title={editingEvent ? 'Sửa sự kiện' : 'Thêm sự kiện mới'}
        size="lg"
      >
        <div style={styles.form}>
          <Input
            label="Tên sự kiện"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            placeholder="VD: Vietnam Cosplay Festival 2024"
            required
          />

          <Input
            label="Mô tả"
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            placeholder="Mô tả về sự kiện"
            multiline
            rows={3}
          />

          <div style={styles.formRow}>
            <Input
              label="Ngày bắt đầu"
              name="startDate"
              type="date"
              value={formData.startDate}
              onChange={handleInputChange}
            />
            <Input
              label="Ngày kết thúc"
              name="endDate"
              type="date"
              value={formData.endDate}
              onChange={handleInputChange}
            />
          </div>

          <Input
            label="Địa điểm"
            name="location"
            value={formData.location}
            onChange={handleInputChange}
            placeholder="VD: Nhà thi đấu Phú Thọ, TP.HCM"
          />

          <div>
            <label style={{ display: 'block', marginBottom: '10px', fontSize: '14px', fontWeight: '500' }}>
              Danh mục liên quan
            </label>
            <div style={styles.categoryGroup}>
              <label style={styles.categoryCheckbox}>
                <input
                  type="checkbox"
                  checked={formData.categories.includes('dress')}
                  onChange={() => handleCategoryChange('dress')}
                />
                Váy dạ hội
              </label>
              <label style={styles.categoryCheckbox}>
                <input
                  type="checkbox"
                  checked={formData.categories.includes('cosplay')}
                  onChange={() => handleCategoryChange('cosplay')}
                />
                Cosplay
              </label>
              <label style={styles.categoryCheckbox}>
                <input
                  type="checkbox"
                  checked={formData.categories.includes('aodai')}
                  onChange={() => handleCategoryChange('aodai')}
                />
                Áo dài
              </label>
              <label style={styles.categoryCheckbox}>
                <input
                  type="checkbox"
                  checked={formData.categories.includes('vest')}
                  onChange={() => handleCategoryChange('vest')}
                />
                Vest
              </label>
            </div>
          </div>

          <div style={styles.formRow}>
            <div>
              <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>
                Trạng thái
              </label>
              <select
                name="status"
                value={formData.status}
                onChange={handleInputChange}
                style={{
                  width: '100%',
                  padding: '12px',
                  border: '1px solid #e0e0e0',
                  borderRadius: '4px',
                  fontSize: '14px'
                }}
              >
                <option value="upcoming">Sắp diễn ra</option>
                <option value="ongoing">Đang diễn ra</option>
                <option value="ended">Đã kết thúc</option>
              </select>
            </div>

            <Input
              label="Link hình ảnh"
              name="image"
              value={formData.image}
              onChange={handleInputChange}
              placeholder="/events/image.jpg"
            />
          </div>

          <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
            <Button 
              variant="primary" 
              fullWidth
              onClick={editingEvent ? handleEditEvent : handleAddEvent}
            >
              {editingEvent ? 'Cập nhật' : 'Thêm mới'}
            </Button>
            <Button 
              variant="outline" 
              fullWidth
              onClick={() => {
                setShowAddModal(false);
                setEditingEvent(null);
                resetForm();
              }}
            >
              Hủy
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default EventsPage;