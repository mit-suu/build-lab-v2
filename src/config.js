export const config = {
  API_URL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
  APP_NAME: import.meta.env.VITE_APP_NAME || 'Thuê Trang Phục',
  DEFAULT_AVATAR: '/images/default-avatar.png',
  DEFAULT_PRODUCT_IMAGE: '/images/placeholder.jpg',
  PAGE_SIZE: 20,
  DEPOSIT_PERCENT: 30,
  CURRENCY: 'đ',
  DATE_FORMAT: 'DD/MM/YYYY',
  DATETIME_FORMAT: 'DD/MM/YYYY HH:mm'
};

export default config;