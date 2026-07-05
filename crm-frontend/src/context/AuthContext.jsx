import { createContext, useState, useEffect, useCallback } from 'react';
import { authApi } from '../api/authApi';
import {
  getToken,
  setToken,
  getStoredUser,
  setStoredUser,
  clearSession,
} from '../utils/localStorage';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(getStoredUser());
  const [loading, setLoading] = useState(false);
  const [initializing, setInitializing] = useState(true);

  useEffect(() => {
    const token = getToken();
    const storedUser = getStoredUser();
    if (token && storedUser) {
      setUser(storedUser);
    }
    setInitializing(false);
  }, []);

  const login = useCallback(async (credentials) => {
    setLoading(true);
    try {
      const result = await authApi.login(credentials);
      const loggedInUser = {
        userId: result.userId,
        fullName: result.fullName,
        email: result.email,
        role: result.role,
      };
      setToken(result.token);
      setStoredUser(loggedInUser);
      setUser(loggedInUser);
      return { success: true };
    } catch (err) {
      const message = err.response?.data?.message || 'Invalid email or password.';
      return { success: false, message };
    } finally {
      setLoading(false);
    }
  }, []);

  const register = useCallback(async (payload) => {
    setLoading(true);
    try {
      const result = await authApi.register(payload);
      const registeredUser = {
        userId: result.userId,
        fullName: result.fullName,
        email: result.email,
        role: result.role,
      };
      setToken(result.token);
      setStoredUser(registeredUser);
      setUser(registeredUser);
      return { success: true };
    } catch (err) {
      const message = err.response?.data?.message || 'Could not create your account.';
      return { success: false, message };
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    clearSession();
    setUser(null);
  }, []);

  const value = {
    user,
    isAuthenticated: !!user,
    loading,
    initializing,
    login,
    register,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
