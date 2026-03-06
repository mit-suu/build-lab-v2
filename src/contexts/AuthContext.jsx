import React, { createContext, useState, useContext, useEffect } from 'react';
import { MOCK_USERS } from '../constants/mockData';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check localStorage for saved user
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    // Mock login - find user by email
    const allUsers = [
      ...MOCK_USERS.buyers,
      ...MOCK_USERS.sellers.map(s => ({ ...s, role: 'seller' })),
      ...MOCK_USERS.admins
    ];
    
    const foundUser = allUsers.find(u => u.email === email);
    
    if (foundUser && password === 'password123') { // Mock password check
      const userData = { ...foundUser };
      localStorage.setItem('user', JSON.stringify(userData));
      setUser(userData);
      return { success: true, user: userData };
    }
    
    return { success: false, error: 'Email hoặc mật khẩu không đúng' };
  };

  const register = async (userData) => {
    // Mock register
    const newUser = {
      id: Date.now(),
      ...userData,
      role: 'buyer'
    };
    localStorage.setItem('user', JSON.stringify(newUser));
    setUser(newUser);
    return { success: true, user: newUser };
  };

  const logout = () => {
    localStorage.removeItem('user');
    setUser(null);
  };

  const updateProfile = async (data) => {
    const updatedUser = { ...user, ...data };
    localStorage.setItem('user', JSON.stringify(updatedUser));
    setUser(updatedUser);
    return { success: true, user: updatedUser };
  };

  const value = {
    user,
    loading,
    login,
    register,
    logout,
    updateProfile,
    isAuthenticated: !!user,
    isBuyer: user?.role === 'buyer',
    isSeller: user?.role === 'seller',
    isAdmin: user?.role === 'super_admin' || user?.role === 'admin'
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};