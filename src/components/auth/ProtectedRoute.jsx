import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';

export const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuthStore();

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '48px' }}>Loading...</div>;
  }

  if (!user) {
    return <Navigate to="/" />;
  }

  return children;
};