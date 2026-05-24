import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../config/axios';

interface User { _id: string; name: string; email: string; role: string; }
interface AuthContextType { user: User | null; token: string | null; login: (data: any) => void; logout: () => void; loading: boolean; }

const AuthContext = createContext<AuthContextType | null>(null);
export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(localStorage.getItem('token'));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (token) {
      api.get('/auth/me').then(res => setUser(res.data)).catch(() => { localStorage.removeItem('token'); setToken(null); }).finally(() => setLoading(false));
    } else setLoading(false);
  }, [token]);

  const login = (data: any) => { localStorage.setItem('token', data.token); setToken(data.token); setUser(data); };
  const logout = () => { localStorage.removeItem('token'); setToken(null); setUser(null); };
  return <AuthContext.Provider value={{ user, token, login, logout, loading }}>{children}</AuthContext.Provider>;
};
export const useAuth = () => { const ctx = useContext(AuthContext); if (!ctx) throw new Error('useAuth must be used within AuthProvider'); return ctx; };
