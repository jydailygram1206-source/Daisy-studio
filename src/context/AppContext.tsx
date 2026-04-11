import React, { createContext, useContext, useState, useEffect } from 'react';
import { products as initialProducts } from '../data/mockData';

export type UserRole = 'user' | 'admin';

export interface User {
  id: string;
  name: string;
  role: UserRole;
}

export interface AppContextType {
  currentUser: User | null;
  login: (role: UserRole) => void;
  logout: () => void;
  bookmarks: string[];
  toggleBookmark: (productId: string) => void;
  products: any[];
  addProduct: (product: any) => void;
  updateProduct: (id: string, product: any) => void;
  deleteProduct: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('currentUser');
    return saved ? JSON.parse(saved) : null;
  });

  const [bookmarks, setBookmarks] = useState<string[]>(() => {
    const saved = localStorage.getItem('bookmarks');
    return saved ? JSON.parse(saved) : [];
  });

  const [products, setProducts] = useState<any[]>(() => {
    const saved = localStorage.getItem('customProducts');
    return saved ? [...initialProducts, ...JSON.parse(saved)] : initialProducts;
  });

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('currentUser', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('currentUser');
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
  }, [bookmarks]);

  const login = (role: UserRole) => {
    setCurrentUser({
      id: role === 'admin' ? 'admin-1' : 'user-1',
      name: role === 'admin' ? '관리자' : '일반 사용자',
      role,
    });
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const toggleBookmark = (productId: string) => {
    setBookmarks(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const addProduct = (product: any) => {
    const newProduct = { ...product, id: `p${Date.now()}`, clicks: 0, bookmarks: 0, authorId: currentUser?.id };
    setProducts(prev => [newProduct, ...prev]);
    
    // Save only custom products to localStorage
    const saved = localStorage.getItem('customProducts');
    const customProducts = saved ? JSON.parse(saved) : [];
    localStorage.setItem('customProducts', JSON.stringify([newProduct, ...customProducts]));
  };

  const updateProduct = (id: string, updatedProduct: any) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, ...updatedProduct } : p));
    
    // Update custom products in localStorage
    const saved = localStorage.getItem('customProducts');
    if (saved) {
      const customProducts = JSON.parse(saved);
      const updatedCustom = customProducts.map((p: any) => p.id === id ? { ...p, ...updatedProduct } : p);
      localStorage.setItem('customProducts', JSON.stringify(updatedCustom));
    }
  };

  const deleteProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
    
    // Delete from custom products in localStorage
    const saved = localStorage.getItem('customProducts');
    if (saved) {
      const customProducts = JSON.parse(saved);
      const updatedCustom = customProducts.filter((p: any) => p.id !== id);
      localStorage.setItem('customProducts', JSON.stringify(updatedCustom));
    }
  };

  return (
    <AppContext.Provider value={{ currentUser, login, logout, bookmarks, toggleBookmark, products, addProduct, updateProduct, deleteProduct }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
