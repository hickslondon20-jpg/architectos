
import React, { useState } from 'react';

// --- Sub-components for Dashboard Tab ---

const ScoreTile: React.FC<{ 
  title: string; 
  score: number; 
  label: string; 
  status: 'green' | 'gray' | 'yellow' 
}> = ({ title, score, label, status }) => {
  const statusColors = {
    green: 'border-emerald-100 bg-emerald-50/50 text-emerald-600',
    gray: 'border-slate-100 bg-slate-50/50 text-slate-400',
    yellow: 'border-amber-100 bg-amber-50/50 text-amber-600'
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-3">
      <div className="flex items-center justify-between">
        <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400">{title}</h4>
        <div className={`w-2 h-2 rounded-full ${status === 'green' ? 'bg-emerald-500' : status === 'gray' ? 'bg-slate-300' : 'bg-amber-500'}`}></div>
      </div>
      <div className="flex items-baseline space-x-2">
        <span className="text-2xl font-black text-slate-900">{score.toFixed(2)}</span>
      </div>
      <div className={`px-2 py-0.5 rounded text-[9px] font-black uppercase border w-fit ${statusColors[status]}`}>
        {label}
      </div>
    </div>
  );
};

const PriorityCard: React.FC<{ num: number; dimension: string; children: React.ReactNode }> = ({ num, dimension, children }) => (
  <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex items-start space-x-6">
    <div className="w-10 h-10 shrink-0 bg-slate-900 text-white rounded-xl flex items-center justify-center font-black text-sm">
      {num}
    </div>
    <div className="space-y-1">
      <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400">Priority {num}</h4>
      <h3 className="text-lg font-bold text-slate-900">{dimension}</h3>
      <p className="text-sm text-slate-600 leading-relaxed font-medium pt-2">
        {children}
      </p>
    </div>
  </div>
);

const SignalTile: React.FC<{ 
  dimension: string; 
  tag: string; 
  label: string; 
  accent: 'green' | 'gray' | 'yellow' 
}> = ({ dimension, tag, label, accent }) => {
  const accentBorders = {
    green: 'border-l-emerald-500',
    gray: 'border-l-slate-300',
    yellow: 'border-l-amber-500'
  };

  return (
    <div className={`bg-white border border-slate-200 border-l-4 rounded-2xl p-6 shadow-sm space-y-4 ${accentBorders[accent]}`}>
      <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400">{dimension}</h4>
      <div className="space-y-1">
        <p className="text-lg font-black text-slate-900 leading-tight">{tag}</p>
        <div className="inline-block px-2 py-0.5 bg-slate-50 border border-slate-100 rounded text-[9px] font-bold uppercase text-slate-500 tracking-tight">
          {label}
        </div>
      </div>
    </div>
  );
};

// --- Main Page Component ---

const AELadderResultsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'deepdive'>('dashboard');

  return (
    <div className="max-w-7xl mx-auto pb-24 animate-in fade-in duration-700">
      {/* Page Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-2 text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">
          <a href="#/diagnostics" className="hover:text-blue-600 transition-colors">Diagnostics</a>
          <span>/</span>
          <span className="text-slate-900">AE Ladder Results</span>
        </div>
        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">AE Ladder Results</h1>
        <p className="mt-1 text-lg text-slate-500 font-medium italic">Your Agency Evolution Assessment</p>
      </div>

      {/* Horizontal Tab Bar - No longer sticky, scrolls with content */}
      <div className="bg-slate-50 border-b border-slate-200 mb-10 -mx-6 md:-mx-10 px-6 md:px-10 flex items-center justify-between">
        <div className="flex space-x-6 md:space-x-8">
          <button 
            onClick={() => setActiveTab('dashboard')}
            className={`py-4 text-xs md:text-sm font-bold uppercase tracking-widest transition-all border-b-2 ${
              activeTab === 'dashboard' 
              ? 'border-blue-600 text-blue-600' 
              : 'border-transparent text-slate-400 hover:text-slate-600'
            }`}
          >
            Dashboard
          </button>
          <button 
            onClick={() => setActiveTab('deepdive')}
            className={`py-4 text-xs md:text-sm font-bold uppercase tracking-widest transition-all border-b-2 ${
              activeTab === 'deepdive' 
              ? 'border-blue-600 text-blue-600' 
              : 'border-transparent text-slate-400 hover:text-slate-600'
            }`}
          >
            Stage Deep Dive
          </button>
        </div>

        <button className="hidden sm:flex items-center space-x-2 px-3 py-1.5 bg-slate-900 text-white text-[10px] font-bold uppercase tracking-widest rounded-lg hover:bg-slate-800 transition-colors shadow-sm">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <span>Report PDF</span>
        </button>
      </div>

      {activeTab === 'dashboard' ? (
        <div className="space-y-16 animate-in fade-in slide-in-from-bottom-4 duration-500">
          
          {/* SECTION 1: Hero Stage Header */}
          <section className="bg-white rounded-[2rem] border border-slate-200 p-8 md:p-12 shadow-xl shadow-slate-200/50 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl -mr-32 -mt-32"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-2xl -ml-16 -mb-16"></div>

            <div className="relative flex flex-col md:flex-row items-center md:items-start justify-between gap-10">
              <div className="flex-1 space-y-6 text-center md:text-left">
                <div>
                  <div className="inline-block px-5 py-2 bg-blue-600 text-white rounded-2xl text-2xl font-black tracking-tight mb-4 shadow-lg shadow-blue-200">
                    STRIVING
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900">Building structure while maintaining momentum</h2>
                </div>
                <p className="text-slate-600 font-medium leading-relaxed max-w-xl mx-auto md:mx-0">
                  At the Striving stage, agencies are navigating the gap between founder-driven momentum and organizational capacity. You're building the foundation for scalable growth while managing day-to-day delivery.
                </p>
                <div className="flex items-center justify-center md:justify-start space-x-6">
                  <div className="flex flex-col">
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Overall Score</span>
                    <span className="text-3xl font-black text-slate-900">2.63</span>
                  </div>
                  <div className="h-10 w-px bg-slate-100"></div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Completed</span>
                    <span className="text-sm font-bold text-slate-900">Dec 15, 2024</span>
                  </div>
                </div>
              </div>
              <div className="shrink-0 w-full md:w-auto flex flex-col items-center p-8 bg-slate-50 rounded-[2rem] border border-slate-100">
                <div className="w-20 h-20 rounded-full border-8 border-blue-600 border-t-slate-200 flex items-center justify-center mb-4">
                  <span className="text-lg font-black text-slate-900">52%</span>
                </div>
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 text-center">Journey Progress</p>
              </div>
            </div>
          </section>

          {/* SECTION 2: Score Snapshot */}
          <section className="space-y-6">
            <h2 className="text-xl font-black text-slate-900 uppercase tracking-widest px-1">Score Snapshot</h2>
            <div className="flex flex-col lg:flex-row gap-6">
              <div className="lg:w-1/3 bg-slate-900 rounded-3xl p-8 text-white flex flex-col justify-center items-center text-center shadow-xl shadow-slate-200">
                <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2">Overall Score</h3>
                <div className="text-7xl font-black mb-2">2.63</div>
                <div className="px-4 py-1.5 bg-blue-600/20 text-blue-400 border border-blue-500/30 rounded-full text-xs font-bold uppercase tracking-widest mb-4">
                  Striving Stage
                </div>
                <p className="text-slate-400 text-sm font-medium leading-relaxed max-w-[200px]">
                  Your AE Ladder score places you in the Striving stage of agency evolution.
                </p>
              </div>
              <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <ScoreTile title="Vision & Strategy" score={3.25} label="Strategic Maturity" status="green" />
                <ScoreTile title="Client & Market" score={2.80} label="Leveraged Design" status="green" />
                <ScoreTile title="Operations & Delivery" score={2.40} label="Functional Foundations" status="gray" />
                <ScoreTile title="Team & Leadership" score={2.00} label="Early Ownership" status="yellow" />
                <ScoreTile title="Stewardship & Growth" score={2.75} label="Operational Leverage" status="green" />
              </div>
            </div>
          </section>

          {/* SECTION 3: Strengths & Gaps */}
          <section className="space-y-6">
            <h2 className="text-xl font-black text-slate-900 uppercase tracking-widest px-1">Strengths & Gaps</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-emerald-50/30 border border-emerald-100 rounded-3xl p-8 space-y-6 shadow-sm">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="w-8 h-8 bg-emerald-100 text-emerald-600 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">Strengths</h3>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-white border border-emerald-100 rounded-2xl shadow-sm">
                    <div>
                      <p className="text-sm font-black text-slate-900 uppercase tracking-tight">Vision & Strategy</p>
                      <p className="text-[10px] text-emerald-600 font-bold uppercase">Strategic Maturity</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-slate-900">3.25</p>
                      <p className="text-[10px] text-emerald-500 font-bold">(+0.62 vs overall)</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-white border border-emerald-100 rounded-2xl shadow-sm">
                    <div>
                      <p className="text-sm font-black text-slate-900 uppercase tracking-tight">Stewardship & Growth</p>
                      <p className="text-[10px] text-emerald-600 font-bold uppercase">Operational Leverage</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-slate-900">2.75</p>
                      <p className="text-[10px] text-emerald-500 font-bold">(+0.12 vs overall)</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-amber-50/30 border border-amber-100 rounded-3xl p-8 space-y-6 shadow-sm">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="w-8 h-8 bg-amber-100 text-amber-600 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">Development Areas</h3>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-white border border-amber-100 rounded-2xl shadow-sm">
                    <div>
                      <p className="text-sm font-black text-slate-900 uppercase tracking-tight">Team & Leadership</p>
                      <p className="text-[10px] text-amber-600 font-bold uppercase">Early Ownership</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-slate-900">2.00</p>
                      <p className="text-[10px] text-amber-500 font-bold">(-0.63 vs overall)</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-white border border-amber-100 rounded-2xl shadow-sm">
                    <div>
                      <p className="text-sm font-black text-slate-900 uppercase tracking-tight">Operations & Delivery</p>
                      <p className="text-[10px] text-amber-600 font-bold uppercase">Functional Foundations</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-slate-900">2.40</p>
                      <p className="text-[10px] text-amber-500 font-bold">(-0.23 vs overall)</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 4: Signals & Identity Snapshot */}
          <section className="space-y-6">
            <h2 className="text-xl font-black text-slate-900 uppercase tracking-widest px-1">Your Agency Identity</h2>
            <p className="text-sm text-slate-500 font-medium italic px-1">How your agency shows up across the five dimensions</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <SignalTile dimension="Vision & Strategy" tag="Strategic Maturity" label="Confident Momentum" accent="green" />
              <SignalTile dimension="Client & Market" tag="Leveraged Client Design" label="Efficient Structure" accent="green" />
              <SignalTile dimension="Operations & Delivery" tag="Functional Foundations" label="Established Systems" accent="gray" />
              <SignalTile dimension="Team & Leadership" tag="Early Functional Ownership" label="Emerging Delegation" accent="yellow" />
              <SignalTile dimension="Stewardship & Growth" tag="External-Facing Growth Operator" label="Active Leadership" accent="green" />
            </div>
          </section>

          {/* SECTION 5: Focus Priorities */}
          <section className="space-y-6">
            <h2 className="text-xl font-black text-slate-900 uppercase tracking-widest px-1">Focus Priorities</h2>
            <p className="text-sm text-slate-500 font-medium italic px-1">The top areas to pay attention to based on your results</p>
            <div className="space-y-4 max-w-4xl">
              <PriorityCard num={1} dimension="Vision & Strategy">
                This dimension already leads your performance and creates leverage. Use this as your foundation for scaling other areas of the business. Clear communication of where you're headed will empower your team to take more ownership.
              </PriorityCard>
              <PriorityCard num={2} dimension="Team & Leadership">
                Addressing this area will relieve the most friction at your current stage. Moving from "Manager" toward "Director" requires trust in your emerging leads to own outcomes, not just tasks. Focus here will create cascading improvements across operations.
              </PriorityCard>
              <PriorityCard num={3} dimension="Operations & Delivery">
                This dimension is neutral now but will become increasingly important as you scale. Consider this a secondary focus area for the next 6-12 months. Documenting core workflows now will prevent bottlenecks as team size increases.
              </PriorityCard>
            </div>
          </section>

          {/* SECTION 6: Download Report + Next Steps */}
          <section className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-[2.5rem] p-10 md:p-12 text-center max-w-4xl mx-auto space-y-8">
            <div className="space-y-3">
              <h3 className="text-2xl font-extrabold text-slate-900">Your Strategic Roadmap is Ready</h3>
              <p className="text-slate-500 font-medium max-w-md mx-auto">
                Your full report includes your stage narrative, dimension-by-dimension insights, and recommended focus areas for your current evolution.
              </p>
            </div>
            
            <div className="flex flex-col md:flex-row items-center justify-center gap-4">
              <button className="px-8 py-3 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-all shadow-lg flex items-center space-x-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <span>Download Report PDF</span>
              </button>
              <button className="px-8 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-all shadow-lg">
                Continue to Maturity Audit →
              </button>
            </div>
          </section>

        </div>
      ) : (
        <div className="max-w-[900px] mx-auto space-y-20 animate-in fade-in slide-in-from-bottom-4 duration-500">
          
          {/* BLOCK 1: AE Ladder Overview */}
          <section className="space-y-6">
            <h2 className="text-2xl font-black text-slate-900 uppercase tracking-[0.1em]">Understanding the AE Ladder</h2>
            <div className="aspect-video bg-slate-900 rounded-[2rem] flex flex-col items-center justify-center text-white border border-slate-800 shadow-2xl group cursor-pointer overflow-hidden relative">
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1454165833767-027ffddc041c?auto=format&fit=crop&q=80&w=1000')] bg-cover bg-center opacity-20 group-hover:scale-105 transition-transform duration-700"></div>
              <div className="relative flex flex-col items-center space-y-4">
                <div className="w-20 h-20 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:scale-110 group-hover:bg-blue-600 transition-all duration-300">
                  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
                <p className="text-sm font-bold uppercase tracking-widest text-blue-400">Video: Framework Overview</p>
              </div>
            </div>
            <p className="text-lg text-slate-600 leading-relaxed font-medium">
              The Agency Evolution Ladder is a framework that maps the natural progression agencies go through as they mature. It identifies five distinct stages—Rising, Striving, Thriving, Driving, and Arriving—each characterized by specific challenges, capabilities, and opportunities. Understanding where you are in this journey helps contextualize your growth decisions and strategic priorities.
            </p>
          </section>

          {/* BLOCK 2: Stage Summary */}
          <section className="bg-white rounded-[2rem] border border-slate-200 p-8 md:p-12 space-y-12 shadow-sm">
            <div className="space-y-4">
              <div className="flex items-center space-x-3 text-blue-600">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h2 className="text-2xl font-black uppercase tracking-tight">Your Stage: Striving</h2>
              </div>
              
              <div className="space-y-6">
                <div>
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">What This Stage Means</h4>
                  <p className="text-lg text-slate-700 font-medium leading-relaxed">
                    The Striving stage is where agencies are building the bridge between founder-driven execution and organizational capability. You're creating systems, establishing processes, and beginning to distribute responsibility beyond the founder. Growth is happening, but it still requires significant founder involvement to maintain momentum and quality.
                  </p>
                </div>

                <div>
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4">Key Themes at This Stage</h4>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      'Building operational consistency while managing delivery complexity',
                      'Developing early leadership and beginning to delegate responsibility',
                      'Establishing systems that reduce founder dependency',
                      'Balancing growth ambition with organizational readiness'
                    ].map((item, idx) => (
                      <li key={idx} className="flex items-start space-x-3 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                        <div className="w-5 h-5 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <span className="text-sm font-bold text-slate-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Where This Fits in the Ladder</h4>
                  <p className="text-slate-600 font-medium leading-relaxed italic">
                    Striving sits between Rising (founder-centric momentum) and Thriving (organizational capability). Agencies at this stage are actively working to transform personal execution into scalable systems and distributed ownership.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* BLOCK 3: Where You Are Within This Stage */}
          <section className="space-y-8">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tight">Where You Sit in This Stage</h2>
              <div className="px-4 py-1.5 bg-blue-600 text-white rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg shadow-blue-100">
                Early Striving
              </div>
            </div>
            
            <div className="bg-white border border-slate-200 rounded-[2rem] p-8 md:p-10 space-y-8">
              <div className="space-y-6 text-lg text-slate-700 font-medium leading-relaxed">
                <p>
                  You're in the early part of the Striving stage, which means you're beginning the transition from hands-on execution toward structured operations.
                </p>
                <p>
                  At this point, you've likely already established basic delivery processes and some client predictability, but meaningful founder involvement is still required to maintain quality and momentum. Systems are being documented, but they're not yet fully reliable without oversight. The business is starting to extend beyond you, but it still depends significantly on your direct participation.
                </p>
              </div>

              <div className="pt-8 border-t border-slate-100">
                <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-6">What Good Looks Like From Here</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {[
                    { title: 'Repeatable Core Workflows', desc: 'Workflows become more repeatable without constant founder intervention' },
                    { title: 'Emerging Leadership', desc: 'Early leadership begins to own outcomes in specific areas' },
                    { title: 'Distributed Decisions', desc: 'Decision-making starts to distribute across capable team members' }
                  ].map((item, idx) => (
                    <div key={idx} className="space-y-2">
                      <h5 className="text-sm font-black text-slate-900 uppercase tracking-tight">{item.title}</h5>
                      <p className="text-xs text-slate-500 font-medium leading-relaxed">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* BLOCK 4: Stage Training Teaser */}
          <section>
            <div className="bg-slate-900 rounded-[3rem] p-10 md:p-16 text-white shadow-2xl relative overflow-hidden group text-center md:text-left">
              <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px] -mr-48 -mt-48"></div>
              
              <div className="relative flex flex-col md:flex-row items-center justify-between gap-12">
                <div className="flex-1 space-y-6">
                  <div className="inline-block px-3 py-1 bg-blue-500/20 text-blue-400 border border-blue-500/30 rounded text-[10px] font-black uppercase tracking-widest">
                    Training Series
                  </div>
                  <h2 className="text-4xl font-extrabold tracking-tight">AE Ladder Masterclass</h2>
                  <p className="text-slate-400 text-lg font-medium leading-relaxed">
                    Explore the full AE Ladder training series to understand each stage in depth, learn what successful transitions look like, and access stage-specific strategies for sustainable growth.
                  </p>
                  <div className="pt-4 flex justify-center md:justify-start">
                    <button className="px-10 py-4 bg-white text-slate-900 font-black rounded-2xl hover:bg-slate-100 transition-all shadow-xl group-hover:scale-105 active:scale-95 flex items-center space-x-3">
                      <span>Open Masterclass</span>
                      <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>

        </div>
      )}
    </div>
  );
};

export default AELadderResultsPage;
