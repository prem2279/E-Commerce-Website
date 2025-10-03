import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';

const ProtectedRoute = ({ children }) => {
  const { user } = useContext(AuthContext);
  console.log('ProtectedRoute user:', user);
  // If user data is still being fetched, return null (or a loading state)
  if (user === null) {
    return null;  // Or return a loading spinner/indicator
  }

  return user ? children : <Navigate to="/login" />;
};

export default ProtectedRoute;
