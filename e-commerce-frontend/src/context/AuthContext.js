// AuthContext.js

import React, { createContext, useState, useEffect } from 'react';
import api from '../api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  console.log('AuthContext user:', user);
  useEffect(() => {
    const token = localStorage.getItem('token');

  console.log('Token from localStorage:', token);
    if (token) {
      fetchUserProfile();
    }
  }, []);

  const fetchUserProfile = async () => {
    try {
      const response = await api.get('/user/profile', {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });
      console.log('Fetched user profile:', response.data); // Log response data
      setUser(response.data);
    } catch (error) {
      console.error('Error fetching profile:', error);
      logout();
    }
  };

  const updateUserProfile = (updatedData) => {
    setUser((prevUser) => ({
      ...prevUser,
      ...updatedData,
    }));
  };

  const login = async (credentials) => {
    const response = await api.post('/auth/login', credentials);
    localStorage.setItem('token', response.data.token);
    fetchUserProfile();
  };

  // const login = async (credentials) => {
  //   try {
  //     const response = await api.post('/auth/login', credentials);
  //     localStorage.setItem('token', response.data.token);
  //     fetchUserProfile();
  //   } catch (error) {
  //     console.error('Login error:', error.response ? error.response.data : error.message);
  //   }
  // };
  

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, updateUserProfile }}>
      {children}
    </AuthContext.Provider>
  );
};
