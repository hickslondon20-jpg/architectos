
import React from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { SubscriptionTier } from '../types';
import { TIER_LABELS } from '../utils/tierAccess';

const TIER_DETAILS: Record<string, any> = {
  snapshot: {
    color: 'blue',
    features: ['AE Ladder Assessment', 'Performance Dashboard', 'Basic Benchmarking'],
    price: '$99/mo',
  },
  diagnostic: {
    color: 'rose',
    features: ['Maturity Audit', 'Agency Snapshot Dashboard', 'Detailed Growth Reports'],
    price: '$249/mo',
  },
  pro: {
    color: 'amber',
    features: ['Full Architect OS Suite', 'Priority Support', 'Custom Strategy Maps', 'Unlimited Diagnostics'],
    price: '$499/mo',
  },
};

const UpgradePage: React.FC = () => {
  const { tier } = useParams<{ tier: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const details = TIER_DETAILS[tier || 'snapshot'] || TIER_DETAILS.snapshot;

  const handleGoBack = () => {
    const from = (location.state as any)?.from || '/home';
    navigate(from);
  };

  return (
    <div className="min-h-full flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="max-w-2xl w-full space-y-8 bg-white p-10 rounded-3xl border border-slate-200 shadow-2xl relative overflow-hidden">
        {/* Background glow */}
        <div className={`absolute -top-24 -right-24 w-64 h-64 bg-${details.color}-50 rounded-full blur-3xl opacity-50`}></div>
        
        <div className="relative">
          <div className="text-center">
            <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-${details.color}-100 text-${details.color}-700 mb-4`}>
              Premium Feature
            </span>
            <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">
              Unlock the <span className={`text-${details.color}-600`}>{TIER_LABELS[tier as SubscriptionTier]}</span> Experience
            </h1>
            <p className="mt-4 text-lg text-slate-500 max-w-md mx-auto">
              You've reached a feature that requires a higher strategic tier. Upgrade to gain full access to your agency's architecture.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Included in {TIER_LABELS[tier as SubscriptionTier]}</h3>
              <ul className="space-y-3">
                {details.features.map((f: string) => (
                  <li key={f} className="flex items-start space-x-3 text-slate-700">
                    <svg className={`h-5 w-5 text-${details.color}-500 mt-0.5`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-sm font-medium">{f}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="flex flex-col justify-center text-center p-6">
              <div className="mb-6">
                <p className="text-slate-500 text-sm">Starting at</p>
                <p className="text-4xl font-black text-slate-900">{details.price}</p>
              </div>
              <button className={`w-full bg-${details.color}-600 hover:bg-${details.color}-700 text-white font-bold py-4 px-6 rounded-xl shadow-lg transition-all transform hover:scale-[1.02] active:scale-[0.98]`}>
                Upgrade to {TIER_LABELS[tier as SubscriptionTier]}
              </button>
              <button 
                onClick={handleGoBack}
                className="mt-4 text-sm font-semibold text-slate-400 hover:text-slate-600 transition-colors"
              >
                Maybe later, go back
              </button>
            </div>
          </div>

          <p className="mt-8 text-center text-xs text-slate-400 italic">
            Secure checkout powered by ArchitectOS Billing. Cancel anytime.
          </p>
        </div>
      </div>
    </div>
  );
};

export default UpgradePage;
