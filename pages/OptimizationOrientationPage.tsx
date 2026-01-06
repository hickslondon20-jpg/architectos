
import React from 'react';

const RankDropdown: React.FC = () => (
  <div className="flex flex-col space-y-1">
    <label className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">Rank</label>
    <select className="w-full md:w-48 px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all cursor-pointer">
      <option value="">Select rank</option>
      <option value="1">1st - Most Protected</option>
      <option value="2">2nd</option>
      <option value="3">3rd</option>
      <option value="4">4th - Most Willing</option>
    </select>
  </div>
);

const DimensionCard: React.FC<{ title: string; description: string }> = ({ title, description }) => (
  <div className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm hover:shadow-md transition-shadow">
    <div className="flex-1 space-y-1">
      <h3 className="text-lg font-bold text-slate-900">{title}</h3>
      <p className="text-sm text-slate-500 font-medium leading-relaxed">{description}</p>
    </div>
    <div className="flex-shrink-0">
      <RankDropdown />
    </div>
  </div>
);

const OptimizationOrientationPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto pb-20 animate-in fade-in duration-700">
      {/* Header Section */}
      <div className="mb-8">
        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Optimization Orientation</h1>
        <p className="mt-2 text-lg text-slate-500 font-medium">Declare what matters most when tradeoffs arise</p>
      </div>

      {/* Instruction Panel */}
      <div className="mb-12 bg-blue-50 border border-blue-100 rounded-3xl p-6 md:p-8 flex items-start space-x-4">
        <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <div>
          <p className="text-blue-900 font-bold leading-snug">
            When growth creates tension, not everything can be maximized at once. Rank these outcomes in the order you want the business to protect them right now.
          </p>
          <div className="mt-3 flex items-center space-x-3 text-xs font-bold uppercase tracking-widest text-blue-400">
            <span>1st = Most Protected</span>
            <span className="text-blue-200">|</span>
            <span>4th = Most Willing to Trade Off</span>
          </div>
        </div>
      </div>

      {/* Ranking Interface */}
      <div className="max-w-3xl mx-auto space-y-4 mb-12">
        <DimensionCard 
          title="Time" 
          description="Optimizing for pace, speed to outcome, and near-term progress." 
        />
        <DimensionCard 
          title="Money" 
          description="Optimizing for financial return, revenue scale, and economic upside." 
        />
        <DimensionCard 
          title="Freedom" 
          description="Optimizing for reduced personal involvement, flexibility, and control over time." 
        />
        <DimensionCard 
          title="Optionality" 
          description="Optimizing for future choices, leverage, and strategic flexibility." 
        />

        <div className="pt-8 flex flex-col items-center space-y-4">
          <button className="px-10 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 active:scale-95">
            Save Ranking
          </button>
          <p className="text-xs text-slate-400 font-medium">
            Your optimization orientation will update the synthesis below.
          </p>
        </div>
      </div>

      {/* Synthesis Output Panel */}
      <div className="bg-slate-900 rounded-3xl p-8 md:p-10 text-white shadow-2xl relative overflow-hidden group">
        {/* Subtle background glow */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
        
        <div className="relative">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-8 h-8 bg-blue-500/20 text-blue-400 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0012 18.75c-1.03 0-1.9.4-2.593.91l-.547.547z" />
              </svg>
            </div>
            <div>
              <h2 className="text-xl font-bold tracking-tight">Your Tradeoff Posture</h2>
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">Based on your ranking</p>
            </div>
          </div>

          <div className="bg-slate-800/50 rounded-2xl border border-slate-800 p-8 min-h-[160px] flex items-center justify-center text-center">
            <div className="max-w-md">
              <p className="text-slate-400 text-sm font-medium italic leading-relaxed">
                Complete the ranking above to see how your optimization orientation shapes your strategic direction within ArchitectOS.
              </p>
            </div>
          </div>
          
          <div className="mt-8 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 rounded-full bg-slate-700 animate-pulse"></div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-600">Dynamic Synthesis Generator</span>
            </div>
            <div className="flex items-center space-x-1.5 text-slate-700">
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              <span className="text-[9px] font-black uppercase tracking-tighter">Pro Contextualization</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OptimizationOrientationPage;
