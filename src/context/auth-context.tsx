'use client';

import type { User } from '@/lib/types';
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

interface AuthContextType {
  user: User | null;
  isAuthReady: boolean;
  login: (role: 'standard' | 'admin') => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const generateUserId = () => 'user-' + Date.now().toString(36) + Math.random().toString(36).substring(2);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthReady, setIsAuthReady] = useState(false);

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem('urduGalleryUser');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error("Failed to parse user from localStorage", error);
      localStorage.removeItem('urduGalleryUser');
    } finally {
      setIsAuthReady(true);
    }
  }, []);

  const login = useCallback((role: 'standard' | 'admin') => {
    const newUser: User = {
      id: generateUserId(),
      role: role,
    };
    localStorage.setItem('urduGalleryUser', JSON.stringify(newUser));
    setUser(newUser);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('urduGalleryUser');
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, isAuthReady, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
