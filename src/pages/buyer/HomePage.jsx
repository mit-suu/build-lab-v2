import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ProductCard from '../../components/ui/ProductCard';
import LoadingSpinner from '../../components/layout/LoadingSpinner';
import { MOCK_PRODUCTS, MOCK_EVENTS } from '../../constants/mockData';

const CATEGORY_IMAGES = {
  dress: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=600&q=80',
  cosplay: 'https://images.unsplash.com/photo-1608889476561-6242cfdbf622?w=600&q=80',
  aodai: 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=600&q=80',
};

const EVENT_FALLBACK_IMAGES = [
  'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600&q=80',
  'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
  'https://images.unsplash.com/photo-1519741497674-611481863552?w=600&q=80',
];

const HomePage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [dressProducts, setDressProducts] = useState([]);
  const [cosplayProducts, setCosplayProducts] = useState([]);
  const [upcomingEvents, setUpcomingEvents] = useState([]);

  useEffect(() => {
    setTimeout(() => {
      setFeaturedProducts([
        ...MOCK_PRODUCTS.dresses.slice(0, 4),
        ...MOCK_PRODUCTS.cosplay.slice(0, 2),
      ]);
      setDressProducts(MOCK_PRODUCTS.dresses.slice(0, 8));
      setCosplayProducts(MOCK_PRODUCTS.cosplay.slice(0, 8));
      setUpcomingEvents(MOCK_EVENTS);
      setLoading(false);
    }, 1000);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
  };

  if (loading) return <LoadingSpinner fullScreen />;

  const styles = {
    page: {
      background: 'linear-gradient(180deg, #f0f9ff 0%, #ffffff 100%)',
      minHeight: '100vh',
      fontFamily: '"Segoe UI", system-ui, sans-serif',
    },

    /* ── Hero ── */
    hero: {
      position: 'relative',
      borderRadius: '24px',
      overflow: 'hidden',
      marginBottom: '56px',
      minHeight: '440px',
      display: 'flex',
      alignItems: 'center',
    },
    heroBg: {
      position: 'absolute',
      inset: 0,
      backgroundImage: `url(https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1400&q=80)`,
      backgroundSize: 'cover',
      backgroundPosition: 'center top',
      filter: 'brightness(0.45)',
    },
    heroOverlay: {
      position: 'absolute',
      inset: 0,
      background: 'linear-gradient(135deg, rgba(14,165,233,0.55) 0%, rgba(6,182,212,0.40) 100%)',
    },
    heroContent: {
      position: 'relative',
      zIndex: 2,
      textAlign: 'center',
      width: '100%',
      padding: '64px 24px',
    },
    heroBadge: {
      display: 'inline-block',
      background: 'rgba(255,255,255,0.18)',
      border: '1px solid rgba(255,255,255,0.35)',
      color: '#e0f2fe',
      fontSize: '13px',
      fontWeight: '600',
      padding: '5px 16px',
      borderRadius: '30px',
      marginBottom: '18px',
      letterSpacing: '0.5px',
    },
    heroTitle: {
      fontSize: 'clamp(28px, 5vw, 52px)',
      fontWeight: '800',
      color: '#fff',
      marginBottom: '14px',
      lineHeight: 1.15,
      textShadow: '0 2px 16px rgba(0,0,0,0.2)',
    },
    heroSub: {
      fontSize: 'clamp(14px, 2vw, 18px)',
      color: '#e0f2fe',
      marginBottom: '32px',
      maxWidth: '560px',
      margin: '0 auto 32px',
      lineHeight: 1.6,
    },
    searchBox: {
      maxWidth: '560px',
      margin: '0 auto',
      display: 'flex',
      background: '#fff',
      borderRadius: '50px',
      overflow: 'hidden',
      boxShadow: '0 8px 40px rgba(0,0,0,0.18)',
    },
    searchInput: {
      flex: 1,
      padding: '15px 22px',
      border: 'none',
      outline: 'none',
      fontSize: '15px',
      color: '#0c4a6e',
      background: 'transparent',
    },
    searchBtn: {
      padding: '15px 28px',
      background: 'linear-gradient(135deg, #38bdf8, #0ea5e9)',
      color: '#fff',
      border: 'none',
      cursor: 'pointer',
      fontWeight: '700',
      fontSize: '15px',
      transition: 'opacity 0.2s',
      display: 'flex',
      alignItems: 'center',
      gap: '6px',
    },
    heroStats: {
      display: 'flex',
      justifyContent: 'center',
      gap: '40px',
      marginTop: '36px',
    },
    statItem: {
      textAlign: 'center',
      color: '#fff',
    },
    statNum: {
      display: 'block',
      fontSize: '26px',
      fontWeight: '800',
      lineHeight: 1,
    },
    statLabel: {
      fontSize: '12px',
      color: '#bae6fd',
      marginTop: '4px',
    },

    /* ── Category Pills ── */
    categoryRow: {
      display: 'flex',
      gap: '16px',
      marginBottom: '52px',
      overflowX: 'auto',
      paddingBottom: '4px',
    },
    categoryCard: {
      flex: '0 0 auto',
      width: '220px',
      height: '130px',
      borderRadius: '18px',
      overflow: 'hidden',
      position: 'relative',
      cursor: 'pointer',
      boxShadow: '0 4px 20px rgba(14,165,233,0.12)',
      transition: 'transform 0.25s, box-shadow 0.25s',
      textDecoration: 'none',
    },
    categoryImg: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      filter: 'brightness(0.55)',
      transition: 'transform 0.3s',
    },
    categoryLabel: {
      position: 'absolute',
      bottom: '12px',
      left: '14px',
      color: '#fff',
      fontWeight: '700',
      fontSize: '15px',
      textShadow: '0 1px 4px rgba(0,0,0,0.3)',
    },

    /* ── Sections ── */
    section: {
      marginBottom: '56px',
    },
    sectionHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '22px',
    },
    sectionTitleWrap: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
    },
    sectionAccent: {
      width: '5px',
      height: '26px',
      background: 'linear-gradient(180deg, #38bdf8, #0ea5e9)',
      borderRadius: '4px',
    },
    sectionTitle: {
      fontSize: '22px',
      fontWeight: '800',
      color: '#0c4a6e',
    },
    viewAll: {
      color: '#0ea5e9',
      textDecoration: 'none',
      fontSize: '14px',
      fontWeight: '600',
      padding: '7px 18px',
      border: '1.5px solid #7dd3fc',
      borderRadius: '30px',
      transition: 'background 0.2s',
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
      gap: '20px',
    },

    /* ── Events ── */
    eventGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
      gap: '20px',
    },
    eventCard: {
      background: '#fff',
      borderRadius: '18px',
      overflow: 'hidden',
      boxShadow: '0 4px 20px rgba(14,165,233,0.10)',
      border: '1.5px solid #e0f2fe',
      transition: 'transform 0.25s, box-shadow 0.25s',
    },
    eventImage: {
      width: '100%',
      height: '190px',
      objectFit: 'cover',
    },
    eventContent: {
      padding: '18px 20px',
    },
    eventTag: {
      display: 'inline-block',
      background: '#e0f2fe',
      color: '#0369a1',
      fontSize: '11px',
      fontWeight: '700',
      padding: '3px 10px',
      borderRadius: '20px',
      marginBottom: '10px',
      letterSpacing: '0.3px',
    },
    eventTitle: {
      fontSize: '17px',
      fontWeight: '700',
      color: '#0c4a6e',
      marginBottom: '10px',
    },
    eventMeta: {
      display: 'flex',
      alignItems: 'center',
      gap: '6px',
      color: '#64748b',
      fontSize: '13px',
      marginBottom: '5px',
    },
    eventDesc: {
      color: '#64748b',
      fontSize: '13px',
      marginTop: '10px',
      lineHeight: 1.5,
    },

    /* ── Banner strip ── */
    bannerStrip: {
      background: 'linear-gradient(135deg, #0ea5e9 0%, #06b6d4 100%)',
      borderRadius: '18px',
      padding: '32px 40px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: '56px',
      gap: '20px',
      boxShadow: '0 8px 32px rgba(14,165,233,0.25)',
    },
    bannerText: {
      color: '#fff',
    },
    bannerTitle: {
      fontSize: '22px',
      fontWeight: '800',
      marginBottom: '6px',
    },
    bannerSub: {
      fontSize: '14px',
      opacity: 0.85,
    },
    bannerBtn: {
      background: '#fff',
      color: '#0ea5e9',
      padding: '12px 28px',
      borderRadius: '30px',
      fontWeight: '700',
      textDecoration: 'none',
      fontSize: '15px',
      whiteSpace: 'nowrap',
      boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
      transition: 'transform 0.2s',
    },
  };

  const categories = [
    { label: '👗 Váy dạ hội', img: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=400&q=80', to: '/search?category=dress' },
    { label: '🎭 Cosplay', img: 'https://images.unsplash.com/photo-1608889476561-6242cfdbf622?w=400&q=80', to: '/search?category=cosplay' },
    { label: '🇻🇳 Áo dài', img: 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=400&q=80', to: '/search?category=aodai' },
    { label: '💍 Trang phục cưới', img: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=400&q=80', to: '/search?category=wedding' },
    { label: '🎪 Lễ hội', img: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=400&q=80', to: '/search?category=festival' },
  ];

  return (
    <div style={styles.page}>
      {/* Hero */}
      <section style={styles.hero}>
        <div style={styles.heroBg} />
        <div style={styles.heroOverlay} />
        <div style={styles.heroContent}>
          <div style={styles.heroBadge}>✨ Hàng nghìn mẫu trang phục cao cấp</div>
          <h1 style={styles.heroTitle}>Thuê trang phục đẹp<br />cho mọi dịp đặc biệt</h1>
          <p style={styles.heroSub}>Váy dạ hội · Cosplay · Áo dài · Trang phục cưới — Giao tận nơi, giá hợp lý</p>
          <form onSubmit={handleSearch} style={styles.searchBox}>
            <input
              type="text"
              placeholder="Tìm váy cưới, cosplay Nezuko, áo dài..."
              style={styles.searchInput}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button type="submit" style={styles.searchBtn}>🔍 Tìm kiếm</button>
          </form>
          <div style={styles.heroStats}>
            {[['5,000+', 'Trang phục'], ['500+', 'Shop uy tín'], ['50,000+', 'Khách hài lòng']].map(([num, label]) => (
              <div key={label} style={styles.statItem}>
                <span style={styles.statNum}>{num}</span>
                <span style={styles.statLabel}>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section style={styles.section}>
        <div style={styles.sectionHeader}>
          <div style={styles.sectionTitleWrap}>
            <div style={styles.sectionAccent} />
            <h2 style={styles.sectionTitle}>Khám phá danh mục</h2>
          </div>
        </div>
        <div style={styles.categoryRow}>
          {categories.map((cat) => (
            <Link to={cat.to} key={cat.label} style={styles.categoryCard}>
              <img src={cat.img} alt={cat.label} style={styles.categoryImg} />
              <span style={styles.categoryLabel}>{cat.label}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured */}
      <section style={styles.section}>
        <div style={styles.sectionHeader}>
          <div style={styles.sectionTitleWrap}>
            <div style={styles.sectionAccent} />
            <h2 style={styles.sectionTitle}>Sản phẩm nổi bật</h2>
          </div>
          <Link to="/search" style={styles.viewAll}>Xem tất cả →</Link>
        </div>
        <div style={styles.grid}>
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Banner CTA */}
      <div style={styles.bannerStrip}>
        <div style={styles.bannerText}>
          <div style={styles.bannerTitle}>🏪 Bạn muốn cho thuê trang phục?</div>
          <div style={styles.bannerSub}>Đăng ký trở thành người bán — miễn phí, dễ dàng, tiếp cận hàng ngàn khách hàng</div>
        </div>
        <Link to="/seller/register" style={styles.bannerBtn}>Mở shop ngay</Link>
      </div>

      {/* Dresses */}
      <section style={styles.section}>
        <div style={styles.sectionHeader}>
          <div style={styles.sectionTitleWrap}>
            <div style={styles.sectionAccent} />
            <h2 style={styles.sectionTitle}>👗 Váy dạ hội</h2>
          </div>
          <Link to="/search?category=dress" style={styles.viewAll}>Xem tất cả →</Link>
        </div>
        <div style={styles.grid}>
          {dressProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Cosplay */}
      <section style={styles.section}>
        <div style={styles.sectionHeader}>
          <div style={styles.sectionTitleWrap}>
            <div style={styles.sectionAccent} />
            <h2 style={styles.sectionTitle}>🎭 Cosplay</h2>
          </div>
          <Link to="/search?category=cosplay" style={styles.viewAll}>Xem tất cả →</Link>
        </div>
        <div style={styles.grid}>
          {cosplayProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Events */}
      <section style={styles.section}>
        <div style={styles.sectionHeader}>
          <div style={styles.sectionTitleWrap}>
            <div style={styles.sectionAccent} />
            <h2 style={styles.sectionTitle}>📅 Sự kiện sắp tới</h2>
          </div>
        </div>
        <div style={styles.eventGrid}>
          {upcomingEvents.map((event, idx) => (
            <div key={event.id} style={styles.eventCard}>
              <img
                src={event.image && !event.image.startsWith('/') ? event.image : EVENT_FALLBACK_IMAGES[idx % EVENT_FALLBACK_IMAGES.length]}
                alt={event.name}
                style={styles.eventImage}
                onError={(e) => { e.target.src = EVENT_FALLBACK_IMAGES[idx % EVENT_FALLBACK_IMAGES.length]; }}
              />
              <div style={styles.eventContent}>
                <span style={styles.eventTag}>
                  {event.categories?.includes('cosplay') ? '🎭 Cosplay' : event.categories?.includes('aodai') ? '🇻🇳 Áo dài' : '💒 Sự kiện'}
                </span>
                <h3 style={styles.eventTitle}>{event.name}</h3>
                <div style={styles.eventMeta}>
                  <span>📅</span>
                  <span>{new Date(event.startDate).toLocaleDateString('vi-VN')} — {new Date(event.endDate).toLocaleDateString('vi-VN')}</span>
                </div>
                {event.location && (
                  <div style={styles.eventMeta}>
                    <span>📍</span>
                    <span>{event.location}</span>
                  </div>
                )}
                <p style={styles.eventDesc}>{event.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;