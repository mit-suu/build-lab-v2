import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { MOCK_PRODUCTS } from '../../constants/mockData';

// ─── tiny helpers ────────────────────────────────────────────────────────────
const fmt = (n) => new Intl.NumberFormat('vi-VN').format(n) + '₫';
const stars = (r) => '★'.repeat(Math.round(r)) + '☆'.repeat(5 - Math.round(r));

// ─── colour swatches ─────────────────────────────────────────────────────────
const COLOR_MAP = {
  'đỏ': '#e53935', 'đen': '#212121', 'trắng': '#f5f5f5', 'xanh emerald': '#00897b',
  'bạc': '#b0bec5', 'vàng': '#fdd835', 'hồng pastel': '#f48fb1', 'kem': '#fff8e1',
  'đỏ rượu': '#880e4f', 'hồng': '#ec407a', 'nâu đỏ': '#6d4c41', 'cam': '#fb8c00',
  'xanh đen': '#1a237e', 'đen trắng': '#424242', 'hồng nhạt': '#fce4ec',
  'xanh nhạt': '#b3e5fc', 'đồng': '#bf8c2a',
};

// ─── PRODUCT CARD ─────────────────────────────────────────────────────────────
const ProductCard = ({ product }) => {
  const [wishlist, setWishlist] = useState(false);
  const img = Array.isArray(product.images) ? product.images[0] : product.images;
  const sizes = Array.isArray(product.sizes)
    ? product.sizes.map((s) => (typeof s === 'string' ? s : s.size))
    : [];
  const availableSizes = Array.isArray(product.sizes)
    ? product.sizes.filter((s) => (typeof s === 'object' ? s.available !== false : true)).map((s) => (typeof s === 'string' ? s : s.size))
    : sizes;

  return (
    <Link to={`/product/${product.id}`} style={{ textDecoration: 'none' }}>
      <div
        style={{
          background: '#fff', borderRadius: '14px', overflow: 'hidden',
          boxShadow: '0 2px 12px rgba(14,165,233,0.08)',
          border: '1.5px solid #e0f2fe',
          transition: 'transform 0.22s, box-shadow 0.22s',
          cursor: 'pointer',
          fontFamily: '"Segoe UI", system-ui, sans-serif',
        }}
        onMouseEnter={e => {
          e.currentTarget.style.transform = 'translateY(-4px)';
          e.currentTarget.style.boxShadow = '0 12px 32px rgba(14,165,233,0.16)';
        }}
        onMouseLeave={e => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = '0 2px 12px rgba(14,165,233,0.08)';
        }}
      >
        {/* Image */}
        <div style={{ position: 'relative', paddingBottom: '125%', background: '#f0f9ff' }}>
          <img
            src={img}
            alt={product.name}
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
            onError={e => { e.target.style.opacity = '0.3'; }}
          />
          {/* Badges */}
          <div style={{ position: 'absolute', top: '10px', left: '10px', display: 'flex', gap: '5px', flexDirection: 'column' }}>
            {product.isHot && (
              <span style={{
                background: '#ef4444', color: '#fff', fontSize: '10px', fontWeight: '800',
                padding: '3px 8px', borderRadius: '20px', letterSpacing: '0.5px'
              }}>HOT</span>
            )}
            {product.isNew && (
              <span style={{
                background: '#0ea5e9', color: '#fff', fontSize: '10px', fontWeight: '800',
                padding: '3px 8px', borderRadius: '20px', letterSpacing: '0.5px'
              }}>NEW</span>
            )}
          </div>
          {/* Wishlist */}
          <button
            onClick={e => { e.preventDefault(); setWishlist(!wishlist); }}
            style={{
              position: 'absolute', top: '10px', right: '10px',
              background: 'rgba(255,255,255,0.88)', border: 'none', borderRadius: '50%',
              width: '34px', height: '34px', display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', fontSize: '16px',
              boxShadow: '0 1px 6px rgba(0,0,0,0.12)',
              transition: 'transform 0.18s',
            }}
          >
            {wishlist ? '❤️' : '🤍'}
          </button>
          {/* Available badge */}
          <div style={{ position: 'absolute', bottom: '10px', right: '10px' }}>
            <span style={{
              background: product.available ? 'rgba(16,185,129,0.9)' : 'rgba(239,68,68,0.9)',
              color: '#fff', fontSize: '10px', fontWeight: '700',
              padding: '3px 8px', borderRadius: '20px',
            }}>
              {product.available ? 'Còn hàng' : 'Hết hàng'}
            </span>
          </div>
        </div>

        {/* Info */}
        <div style={{ padding: '12px 14px 14px' }}>
          <p style={{ fontSize: '11px', color: '#94a3b8', marginBottom: '3px', fontWeight: '500' }}>
            {product.shopName}
          </p>
          <h3 style={{
            fontSize: '14px', fontWeight: '700', color: '#0c4a6e',
            marginBottom: '6px', lineHeight: 1.35,
            display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden'
          }}>
            {product.name}
          </h3>

          {/* Rating */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '8px' }}>
            <span style={{ color: '#f59e0b', fontSize: '12px' }}>⭐</span>
            <span style={{ fontSize: '13px', fontWeight: '700', color: '#0369a1' }}>{product.rating}</span>
            <span style={{ fontSize: '11px', color: '#94a3b8' }}>({product.totalReviews})</span>
          </div>

          {/* Sizes */}
          {availableSizes.length > 0 && (
            <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap', marginBottom: '10px' }}>
              {availableSizes.slice(0, 5).map(s => (
                <span key={s} style={{
                  border: '1.5px solid #bae6fd', borderRadius: '6px',
                  padding: '2px 7px', fontSize: '11px', color: '#0369a1', fontWeight: '600'
                }}>{s}</span>
              ))}
              {availableSizes.length > 5 && (
                <span style={{ fontSize: '11px', color: '#94a3b8', alignSelf: 'center' }}>+{availableSizes.length - 5}</span>
              )}
            </div>
          )}

          {/* Price */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <span style={{ fontSize: '16px', fontWeight: '800', color: '#0ea5e9' }}>
                {fmt(product.price)}
              </span>
              <span style={{ fontSize: '11px', color: '#94a3b8', marginLeft: '3px' }}>/ngày</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

// ─── PAGINATION ───────────────────────────────────────────────────────────────
const Pagination = ({ current, total, onChange }) => {
  if (total <= 1) return null;
  const pages = [];
  if (total <= 7) {
    for (let i = 1; i <= total; i++) pages.push(i);
  } else {
    pages.push(1);
    if (current > 3) pages.push('...');
    for (let i = Math.max(2, current - 1); i <= Math.min(total - 1, current + 1); i++) pages.push(i);
    if (current < total - 2) pages.push('...');
    pages.push(total);
  }

  const btnStyle = (active) => ({
    width: '36px',
    height: '36px',
    borderRadius: '8px',

    background: active
      ? 'linear-gradient(135deg,#38bdf8,#0ea5e9)'
      : '#fff',

    color: active ? '#fff' : '#0369a1',
    fontWeight: '700',
    fontSize: '14px',
    cursor: 'pointer',

    boxShadow: active
      ? '0 2px 8px rgba(14,165,233,0.3)'
      : '0 1px 4px rgba(0,0,0,0.06)',

    border: active
      ? 'none'
      : '1.5px solid #bae6fd',

    transition: 'all 0.18s',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  });
  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '6px', marginTop: '36px' }}>
      <button style={btnStyle(false)} onClick={() => onChange(Math.max(1, current - 1))} disabled={current === 1}>‹</button>
      {pages.map((p, i) =>
        p === '...'
          ? <span key={i} style={{ color: '#94a3b8', padding: '0 4px' }}>…</span>
          : <button key={p} style={btnStyle(p === current)} onClick={() => onChange(p)}>{p}</button>
      )}
      <button style={btnStyle(false)} onClick={() => onChange(Math.min(total, current + 1))} disabled={current === total}>›</button>
    </div>
  );
};

