import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import api, { setAuthToken } from '../api/client.js';

const AuthContext = createContext(null);

const storedUser = () => {
  try {
    return JSON.parse(localStorage.getItem('flowsync_user') || 'null');
  } catch {
    return null;
  }
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(storedUser);
  const [token, setToken] = useState(() => localStorage.getItem('flowsync_token') || '');
  const [loading, setLoading] = useState(Boolean(token));

  useEffect(() => {
    setAuthToken(token);
  }, [token]);

  useEffect(() => {
    const hydrate = async () => {
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const { data } = await api.get('/auth/profile');
        setUser(data.user);
        localStorage.setItem('flowsync_user', JSON.stringify(data.user));
      } catch {
        logout();
      } finally {
        setLoading(false);
      }
    };

    hydrate();
  }, [token]);

  const persistSession = (nextUser, nextToken) => {
    setUser(nextUser);
    setToken(nextToken);
    localStorage.setItem('flowsync_user', JSON.stringify(nextUser));
    setAuthToken(nextToken);
  };

  const register = async (payload) => {
    const { data } = await api.post('/auth/register', payload);
    persistSession(data.user, data.token);
    toast.success('Welcome to FlowSync');
    return data;
  };

  const login = async (payload) => {
    const { data } = await api.post('/auth/login', payload);
    persistSession(data.user, data.token);
    toast.success(`Welcome back, ${data.user.name}`);
    return data;
  };

  const logout = () => {
    setUser(null);
    setToken('');
    setAuthToken('');
    localStorage.removeItem('flowsync_user');
    toast.success('Signed out');
  };

  const refreshProfile = async () => {
    const { data } = await api.get('/auth/profile');
    setUser(data.user);
    localStorage.setItem('flowsync_user', JSON.stringify(data.user));
    return data.user;
  };

  const updateProfile = async (payload) => {
    const { data } = await api.put('/auth/profile', payload);
    setUser(data.user);
    localStorage.setItem('flowsync_user', JSON.stringify(data.user));
    toast.success('Profile updated');
    return data.user;
  };

  const value = useMemo(
    () => ({
      user,
      token,
      loading,
      isAuthenticated: Boolean(user && token),
      register,
      login,
      logout,
      refreshProfile,
      updateProfile,
      setUser
    }),
    [user, token, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider');
  }

  return context;
};
