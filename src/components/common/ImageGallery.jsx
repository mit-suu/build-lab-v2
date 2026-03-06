import React, { useState } from 'react';

const ImageGallery = ({ images = [], alt = 'Product image' }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [showLightbox, setShowLightbox] = useState(false);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const styles = {
    container: {
      width: '100%'
    },
    mainImage: {
      position: 'relative',
      width: '100%',
      paddingTop: '100%',
      backgroundColor: '#f5f5f5',
      borderRadius: '8px',
      overflow: 'hidden',
      cursor: 'pointer',
      marginBottom: '10px'
    },
    image: {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    },
    placeholderImage: {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: '#f0f0f0',
      color: '#999',
      fontSize: '24px'
    },
    navButton: {
      position: 'absolute',
      top: '50%',
      transform: 'translateY(-50%)',
      width: '40px',
      height: '40px',
      borderRadius: '50%',
      backgroundColor: 'rgba(255,255,255,0.8)',
      border: 'none',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '20px',
      transition: 'all 0.2s',
      ':hover': {
        backgroundColor: '#fff'
      }
    },
    prevButton: {
      left: '10px'
    },
    nextButton: {
      right: '10px'
    },
    thumbnailContainer: {
      display: 'grid',
      gridTemplateColumns: `repeat(${Math.min(images.length, 5)}, 1fr)`,
      gap: '10px'
    },
    thumbnail: {
      position: 'relative',
      paddingTop: '100%',
      backgroundColor: '#f5f5f5',
      borderRadius: '4px',
      overflow: 'hidden',
      cursor: 'pointer',
      opacity: 0.6,
      transition: 'opacity 0.2s'
    },
    activeThumbnail: {
      opacity: 1,
      border: '2px solid #4DB8FF'
    },
    thumbnailImage: {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    },
    // Lightbox styles
    lightboxOverlay: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.9)',
      zIndex: 1000,
      display: showLightbox ? 'flex' : 'none',
      alignItems: 'center',
      justifyContent: 'center'
    },
    lightboxContent: {
      position: 'relative',
      maxWidth: '90vw',
      maxHeight: '90vh'
    },
    lightboxImage: {
      maxWidth: '100%',
      maxHeight: '90vh',
      objectFit: 'contain'
    },
    closeButton: {
      position: 'absolute',
      top: '-40px',
      right: '0',
      width: '40px',
      height: '40px',
      borderRadius: '50%',
      backgroundColor: '#fff',
      border: 'none',
      cursor: 'pointer',
      fontSize: '24px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    },
    lightboxNav: {
      position: 'absolute',
      top: '50%',
      transform: 'translateY(-50%)',
      width: '50px',
      height: '50px',
      borderRadius: '50%',
      backgroundColor: 'rgba(255,255,255,0.2)',
      border: 'none',
      cursor: 'pointer',
      color: '#fff',
      fontSize: '24px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'all 0.2s',
      ':hover': {
        backgroundColor: 'rgba(255,255,255,0.3)'
      }
    },
    counter: {
      position: 'absolute',
      bottom: '-30px',
      left: '50%',
      transform: 'translateX(-50%)',
      color: '#fff',
      fontSize: '14px'
    }
  };

  if (!images || images.length === 0) {
    return (
      <div style={styles.container}>
        <div style={styles.mainImage}>
          <div style={styles.placeholderImage}>
            📷 No image
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      {/* Main Image */}
      <div 
        style={styles.mainImage}
        onClick={() => setShowLightbox(true)}
      >
        <img 
          src={images[activeIndex]} 
          alt={`${alt} - ${activeIndex + 1}`}
          style={styles.image}
        />
        
        {images.length > 1 && (
          <>
            <button 
              style={{...styles.navButton, ...styles.prevButton}}
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
            >
              ‹
            </button>
            <button 
              style={{...styles.navButton, ...styles.nextButton}}
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
            >
              ›
            </button>
          </>
        )}
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div style={styles.thumbnailContainer}>
          {images.map((img, index) => (
            <div
              key={index}
              style={{
                ...styles.thumbnail,
                ...(index === activeIndex ? styles.activeThumbnail : {})
              }}
              onClick={() => setActiveIndex(index)}
            >
              <img 
                src={img} 
                alt={`${alt} thumbnail ${index + 1}`}
                style={styles.thumbnailImage}
              />
            </div>
          ))}
        </div>
      )}

      {/* Lightbox */}
      {showLightbox && (
        <div 
          style={styles.lightboxOverlay}
          onClick={() => setShowLightbox(false)}
        >
          <div 
            style={styles.lightboxContent}
            onClick={(e) => e.stopPropagation()}
          >
            <img 
              src={images[activeIndex]} 
              alt={`${alt} - ${activeIndex + 1}`}
              style={styles.lightboxImage}
            />
            
            <button 
              style={styles.closeButton}
              onClick={() => setShowLightbox(false)}
            >
              ×
            </button>

            {images.length > 1 && (
              <>
                <button 
                  style={{
                    ...styles.lightboxNav,
                    left: '20px'
                  }}
                  onClick={handlePrev}
                >
                  ‹
                </button>
                <button 
                  style={{
                    ...styles.lightboxNav,
                    right: '20px'
                  }}
                  onClick={handleNext}
                >
                  ›
                </button>
                <div style={styles.counter}>
                  {activeIndex + 1} / {images.length}
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ImageGallery;