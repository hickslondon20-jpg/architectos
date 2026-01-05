
import { SubscriptionTier } from '../types';

export const TIER_HIERARCHY: Record<SubscriptionTier, number> = {
  free: 0,
  snapshot: 1,
  diagnostic: 2,
  pro: 3,
};

export const TIER_LABELS: Record<SubscriptionTier, string> = {
  free: 'Free',
  snapshot: 'Snapshot',
  diagnostic: 'Diagnostic',
  pro: 'Pro',
};

export const hasAccess = (userTier: SubscriptionTier, requiredTier?: SubscriptionTier): boolean => {
  if (!requiredTier) return true;
  return TIER_HIERARCHY[userTier] >= TIER_HIERARCHY[requiredTier];
};

export const getNextTier = (tier: SubscriptionTier): SubscriptionTier | null => {
  const currentLevel = TIER_HIERARCHY[tier];
  const entries = Object.entries(TIER_HIERARCHY) as [SubscriptionTier, number][];
  const next = entries.find(([_, level]) => level === currentLevel + 1);
  return next ? next[0] : null;
};
