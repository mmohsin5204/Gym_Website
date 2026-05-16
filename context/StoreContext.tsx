import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem, User } from '../types';
import { INITIAL_PRODUCTS } from '../constants';

interface StoreContextType {
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  cart: CartItem[];
  addToCart: (product: Product, quantity: number, option?: string) => void;
  removeFromCart: (productId: number, option?: string) => void;
  updateCartQuantity: (productId: number, quantity: number, option?: string) => void;
  clearCart: () => void;
  user: User | null;
  login: (email: string, role: 'user' | 'admin') => void;
  logout: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (isOpen: boolean) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addToCart = (product: Product, quantity: number, option?: string) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id && item.selectedOption === option);
      if (existing) {
        return prev.map(item => 
          (item.id === product.id && item.selectedOption === option)
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { ...product, quantity, selectedOption: option }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (productId: number, option?: string) => {
    setCart(prev => prev.filter(item => !(item.id === productId && item.selectedOption === option)));
  };

  const updateCartQuantity = (productId: number, quantity: number, option?: string) => {
    setCart(prev => prev.map(item => {
      if (item.id === productId && item.selectedOption === option) {
        return { ...item, quantity: Math.max(0, quantity) };
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const clearCart = () => setCart([]);

  const login = (email: string, role: 'user' | 'admin') => {
    setUser({ id: Date.now(), name: email.split('@')[0], email, role });
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <StoreContext.Provider value={{
      products,
      setProducts,
      cart,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      clearCart,
      user,
      login,
      logout,
      isCartOpen,
      setIsCartOpen
    }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error("useStore must be used within a StoreProvider");
  return context;
};