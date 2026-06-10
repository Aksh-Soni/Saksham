import React from 'react';
import { jwtDecode } from 'jwt-decode';
import { Navigate, Outlet } from 'react-router-dom';

const AdminRoute = () => {
  const adminToken = localStorage.getItem('adminToken');

  if (!adminToken) return <Navigate to="/login" />;

  try {
    const decoded = jwtDecode(adminToken);
    // token must have adminEmail and not be expired
    if (!decoded.adminEmail) return <Navigate to="/login" />;
    if (decoded.exp && decoded.exp * 1000 < Date.now()) {
      localStorage.removeItem('adminToken');
      return <Navigate to="/login" />;
    }
    return <Outlet />;
  } catch {
    return <Navigate to="/login" />;
  }
};

export default AdminRoute;
