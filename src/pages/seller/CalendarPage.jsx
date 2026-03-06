import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MOCK_CALENDAR, MOCK_ORDERS } from '../../constants/mockData';

const CalendarPage = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [events, setEvents] = useState([]);
  const [selectedDate, setSelectedDate] = useState(null);

  useEffect(() => {
    // Convert calendar data to events
    const allEvents = [];
    
    Object.entries(MOCK_CALENDAR).forEach(([productId, dates]) => {
      dates.forEach(item => {
        if (item.status === 'booked') {
          const order = [
            ...MOCK_ORDERS.pending,
            ...MOCK_ORDERS.confirmed,
            ...MOCK_ORDERS.renting
          ].find(o => o.id === item.orderId);
          
          allEvents.push({
            productId,
            date: item.date,
            status: item.status,
            orderId: item.orderId,
            customerName: order?.userName || 'Khách hàng',
            productName: order?.products[0]?.name || 'Sản phẩm'
          });
        }
      });
    });
    
    setEvents(allEvents);
  }, []);

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDay = firstDay.getDay(); // 0 = Sunday, 1 = Monday, etc.
    
    return { daysInMonth, startingDay };
  };

  const getEventsForDate = (dateStr) => {
    return events.filter(e => e.date === dateStr);
  };

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const { daysInMonth, startingDay } = getDaysInMonth(currentDate);
  
  const monthNames = ['Tháng 1', 'Tháng 2', 'Tháng 3', 'Tháng 4', 'Tháng 5', 'Tháng 6', 
                      'Tháng 7', 'Tháng 8', 'Tháng 9', 'Tháng 10', 'Tháng 11', 'Tháng 12'];
  const dayNames = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];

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
      marginBottom: '30px'
    },
    title: {
      fontSize: '20px',
      fontWeight: 'bold'
    },
    monthNavigation: {
      display: 'flex',
      gap: '15px',
      alignItems: 'center'
    },
    navButton: {
      padding: '8px 16px',
      border: '1px solid #e0e0e0',
      borderRadius: '4px',
      backgroundColor: '#fff',
      cursor: 'pointer'
    },
    monthYear: {
      fontSize: '18px',
      fontWeight: '500',
      minWidth: '200px',
      textAlign: 'center'
    },
    calendar: {
      display: 'flex',
      flexDirection: 'column',
      border: '1px solid #e0e0e0',
      borderRadius: '4px',
      overflow: 'hidden'
    },
    weekDays: {
      display: 'grid',
      gridTemplateColumns: 'repeat(7, 1fr)',
      backgroundColor: '#f5f5f5',
      borderBottom: '1px solid #e0e0e0'
    },
    weekDay: {
      padding: '10px',
      textAlign: 'center',
      fontWeight: '500',
      color: '#666'
    },
    daysGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(7, 1fr)'
    },
    dayCell: {
      minHeight: '120px',
      padding: '10px',
      borderRight: '1px solid #e0e0e0',
      borderBottom: '1px solid #e0e0e0',
      cursor: 'pointer',
      position: 'relative'
    },
    dayNumber: {
      fontSize: '16px',
      fontWeight: '500',
      marginBottom: '5px'
    },
    eventItem: {
      padding: '4px 6px',
      marginBottom: '4px',
      borderRadius: '4px',
      fontSize: '11px',
      backgroundColor: '#E3F2FD',
      color: '#2196F3',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap'
    },
    bookedEvent: {
      backgroundColor: '#E3F2FD',
      color: '#2196F3'
    },
    maintenanceEvent: {
      backgroundColor: '#FFF3CD',
      color: '#FFC107'
    },
    emptyCell: {
      backgroundColor: '#f9f9f9'
    },
    selectedCell: {
      backgroundColor: '#FFF3E0'
    },
    legend: {
      display: 'flex',
      gap: '20px',
      marginTop: '20px',
      padding: '15px',
      backgroundColor: '#f5f5f5',
      borderRadius: '4px'
    },
    legendItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px'
    },
    legendColor: {
      width: '16px',
      height: '16px',
      borderRadius: '4px'
    },
    detailPanel: {
      marginTop: '20px',
      padding: '20px',
      backgroundColor: '#f9f9f9',
      borderRadius: '4px'
    },
    detailTitle: {
      fontSize: '16px',
      fontWeight: 'bold',
      marginBottom: '10px'
    },
    detailList: {
      listStyle: 'none',
      padding: 0
    },
    detailItem: {
      padding: '8px 0',
      borderBottom: '1px solid #e0e0e0'
    }
  };

  return (
    <div>
      <div style={styles.header}>
        <h2 style={styles.title}>Lịch cho thuê</h2>
        <div style={styles.monthNavigation}>
          <button style={styles.navButton} onClick={handlePrevMonth}>‹</button>
          <span style={styles.monthYear}>
            {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
          </span>
          <button style={styles.navButton} onClick={handleNextMonth}>›</button>
        </div>
      </div>

      <div style={styles.container}>
        {/* Calendar */}
        <div style={styles.calendar}>
          <div style={styles.weekDays}>
            {dayNames.map(day => (
              <div key={day} style={styles.weekDay}>{day}</div>
            ))}
          </div>
          <div style={styles.daysGrid}>
            {/* Empty cells for days before month starts */}
            {Array.from({ length: startingDay }).map((_, index) => (
              <div key={`empty-${index}`} style={{...styles.dayCell, ...styles.emptyCell}}></div>
            ))}
            
            {/* Days of the month */}
            {Array.from({ length: daysInMonth }).map((_, index) => {
              const day = index + 1;
              const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
              const dayEvents = getEventsForDate(dateStr);
              const isSelected = selectedDate === dateStr;
              
              return (
                <div 
                  key={day} 
                  style={{
                    ...styles.dayCell,
                    ...(isSelected ? styles.selectedCell : {})
                  }}
                  onClick={() => setSelectedDate(dateStr)}
                >
                  <div style={styles.dayNumber}>{day}</div>
                  {dayEvents.map((event, idx) => (
                    <div 
                      key={idx} 
                      style={{
                        ...styles.eventItem,
                        ...(event.status === 'booked' ? styles.bookedEvent : styles.maintenanceEvent)
                      }}
                      title={`${event.productName} - ${event.customerName}`}
                    >
                      {event.productName.substring(0, 15)}...
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        </div>

        {/* Legend */}
        <div style={styles.legend}>
          <div style={styles.legendItem}>
            <div style={{...styles.legendColor, backgroundColor: '#E3F2FD'}}></div>
            <span>Đã đặt</span>
          </div>
          <div style={styles.legendItem}>
            <div style={{...styles.legendColor, backgroundColor: '#FFF3CD'}}></div>
            <span>Bảo trì</span>
          </div>
          <div style={styles.legendItem}>
            <div style={{...styles.legendColor, backgroundColor: '#FFF3E0'}}></div>
            <span>Đang chọn</span>
          </div>
        </div>

        {/* Detail Panel */}
        {selectedDate && (
          <div style={styles.detailPanel}>
            <h3 style={styles.detailTitle}>
              Chi tiết ngày {new Date(selectedDate).toLocaleDateString('vi-VN')}
            </h3>
            {getEventsForDate(selectedDate).length > 0 ? (
              <ul style={styles.detailList}>
                {getEventsForDate(selectedDate).map((event, idx) => (
                  <li key={idx} style={styles.detailItem}>
                    <Link to={`/seller/orders/${event.orderId}`} style={{ textDecoration: 'none', color: '#333' }}>
                      <div><strong>{event.productName}</strong></div>
                      <div style={{ fontSize: '12px', color: '#666' }}>
                        Khách: {event.customerName} | Mã đơn: {event.orderId}
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p style={{ color: '#666' }}>Không có lịch trong ngày này</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default CalendarPage;