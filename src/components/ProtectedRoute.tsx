import React from 'react';
import { Redirect } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRole?: string;
  requiredPermission?: string;
  fallbackPath?: string;
}

export default function ProtectedRoute({ 
  children, 
  requiredRole, 
  requiredPermission, 
  fallbackPath = '/login' 
}: ProtectedRouteProps) {
  const { user, hasPermission, hasRole } = useAuth();

  // Check if user is authenticated
  if (!user) {
    return <Redirect to={fallbackPath} />;
  }

  // Check role requirement
  if (requiredRole && !hasRole(requiredRole)) {
    return <Redirect to="/dashboard" />;
  }

  // Check permission requirement
  if (requiredPermission && !hasPermission(requiredPermission)) {
    return <Redirect to="/dashboard" />;
  }

  return <>{children}</>;
}
