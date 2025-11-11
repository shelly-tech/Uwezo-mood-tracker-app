import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, pass: string) => Promise<void>;
  signup: (email: string, pass: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock auth functions using localStorage to simulate a backend
const mockApi = {
  login: (email: string, pass: string): Promise<User> => new Promise((resolve, reject) => {
    setTimeout(() => {
      const users = JSON.parse(localStorage.getItem('users') || '{}');
      if (users[email] && users[email] === pass) {
        resolve({ email });
      } else {
        reject(new Error('Invalid credentials. Please check your email and password.'));
      }
    }, 500);
  }),
  signup: (email: string, pass: string): Promise<User> => new Promise((resolve, reject) => {
    setTimeout(() => {
      const users = JSON.parse(localStorage.getItem('users') || '{}');
      if (users[email]) {
        reject(new Error('An account with this email already exists.'));
      } else {
        users[email] = pass;
        localStorage.setItem('users', JSON.stringify(users));
        resolve({ email });
      }
    }, 500);
  }),
};

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem('currentUser');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (e) {
      console.error("Failed to parse user from localStorage", e);
      localStorage.removeItem('currentUser');
    } finally {
      setLoading(false);
    }
  }, []);

  const login = async (email: string, pass: string) => {
    const userData = await mockApi.login(email, pass);
    setUser(userData);
    localStorage.setItem('currentUser', JSON.stringify(userData));
  };

  const signup = async (email: string, pass: string) => {
    const userData = await mockApi.signup(email, pass);
    setUser(userData);
    localStorage.setItem('currentUser', JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('currentUser');
  };

  const value = { user, loading, login, signup, logout };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
