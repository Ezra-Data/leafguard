/**
 * LeafGuard - Auth Context
 * Built by Ezra
 */

import { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user,    setUser]    = useState(null);
  const [loading, setLoading] = useState(true);

  // On app load, restore session from localStorage
  useEffect(() => {
    const token    = localStorage.getItem('leafguard_token');
    const savedUser = localStorage.getItem('leafguard_user');
    if (token && savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    const res = await api.post('/auth/login', { email, password });
    localStorage.setItem('leafguard_token', res.data.token);
    localStorage.setItem('leafguard_user',  JSON.stringify(res.data.user));
    setUser(res.data.user);
    return res.data;
  };

  const register = async (name, email, password, phone, location) => {
    const res = await api.post('/auth/register', { name, email, password, phone, location });
    localStorage.setItem('leafguard_token', res.data.token);
    localStorage.setItem('leafguard_user',  JSON.stringify(res.data.user));
    setUser(res.data.user);
    return res.data;
  };

  const logout = () => {
    localStorage.removeItem('leafguard_token');
    localStorage.removeItem('leafguard_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
