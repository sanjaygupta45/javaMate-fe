import { createContext, useContext, useState } from 'react';
import { authAPI } from '../services/api';

const AuthContext = createContext(null);

// Get initial auth state from localStorage
const getInitialAuthState = () => {
  const storedToken = localStorage.getItem('token');
  const storedUser = localStorage.getItem('user');
  
  if (storedToken && storedUser) {
    try {
      return {
        token: storedToken,
        user: JSON.parse(storedUser),
      };
    } catch {
      return { token: null, user: null };
    }
  }
  return { token: null, user: null };
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const initialState = getInitialAuthState();
  const [user, setUser] = useState(initialState.user);
  const [token, setToken] = useState(initialState.token);
  const [isLoading] = useState(false);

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