// ─── SEARCH PAGE ──────────────────────────────────────────────────────────────
const SearchPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [showMobileFilter, setShowMobileFilter] = useState(false);
  const ITEMS = 8;

  const [filters, setFilters] = useState({
    category: searchParams.get('category') || 'all',
    subCategory: 'all',
    gender: 'all',
    sizes: [],
    colors: [],
    occasion: 'all',
    minPrice: '',
    maxPrice: '',
    sortBy: 'default',
    query: searchParams.get('q') || '',
  });

  // Load all products
  useEffect(() => {
    const all = [
      ...MOCK_PRODUCTS.dresses,
      ...MOCK_PRODUCTS.cosplay,
      ...MOCK_PRODUCTS.aodai,
    ];
    setProducts(all);
  }, []);

  // Apply filters
  useEffect(() => {
    let r = [...products];
    const f = filters;
    if (f.query) r = r.filter(p => p.name.toLowerCase().includes(f.query.toLowerCase()) || (p.description || '').toLowerCase().includes(f.query.toLowerCase()));
    if (f.category !== 'all') r = r.filter(p => p.category === f.category);
    if (f.subCategory !== 'all') r = r.filter(p => p.subCategory === f.subCategory);
    if (f.gender !== 'all') r = r.filter(p => p.gender === f.gender);
    if (f.occasion !== 'all') r = r.filter(p => (p.occasion || []).includes(f.occasion));
    if (f.sizes.length > 0) {
      r = r.filter(p => {
        const ps = (p.sizes || []).map(s => typeof s === 'string' ? s : s.size);
        return f.sizes.some(s => ps.includes(s));
      });
    }
    if (f.colors.length > 0) r = r.filter(p => f.colors.some(c => (p.colors || []).includes(c)));
    if (f.minPrice) r = r.filter(p => p.price >= parseInt(f.minPrice));
    if (f.maxPrice) r = r.filter(p => p.price <= parseInt(f.maxPrice));
    switch (f.sortBy) {
      case 'price_asc': r.sort((a, b) => a.price - b.price); break;
      case 'price_desc': r.sort((a, b) => b.price - a.price); break;
      case 'rating': r.sort((a, b) => (b.rating || 0) - (a.rating || 0)); break;
      case 'newest': r.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)); break;
      case 'popular': r.sort((a, b) => (b.views || 0) - (a.views || 0)); break;
      default: break;
    }
    setFilteredProducts(r);
    setCurrentPage(1);
  }, [filters, products]);

  const setFilter = (k, v) => setFilters(prev => ({ ...prev, [k]: v }));
  const toggleArr = (k, v) => setFilters(prev => ({
    ...prev, [k]: prev[k].includes(v) ? prev[k].filter(x => x !== v) : [...prev[k], v]
  }));

  const resetFilters = () => setFilters({
    category: 'all', subCategory: 'all', gender: 'all',
    sizes: [], colors: [], occasion: 'all',
    minPrice: '', maxPrice: '', sortBy: 'default', query: '',
  });

  const paginated = filteredProducts.slice((currentPage - 1) * ITEMS, currentPage * ITEMS);

  // Collect unique values from all products
  const allSizes = [...new Set(products.flatMap(p => (p.sizes || []).map(s => typeof s === 'string' ? s : s.size)))];
  const sizeOrder = ['XS', 'S', 'M', 'L', 'XL', '2XL'];
  allSizes.sort((a, b) => sizeOrder.indexOf(a) - sizeOrder.indexOf(b));
  const allColors = [...new Set(products.flatMap(p => p.colors || []))];
  const allOccasions = [...new Set(products.flatMap(p => p.occasion || []))];

  const subCats = {
    all: [],
    dress: ['evening', 'classic', 'party', 'aodai'],
    cosplay: ['anime', 'game', 'lolita'],
    aodai: [],
  };
  const subCatLabels = {
    evening: 'Dạ hội', classic: 'Cổ điển', party: 'Dự tiệc', aodai: 'Áo dài',
    anime: 'Anime', game: 'Game', lolita: 'Lolita',
  };

  // ── Sidebar ──────────────────────────────────────────────────────────────────
  const Sidebar = () => (
    <div style={{
      width: '260px', flexShrink: 0, background: '#fff',
      borderRadius: '16px', padding: '22px 20px',
      boxShadow: '0 2px 16px rgba(14,165,233,0.08)',
      border: '1.5px solid #e0f2fe',
      height: 'fit-content', position: 'sticky', top: '90px',
      fontFamily: '"Segoe UI", system-ui, sans-serif',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
        <h3 style={{ fontSize: '16px', fontWeight: '800', color: '#0c4a6e', margin: 0 }}>🔍 Bộ lọc</h3>
        <button onClick={resetFilters} style={{
          background: 'none', border: 'none', color: '#0ea5e9',
          fontSize: '12px', fontWeight: '600', cursor: 'pointer', padding: 0,
        }}>Xóa tất cả</button>
      </div>

      {/* CATEGORIES */}
      <FilterSection title="Danh mục">
        {[
          { v: 'all', l: '🗂 Tất cả' },
          { v: 'dress', l: '👗 Váy dạ hội' },
          { v: 'cosplay', l: '🎭 Cosplay' },
          { v: 'aodai', l: '🇻🇳 Áo dài' },
        ].map(({ v, l }) => (
          <RadioRow key={v} checked={filters.category === v} onChange={() => { setFilter('category', v); setFilter('subCategory', 'all'); }} label={l} />
        ))}
      </FilterSection>

      {/* Sub-categories */}
      {(subCats[filters.category] || []).length > 0 && (
        <FilterSection title="Phân loại">
          <RadioRow checked={filters.subCategory === 'all'} onChange={() => setFilter('subCategory', 'all')} label="Tất cả" />
          {subCats[filters.category].map(sc => (
            <RadioRow key={sc} checked={filters.subCategory === sc} onChange={() => setFilter('subCategory', sc)} label={subCatLabels[sc] || sc} />
          ))}
        </FilterSection>
      )}

      {/* PRICE */}
      {/* <FilterSection title="Khoảng giá / ngày">
        <div style={{ display: 'flex', gap: '8px', marginTop: '6px' }}>
          <input
            type="number" placeholder="Từ" value={filters.minPrice}
            onChange={e => setFilter('minPrice', e.target.value)}
            style={inputStyle}
          />
          <input
            type="number" placeholder="Đến" value={filters.maxPrice}
            onChange={e => setFilter('maxPrice', e.target.value)}
            style={inputStyle}
          />
        </div>
      </FilterSection> */}

      {/* SIZES */}
      <FilterSection title="Kích cỡ">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '6px' }}>
          {allSizes.map(s => {
            const active = filters.sizes.includes(s);
            return (
              <button
                key={s}
                onClick={() => toggleArr('sizes', s)}
                style={{
                  border: active ? '2px solid #0ea5e9' : '1.5px solid #cbd5e1',
                  borderRadius: '8px', padding: '4px 10px', fontSize: '12px',
                  fontWeight: '700', cursor: 'pointer',
                  background: active ? '#e0f2fe' : '#fff',
                  color: active ? '#0369a1' : '#475569',
                  transition: 'all 0.15s',
                }}
              >{s}</button>
            );
          })}
        </div>
      </FilterSection>

      {/* COLORS */}
      <FilterSection title="Màu sắc">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '8px' }}>
          {allColors.slice(0, 12).map(c => {
            const active = filters.colors.includes(c);
            const hex = COLOR_MAP[c] || '#94a3b8';
            return (
              <button
                key={c}
                title={c}
                onClick={() => toggleArr('colors', c)}
                style={{
                  width: '26px', height: '26px', borderRadius: '50%',
                  background: hex, cursor: 'pointer',
                  border: active ? '3px solid #0ea5e9' : '2px solid #e2e8f0',
                  outline: active ? '2px solid #bae6fd' : 'none',
                  transition: 'transform 0.15s, border 0.15s',
                  transform: active ? 'scale(1.18)' : 'scale(1)',
                  boxShadow: c === 'trắng' ? '0 0 0 1px #cbd5e1' : 'none',
                }}
              />
            );
          })}
        </div>
      </FilterSection>

      {/* GENDER */}
      <FilterSection title="Giới tính">
        {[{ v: 'all', l: 'Tất cả' }, { v: 'female', l: '♀ Nữ' }, { v: 'male', l: '♂ Nam' }].map(({ v, l }) => (
          <RadioRow key={v} checked={filters.gender === v} onChange={() => setFilter('gender', v)} label={l} />
        ))}
      </FilterSection>

      {/* OCCASION */}
      <FilterSection title="Dịp sử dụng">
        <RadioRow checked={filters.occasion === 'all'} onChange={() => setFilter('occasion', 'all')} label="Tất cả" />
        {allOccasions.slice(0, 8).map(o => (
          <RadioRow key={o} checked={filters.occasion === o} onChange={() => setFilter('occasion', o)} label={o} />
        ))}
      </FilterSection>
    </div>
  );

  return (
    <div style={{ fontFamily: '"Segoe UI", system-ui, sans-serif', background: '#f0f9ff', minHeight: '100vh', padding: '24px 0' }}>
      <div style={{ maxWidth: '1240px', margin: '0 auto', padding: '0 20px' }}>

        {/* Breadcrumb */}
        <div style={{ fontSize: '13px', color: '#64748b', marginBottom: '16px', display: 'flex', gap: '6px', alignItems: 'center' }}>
          <Link to="/" style={{ color: '#0ea5e9', textDecoration: 'none', fontWeight: '500' }}>Trang chủ</Link>
          <span>›</span>
          <span style={{ fontWeight: '600', color: '#0c4a6e' }}>
            {filters.category === 'all' ? 'Tất cả sản phẩm' : filters.category === 'dress' ? 'Váy dạ hội' : filters.category === 'cosplay' ? 'Cosplay' : 'Áo dài'}
          </span>
        </div>

        {/* Page title */}
        <div style={{ marginBottom: '22px' }}>
          <h1 style={{ fontSize: '28px', fontWeight: '800', color: '#0c4a6e', margin: '0 0 4px' }}>
            {filters.query ? `Kết quả: "${filters.query}"` :
              filters.category === 'dress' ? '👗 Váy dạ hội' :
                filters.category === 'cosplay' ? '🎭 Cosplay' :
                  filters.category === 'aodai' ? '🇻🇳 Áo dài' : '🛍️ Tất cả trang phục'}
          </h1>
          <p style={{ fontSize: '14px', color: '#64748b', margin: 0 }}>
            {filteredProducts.length} trang phục cho thuê phù hợp với bạn
          </p>
        </div>

        {/* Mobile filter toggle */}
        <button
          onClick={() => setShowMobileFilter(!showMobileFilter)}
          style={{
            display: 'none', // show via media query if needed
            width: '100%', padding: '11px', marginBottom: '16px',
            background: '#fff', border: '1.5px solid #bae6fd', borderRadius: '10px',
            color: '#0369a1', fontWeight: '700', cursor: 'pointer', fontSize: '14px',
          }}
        >
          {showMobileFilter ? '▲ Ẩn bộ lọc' : '▼ Hiện bộ lọc'}
        </button>

        <div style={{ display: 'flex', gap: '24px', alignItems: 'flex-start' }}>
          {/* Sidebar */}
          <Sidebar />

          {/* Main content */}
          <div style={{ flex: 1, minWidth: 0 }}>
            {/* Toolbar */}
            <div style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              marginBottom: '18px', flexWrap: 'wrap', gap: '10px',
            }}>
              {/* Active filter chips */}
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                {filters.category !== 'all' && (
                  <Chip label={filters.category === 'dress' ? '👗 Váy' : filters.category === 'cosplay' ? '🎭 Cosplay' : '🇻🇳 Áo dài'} onRemove={() => setFilter('category', 'all')} />
                )}
                {filters.sizes.map(s => <Chip key={s} label={`Size ${s}`} onRemove={() => toggleArr('sizes', s)} />)}
                {filters.colors.map(c => <Chip key={c} label={c} onRemove={() => toggleArr('colors', c)} />)}
                {filters.gender !== 'all' && <Chip label={filters.gender === 'female' ? '♀ Nữ' : '♂ Nam'} onRemove={() => setFilter('gender', 'all')} />}
              </div>

              {/* Sort */}
              <select
                value={filters.sortBy}
                onChange={e => setFilter('sortBy', e.target.value)}
                style={{
                  padding: '9px 14px', border: '1.5px solid #bae6fd', borderRadius: '10px',
                  fontSize: '13px', color: '#0369a1', fontWeight: '600', background: '#fff',
                  outline: 'none', cursor: 'pointer',
                  boxShadow: '0 1px 4px rgba(14,165,233,0.08)',
                }}
              >
                <option value="default">Sắp xếp: Mặc định</option>
                <option value="price_asc">Giá: Thấp → Cao</option>
                <option value="price_desc">Giá: Cao → Thấp</option>
                <option value="rating">Đánh giá cao nhất</option>
                <option value="newest">Mới nhất</option>
                <option value="popular">Phổ biến nhất</option>
              </select>
            </div>

            {/* Grid */}
            {filteredProducts.length === 0 ? (
              <div style={{
                textAlign: 'center', padding: '80px 20px',
                background: '#fff', borderRadius: '16px', border: '1.5px solid #e0f2fe',
              }}>
                <div style={{ fontSize: '48px', marginBottom: '16px' }}>🔍</div>
                <h3 style={{ color: '#0c4a6e', fontSize: '18px', fontWeight: '700', marginBottom: '8px' }}>
                  Không tìm thấy sản phẩm phù hợp
                </h3>
                <p style={{ color: '#64748b', fontSize: '14px', marginBottom: '20px' }}>
                  Thử điều chỉnh bộ lọc hoặc tìm kiếm với từ khóa khác
                </p>
                <button onClick={resetFilters} style={{
                  background: 'linear-gradient(135deg, #38bdf8, #0ea5e9)',
                  color: '#fff', border: 'none', borderRadius: '30px',
                  padding: '10px 24px', fontWeight: '700', fontSize: '14px', cursor: 'pointer',
                }}>Xóa bộ lọc</button>
              </div>
            ) : (
              <>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(210px, 1fr))',
                  gap: '18px',
                }}>
                  {paginated.map(p => <ProductCard key={p.id} product={p} />)}
                </div>
                <Pagination
                  current={currentPage}
                  total={Math.ceil(filteredProducts.length / ITEMS)}
                  onChange={setCurrentPage}
                />
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// ── small sub-components ──────────────────────────────────────────────────────
const inputStyle = {
  flex: 1, padding: '8px 10px', border: '1.5px solid #bae6fd',
  borderRadius: '8px', fontSize: '13px', color: '#0c4a6e', outline: 'none',
  fontFamily: '"Segoe UI", system-ui, sans-serif',
};

