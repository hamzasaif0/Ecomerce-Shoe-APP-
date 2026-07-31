import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import AuthContext from '../store/AuthContext';

// Wrap any admin page with this. Redirects guests to /login and
// non-admin logged-in users back to the storefront home page.
export const RequireAdmin = ({ children }) => {
  const { user, loading } = useContext(AuthContext);

  if (loading) {
    return (
      <div style={{ padding: '60px', textAlign: 'center' }}>
        <h3>Loading...</h3>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (user.role !== 'admin') {
    return <Navigate to="/" replace />;
  }

  return children;
};
