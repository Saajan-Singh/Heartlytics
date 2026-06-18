import { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  // Initialize auth state from localStorage on mount
  useEffect(() => {
    const savedToken = localStorage.getItem('heartlytics_token');
    const savedUser = localStorage.getItem('heartlytics_user');
    if (savedToken && savedUser) {
      setToken(savedToken);
      try {
        setUser(JSON.parse(savedUser));
      } catch {
        // Invalid stored user data
        localStorage.removeItem('heartlytics_user');
      }
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    const response = await api.post('/login', { email, password });
    const { access_token } = response.data;

    localStorage.setItem('heartlytics_token', access_token);
    localStorage.setItem('heartlytics_user', JSON.stringify({ email }));
    setToken(access_token);
    setUser({ email });

    return response.data;
  };

  const register = async (name, email, password) => {
    const response = await api.post('/register', { name, email, password });
    return response.data;
  };

  const logout = () => {
    localStorage.removeItem('heartlytics_token');
    localStorage.removeItem('heartlytics_user');
    setToken(null);
    setUser(null);
  };

  const isAuthenticated = !!token;

  return (
    <AuthContext.Provider value={{
      user,
      token,
      loading,
      isAuthenticated,
      login,
      register,
      logout,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
