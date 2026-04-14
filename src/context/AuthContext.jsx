import { createContext, useContext, useState, useEffect } from 'react';
import { authAPI } from '../services/api';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for existing session on mount
    const storedToken = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');
    
    if (storedToken && storedUser) {
      setToken(storedToken);
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (email) => {
    const response = await authAPI.login(email);
    const userData = {
      id: response.userId,
      name: response.name,
      email: response.email,
    };
    
    localStorage.setItem('token', response.token);
    localStorage.setItem('user', JSON.stringify(userData));
    
    setToken(response.token);
    setUser(userData);
    
    return response;
  };

  const register = async (email) => {
    const response = await authAPI.register(email);
    const userData = {
      id: response.userId,
      name: response.name,
      email: response.email,
    };
    
    localStorage.setItem('token', response.token);
    localStorage.setItem('user', JSON.stringify(userData));
    
    setToken(response.token);
    setUser(userData);
    
    return response;
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
  };

  const value = {
    user,
    token,
    isAuthenticated: !!token,
    isLoading,
    login,
    register,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
