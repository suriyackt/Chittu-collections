"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, PromoCode, MOCK_PROMO_CODES, MOCK_PRODUCTS } from '../data/mockData';

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize?: string;
  customBlouseDetails?: {
    sleeveType: string;
    backNeck: string;
    notes: string;
  };
}

export interface SimulatedOrder {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  customerAddress: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  total: number;
  promoCodeApplied?: string;
  paymentMethod: 'Cash on Delivery';
  status: 'Pending' | 'Shipped' | 'Delivered' | 'Cancelled';
  createdAt: string;
}

interface StoreContextType {
  cart: CartItem[];
  wishlist: string[];
  role: 'user' | 'manager' | 'admin';
  activePromo: PromoCode | null;
  orders: SimulatedOrder[];
  products: Product[];
  addToCart: (
    product: Product,
    quantity: number,
    size?: string,
    customBlouseDetails?: CartItem['customBlouseDetails']
  ) => void;
  removeFromCart: (productId: string, size?: string) => void;
  updateCartQuantity: (productId: string, quantity: number, size?: string) => void;
  toggleWishlist: (productId: string) => void;
  setRole: (role: 'user' | 'manager' | 'admin') => void;
  applyPromoCode: (code: string) => { success: boolean; message: string };
  removePromoCode: () => void;
  clearCart: () => void;
  submitOrder: (customerDetails: {
    name: string;
    email: string;
    phone: string;
    address: string;
  }) => SimulatedOrder;
  updateProductStock: (productId: string, newStock: number) => void;
  updateOrderStatus: (orderId: string, status: SimulatedOrder['status']) => void;
  createPromoCode: (promo: PromoCode) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};

export default function StoreProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>(MOCK_PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [role, setRoleState] = useState<'user' | 'manager' | 'admin'>('user');
  const [activePromo, setActivePromo] = useState<PromoCode | null>(null);
  const [orders, setOrders] = useState<SimulatedOrder[]>([]);
  const [promos, setPromos] = useState<PromoCode[]>(MOCK_PROMO_CODES);

  // Restore persisted session data from localStorage
  useEffect(() => {
    const storedCart = localStorage.getItem('chittu_cart');
    const storedWishlist = localStorage.getItem('chittu_wishlist');
    const storedOrders = localStorage.getItem('chittu_orders');
    const storedRole = localStorage.getItem('chittu_role');

    if (storedCart) setCart(JSON.parse(storedCart));
    if (storedWishlist) setWishlist(JSON.parse(storedWishlist));
    if (storedOrders) setOrders(JSON.parse(storedOrders));
    if (storedRole) setRoleState(storedRole as any);
  }, []);

  // Save to local storage on changes
  useEffect(() => {
    localStorage.setItem('chittu_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('chittu_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('chittu_orders', JSON.stringify(orders));
  }, [orders]);

  const setRole = (newRole: 'user' | 'manager' | 'admin') => {
    setRoleState(newRole);
    localStorage.setItem('chittu_role', newRole);
  };

  const addToCart = (
    product: Product,
    quantity: number,
    size?: string,
    customBlouseDetails?: CartItem['customBlouseDetails']
  ) => {
    setCart((prev) => {
      // Check if item with same ID and same size already exists
      const existingIndex = prev.findIndex(
        (item) => item.product.id === product.id && item.selectedSize === size
      );

      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
        return [...prev, { product, quantity, selectedSize: size, customBlouseDetails }];
      }
    });
  };

  const removeFromCart = (productId: string, size?: string) => {
    setCart((prev) =>
      prev.filter((item) => !(item.product.id === productId && item.selectedSize === size))
    );
  };

  const updateCartQuantity = (productId: string, quantity: number, size?: string) => {
    if (quantity <= 0) {
      removeFromCart(productId, size);
      return;
    }
    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.product.id === productId && item.selectedSize === size
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity = quantity;
        return updated;
      }
      return prev;
    });
  };

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const applyPromoCode = (code: string) => {
    const found = promos.find((p) => p.code.toUpperCase() === code.toUpperCase());
    if (!found) {
      return { success: false, message: "Invalid promo code" };
    }

    // Calculate subtotal
    const subtotal = cart.reduce((acc, item) => acc + (item.product.discountPrice || item.product.price) * item.quantity, 0);
    if (subtotal < found.minOrder) {
      return {
        success: false,
        message: `Minimum order value of ₹${found.minOrder} is required for this coupon.`
      };
    }

    setActivePromo(found);
    return { success: true, message: `Promo code "${found.code}" applied successfully!` };
  };

  const removePromoCode = () => {
    setActivePromo(null);
  };

  const clearCart = () => {
    setCart([]);
    setActivePromo(null);
  };

  const submitOrder = (customerDetails: {
    name: string;
    email: string;
    phone: string;
    address: string;
  }) => {
    const subtotal = cart.reduce((acc, item) => acc + (item.product.discountPrice || item.product.price) * item.quantity, 0);
    let discount = 0;

    if (activePromo) {
      if (activePromo.type === 'percent') {
        discount = Math.round(subtotal * (activePromo.value / 100));
      } else {
        discount = activePromo.value;
      }
    }

    const total = Math.max(0, subtotal - discount);

    const newOrder: SimulatedOrder = {
      id: `CHITTU-${Math.floor(100000 + Math.random() * 900000)}`,
      customerName: customerDetails.name,
      customerEmail: customerDetails.email,
      customerPhone: customerDetails.phone,
      customerAddress: customerDetails.address,
      items: [...cart],
      subtotal,
      discount,
      total,
      promoCodeApplied: activePromo?.code,
      paymentMethod: 'Cash on Delivery',
      status: 'Pending',
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    };

    // Deduct stock of purchased items
    setProducts((prevProducts) =>
      prevProducts.map((p) => {
        const cartMatch = cart.find((item) => item.product.id === p.id);
        if (cartMatch) {
          return { ...p, inventory: Math.max(0, p.inventory - cartMatch.quantity) };
        }
        return p;
      })
    );

    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    return newOrder;
  };

  const updateProductStock = (productId: string, newStock: number) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, inventory: Math.max(0, newStock) } : p))
    );
  };

  const updateOrderStatus = (orderId: string, status: SimulatedOrder['status']) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status } : o))
    );
  };

  const createPromoCode = (promo: PromoCode) => {
    setPromos((prev) => [promo, ...prev]);
  };

  return (
    <StoreContext.Provider
      value={{
        cart,
        wishlist,
        role,
        activePromo,
        orders,
        products,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        toggleWishlist,
        setRole,
        applyPromoCode,
        removePromoCode,
        clearCart,
        submitOrder,
        updateProductStock,
        updateOrderStatus,
        createPromoCode
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}