const FilterSection = ({ title, children }) => (
  <div style={{ marginBottom: '18px', paddingBottom: '18px', borderBottom: '1px solid #f0f9ff' }}>
    <h4 style={{ fontSize: '13px', fontWeight: '800', color: '#0369a1', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '0.6px' }}>
      {title}
    </h4>
    {children}
  </div>
);

const RadioRow = ({ checked, onChange, label }) => (
  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', cursor: 'pointer' }}>
    <div
      onClick={onChange}
      style={{
        width: '16px', height: '16px', borderRadius: '50%', flexShrink: 0,
        border: checked ? '5px solid #0ea5e9' : '2px solid #cbd5e1',
        background: checked ? '#e0f2fe' : '#fff',
        transition: 'all 0.15s', cursor: 'pointer',
      }}
    />
    <span style={{ fontSize: '13px', color: checked ? '#0369a1' : '#475569', fontWeight: checked ? '600' : '400' }}>
      {label}
    </span>
  </label>
);

const Chip = ({ label, onRemove }) => (
  <span style={{
    display: 'inline-flex', alignItems: 'center', gap: '5px',
    background: '#e0f2fe', border: '1.5px solid #7dd3fc',
    borderRadius: '20px', padding: '4px 10px 4px 12px',
    fontSize: '12px', color: '#0369a1', fontWeight: '600',
  }}>
    {label}
    <button onClick={onRemove} style={{
      background: 'none', border: 'none', cursor: 'pointer',
      color: '#64748b', fontSize: '14px', lineHeight: 1, padding: 0,
      display: 'flex', alignItems: 'center',
    }}>×</button>
  </span>
);

export default SearchPage;