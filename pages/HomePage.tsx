
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { hasAccess, TIER_LABELS, getNextTier, TIER_HIERARCHY } from '../utils/tierAccess';
import { SubscriptionTier } from '../types';

interface QuickAccessCard {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  path: string;
  requiredTier?: SubscriptionTier;
  actionText: string;
}

const HomePage: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const nextTier = getNextTier(user.subscription_tier);

  const CARDS: QuickAccessCard[] = [
    {
      id: 'vision',
      title: 'Define Your Direction',
      description: 'Set your North Star and Clarity Compass',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
        </svg>
      ),
      path: '/vision-identity/clarity-compass',
      actionText: 'Get Started',
    },
    {
      id: 'growth',
      title: 'Assess Your Growth',
      description: "Discover your agency's growth stage",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      ),
      path: '/vision-identity/growth-velocity',
      actionText: 'Take Assessment',
    },
    {
      id: 'ae-ladder',
      title: 'Find Your Stage',
      description: '19-question evolution assessment',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      path: '/diagnostics/ae-ladder',
      requiredTier: 'snapshot',
      actionText: 'Take Assessment',
    },
    {
      id: 'maturity',
      title: 'Deep Diagnostic',
      description: '125 capability checkpoints',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      path: '/diagnostics/maturity-audit',
      requiredTier: 'diagnostic',
      actionText: 'Start Audit',
    },
    {
      id: 'dashboards',
      title: 'View Your Insights',
      description: 'Access your assessment results',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
        </svg>
      ),
      path: '/dashboards',
      actionText: 'View Dashboards',
    },
    {
      id: 'architect-os',
      title: 'Strategic Planning',
      description: 'Build your roadmap and track progress',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      ),
      path: '/architect-os',
      requiredTier: 'pro',
      actionText: 'Launch OS',
    },
  ];

  const unlockedCount = CARDS.filter(card => hasAccess(user.subscription_tier, card.requiredTier)).length;
  const totalCount = CARDS.length;

  const handleCardClick = (card: QuickAccessCard) => {
    if (card.requiredTier && !hasAccess(user.subscription_tier, card.requiredTier)) {
      navigate(`/upgrade/${card.requiredTier}`);
    } else {
      navigate(card.path);
    }
  };

  const getTierColorClass = (tier: SubscriptionTier) => {
    switch (tier) {
      case 'pro': return 'text-amber-600 bg-amber-50 border-amber-200';
      case 'diagnostic': return 'text-rose-600 bg-rose-50 border-rose-200';
      case 'snapshot': return 'text-blue-600 bg-blue-50 border-blue-200';
      default: return 'text-slate-600 bg-slate-50 border-slate-200';
    }
  };

  return (
    <div className="space-y-10 pb-12 animate-in fade-in duration-500">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">
          Welcome back, {user.name}
        </h1>
        <div className="mt-2 flex items-center space-x-2 text-slate-500 font-medium">
          <span>{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}</span>
          <span className="text-slate-300">•</span>
          <span>Your strategic operating system for agency growth</span>
        </div>
      </div>

      {/* Tier Status Card */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative">
        <div className="flex items-center space-x-5">
          <div className={`w-14 h-14 rounded-2xl border flex items-center justify-center ${getTierColorClass(user.subscription_tier)}`}>
            {user.subscription_tier === 'pro' ? (
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                <path d="M5 16L3 5L8.5 10L12 4L15.5 10L21 5L19 16H5Z" />
              </svg>
            ) : (
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            )}
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-sm font-bold uppercase tracking-wider text-slate-400">Current Plan</span>
              <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase border ${getTierColorClass(user.subscription_tier)}`}>
                {TIER_LABELS[user.subscription_tier]}
              </span>
            </div>
            <h2 className="text-xl font-bold text-slate-900 mt-1">
              {user.subscription_tier === 'pro' ? 'Full Access Unlocked' : `Strategic ${TIER_LABELS[user.subscription_tier]}`}
            </h2>
            <p className="text-sm text-slate-500 font-medium">
              {unlockedCount} of {totalCount} features currently available in your toolkit.
            </p>
          </div>
        </div>
        
        {nextTier ? (
          <Link
            to={`/upgrade/${nextTier}`}
            className="w-full md:w-auto px-6 py-3 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-all shadow-lg hover:shadow-xl flex items-center justify-center space-x-2"
          >
            <span>Upgrade to {TIER_LABELS[nextTier]}</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        ) : (
          <div className="flex items-center space-x-2 text-emerald-600 font-bold bg-emerald-50 px-4 py-2 rounded-lg border border-emerald-100">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
            </svg>
            <span>Pro Tier Active</span>
          </div>
        )}
      </div>

      {/* Grid Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {CARDS.map((card) => {
          const isLocked = card.requiredTier && !hasAccess(user.subscription_tier, card.requiredTier);
          return (
            <div
              key={card.id}
              onClick={() => handleCardClick(card)}
              className={`
                group relative bg-white p-6 rounded-3xl border border-slate-200 shadow-sm cursor-pointer
                transition-all duration-300 hover:shadow-md hover:-translate-y-1
                ${isLocked ? 'opacity-75 grayscale-[0.5]' : ''}
              `}
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-2xl ${isLocked ? 'bg-slate-100 text-slate-400' : 'bg-blue-50 text-blue-600'} transition-colors group-hover:bg-blue-600 group-hover:text-white`}>
                  {card.icon}
                </div>
                {isLocked && (
                  <div className="flex items-center space-x-1.5 px-2.5 py-1 bg-slate-100 text-slate-500 rounded-full text-[10px] font-bold uppercase border border-slate-200">
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                    <span>Requires {TIER_LABELS[card.requiredTier!]}</span>
                  </div>
                )}
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-1">{card.title}</h3>
              <p className="text-sm text-slate-500 mb-6 font-medium leading-relaxed">{card.description}</p>
              
              <div className={`
                flex items-center text-sm font-bold transition-colors
                ${isLocked ? 'text-slate-400' : 'text-blue-600 group-hover:text-blue-700'}
              `}>
                <span>{isLocked ? 'Upgrade to Unlock' : card.actionText}</span>
                {!isLocked && (
                  <svg className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                  </svg>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer Rows: Activity & Progress */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Activity */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-lg font-bold text-slate-900 px-1">Recent Activity</h3>
          <div className="bg-white rounded-3xl border border-slate-200 p-8 text-center">
            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <p className="text-slate-900 font-bold">No activity yet</p>
            <p className="text-sm text-slate-500 mt-1 mb-6">Start your journey with a quick assessment to see your progress here.</p>
            <Link
              to="/vision-identity/growth-velocity"
              className="inline-flex items-center px-6 py-2.5 bg-blue-600 text-white text-sm font-bold rounded-xl hover:bg-blue-700 transition-colors shadow-sm"
            >
              Start Growth Velocity
            </Link>
          </div>
        </div>

        {/* Progress Overview */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-slate-900 px-1">Progress Overview</h3>
          <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-6">
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-bold text-slate-600">Assessments</span>
                <span className="text-sm font-black text-slate-900">0/3</span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div className="bg-blue-600 h-full w-0 transition-all duration-1000"></div>
              </div>
            </div>
            
            <div className="pt-4 border-t border-slate-50">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Next Milestone</p>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">Growth Velocity</p>
                  <p className="text-[10px] text-slate-500 font-medium">Est. completion: 5 mins</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
