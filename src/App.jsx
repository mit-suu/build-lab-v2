import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { CartProvider } from './contexts/CartContext';
import { NotificationProvider } from './contexts/NotificationContext';

// Layouts
import MainLayout from './layouts/MainLayout';
import SellerLayout from './layouts/SellerLayout';
import AdminLayout from './layouts/AdminLayout';
import AuthLayout from './layouts/AuthLayout';

// Buyer Pages
import HomePage from './pages/buyer/HomePage';
import SearchPage from './pages/buyer/SearchPage';
import ProductDetailPage from './pages/buyer/ProductDetailPage';
import CartPage from './pages/buyer/CartPage';
import CheckoutPage from './pages/buyer/CheckoutPage';
import CheckoutConfirmPage from './pages/buyer/CheckoutConfirmPage';
import CheckoutSuccessPage from './pages/buyer/CheckoutSuccessPage';
import PaymentPage from './pages/buyer/PaymentPage';
import ProfilePage from './pages/buyer/ProfilePage';
import OrdersPage from './pages/buyer/OrdersPage';
import OrderDetailPage from './pages/buyer/OrderDetailPage';
import WishlistPage from './pages/buyer/WishlistPage';
import AddressBookPage from './pages/buyer/AddressBookPage';
import ReviewPage from './pages/buyer/ReviewPage';
import HelpCenterPage from './pages/buyer/HelpCenterPage';

// Seller Pages
import SellerDashboard from './pages/seller/SellerDashboard';
import ProductsPage from './pages/seller/ProductsPage';
import ProductAddPage from './pages/seller/ProductAddPage';
import ProductEditPage from './pages/seller/ProductEditPage';
import SellerOrdersPage from './pages/seller/OrdersPage';
import SellerOrderDetailPage from './pages/seller/OrderDetailPage';
import CalendarPage from './pages/seller/CalendarPage';
import FinancePage from './pages/seller/FinancePage';
import TransactionsPage from './pages/seller/TransactionsPage';
import WithdrawPage from './pages/seller/WithdrawPage';
import SellerReportsPage from './pages/seller/ReportsPage';
import DamagePage from './pages/seller/DamagePage';
import CustomersPage from './pages/seller/CustomersPage';
import CustomerDetailPage from './pages/seller/CustomerDetailPage';
import SettingsPage from './pages/seller/SettingsPage';
import InboxPage from './pages/seller/InboxPage';
import ChatDetailPage from './pages/seller/ChatDetailPage';
import NotificationsPage from './pages/seller/NotificationsPage';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import ShopsPage from './pages/admin/ShopsPage';
import ShopApprovalPage from './pages/admin/ShopApprovalPage';
import UsersPage from './pages/admin/UsersPage';
import CategoriesPage from './pages/admin/CategoriesPage';
import CommissionPage from './pages/admin/CommissionPage';
import EventsPage from './pages/admin/EventsPage';
import DisputesPage from './pages/admin/DisputesPage';
import DisputeDetailPage from './pages/admin/DisputeDetailPage';
import AdminReportsPage from './pages/admin/ReportsPage';
import PaymentsPage from './pages/admin/PaymentsPage';
import WithdrawRequests from './pages/admin/WithdrawRequests';

// Auth Pages
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage';
import ResetPasswordPage from './pages/auth/ResetPasswordPage';
import VerifyEmailPage from './pages/auth/VerifyEmailPage';
import RegisterShopPage from './pages/auth/RegisterShopPage';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <NotificationProvider>
            <Routes>
              {/* Auth Routes */}
              <Route element={<AuthLayout />}>
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/forgot-password" element={<ForgotPasswordPage />} />
                <Route path="/reset-password" element={<ResetPasswordPage />} />
                <Route path="/verify-email" element={<VerifyEmailPage />} />
                <Route path="/register-shop" element={<RegisterShopPage />} />
              </Route>

              {/* Buyer Routes */}
              <Route element={<MainLayout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/search" element={<SearchPage />} />
                <Route path="/product/:id" element={<ProductDetailPage />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/checkout" element={<CheckoutPage />} />
                <Route path="/checkout/confirm" element={<CheckoutConfirmPage />} />
                <Route path="/checkout/success" element={<CheckoutSuccessPage />} />
                <Route path="/payment/:orderId" element={<PaymentPage />} />
                <Route path="/profile" element={<ProfilePage />} />
                <Route path="/orders" element={<OrdersPage />} />
                <Route path="/orders/:id" element={<OrderDetailPage />} />
                <Route path="/wishlist" element={<WishlistPage />} />
                <Route path="/address-book" element={<AddressBookPage />} />
                <Route path="/review/:orderId" element={<ReviewPage />} />
                <Route path="/help" element={<HelpCenterPage />} />
              </Route>

              {/* Seller Routes */}
              <Route path="/seller" element={<SellerLayout />}>
                <Route index element={<SellerDashboard />} />
                <Route path="products" element={<ProductsPage />} />
                <Route path="products/add" element={<ProductAddPage />} />
                <Route path="products/edit/:id" element={<ProductEditPage />} />
                <Route path="orders" element={<SellerOrdersPage />} />
                <Route path="orders/:id" element={<SellerOrderDetailPage />} />
                <Route path="calendar" element={<CalendarPage />} />
                <Route path="finance" element={<FinancePage />} />
                <Route path="transactions" element={<TransactionsPage />} />
                <Route path="withdraw" element={<WithdrawPage />} />
                <Route path="reports" element={<SellerReportsPage />} />
                <Route path="damage" element={<DamagePage />} />
                <Route path="customers" element={<CustomersPage />} />
                <Route path="customers/:id" element={<CustomerDetailPage />} />
                <Route path="settings" element={<SettingsPage />} />
                <Route path="inbox" element={<InboxPage />} />
                <Route path="inbox/:id" element={<ChatDetailPage />} />
                <Route path="notifications" element={<NotificationsPage />} />
              </Route>

              {/* Admin Routes */}
              <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<AdminDashboard />} />
                <Route path="shops" element={<ShopsPage />} />
                <Route path="shops/approval" element={<ShopApprovalPage />} />
                <Route path="users" element={<UsersPage />} />
                <Route path="categories" element={<CategoriesPage />} />
                <Route path="commission" element={<CommissionPage />} />
                <Route path="events" element={<EventsPage />} />
                <Route path="disputes" element={<DisputesPage />} />
                <Route path="disputes/:id" element={<DisputeDetailPage />} />
                <Route path="reports" element={<AdminReportsPage />} />
                <Route path="payments" element={<PaymentsPage />} />
                <Route path="withdraw-requests" element={<WithdrawRequests />} />
              </Route>

              {/* 404 Redirect */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </NotificationProvider>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;