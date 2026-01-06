
import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { SubscriptionTier } from '../types';
import { hasAccess } from '../utils/tierAccess';

interface Props {
  children: React.ReactNode;
  requiredTier: SubscriptionTier;
}

const TierProtectedRoute: React.FC<Props> = ({ children, requiredTier }) => {
  const { user } = useAuth();
  const location = useLocation();

  if (!hasAccess(user.subscription_tier, requiredTier)) {
    // Redirect to upgrade page with the attempted path as context
    return <Navigate to={`/upgrade/${requiredTier}`} state={{ from: location.pathname }} replace />;
  }

  return <>{children}</>;
};

export default TierProtectedRoute;
