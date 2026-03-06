import React from 'react';

const Pagination = ({ 
  currentPage = 1, 
  totalPages = 1, 
  onPageChange,
  siblingCount = 1,
  showFirstLast = true,
  showPrevNext = true,
  size = 'md'
}) => {
  const getPageNumbers = () => {
    const pageNumbers = [];
    const totalNumbers = siblingCount * 2 + 3; // sibling pages + current + first + last
    const totalBlocks = totalNumbers + 2; // + first and last

    if (totalPages <= totalBlocks) {
      // Show all pages
      for (let i = 1; i <= totalPages; i++) {
        pageNumbers.push(i);
      }
    } else {
      const leftSiblingIndex = Math.max(currentPage - siblingCount, 1);
      const rightSiblingIndex = Math.min(currentPage + siblingCount, totalPages);
      
      const showLeftDots = leftSiblingIndex > 2;
      const showRightDots = rightSiblingIndex < totalPages - 1;

      if (!showLeftDots && showRightDots) {
        // Show left side without dots
        const leftItemCount = 3 + 2 * siblingCount;
        for (let i = 1; i <= leftItemCount; i++) {
          pageNumbers.push(i);
        }
        pageNumbers.push('...');
        pageNumbers.push(totalPages);
      } else if (showLeftDots && !showRightDots) {
        // Show right side without dots
        pageNumbers.push(1);
        pageNumbers.push('...');
        const rightItemCount = 3 + 2 * siblingCount;
        for (let i = totalPages - rightItemCount + 1; i <= totalPages; i++) {
          pageNumbers.push(i);
        }
      } else {
        // Show both sides with dots
        pageNumbers.push(1);
        pageNumbers.push('...');
        for (let i = leftSiblingIndex; i <= rightSiblingIndex; i++) {
          pageNumbers.push(i);
        }
        pageNumbers.push('...');
        pageNumbers.push(totalPages);
      }
    }
    return pageNumbers;
  };

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages && page !== currentPage) {
      onPageChange(page);
    }
  };

  const sizes = {
    sm: {
      container: { gap: '4px' },
      button: { padding: '6px 10px', fontSize: '12px', minWidth: '32px' }
    },
    md: {
      container: { gap: '6px' },
      button: { padding: '8px 12px', fontSize: '14px', minWidth: '40px' }
    },
    lg: {
      container: { gap: '8px' },
      button: { padding: '10px 16px', fontSize: '16px', minWidth: '48px' }
    }
  };

  const styles = {
    container: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      gap: sizes[size].container.gap,
      marginTop: '20px'
    },
    button: {
      padding: sizes[size].button.padding,
      border: '1px solid #e0e0e0',
      backgroundColor: '#fff',
      borderRadius: '4px',
      cursor: 'pointer',
      minWidth: sizes[size].button.minWidth,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: sizes[size].button.fontSize,
      transition: 'all 0.2s',
      ':hover': {
        backgroundColor: '#f5f5f5'
      },
      ':disabled': {
        opacity: 0.5,
        cursor: 'not-allowed'
      }
    },
    activeButton: {
      backgroundColor: '#4DB8FF',
      color: '#fff',
      borderColor: '#4DB8FF',
      ':hover': {
        backgroundColor: '#E63E3E'
      }
    },
    dots: {
      padding: sizes[size].button.padding,
      color: '#666',
      minWidth: sizes[size].button.minWidth,
      textAlign: 'center'
    }
  };

  const pageNumbers = getPageNumbers();

  if (totalPages <= 1) return null;

  return (
    <div style={styles.container}>
      {showFirstLast && (
        <button
          style={styles.button}
          onClick={() => handlePageChange(1)}
          disabled={currentPage === 1}
        >
          «
        </button>
      )}

      {showPrevNext && (
        <button
          style={styles.button}
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1}
        >
          ‹
        </button>
      )}

      {pageNumbers.map((page, index) => {
        if (page === '...') {
          return (
            <span key={`dots-${index}`} style={styles.dots}>
              ...
            </span>
          );
        }

        return (
          <button
            key={page}
            style={{
              ...styles.button,
              ...(page === currentPage ? styles.activeButton : {})
            }}
            onClick={() => handlePageChange(page)}
          >
            {page}
          </button>
        );
      })}

      {showPrevNext && (
        <button
          style={styles.button}
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
        >
          ›
        </button>
      )}

      {showFirstLast && (
        <button
          style={styles.button}
          onClick={() => handlePageChange(totalPages)}
          disabled={currentPage === totalPages}
        >
          »
        </button>
      )}
    </div>
  );
};

export default Pagination;