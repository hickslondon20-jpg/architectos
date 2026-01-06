
import React from 'react';
import { Link } from 'react-router-dom';

interface PlaceholderPageProps {
  title: string;
  subtitle?: string;
  showNav?: boolean;
}

const PlaceholderPage: React.FC<PlaceholderPageProps> = ({ title, subtitle, showNav = true }) => {
  return (
    <div className={`flex flex-col ${showNav ? 'h-full' : 'h-screen items-center justify-center'}`}>
      {showNav && (
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">{title}</h1>
          <p className="mt-2 text-slate-600">{subtitle || `This is a placeholder for the ${title.toLowerCase()} feature.`}</p>
        </div>
      )}

      {!showNav && (
        <div className="bg-white p-10 rounded-xl shadow-xl border border-slate-200 max-w-md w-full text-center">
          <div className="w-16 h-16 bg-slate-900 rounded-lg mx-auto mb-6 flex items-center justify-center">
            <span className="text-white font-bold text-2xl">A</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 mb-2">{title}</h1>
          <p className="text-slate-500 mb-8">Foundation for ArchitectOS strategic system.</p>
          <div className="space-y-4">
            <Link 
              to="/home" 
              className="block w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors shadow-sm"
            >
              Back to Dashboard
            </Link>
            <div className="text-sm text-slate-400">
              {title === 'Login' ? (
                <span>Don't have an account? <Link to="/signup" className="text-blue-600 hover:underline">Sign Up</Link></span>
              ) : (
                <span>Already have an account? <Link to="/login" className="text-blue-600 hover:underline">Log In</Link></span>
              )}
            </div>
          </div>
        </div>
      )}

      {showNav && (
        <div className="flex-1 rounded-2xl border-2 border-dashed border-slate-200 bg-white/50 flex flex-col items-center justify-center p-12 text-center">
          <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mb-4 text-slate-400">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-slate-900">Module Under Construction</h3>
          <p className="mt-1 text-slate-500 max-w-sm">
            The {title} interface is currently being architected for the ultimate strategic operating experience. Content coming soon.
          </p>
        </div>
      )}
    </div>
  );
};

export default PlaceholderPage;
