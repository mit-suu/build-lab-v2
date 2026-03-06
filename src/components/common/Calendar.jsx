import React, { useState, useEffect } from 'react';

const Calendar = ({ 
  bookedDates = [], 
  onSelect,
  minDays = 1,
  maxDays = 30,
  selectRange = true
}) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedStart, setSelectedStart] = useState(null);
  const [selectedEnd, setSelectedEnd] = useState(null);
  const [hoverDate, setHoverDate] = useState(null);

  useEffect(() => {
    // Reset selection when component mounts
    setSelectedStart(null);
    setSelectedEnd(null);
  }, []);

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDay = firstDay.getDay(); // 0 = Sunday
    
    return { daysInMonth, startingDay };
  };

  const isDateBooked = (dateStr) => {
    return bookedDates.some(d => d.date === dateStr && d.status === 'booked');
  };

  const isDateInRange = (dateStr) => {
    if (!selectedStart || !hoverDate || !selectRange) return false;
    if (selectedEnd) return false;
    
    const start = new Date(selectedStart);
    const hover = new Date(hoverDate);
    const current = new Date(dateStr);
    
    return (current >= start && current <= hover) || (current >= hover && current <= start);
  };

  const isDateSelected = (dateStr) => {
    if (!selectedStart) return false;
    if (!selectedEnd) return dateStr === selectedStart;
    
    const start = new Date(selectedStart);
    const end = new Date(selectedEnd);
    const current = new Date(dateStr);
    
    return current >= start && current <= end;
  };

  const handleDateClick = (dateStr) => {
    if (isDateBooked(dateStr)) return;

    if (!selectRange) {
      onSelect(dateStr, dateStr, 1);
      return;
    }

    if (!selectedStart) {
      setSelectedStart(dateStr);
    } else if (!selectedEnd) {
      const start = new Date(selectedStart);
      const end = new Date(dateStr);
      
      if (end < start) {
        setSelectedStart(dateStr);
        setSelectedEnd(selectedStart);
      } else {
        const diffDays = Math.round((end - start) / (1000 * 60 * 60 * 24));
        if (diffDays >= minDays && diffDays <= maxDays) {
          setSelectedEnd(dateStr);
          onSelect(selectedStart, dateStr, diffDays);
        } else {
          setSelectedStart(dateStr);
        }
      }
    } else {
      setSelectedStart(dateStr);
      setSelectedEnd(null);
    }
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
      maxWidth: '400px',
      margin: '0 auto'
    },
    header: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '20px'
    },
    monthYear: {
      fontSize: '16px',
      fontWeight: 'bold',
      color: '#333'
    },
    navButton: {
      padding: '8px 12px',
      border: '1px solid #e0e0e0',
      borderRadius: '4px',
      backgroundColor: '#fff',
      cursor: 'pointer',
      fontSize: '14px',
      transition: 'all 0.2s',
      ':hover': {
        backgroundColor: '#f5f5f5'
      }
    },
    weekDays: {
      display: 'grid',
      gridTemplateColumns: 'repeat(7, 1fr)',
      marginBottom: '10px'
    },
    weekDay: {
      textAlign: 'center',
      fontSize: '12px',
      fontWeight: '500',
      color: '#666',
      padding: '8px 0'
    },
    daysGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(7, 1fr)',
      gap: '4px'
    },
    dayCell: {
      aspectRatio: '1',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '14px',
      borderRadius: '4px',
      cursor: 'pointer',
      transition: 'all 0.2s',
      border: '1px solid transparent'
    },
    availableDay: {
      backgroundColor: '#fff',
      border: '1px solid #e0e0e0',
      ':hover': {
        backgroundColor: '#f5f5f5',
        borderColor: '#4DB8FF'
      }
    },
    bookedDay: {
      backgroundColor: '#f5f5f5',
      color: '#999',
      cursor: 'not-allowed',
      textDecoration: 'line-through'
    },
    selectedDay: {
      backgroundColor: '#4DB8FF',
      color: '#fff',
      borderColor: '#4DB8FF',
      ':hover': {
        backgroundColor: '#E63E3E'
      }
    },
    inRangeDay: {
      backgroundColor: '#fff5f5',
      borderColor: '#4DB8FF'
    },
    startEndDay: {
      backgroundColor: '#4DB8FF',
      color: '#fff',
      borderColor: '#4DB8FF'
    },
    emptyCell: {
      backgroundColor: 'transparent',
      cursor: 'default'
    },
    legend: {
      display: 'flex',
      gap: '20px',
      marginTop: '20px',
      padding: '15px 0',
      borderTop: '1px solid #f0f0f0'
    },
    legendItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      fontSize: '12px',
      color: '#666'
    },
    legendColor: {
      width: '16px',
      height: '16px',
      borderRadius: '4px'
    },
    info: {
      marginTop: '15px',
      padding: '10px',
      backgroundColor: '#f9f9f9',
      borderRadius: '4px',
      fontSize: '13px',
      color: '#666',
      textAlign: 'center'
    }
  };

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <button style={styles.navButton} onClick={handlePrevMonth}>‹</button>
        <span style={styles.monthYear}>
          {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
        </span>
        <button style={styles.navButton} onClick={handleNextMonth}>›</button>
      </div>

      {/* Week Days */}
      <div style={styles.weekDays}>
        {dayNames.map(day => (
          <div key={day} style={styles.weekDay}>{day}</div>
        ))}
      </div>

      {/* Days */}
      <div style={styles.daysGrid}>
        {/* Empty cells for days before month starts */}
        {Array.from({ length: startingDay }).map((_, index) => (
          <div key={`empty-${index}`} style={{...styles.dayCell, ...styles.emptyCell}} />
        ))}
        
        {/* Days of the month */}
        {Array.from({ length: daysInMonth }).map((_, index) => {
          const day = index + 1;
          const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
          
          const isBooked = isDateBooked(dateStr);
          const isSelected = isDateSelected(dateStr);
          const isInRange = isDateInRange(dateStr);
          const isStart = dateStr === selectedStart;
          const isEnd = dateStr === selectedEnd;

          let cellStyle = {...styles.dayCell};
          
          if (isBooked) {
            cellStyle = {...cellStyle, ...styles.bookedDay};
          } else if (isStart || isEnd) {
            cellStyle = {...cellStyle, ...styles.startEndDay};
          } else if (isSelected) {
            cellStyle = {...cellStyle, ...styles.selectedDay};
          } else if (isInRange) {
            cellStyle = {...cellStyle, ...styles.inRangeDay};
          } else {
            cellStyle = {...cellStyle, ...styles.availableDay};
          }

          return (
            <div
              key={day}
              style={cellStyle}
              onClick={() => !isBooked && handleDateClick(dateStr)}
              onMouseEnter={() => !isBooked && selectRange && !selectedEnd && setHoverDate(dateStr)}
            >
              {day}
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div style={styles.legend}>
        <div style={styles.legendItem}>
          <div style={{...styles.legendColor, backgroundColor: '#fff', border: '1px solid #e0e0e0'}} />
          <span>Còn trống</span>
        </div>
        <div style={styles.legendItem}>
          <div style={{...styles.legendColor, backgroundColor: '#4DB8FF'}} />
          <span>Đã chọn</span>
        </div>
        <div style={styles.legendItem}>
          <div style={{...styles.legendColor, backgroundColor: '#f5f5f5'}} />
          <span>Đã có người đặt</span>
        </div>
      </div>

      {/* Info */}
      {selectedStart && selectedEnd && (
        <div style={styles.info}>
          Đã chọn: {new Date(selectedStart).toLocaleDateString('vi-VN')} - {new Date(selectedEnd).toLocaleDateString('vi-VN')}
          <br />
          {Math.round((new Date(selectedEnd) - new Date(selectedStart)) / (1000 * 60 * 60 * 24))} ngày
        </div>
      )}
    </div>
  );
};

export default Calendar;