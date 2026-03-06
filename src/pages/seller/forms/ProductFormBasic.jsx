import React from 'react';
import Input from '../../../components/ui/Input';

const ProductFormBasic = ({ data, onChange }) => {
  const handleInputChange = (e) => {
    onChange(e.target.name, e.target.value);
  };

  const styles = {
    section: {
      marginBottom: '25px'
    },
    sectionTitle: {
      fontSize: '18px',
      fontWeight: 'bold',
      marginBottom: '20px',
      paddingBottom: '10px',
      borderBottom: '1px solid #f0f0f0'
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      gap: '20px'
    },
    fullWidth: {
      gridColumn: '1 / -1'
    },
    select: {
      width: '100%',
      padding: '12px',
      border: '1px solid #e0e0e0',
      borderRadius: '4px',
      fontSize: '14px',
      marginBottom: '15px'
    },
    label: {
      display: 'block',
      marginBottom: '5px',
      fontSize: '14px',
      fontWeight: '500',
      color: '#333'
    }
  };

  return (
    <div>
      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>Thông tin cơ bản</h3>
        
        <div style={styles.grid}>
          <div style={styles.fullWidth}>
            <Input
              label="Tên sản phẩm *"
              name="name"
              value={data.name}
              onChange={handleInputChange}
              placeholder="VD: Đầm dạ hội đỏ sang trọng"
              required
            />
          </div>

          <div>
            <label style={styles.label}>Danh mục *</label>
            <select
              name="category"
              value={data.category}
              onChange={handleInputChange}
              style={styles.select}
            >
              <option value="dress">Váy dạ hội</option>
              <option value="cosplay">Cosplay</option>
              <option value="aodai">Áo dài</option>
              <option value="vest">Vest</option>
              <option value="accessory">Phụ kiện</option>
            </select>
          </div>

          <div>
            <label style={styles.label}>Phân loại</label>
            <select
              name="subCategory"
              value={data.subCategory}
              onChange={handleInputChange}
              style={styles.select}
            >
              <option value="">-- Chọn phân loại --</option>
              {data.category === 'dress' && (
                <>
                  <option value="evening">Dạ hội</option>
                  <option value="party">Tiệc</option>
                  <option value="wedding">Cưới</option>
                  <option value="casual">Thường ngày</option>
                </>
              )}
              {data.category === 'cosplay' && (
                <>
                  <option value="anime">Anime</option>
                  <option value="game">Game</option>
                  <option value="movie">Phim ảnh</option>
                  <option value="original">Sáng tạo</option>
                </>
              )}
            </select>
          </div>

          <div style={styles.fullWidth}>
            <Input
              label="Mô tả sản phẩm"
              name="description"
              value={data.description}
              onChange={handleInputChange}
              multiline
              rows={4}
              placeholder="Mô tả chi tiết về sản phẩm, chất liệu, kiểu dáng..."
            />
          </div>

          <div>
            <Input
              label="Chất liệu"
              name="material"
              value={data.material}
              onChange={handleInputChange}
              placeholder="VD: Lụa, ren, cotton..."
            />
          </div>

          <div>
            <Input
              label="Phong cách"
              name="style"
              value={data.style}
              onChange={handleInputChange}
              placeholder="VD: Sang trọng, trẻ trung, cổ điển..."
            />
          </div>

          <div style={styles.fullWidth}>
            <Input
              label="Phù hợp với dịp"
              name="occasion"
              value={data.occasion}
              onChange={handleInputChange}
              placeholder="VD: Tiệc tất niên, đám cưới, cosplay festival..."
            />
          </div>

          <div>
            <Input
              label="Màu sắc"
              name="colors"
              value={data.colors}
              onChange={handleInputChange}
              placeholder="VD: Đỏ, đen, trắng..."
            />
          </div>

          <div>
            <Input
              label="Giới tính"
              name="gender"
              value={data.gender}
              onChange={handleInputChange}
              placeholder="VD: Nữ, Nam, Unisex"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductFormBasic;