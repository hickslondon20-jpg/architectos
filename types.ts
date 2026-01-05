
import React from 'react';

export type SubscriptionTier = 'free' | 'snapshot' | 'diagnostic' | 'pro';

export interface NavItem {
  label: string;
  path: string;
  icon?: React.ReactNode;
  children?: NavItem[];
  requiredTier?: SubscriptionTier;
}

export interface User {
  id: string;
  name: string;
  email: string;
  subscription_tier: SubscriptionTier;
}
