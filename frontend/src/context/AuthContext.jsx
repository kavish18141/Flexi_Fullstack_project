import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      const storedUser = localStorage.getItem('quiz_user');
      if (storedUser) {
        try {
          setUser(JSON.parse(storedUser));
        } catch (e) {
          localStorage.removeItem('quiz_user');
        }
      }
      setLoading(false);
    }, 500);
  }, []);

  const login = (username, password) => {
    return new Promise((resolve) => {
      setLoading(true);
      setTimeout(() => {
        const mockUser = { id: 1, username: username, role: 'student' };
        localStorage.setItem('quiz_user', JSON.stringify(mockUser));
        setUser(mockUser);
        setLoading(false);
        resolve(mockUser);
      }, 1000);
    });
  };

  const signup = (username, password) => {
    return new Promise((resolve) => {
      setLoading(true);
      setTimeout(() => {
        const mockUser = { id: 2, username: username, role: 'student' };
        localStorage.setItem('quiz_user', JSON.stringify(mockUser));
        setUser(mockUser);
        setLoading(false);
        resolve(mockUser);
      }, 1000);
    });
  };

  const logout = () => {
    localStorage.removeItem('quiz_user');
    setUser(null);
  };

  const value = { user, loading, login, signup, logout, isAuthenticated: !!user };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
