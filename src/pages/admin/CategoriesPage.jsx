import React, { useState, useEffect } from 'react';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Modal from '../../components/ui/Modal';

const CategoriesPage = () => {
  const [categories, setCategories] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    icon: '',
    parentId: '',
    order: 0,
    status: 'active'
  });

  useEffect(() => {
    // Mock data
    setCategories([
      {
        id: 1,
        name: 'Váy dạ hội',
        description: 'Các loại váy dạ hội, đầm tiệc',
        icon: '👗',
        parentId: null,
        order: 1,
        status: 'active',
        subCategories: [
          { id: 11, name: 'Váy dạ hội đỏ', parentId: 1 },
          { id: 12, name: 'Váy dạ hội đen', parentId: 1 },
          { id: 13, name: 'Váy dạ hội trắng', parentId: 1 }
        ]
      },
      {
        id: 2,
        name: 'Cosplay',
        description: 'Trang phục cosplay các nhân vật',
        icon: '🎭',
        parentId: null,
        order: 2,
        status: 'active',
        subCategories: [
          { id: 21, name: 'Anime', parentId: 2 },
          { id: 22, name: 'Game', parentId: 2 },
          { id: 23, name: 'Phim ảnh', parentId: 2 }
        ]
      },
      {
        id: 3,
        name: 'Áo dài',
        description: 'Áo dài truyền thống và cách tân',
        icon: '🇻🇳',
        parentId: null,
        order: 3,
        status: 'active',
        subCategories: [
          { id: 31, name: 'Áo dài truyền thống', parentId: 3 },
          { id: 32, name: 'Áo dài cách tân', parentId: 3 }
        ]
      },
      {
        id: 4,
        name: 'Vest',
        description: 'Vest nam, vest nữ',
        icon: '👔',
        parentId: null,
        order: 4,
        status: 'active',
        subCategories: [
          { id: 41, name: 'Vest nam', parentId: 4 },
          { id: 42, name: 'Vest nữ', parentId: 4 }
        ]
      },
      {
        id: 5,
        name: 'Phụ kiện',
        description: 'Phụ kiện đi kèm',
        icon: '💍',
        parentId: null,
        order: 5,
        status: 'inactive',
        subCategories: [
          { id: 51, name: 'Tóc giả', parentId: 5 },
          { id: 52, name: 'Giày', parentId: 5 },
          { id: 53, name: 'Trang sức', parentId: 5 }
        ]
      }
    ]);
  }, []);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleAddCategory = () => {
    const newCategory = {
      id: Date.now(),
      ...formData,
      subCategories: []
    };
    setCategories([...categories, newCategory]);
    setShowAddModal(false);
    resetForm();
  };

  const handleEditCategory = () => {
    setCategories(categories.map(cat => 
      cat.id === editingCategory.id ? { ...cat, ...formData } : cat
    ));
    setEditingCategory(null);
    resetForm();
  };

  const handleDeleteCategory = (id) => {
    if (window.confirm('Bạn có chắc muốn xóa danh mục này?')) {
      setCategories(categories.filter(cat => cat.id !== id));
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      icon: '',
      parentId: '',
      order: 0,
      status: 'active'
    });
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
    categoryList: {
      display: 'flex',
      flexDirection: 'column',
      gap: '15px'
    },
    categoryItem: {
      border: '1px solid #e0e0e0',
      borderRadius: '8px',
      overflow: 'hidden'
    },
    categoryHeader: {
      padding: '15px 20px',
      backgroundColor: '#f9f9f9',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      cursor: 'pointer'
    },
    categoryInfo: {
      display: 'flex',
      alignItems: 'center',
      gap: '15px'
    },
    categoryIcon: {
      fontSize: '24px',
      width: '40px',
      height: '40px',
      backgroundColor: '#fff',
      borderRadius: '8px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    },
    categoryName: {
      fontSize: '16px',
      fontWeight: 'bold'
    },
    categoryDesc: {
      fontSize: '13px',
      color: '#666'
    },
    statusBadge: {
      padding: '4px 8px',
      borderRadius: '4px',
      fontSize: '11px',
      marginLeft: '10px'
    },
    active: {
      backgroundColor: '#E8F5E9',
      color: '#4CAF50'
    },
    inactive: {
      backgroundColor: '#FFEBEE',
      color: '#F44336'
    },
    actions: {
      display: 'flex',
      gap: '8px'
    },
    actionButton: {
      padding: '6px 12px',
      borderRadius: '4px',
      border: '1px solid #e0e0e0',
      backgroundColor: '#fff',
      cursor: 'pointer',
      fontSize: '12px'
    },
    subCategoryList: {
      padding: '10px 20px 20px 70px',
      backgroundColor: '#fff'
    },
    subCategoryItem: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '8px 0',
      borderBottom: '1px dashed #f0f0f0'
    },
    subCategoryName: {
      fontSize: '14px'
    },
    addSubCategory: {
      marginTop: '10px',
      padding: '8px',
      border: '1px dashed #e0e0e0',
      borderRadius: '4px',
      textAlign: 'center',
      cursor: 'pointer',
      color: '#4DB8FF',
      fontSize: '13px'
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
    select: {
      width: '100%',
      padding: '12px',
      border: '1px solid #e0e0e0',
      borderRadius: '4px',
      fontSize: '14px'
    }
  };

  return (
    <div>
      <div style={styles.header}>
        <h1 style={styles.title}>Quản lý danh mục</h1>
        <Button variant="primary" onClick={() => setShowAddModal(true)}>
          + Thêm danh mục
        </Button>
      </div>

      <div style={styles.container}>
        <div style={styles.categoryList}>
          {categories.map(category => (
            <div key={category.id} style={styles.categoryItem}>
              <div style={styles.categoryHeader}>
                <div style={styles.categoryInfo}>
                  <span style={styles.categoryIcon}>{category.icon}</span>
                  <div>
                    <div style={styles.categoryName}>
                      {category.name}
                      <span style={{
                        ...styles.statusBadge,
                        ...(category.status === 'active' ? styles.active : styles.inactive)
                      }}>
                        {category.status === 'active' ? 'Hoạt động' : 'Tạm ngưng'}
                      </span>
                    </div>
                    <div style={styles.categoryDesc}>{category.description}</div>
                  </div>
                </div>
                <div style={styles.actions}>
                  <button 
                    style={styles.actionButton}
                    onClick={() => {
                      setEditingCategory(category);
                      setFormData(category);
                    }}
                  >
                    Sửa
                  </button>
                  <button 
                    style={{...styles.actionButton, color: '#F44336'}}
                    onClick={() => handleDeleteCategory(category.id)}
                  >
                    Xóa
                  </button>
                </div>
              </div>

              <div style={styles.subCategoryList}>
                {category.subCategories?.map(sub => (
                  <div key={sub.id} style={styles.subCategoryItem}>
                    <span style={styles.subCategoryName}>• {sub.name}</span>
                    <div>
                      <button style={{...styles.actionButton, marginRight: '5px'}}>Sửa</button>
                      <button style={{...styles.actionButton, color: '#F44336'}}>Xóa</button>
                    </div>
                  </div>
                ))}
                <div style={styles.addSubCategory}>
                  + Thêm danh mục con
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add/Edit Category Modal */}
      <Modal
        isOpen={showAddModal || editingCategory}
        onClose={() => {
          setShowAddModal(false);
          setEditingCategory(null);
          resetForm();
        }}
        title={editingCategory ? 'Sửa danh mục' : 'Thêm danh mục mới'}
      >
        <div style={styles.form}>
          <Input
            label="Tên danh mục"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            placeholder="VD: Váy dạ hội"
            required
          />

          <Input
            label="Mô tả"
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            placeholder="Mô tả ngắn về danh mục"
          />

          <div style={styles.formRow}>
            <Input
              label="Icon"
              name="icon"
              value={formData.icon}
              onChange={handleInputChange}
              placeholder="VD: 👗"
            />
            
            <Input
              label="Thứ tự"
              name="order"
              type="number"
              value={formData.order}
              onChange={handleInputChange}
              placeholder="0"
            />
          </div>

          <div style={styles.formRow}>
            <div>
              <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>
                Danh mục cha
              </label>
              <select
                name="parentId"
                value={formData.parentId}
                onChange={handleInputChange}
                style={styles.select}
              >
                <option value="">-- Không có (danh mục gốc) --</option>
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>
                Trạng thái
              </label>
              <select
                name="status"
                value={formData.status}
                onChange={handleInputChange}
                style={styles.select}
              >
                <option value="active">Hoạt động</option>
                <option value="inactive">Tạm ngưng</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
            <Button 
              variant="primary" 
              fullWidth
              onClick={editingCategory ? handleEditCategory : handleAddCategory}
            >
              {editingCategory ? 'Cập nhật' : 'Thêm mới'}
            </Button>
            <Button 
              variant="outline" 
              fullWidth
              onClick={() => {
                setShowAddModal(false);
                setEditingCategory(null);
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

export default CategoriesPage;