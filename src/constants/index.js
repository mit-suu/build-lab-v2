export * from './mockData';

export const ORDER_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  RENTING: 'renting',
  RETURNED: 'returned',
  CANCELLED: 'cancelled'
};

export const ORDER_STATUS_LABEL = {
  [ORDER_STATUS.PENDING]: 'Chờ xác nhận',
  [ORDER_STATUS.CONFIRMED]: 'Đã xác nhận',
  [ORDER_STATUS.RENTING]: 'Đang thuê',
  [ORDER_STATUS.RETURNED]: 'Đã trả',
  [ORDER_STATUS.CANCELLED]: 'Đã hủy'
};

export const ORDER_STATUS_COLOR = {
  [ORDER_STATUS.PENDING]: '#FFC107',
  [ORDER_STATUS.CONFIRMED]: '#2196F3',
  [ORDER_STATUS.RENTING]: '#4CAF50',
  [ORDER_STATUS.RETURNED]: '#9E9E9E',
  [ORDER_STATUS.CANCELLED]: '#F44336'
};

export const PAYMENT_METHODS = {
  BANK_TRANSFER: 'bank_transfer',
  VNPAY: 'vnpay',
  MOMO: 'momo',
  CASH: 'cash'
};

export const PAYMENT_METHOD_LABEL = {
  [PAYMENT_METHODS.BANK_TRANSFER]: 'Chuyển khoản ngân hàng',
  [PAYMENT_METHODS.VNPAY]: 'VNPay',
  [PAYMENT_METHODS.MOMO]: 'Ví MoMo',
  [PAYMENT_METHODS.CASH]: 'Tiền mặt khi nhận hàng'
};

export const PRODUCT_CATEGORIES = {
  DRESS: 'dress',
  COSPLAY: 'cosplay',
  AODAI: 'aodai',
  VEST: 'vest',
  ACCESSORY: 'accessory'
};

export const PRODUCT_CATEGORY_LABEL = {
  [PRODUCT_CATEGORIES.DRESS]: 'Váy dạ hội',
  [PRODUCT_CATEGORIES.COSPLAY]: 'Cosplay',
  [PRODUCT_CATEGORIES.AODAI]: 'Áo dài',
  [PRODUCT_CATEGORIES.VEST]: 'Vest',
  [PRODUCT_CATEGORIES.ACCESSORY]: 'Phụ kiện'
};

export const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Free Size'];

export const ROUTES = {
  HOME: '/',
  SEARCH: '/search',
  PRODUCT_DETAIL: (id) => `/product/${id}`,
  CART: '/cart',
  CHECKOUT: '/checkout',
  PROFILE: '/profile',
  ORDERS: '/orders',
  ORDER_DETAIL: (id) => `/orders/${id}`,
  WISHLIST: '/wishlist',
  SELLER: {
    DASHBOARD: '/seller',
    PRODUCTS: '/seller/products',
    PRODUCT_ADD: '/seller/products/add',
    PRODUCT_EDIT: (id) => `/seller/products/edit/${id}`,
    ORDERS: '/seller/orders',
    ORDER_DETAIL: (id) => `/seller/orders/${id}`,
    CALENDAR: '/seller/calendar',
    FINANCE: '/seller/finance',
    CUSTOMERS: '/seller/customers',
    SETTINGS: '/seller/settings'
  },
  ADMIN: {
    DASHBOARD: '/admin',
    SHOPS: '/admin/shops',
    USERS: '/admin/users',
    CATEGORIES: '/admin/categories',
    EVENTS: '/admin/events',
    DISPUTES: '/admin/disputes'
  },
  AUTH: {
    LOGIN: '/login',
    REGISTER: '/register',
    FORGOT_PASSWORD: '/forgot-password',
    REGISTER_SHOP: '/register-shop'
  }
};