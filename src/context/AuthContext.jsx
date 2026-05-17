import { createContext, useContext, useState } from 'react';
import { authAPI } from '../services/api';

const AuthContext = createContext(null);

const decodeGoogleEmailFromIdToken = (idToken) => {
  if (typeof idToken !== 'string' || !idToken.includes('.')) return '';

  try {
    const payloadPart = idToken.split('.')[1];
    if (!payloadPart) return '';

    const base64 = payloadPart.replace(/-/g, '+').replace(/_/g, '/');
    const padded = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), '=');
    const json = atob(padded);
    const payload = JSON.parse(json);
    return typeof payload?.email === 'string' ? payload.email.trim() : '';
  } catch {
    return '';
  }
};

const isValidToken = (value) => {
  if (typeof value !== 'string') return false;
  const normalized = value.trim().toLowerCase();
  return Boolean(normalized) && normalized !== 'undefined' && normalized !== 'null';
};

// Get initial auth state from localStorage
const getInitialAuthState = () => {
  const storedToken = localStorage.getItem('token');
  const storedUser = localStorage.getItem('user');
  
  if (isValidToken(storedToken) && storedUser) {
    try {
      return {
        token: storedToken.trim(),
        user: JSON.parse(storedUser),
      };
    } catch {
      return { token: null, user: null };
    }
  }

  if (storedToken && !isValidToken(storedToken)) {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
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
    const token = response?.token?.trim?.() || '';

    if (!isValidToken(token)) {
      throw new Error('Login succeeded but token is missing in response.');
    }

    const userData = {
      id: response.userId,
      name: response.name,
      email: response.email,
    };
    
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(userData));
    
    setToken(token);
    setUser(userData);
    
    return { ...response, token };
  };

  const register = async (email) => {
    const response = await authAPI.register(email);
    const token = response?.token?.trim?.() || '';

    if (!isValidToken(token)) {
      throw new Error('Registration succeeded but token is missing in response.');
    }

    const userData = {
      id: response.userId,
      name: response.name,
      email: response.email,
    };
    
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(userData));
    
    setToken(token);
    setUser(userData);
    
    return { ...response, token };
  };

  const loginWithGoogle = async (idToken) => {
    const response = await authAPI.loginWithGoogle(idToken);
    let token = response?.token?.trim?.() || '';

    const fallbackEmail = response?.email || decodeGoogleEmailFromIdToken(idToken);

    if (!isValidToken(token) && fallbackEmail) {
      // Some environments return Google auth success with user payload but without JWT.
      // Fallback to regular email login to fetch a valid backend JWT.
      const fallback = await authAPI.login(fallbackEmail);
      token = fallback?.token?.trim?.() || '';

      if (isValidToken(token)) {
        const userData = {
          id: fallback.userId ?? response.userId,
          name: fallback.name || response.name,
          email: fallback.email || response.email,
        };

        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(userData));

        setToken(token);
        setUser(userData);

        return { ...response, ...fallback, token };
      }
    }

    if (!isValidToken(token)) {
      const responseKeys = response && typeof response === 'object'
        ? Object.keys(response).join(', ')
        : 'non-object-response';
      throw new Error(`Google login succeeded but token is missing in response. Response keys: ${responseKeys}`);
    }

    const userData = {
      id: response.userId,
      name: response.name,
      email: response.email,
    };

    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(userData));

    setToken(token);
    setUser(userData);

    return { ...response, token };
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
    loginWithGoogle,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
