
import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User, SubscriptionTier } from '../types';

interface AuthContextType {
  user: User;
  setTier: (tier: SubscriptionTier) => void;
}

const defaultUser: User = {
  id: '1',
  name: 'John Doe',
  email: 'john@agency.com',
  subscription_tier: 'free',
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User>(() => {
    const saved = localStorage.getItem('archos_user_tier');
    return { ...defaultUser, subscription_tier: (saved as SubscriptionTier) || 'free' };
  });

  const setTier = (tier: SubscriptionTier) => {
    setUser(prev => ({ ...prev, subscription_tier: tier }));
    localStorage.setItem('archos_user_tier', tier);
  };

  return (
    <AuthContext.Provider value={{ user, setTier }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
