import React, { createContext, useState, useContext, useEffect } from 'react';
import { MOCK_CART } from '../constants/mockData';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load cart from localStorage or use mock data
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    } else {
      setCart(MOCK_CART);
    }
    setLoading(false);
  }, []);

  const addToCart = (product, options) => {
    setCart(prevCart => {
      if (!prevCart) {
        prevCart = { items: [], totals: { subtotal: 0 } };
      }

      // Find shop
      let shopItem = prevCart.items.find(item => item.shopId === product.shopId);
      
      if (shopItem) {
        // Check if product already in shop
        const existingProduct = shopItem.products.find(p => p.productId === product.id);
        if (existingProduct) {
          // Update quantity
          existingProduct.quantity += options.quantity || 1;
          existingProduct.total = existingProduct.price * existingProduct.days * existingProduct.quantity;
        } else {
          // Add new product to shop
          shopItem.products.push({
            productId: product.id,
            name: product.name,
            image: product.images[0],
            price: product.price,
            size: options.size,
            quantity: options.quantity || 1,
            startDate: options.startDate,
            endDate: options.endDate,
            days: options.days,
            total: product.price * options.days * (options.quantity || 1)
          });
        }
      } else {
        // Create new shop
        prevCart.items.push({
          shopId: product.shopId,
          shopName: product.shopName,
          products: [{
            productId: product.id,
            name: product.name,
            image: product.images[0],
            price: product.price,
            size: options.size,
            quantity: options.quantity || 1,
            startDate: options.startDate,
            endDate: options.endDate,
            days: options.days,
            total: product.price * options.days * (options.quantity || 1)
          }]
        });
      }

      // Recalculate totals
      prevCart.totals.subtotal = prevCart.items.reduce((sum, shop) => 
        sum + shop.products.reduce((s, p) => s + p.total, 0), 0
      );
      prevCart.totals.deposit = prevCart.totals.subtotal * 0.3;
      prevCart.totals.total = prevCart.totals.subtotal;

      // Save to localStorage
      localStorage.setItem('cart', JSON.stringify(prevCart));
      return { ...prevCart };
    });
  };

  const removeFromCart = (shopId, productId) => {
    setCart(prevCart => {
      const shopIndex = prevCart.items.findIndex(item => item.shopId === shopId);
      if (shopIndex !== -1) {
        // Remove product
        prevCart.items[shopIndex].products = prevCart.items[shopIndex].products.filter(
          p => p.productId !== productId
        );

        // Remove shop if no products
        if (prevCart.items[shopIndex].products.length === 0) {
          prevCart.items.splice(shopIndex, 1);
        }
      }

      // Recalculate totals
      prevCart.totals.subtotal = prevCart.items.reduce((sum, shop) => 
        sum + shop.products.reduce((s, p) => s + p.total, 0), 0
      );
      prevCart.totals.deposit = prevCart.totals.subtotal * 0.3;
      prevCart.totals.total = prevCart.totals.subtotal;

      localStorage.setItem('cart', JSON.stringify(prevCart));
      return { ...prevCart };
    });
  };

  const updateQuantity = (shopId, productId, quantity) => {
    setCart(prevCart => {
      const shop = prevCart.items.find(item => item.shopId === shopId);
      if (shop) {
        const product = shop.products.find(p => p.productId === productId);
        if (product) {
          product.quantity = quantity;
          product.total = product.price * product.days * quantity;
        }
      }

      // Recalculate totals
      prevCart.totals.subtotal = prevCart.items.reduce((sum, shop) => 
        sum + shop.products.reduce((s, p) => s + p.total, 0), 0
      );
      prevCart.totals.deposit = prevCart.totals.subtotal * 0.3;
      prevCart.totals.total = prevCart.totals.subtotal;

      localStorage.setItem('cart', JSON.stringify(prevCart));
      return { ...prevCart };
    });
  };

  const clearCart = () => {
    setCart(null);
    localStorage.removeItem('cart');
  };

  const value = {
    cart,
    loading,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    itemCount: cart?.items.reduce((sum, shop) => sum + shop.products.length, 0) || 0
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};