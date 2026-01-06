
import React from 'react';
import { useAuth } from '../context/AuthContext';
import { SubscriptionTier } from '../types';

const TIER_BADGES: Record<SubscriptionTier, { label: string; color: string }> = {
  free: { label: 'Free', color: 'bg-slate-100 text-slate-600 border-slate-200' },
  snapshot: { label: 'Snapshot', color: 'bg-blue-100 text-blue-700 border-blue-200' },
  diagnostic: { label: 'Diagnostic', color: 'bg-rose-100 text-rose-700 border-rose-200' },
  pro: { label: 'Pro', color: 'bg-amber-100 text-amber-700 border-amber-200' },
};

const TopBar: React.FC = () => {
  const { user, setTier } = useAuth();
  const badge = TIER_BADGES[user.subscription_tier];

  return (
    <header className="h-16 shrink-0 bg-white border-b border-slate-200 flex items-center justify-between px-6 md:px-10 z-10">
      <div className="flex-1 max-w-xl">
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <svg className="h-5 w-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-2 border border-slate-200 rounded-lg bg-slate-50/50 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            placeholder="Search platform..."
            disabled
          />
        </div>
      </div>

      <div className="flex items-center space-x-4 md:space-x-6">
        {/* Dev Override - Only visible for testing */}
        <div className="hidden sm:flex items-center space-x-2 bg-slate-100/80 p-1 rounded-lg border border-slate-200">
          {(['free', 'snapshot', 'diagnostic', 'pro'] as SubscriptionTier[]).map(t => (
            <button
              key={t}
              onClick={() => setTier(t)}
              className={`text-[9px] px-1.5 py-0.5 rounded font-bold uppercase transition-all ${
                user.subscription_tier === t 
                ? 'bg-white text-blue-600 shadow-sm ring-1 ring-slate-200' 
                : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              {t[0]}
            </button>
          ))}
        </div>

        <div className="flex items-center space-x-3 md:space-x-4">
          <div className={`px-2 py-0.5 rounded-full text-[9px] font-bold border uppercase tracking-wider ${badge.color}`}>
            {badge.label}
          </div>
          
          <button className="p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition-colors relative">
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
            <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-rose-500 rounded-full border border-white"></span>
          </button>
          
          <div className="flex items-center space-x-3 cursor-pointer group">
            <div className="text-right hidden md:block">
              <p className="text-xs font-semibold text-slate-900 group-hover:text-blue-600 transition-colors leading-none">{user.name}</p>
              <p className="text-[10px] font-medium text-slate-400 uppercase tracking-tight leading-tight mt-0.5">Founder</p>
            </div>
            <div className="w-8 h-8 rounded-full bg-slate-900 flex items-center justify-center ring-2 ring-slate-100 shadow-sm">
              <span className="text-white text-[10px] font-bold">JD</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default TopBar;
