
import React, { useState } from 'react';

// --- Sub-components for Maturity Audit Results ---

const ScoreFlipCard: React.FC<{ 
  title: string; 
  score: number; 
  label: string; 
  color: string;
  definition: string;
  insight: string;
}> = ({ title, score, label, color, definition, insight }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div 
      className="relative h-64 w-full cursor-pointer group perspective-1000"
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <div className={`relative w-full h-full transition-transform duration-700 preserve-3d ${isFlipped ? 'rotate-y-180' : ''}`}>
        {/* Front Side */}
        <div className="absolute inset-0 backface-hidden bg-white border border-slate-200 rounded-3xl p-8 flex flex-col items-center justify-center text-center shadow-sm">
          <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">{title}</span>
          <div className={`text-7xl font-black mb-4 ${color}`}>{score}%</div>
          <div className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${color.replace('text', 'bg').replace('600', '50')} ${color.replace('text', 'border').replace('600', '200')}`}>
            {label}
          </div>
          <div className="mt-6 w-full bg-slate-100 h-2 rounded-full overflow-hidden">
            <div className={`h-full ${color.replace('text', 'bg')} transition-all duration-1000`} style={{ width: `${score}%` }}></div>
          </div>
          <div className="mt-4 text-[10px] font-bold text-slate-300 uppercase flex items-center space-x-1">
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            <span>Hover for details</span>
          </div>
        </div>

        {/* Back Side */}
        <div className="absolute inset-0 backface-hidden rotate-y-180 bg-slate-900 border border-slate-800 rounded-3xl p-8 flex flex-col justify-center text-white shadow-xl">
          <h4 className="text-sm font-bold text-white mb-2">What Is {title}?</h4>
          <p className="text-xs text-slate-400 leading-relaxed mb-4">{definition}</p>
          <div className="pt-4 border-t border-slate-800">
            <p className="text-xs font-medium italic text-blue-400 leading-relaxed">{insight}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const CapabilityExpandable: React.FC<{
  rank: number;
  title: string;
  stageFit: 'BELOW STAGE' | 'AT STAGE' | 'AHEAD OF STAGE';
  gapScore: number;
  maturity: number;
  readiness: number;
  definition: string;
  insight: string;
}> = ({ rank, title, stageFit, gapScore, maturity, readiness, definition, insight }) => {
  const [isOpen, setIsOpen] = useState(false);
  const fitColors = {
    'BELOW STAGE': 'bg-rose-50 text-rose-600 border-rose-100',
    'AT STAGE': 'bg-slate-50 text-slate-500 border-slate-200',
    'AHEAD OF STAGE': 'bg-blue-50 text-blue-600 border-blue-100'
  };

  return (
    <div className={`bg-white border rounded-2xl overflow-hidden transition-all duration-300 ${isOpen ? 'border-blue-200 shadow-md ring-1 ring-blue-50' : 'border-slate-200 shadow-sm hover:border-slate-300'}`}>
      <div 
        className="p-5 flex items-center justify-between cursor-pointer select-none"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex items-center space-x-5">
          <div className="w-8 h-8 rounded-lg bg-slate-900 text-white flex items-center justify-center font-black text-xs">
            #{rank}
          </div>
          <div className="space-y-1">
            <h4 className="text-sm font-bold text-slate-900">{title}</h4>
            <div className="flex items-center space-x-3">
              <span className={`px-2 py-0.5 rounded text-[9px] font-black uppercase border tracking-tighter ${fitColors[stageFit]}`}>
                {stageFit}
              </span>
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Gap: {gapScore}</span>
            </div>
          </div>
        </div>
        <div className={`transform transition-transform duration-300 ${isOpen ? 'rotate-180 text-blue-600' : 'text-slate-300'}`}>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
        </div>
      </div>

      {isOpen && (
        <div className="px-5 pb-6 pt-2 border-t border-slate-50 space-y-6 animate-in slide-in-from-top-2 duration-300">
          <div className="grid grid-cols-2 gap-4">
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
              <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Maturity</span>
              <p className="text-lg font-black text-slate-900">{maturity}%</p>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
              <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Readiness</span>
              <p className="text-lg font-black text-slate-900">{readiness}%</p>
            </div>
          </div>
          <div className="space-y-2">
            <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">What This Means at Your Stage</h5>
            <p className="text-sm text-slate-600 leading-relaxed font-medium">{definition}</p>
          </div>
          <div className="p-4 bg-blue-50/50 rounded-xl border border-blue-100/50 space-y-2">
            <h5 className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Your Insight</h5>
            <p className="text-sm text-slate-700 leading-relaxed font-medium italic">{insight}</p>
          </div>
        </div>
      )}
    </div>
  );
};

const DimensionCard: React.FC<{
  title: string;
  maturity: number;
  mLabel: string;
  readiness: number;
  rLabel: string;
  stageFit: 'BELOW' | 'AT' | 'AHEAD';
  summary: string;
  insight: string;
}> = ({ title, maturity, mLabel, readiness, rLabel, stageFit, summary, insight }) => {
  const badgeColors = {
    BELOW: 'bg-rose-50 text-rose-600 border-rose-100',
    AT: 'bg-slate-100 text-slate-500 border-slate-200',
    AHEAD: 'bg-blue-50 text-blue-600 border-blue-100'
  };

  return (
    <div className="bg-white border border-slate-200 rounded-[2rem] p-8 shadow-sm space-y-6">
      <div className="flex items-start justify-between">
        <h4 className="text-xl font-black text-slate-900 tracking-tight">{title}</h4>
        <span className={`px-2 py-0.5 rounded text-[9px] font-black uppercase border tracking-tighter ${badgeColors[stageFit]}`}>
          {stageFit} STAGE
        </span>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="space-y-1">
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Maturity</span>
          <div className="flex items-baseline space-x-1">
            <span className="text-2xl font-black text-slate-900">{maturity}%</span>
            <span className="text-[9px] font-bold text-slate-500 uppercase">{mLabel}</span>
          </div>
        </div>
        <div className="space-y-1">
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Readiness</span>
          <div className="flex items-baseline space-x-1">
            <span className="text-2xl font-black text-slate-900">{readiness}%</span>
            <span className="text-[9px] font-bold text-slate-500 uppercase">{rLabel}</span>
          </div>
        </div>
      </div>

      <div className="space-y-4 pt-4 border-t border-slate-50">
        <p className="text-sm text-slate-600 leading-relaxed font-medium">{summary}</p>
        <p className="text-sm text-blue-600 leading-relaxed font-bold italic">“{insight}”</p>
      </div>
    </div>
  );
};

// --- Main Page Component ---

const MaturityAuditResultsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'global' | 'dimensions' | 'capabilities' | 'direction'>('global');
  const [activeMiniTab, setActiveMiniTab] = useState<string>('Top Priorities');

  const miniTabs = [
    "Top Priorities",
    "Vision & Strategy",
    "Client & Market",
    "Operations & Delivery",
    "Team & Leadership",
    "Stewardship & Growth"
  ];

  return (
    <div className="max-w-7xl mx-auto pb-24 animate-in fade-in duration-700">
      {/* Page Header */}
      <div className="mb-8 px-1">
        <div className="flex items-center space-x-2 text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">
          <a href="#/diagnostics" className="hover:text-blue-600 transition-colors">Diagnostics</a>
          <span>/</span>
          <span className="text-slate-900">Maturity & Readiness Results</span>
        </div>
        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Maturity & Readiness Audit</h1>
        <p className="mt-1 text-lg text-slate-500 font-medium italic">Your Complete Structural Diagnostic</p>
      </div>

      {/* Main Horizontal Tab Bar */}
      <div className="bg-slate-50 border-b border-slate-200 mb-10 -mx-6 md:-mx-10 px-6 md:px-10 flex items-center justify-between overflow-x-auto scrollbar-hide">
        <div className="flex space-x-6 md:space-x-10">
          {(['global', 'dimensions', 'capabilities', 'direction'] as const).map(tab => (
            <button 
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`py-4 text-[10px] md:text-xs font-black uppercase tracking-widest transition-all border-b-2 whitespace-nowrap ${
                activeTab === tab 
                ? 'border-blue-600 text-blue-600' 
                : 'border-transparent text-slate-400 hover:text-slate-600'
              }`}
            >
              {tab === 'global' ? 'Global Insights' : tab === 'dimensions' ? 'Dimension Insights' : tab === 'capabilities' ? 'Capability Insights' : 'Direction & Next Steps'}
            </button>
          ))}
        </div>

        <button className="shrink-0 flex items-center space-x-2 px-4 py-2 bg-slate-900 text-white text-[10px] font-bold uppercase tracking-widest rounded-xl hover:bg-slate-800 transition-colors shadow-lg shadow-slate-200 ml-4">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
          <span className="hidden sm:inline">Download Full Report</span>
          <span className="sm:hidden">PDF</span>
        </button>
      </div>

      {/* TAB 1: GLOBAL INSIGHTS */}
      {activeTab === 'global' && (
        <div className="space-y-16 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-5xl mx-auto">
          <section className="bg-blue-600 rounded-[2.5rem] p-10 md:p-14 text-white shadow-2xl shadow-blue-200 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -mr-32 -mt-32"></div>
            <div className="relative">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-200 mb-4 block">Executive Summary</span>
              <p className="text-2xl md:text-3xl font-black leading-tight tracking-tight">
                "Your agency has solid structural maturity (74%) and strong readiness momentum (76%), indicating you're well-positioned to advance beyond Striving. The biggest leverage points shaping your growth trajectory right now are Team and Stewardship, while Clients and Operations serve as stabilizers."
              </p>
            </div>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <ScoreFlipCard 
              title="Maturity Score"
              score={74}
              label="Confident Momentum"
              color="text-blue-600"
              definition="Maturity measures how fully your systems, processes, and operating rhythms are developed relative to best practice for your stage."
              insight="Your maturity profile suggests a well-developed operating system with selective friction points."
            />
            <ScoreFlipCard 
              title="Readiness Score"
              score={76}
              label="Stable Readiness"
              color="text-emerald-600"
              definition="Readiness measures how well your current structure can support advancement to your next AE stage."
              insight="Your readiness is aligned with your maturity, indicating no major structural inhibitors."
            />
          </section>

          <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white border border-slate-200 rounded-[2rem] p-10 space-y-4">
              <div className="flex items-center space-x-3 text-slate-400 mb-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>
                <h4 className="text-[10px] font-black uppercase tracking-widest">Benchmark Context</h4>
              </div>
              <h3 className="text-xl font-bold text-slate-900">What Good Looks Like At Striving</h3>
              <p className="text-sm text-slate-600 leading-relaxed font-medium italic">
                "At the Striving stage, healthy agencies begin transitioning from founder-driven execution to systems-supported operations. Predictable delivery, reliable financial visibility, and clearer team roles emerge as core structural markers. Momentum is created by stabilizing client acquisition and strengthening delivery consistency."
              </p>
            </div>
            <div className="bg-slate-900 rounded-[2rem] p-10 space-y-4 text-white">
              <div className="flex items-center space-x-3 text-slate-500 mb-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 5l7 7-7 7M5 5l7 7-7 7" /></svg>
                <h4 className="text-[10px] font-black uppercase tracking-widest">Looking Ahead</h4>
              </div>
              <h3 className="text-xl font-bold text-white">Requirement for Thriving</h3>
              <p className="text-sm text-slate-400 leading-relaxed font-medium">
                "To evolve into Thriving, agencies typically reinforce business independence, increase operational leverage, and strengthen leadership capacity. The shift is from managing projects to managing systems."
              </p>
            </div>
          </section>

          <section className="space-y-6">
            <h2 className="text-xl font-black text-slate-900 uppercase tracking-widest px-1">Your Strategic Position</h2>
            <div className="bg-white border border-slate-200 rounded-[3rem] p-12 shadow-sm flex flex-col md:flex-row gap-12 items-center">
              <div className="w-full md:w-1/2 aspect-square relative border-2 border-slate-100 rounded-2xl overflow-hidden shadow-inner bg-slate-50/30">
                <div className="absolute inset-0 grid grid-cols-2 grid-rows-2">
                  <div className="border-r border-b border-slate-100 bg-blue-50/20 group hover:bg-blue-50/40 transition-colors"></div>
                  <div className="border-b border-slate-100 bg-emerald-50/20 group hover:bg-emerald-50/40 transition-colors"></div>
                  <div className="border-r border-slate-100 bg-amber-50/20 group hover:bg-amber-50/40 transition-colors"></div>
                  <div className="bg-rose-50/20 group hover:bg-rose-50/40 transition-colors"></div>
                </div>
                <div className="absolute top-2 left-1/2 -translate-x-1/2 text-[10px] font-black text-slate-300 uppercase tracking-widest">High Readiness</div>
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-[10px] font-black text-slate-300 uppercase tracking-widest">Low Readiness</div>
                <div className="absolute left-2 top-1/2 -translate-y-1/2 -rotate-90 text-[10px] font-black text-slate-300 uppercase tracking-widest">Low Maturity</div>
                <div className="absolute right-2 top-1/2 -translate-y-1/2 rotate-90 text-[10px] font-black text-slate-300 uppercase tracking-widest">High Maturity</div>
                <div className="absolute" style={{ left: '74%', bottom: '76%' }}>
                  <div className="w-5 h-5 bg-blue-600 rounded-full border-4 border-white shadow-xl -translate-x-1/2 translate-y-1/2 animate-pulse"></div>
                  <div className="bg-slate-900 text-white text-[9px] font-black px-2 py-0.5 rounded absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap shadow-lg">YOU ARE HERE</div>
                </div>
              </div>

              <div className="w-full md:w-1/2 space-y-6">
                <div>
                  <div className="inline-block px-3 py-1 bg-emerald-50 text-emerald-600 border border-emerald-100 rounded-full text-[10px] font-black uppercase tracking-widest mb-3">
                    Scale-Ready Zone
                  </div>
                  <h3 className="text-2xl font-black text-slate-900 mb-4">High Maturity × High Readiness</h3>
                  <p className="text-slate-600 font-medium leading-relaxed">
                    "Your position in the Scale-Ready Zone reflects strong system maturity and aligned readiness. This creates immediate opportunities to leverage your strengths in Financial and Operations while addressing selective friction in Team Systems."
                  </p>
                </div>
                <div className="space-y-2 pt-6 border-t border-slate-50">
                  <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Your Opportunity</h5>
                  <p className="text-sm text-slate-700 font-bold leading-relaxed italic">
                    "You can confidently accelerate, provided you focus on your highest-leverage capabilities in the Team & Leadership dimension."
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* TAB 2: DIMENSION INSIGHTS */}
      {activeTab === 'dimensions' && (
        <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-[1400px] mx-auto">
          <div className="bg-white border border-slate-200 rounded-[2.5rem] p-10 shadow-sm">
            <p className="text-2xl font-black text-slate-900 text-center leading-tight">
              "Your business shows strong maturity in Operations and Clients, with meaningful development opportunities in Team and Stewardship that currently shape your readiness."
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-10 items-start">
            <div className="w-full lg:w-[450px] lg:sticky lg:top-10 space-y-6">
              <div className="bg-white border border-slate-200 rounded-[2.5rem] p-10 flex flex-col items-center">
                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-8">Business Shape Profile</h4>
                <div className="w-full aspect-square relative flex items-center justify-center">
                  <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-18">
                    {[20, 40, 60, 80, 100].map(r => (
                      <circle key={r} cx="50" cy="50" r={r/2} fill="none" stroke="#f1f5f9" strokeWidth="0.5" />
                    ))}
                    {[0, 72, 144, 216, 288].map(a => (
                      <line key={a} x1="50" y1="50" x2={50 + 50 * Math.cos(a * Math.PI / 180)} y2={50 + 50 * Math.sin(a * Math.PI / 180)} stroke="#f1f5f9" strokeWidth="0.5" />
                    ))}
                    <polygon 
                      points="50,11 86,37 72,83 18,79 16,34" 
                      fill="rgba(37, 99, 235, 0.1)" 
                      stroke="#2563eb" 
                      strokeWidth="2" 
                      strokeLinejoin="round" 
                    />
                    <circle cx="50" cy="11" r="2" fill="#2563eb" />
                    <circle cx="86" cy="37" r="2" fill="#2563eb" />
                    <circle cx="72" cy="83" r="2" fill="#2563eb" />
                    <circle cx="18" cy="79" r="2" fill="#2563eb" />
                    <circle cx="16" cy="34" r="2" fill="#2563eb" />
                  </svg>
                  <div className="absolute top-[-10px] text-[9px] font-bold uppercase text-slate-400">Vision</div>
                  <div className="absolute right-[-20px] top-[40%] text-[9px] font-bold uppercase text-slate-400">Clients</div>
                  <div className="absolute right-[20px] bottom-[-10px] text-[9px] font-bold uppercase text-slate-400">Operations</div>
                  <div className="absolute left-[20px] bottom-[-10px] text-[9px] font-bold uppercase text-slate-400">Team</div>
                  <div className="absolute left-[-20px] top-[40%] text-[9px] font-bold uppercase text-slate-400">Growth</div>
                </div>
                <p className="mt-8 text-[10px] text-center text-slate-400 font-medium italic">Filled area represents the current 'shape' of your agency's maturity distribution.</p>
              </div>

              <div className="bg-slate-900 rounded-[2rem] p-8 text-white">
                <h5 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4">Cross-Dimensional Pattern</h5>
                <p className="text-sm text-slate-300 leading-relaxed font-medium">
                  "Your business shows a lead in operational maturity that provides significant stability. The pull toward the center in Team and Stewardship suggests where current growth is being 'taxed' most heavily."
                </p>
              </div>
            </div>

            <div className="flex-1 space-y-8">
              <DimensionCard 
                title="Vision & Strategy"
                maturity={78} mLabel="Strategic Clarity"
                readiness={76} rLabel="Aligned"
                stageFit="AT"
                summary="At this maturity level within the Striving stage, agencies demonstrate clear direction and structured planning rhythms with defined accountability for strategic outcomes."
                insight="This dimension shows solid development and provides strategic leverage for your growth."
              />
              <DimensionCard 
                title="Client & Market"
                maturity={72} mLabel="Leveraged Design"
                readiness={74} rLabel="Stable"
                stageFit="AT"
                summary="At this maturity level, client systems demonstrate consistent qualification and predictable acquisition patterns that support sustainable growth without overloading delivery."
                insight="Your client systems provide stability while showing opportunity for expanded positioning."
              />
              <DimensionCard 
                title="Operations & Delivery"
                maturity={76} mLabel="Reliable Systems"
                readiness={75} rLabel="Stable"
                stageFit="AHEAD"
                summary="At this maturity level, operational systems demonstrate consistency and predictability with documented workflows and reliable delivery milestones."
                insight="This dimension leads your structural profile and creates operational leverage across the business."
              />
              <DimensionCard 
                title="Team & Leadership"
                maturity={65} mLabel="Emerging Structure"
                readiness={68} rLabel="Developing"
                stageFit="BELOW"
                summary="At this maturity level, team structures are forming but delegation and role clarity remain inconsistent, leading to sustained founder oversight in functional areas."
                insight="This dimension shows meaningful development opportunity and currently influences overall readiness most significantly."
              />
              <DimensionCard 
                title="Stewardship & Growth"
                maturity={69} mLabel="Active Leadership"
                readiness={71} rLabel="Developing"
                stageFit="AT"
                summary="At this maturity level, financial visibility and growth planning show structured patterns with selective gaps in weekly review cadence and forecasting predictability."
                insight="This dimension demonstrates emerging capability with specific opportunities in financial cadence."
              />
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: CAPABILITY INSIGHTS */}
      {activeTab === 'capabilities' && (
        <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-4xl mx-auto">
          {/* Headline */}
          <div className="text-center space-y-4">
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Your Priority Blueprint</h2>
            <p className="text-slate-500 font-medium max-w-2xl mx-auto">
              "Of the 25 core capabilities, these five have the largest impact on your readiness due to urgency, stage fit, and weighted structural gaps."
            </p>
          </div>

          {/* SECTION B: REVISED PRIORITY BLUEPRINT WITH MINI-TABS */}
          <section className="space-y-8">
            {/* MINI-TAB BAR */}
            <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-hide border-b border-slate-100">
              {miniTabs.map(mTab => (
                <button
                  key={mTab}
                  onClick={() => setActiveMiniTab(mTab)}
                  className={`px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${
                    activeMiniTab === mTab 
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-100' 
                    : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {mTab}
                </button>
              ))}
            </div>

            {/* MINI-TAB CONTENT */}
            <div className="space-y-4 animate-in fade-in duration-300">
              {activeMiniTab === 'Top Priorities' && (
                <>
                  <CapabilityExpandable rank={1} title="Team Decision Delegation" stageFit="BELOW STAGE" gapScore={8.4} maturity={48} readiness={52} definition="Establishing clear ownership zones where leads own outcomes, not just tasks." insight="Your 48% maturity here reflects emerging systems but inconsistency in execution, creating leadership bandwidth constraints." />
                  <CapabilityExpandable rank={2} title="Financial Forecasting Cadence" stageFit="BELOW STAGE" gapScore={7.8} maturity={52} readiness={56} definition="Shifting from reactive bookkeeping to proactive 90-day cash and revenue forecasting." insight="The gap here contributes to broader friction in Stewardship. Moving to weekly visibility will significantly reduce planning anxiety." />
                  <CapabilityExpandable rank={3} title="Client Qualification Process" stageFit="AT STAGE" gapScore={6.2} maturity={68} readiness={70} definition="Ensuring new business aligns with agency capacity and ideal client profile filters." insight="While stable, tightening these filters will prevent operational bloat as you move toward Thriving." />
                  <CapabilityExpandable rank={4} title="Weekly Leadership Cadence" stageFit="BELOW STAGE" gapScore={5.9} maturity={55} readiness={60} definition="Structured weekly rhythms for leadership alignment and accountability." insight="This is the operational key to unlocking your time and establishing a rhythm for the next quarter." />
                  <CapabilityExpandable rank={5} title="Delivery Process Documentation" stageFit="AT STAGE" gapScore={5.4} maturity={72} readiness={74} definition="Standardized documentation for core service delivery ensuring quality control." insight="You've built a solid foundation. Refinement should focus on accessibility for newer team members." />
                </>
              )}

              {activeMiniTab === 'Vision & Strategy' && (
                <>
                  <CapabilityExpandable rank={1} title="Vision Documentation" stageFit="AT STAGE" gapScore={3.2} maturity={80} readiness={82} definition="Capturing the long-term direction of the business in a shareable format." insight="Your vision is well-documented but requires more frequent communication to the broader team." />
                  <CapabilityExpandable rank={2} title="Strategic Goal Setting" stageFit="AT STAGE" gapScore={4.1} maturity={75} readiness={78} definition="Setting quarterly and annual objectives aligned with the long-term vision." insight="Your goal-setting process is functional but could benefit from tighter integration with daily tasks." />
                  <CapabilityExpandable rank={3} title="Market Positioning Clarity" stageFit="AHEAD OF STAGE" gapScore={2.1} maturity={88} readiness={90} definition="Clearly defining what makes your agency distinct in the marketplace." insight="This is a significant strength. Your positioning provides clear leverage for sales and marketing." />
                  <CapabilityExpandable rank={4} title="Value Proposition Definition" stageFit="AT STAGE" gapScore={4.5} maturity={70} readiness={75} definition="Articulating the specific outcomes and value provided to clients." insight="Stable, with room for more specific outcome-based language in your outreach." />
                  <CapabilityExpandable rank={5} title="Core Values Integration" stageFit="AT STAGE" gapScore={5.0} maturity={65} readiness={68} definition="Weaving agency values into hiring, reviews, and daily operations." insight="Values exist but aren't yet fully used as operational decision filters." />
                </>
              )}

              {activeMiniTab === 'Client & Market' && (
                <>
                  <CapabilityExpandable rank={1} title="Client Qualification Process" stageFit="AT STAGE" gapScore={6.2} maturity={68} readiness={70} definition="Filtering prospects to ensure alignment with agency capacity and profit targets." insight="This is your primary growth lever. Tightening the qualification bar will protect delivery margins." />
                  <CapabilityExpandable rank={2} title="Sales Pipeline Management" stageFit="AT STAGE" gapScore={5.8} maturity={70} readiness={72} definition="Tracking prospects through defined stages to ensure predictable revenue." insight="Functional and stable. Focus on improving conversion velocity at the proposal stage." />
                  <CapabilityExpandable rank={3} title="Client Onboarding Workflow" stageFit="AHEAD OF STAGE" gapScore={2.4} maturity={85} readiness={87} definition="Standardized experience for welcoming new clients into the agency." insight="A clear strength that provides a foundation for predictable delivery starts." />
                  <CapabilityExpandable rank={4} title="Account Management Cadence" stageFit="AT STAGE" gapScore={4.8} maturity={72} readiness={75} definition="Regular communication and reporting rhythms to ensure client satisfaction." insight="Good consistency. Increasing the focus on strategic upsell opportunities is the next step." />
                  <CapabilityExpandable rank={5} title="Referrer Network Development" stageFit="BELOW STAGE" gapScore={7.1} maturity={50} readiness={55} definition="Intentional outreach to partners who can provide steady lead flow." insight="An underdeveloped lever for your stage. Formalizing this could reduce inbound volatility." />
                </>
              )}

              {activeMiniTab === 'Operations & Delivery' && (
                <>
                  <CapabilityExpandable rank={1} title="Delivery Process Documentation" stageFit="AT STAGE" gapScore={5.4} maturity={72} readiness={74} definition="Documenting the 'how-to' for all core service offerings." insight="Well-established foundations. Focus on keeping documentation current as services evolve." />
                  <CapabilityExpandable rank={2} title="Project Resource Allocation" stageFit="BELOW STAGE" gapScore={7.5} maturity={55} readiness={58} definition="Balancing team workload across active projects to prevent burnout." insight="Currently reactive. Moving to a forward-looking resource plan is critical for scaling." />
                  <CapabilityExpandable rank={3} title="Quality Assurance System" stageFit="AT STAGE" gapScore={6.0} maturity={65} readiness={68} definition="Internal checks and balances to ensure work meets agency standards." insight="Effective but requires too much founder oversight. Empower leads to own QA." />
                  <CapabilityExpandable rank={4} title="Tooling Automation Level" stageFit="AT STAGE" gapScore={4.2} maturity={78} readiness={80} definition="Using software to automate repetitive manual tasks across the agency." insight="Appropriate for your stage. Further automation should target client reporting." />
                  <CapabilityExpandable rank={5} title="Documentation Accessibility" stageFit="AT STAGE" gapScore={3.8} maturity={82} readiness={84} definition="How easily team members can find and use documented processes." insight="Strong structure. Ensure new hires are fully trained on using the internal library." />
                </>
              )}

              {activeMiniTab === 'Team & Leadership' && (
                <>
                  <CapabilityExpandable rank={1} title="Team Decision Delegation" stageFit="BELOW STAGE" gapScore={8.4} maturity={48} readiness={52} definition="Allowing leads to own decisions within their domain without founder approval." insight="The biggest drag on your time. Transitioning ownership is the highest-leverage move possible." />
                  <CapabilityExpandable rank={2} title="Weekly Leadership Cadence" stageFit="BELOW STAGE" gapScore={5.9} maturity={55} readiness={60} definition="A dedicated time for agency leads to coordinate and solve cross-functional issues." insight="Establishing this will reduce ad-hoc interruptions and improve alignment." />
                  <CapabilityExpandable rank={3} title="Role Clarity & Expectations" stageFit="BELOW STAGE" gapScore={6.5} maturity={58} readiness={62} definition="Clearly defined responsibilities and success metrics for every team member." insight="Ambiguity here creates friction. Tightening job scorecards will improve performance." />
                  <CapabilityExpandable rank={4} title="Performance Review Cycle" stageFit="AT STAGE" gapScore={5.2} maturity={65} readiness={68} definition="A regular feedback loop to align individual growth with agency goals." insight="Functional, but could be more frequent and focused on developmental goals." />
                  <CapabilityExpandable rank={5} title="Talent Acquisition Engine" stageFit="AT STAGE" gapScore={4.4} maturity={75} readiness={78} definition="A reliable process for identifying and hiring high-quality team members." insight="Solid capability. Focus on building a deeper bench of pre-vetted contractors." />
                </>
              )}

              {activeMiniTab === 'Stewardship & Growth' && (
                <>
                  <CapabilityExpandable rank={1} title="Financial Forecasting Cadence" stageFit="BELOW STAGE" gapScore={7.8} maturity={52} readiness={56} definition="A weekly or monthly practice of projecting cash flow and revenue." insight="Lack of weekly visibility creates unnecessary stress. Formalizing this is a priority." />
                  <CapabilityExpandable rank={2} title="Weekly Cash Visibility" stageFit="BELOW STAGE" gapScore={6.9} maturity={58} readiness={62} definition="Real-time access to available cash vs. upcoming obligations." insight="Crucial for planning confidence. Moving from month-end reports to a weekly tracker is key." />
                  <CapabilityExpandable rank={3} title="Growth Initiative Tracking" stageFit="AT STAGE" gapScore={5.1} maturity={68} readiness={70} definition="Measuring the ROI and progress of strategic growth projects." insight="Good focus. Ensure these initiatives aren't getting crowded out by delivery work." />
                  <CapabilityExpandable rank={4} title="Owner Compensation Structure" stageFit="AT STAGE" gapScore={3.5} maturity={80} readiness={82} definition="A transparent and sustainable method for paying agency owners." insight="A clear strength that provides personal financial stability and clarity." />
                  <CapabilityExpandable rank={5} title="Tax & Liability Management" stageFit="AHEAD OF STAGE" gapScore={1.8} maturity={92} readiness={94} definition="Proactive planning for tax obligations and business risk mitigation." insight="Excellently managed. This provides a safe foundation for aggressive growth." />
                </>
              )}
            </div>

            {/* View Complete Breakdown Button */}
            <div className="pt-8 flex justify-center">
              <button className="flex items-center space-x-2 px-8 py-3 bg-white border border-slate-200 text-slate-600 text-xs font-black uppercase tracking-widest rounded-2xl hover:bg-slate-50 transition-all shadow-sm">
                <span>View Complete 25-Capability Breakdown</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
              </button>
            </div>
          </section>

          {/* Sections C, D, E of Tab 3 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8">
            <div className="bg-emerald-50/50 border border-emerald-100 rounded-[2.5rem] p-10 space-y-6">
              <h4 className="text-sm font-black text-emerald-600 uppercase tracking-widest">Your Capability Strengths</h4>
              <p className="text-xs text-slate-500 font-medium italic">"These strengths provide stability that can be leveraged once friction in Team Systems is addressed."</p>
              <ul className="space-y-4">
                {['Operational Workflow Consistency', 'Client Onboarding Process', 'Vision & Direction Clarity'].map(s => (
                  <li key={s} className="flex items-center space-x-3 bg-white p-3 rounded-xl border border-emerald-100 shadow-sm">
                    <div className="w-5 h-5 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center">
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
                    </div>
                    <span className="text-xs font-bold text-slate-700">{s}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-slate-900 rounded-[2.5rem] p-10 text-white flex flex-col justify-center">
              <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-6">Where To Focus</h4>
              <p className="text-lg font-medium leading-relaxed">
                "Addressing these three capabilities first will give you the clearest path toward structural readiness and stage advancement: <span className="text-blue-400 font-bold">Team Decision Delegation</span>, <span className="text-blue-400 font-bold">Financial Forecasting Cadence</span>, and <span className="text-blue-400 font-bold">Weekly Leadership Cadence</span>."
              </p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: DIRECTION & NEXT STEPS */}
      {activeTab === 'direction' && (
        <div className="space-y-16 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-4xl mx-auto">
          <div className="text-center space-y-3">
            <h2 className="text-3xl font-extrabold text-slate-900">Turning Clarity into Momentum</h2>
            <p className="text-slate-500 font-medium text-lg max-w-2xl mx-auto leading-relaxed">
              "You now have a clear picture of where to focus and what progress looks like. From here, you can go deeper - or begin turning insight into execution."
            </p>
          </div>

          <div className="space-y-8">
            <div className="bg-white border border-slate-200 rounded-[2.5rem] p-10 space-y-8 shadow-sm">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-blue-600 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-blue-100">
                  <span className="text-lg font-black">1</span>
                </div>
                <div>
                  <h3 className="text-xl font-black text-slate-900">High-Leverage Focus Areas</h3>
                  <p className="text-xs text-slate-500 font-medium">Where attention pays off most</p>
                </div>
              </div>
              <p className="text-slate-600 font-medium leading-relaxed">
                "These areas represent true bottlenecks where targeted attention creates outsized impact on readiness. Addressing delegation structures and establishing weekly leadership rhythms will relieve pressure across multiple dimensions."
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {['Leadership bandwidth & delegation', 'Weekly financial forecasting', 'Role clarity systems'].map(t => (
                  <div key={t} className="px-4 py-3 bg-slate-50 rounded-xl border border-slate-100 text-sm font-bold text-slate-700 flex items-center space-x-2">
                    <div className="w-2 h-2 rounded-full bg-blue-600"></div>
                    <span>{t}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-[2.5rem] p-10 space-y-8 shadow-sm">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-slate-100 text-slate-500 rounded-2xl flex items-center justify-center">
                  <span className="text-lg font-black">2</span>
                </div>
                <div>
                  <h3 className="text-xl font-black text-slate-900">Foundational Focus Areas</h3>
                  <p className="text-xs text-slate-500 font-medium">Important but not yet urgent</p>
                </div>
              </div>
              <p className="text-slate-600 font-medium leading-relaxed">
                "These capabilities support operational consistency and create foundations for growth. While not immediately urgent, strengthening these areas prevents future friction as volume increases."
              </p>
            </div>
          </div>

          <section className="bg-slate-900 rounded-[3rem] p-12 md:p-16 text-white shadow-2xl space-y-10">
            <h2 className="text-2xl font-black text-center uppercase tracking-[0.2em] text-blue-400">Signs of Readiness</h2>
            <p className="text-center text-slate-400 font-medium italic">"You'll know you're ready to advance beyond Striving when these patterns become your normal operating rhythm:"</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="space-y-3">
                <h4 className="text-sm font-black text-white uppercase tracking-widest border-l-4 border-blue-600 pl-4">Operationally</h4>
                <p className="text-sm text-slate-400 leading-relaxed font-medium">Delivery happens predictably without constant founder oversight. Team members own outcomes in defined areas.</p>
              </div>
              <div className="space-y-3">
                <h4 className="text-sm font-black text-white uppercase tracking-widest border-l-4 border-emerald-600 pl-4">Leadership</h4>
                <p className="text-sm text-slate-400 leading-relaxed font-medium">You spend more time on strategy and less on coordination. Weekly leadership meetings drive accountability.</p>
              </div>
              <div className="space-y-3">
                <h4 className="text-sm font-black text-white uppercase tracking-widest border-l-4 border-amber-600 pl-4">Financially</h4>
                <p className="text-sm text-slate-400 leading-relaxed font-medium">You can forecast 90 days ahead with confidence. Cash flow is visible and managed weekly from data.</p>
              </div>
              <div className="space-y-3">
                <h4 className="text-sm font-black text-white uppercase tracking-widest border-l-4 border-indigo-600 pl-4">Confidence</h4>
                <p className="text-sm text-slate-400 leading-relaxed font-medium">The business can run for 2-3 weeks without your direct involvement. You trust systems more than personalities.</p>
              </div>
            </div>
          </section>

          <section className="space-y-6">
            <h2 className="text-xl font-black text-slate-900 uppercase tracking-widest text-center">Go Deeper</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white border border-slate-200 rounded-3xl p-8 hover:shadow-md transition-shadow group cursor-pointer">
                <h4 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">Checkpoint Library</h4>
                <p className="text-xs text-slate-500 mt-2 mb-6">Interactive list of all weighted structural checkpoints across your business.</p>
                <span className="text-[10px] font-black uppercase text-blue-600 tracking-widest">Browse Checkpoints →</span>
              </div>
              <div className="bg-white border border-slate-200 rounded-3xl p-8 hover:shadow-md transition-shadow group cursor-pointer">
                <h4 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">Detailed Breakdown</h4>
                <p className="text-xs text-slate-500 mt-2 mb-6">Download a comprehensive reference document with all checkpoint explanations.</p>
                <span className="text-[10px] font-black uppercase text-blue-600 tracking-widest">Download PDF →</span>
              </div>
            </div>
          </section>

          <section className="py-12 border-t border-slate-100 flex flex-col items-center space-y-12">
            <div className="max-w-xl text-center">
              <p className="text-lg text-slate-700 font-medium italic leading-relaxed">
                "You don't need to tackle everything at once. Progress comes from choosing where to apply energy - and having a structure to support that choice. The clarity you've gained here creates options, not obligations."
              </p>
            </div>

            <div className="w-full bg-blue-50 border border-blue-100 rounded-[3rem] p-12 md:p-16 text-center space-y-8 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/5 rounded-full blur-3xl -mr-32 -mt-32"></div>
              <div className="relative space-y-6">
                <h3 className="text-3xl font-black text-slate-900">Ready to turn focus into a living roadmap?</h3>
                <p className="text-slate-600 font-medium max-w-2xl mx-auto leading-relaxed">
                  Architect OS Pro helps you prioritize these areas, translate them into initiatives, and plan execution quarter-by-quarter - with a structured system and a virtual CSO to guide the process.
                </p>
                <div className="pt-4 flex flex-col items-center space-y-4">
                  <button className="px-10 py-4 bg-blue-600 text-white font-black rounded-2xl hover:bg-blue-700 transition-all shadow-xl shadow-blue-100 transform hover:scale-105 active:scale-95">
                    Explore Architect OS Pro
                  </button>
                  <p className="text-[10px] text-blue-400 font-black uppercase tracking-widest">Turn Insight Into Action</p>
                </div>
              </div>
            </div>
          </section>
        </div>
      )}
    </div>
  );
};

export default MaturityAuditResultsPage;
