import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('eduquest_auth');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed?.token && parsed?.profile) {
          setUser(parsed.profile);
        }
      }
    } catch (_) {
      // ignore parse errors
    } finally {
      setIsLoading(false);
    }
  }, []);

  const login = async ({ email, password }) => {
    // Mock auth: accept any non-empty email/password
    if (!email || !password) throw new Error('Email and password are required');
    const profile = {
      id: 'mock-user',
      name: email.split('@')[0] || 'Explorer',
      email
    };
    const token = 'mock-token-' + Date.now();
    setUser(profile);
    localStorage.setItem('eduquest_auth', JSON.stringify({ token, profile }));
    return profile;
  };

  const signup = async ({ name, email, password }) => {
    if (!name || !email || !password) throw new Error('All fields are required');
    // Mock: immediately log in after signup
    return login({ email, password });
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('eduquest_auth');
  };

  const value = useMemo(() => ({
    user,
    isAuthenticated: Boolean(user),
    isLoading,
    login,
    signup,
    logout
  }), [user, isLoading]);

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};


