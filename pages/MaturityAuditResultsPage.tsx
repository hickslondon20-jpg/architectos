
import React, { useState, useEffect } from 'react';
import { supabase } from '../utils/supabaseClient';

// --- Types ---

interface MaturityAuditResult {
  id: string;
  global_maturity_score: number;
  global_readiness_score: number;
  executive_summary?: string;
  benchmark_context?: string;
  looking_ahead_context?: string;
}

interface MaturityAuditDimension {
  id: string;
  title: string;
  maturity_score: number;
  maturity_label: string;
  readiness_score: number;
  readiness_label: string;
  stage_fit: 'BELOW' | 'AT' | 'AHEAD';
  summary: string;
  insight: string;
}

interface MaturityAuditCapability {
  id: string;
  category: string;
  title: string;
  rank?: number;
  stage_fit: 'BELOW STAGE' | 'AT STAGE' | 'AHEAD OF STAGE';
  gap_score: number;
  maturity_score: number;
  readiness_score: number;
  definition: string;
  insight: string;
  is_top_priority: boolean;
  top_priority_rank?: number;
}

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

  // Data State
  const [result, setResult] = useState<MaturityAuditResult | null>(null);
  const [dimensions, setDimensions] = useState<MaturityAuditDimension[]>([]);
  const [capabilities, setCapabilities] = useState<MaturityAuditCapability[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const miniTabs = [
    "Top Priorities",
    "Vision & Strategy",
    "Client & Market",
    "Operations & Delivery",
    "Team & Leadership",
    "Stewardship & Growth"
  ];

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        // 1. Fetch latest result
        const { data: results, error: resError } = await supabase
          .from('maturity_audit_results')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(1);

        if (resError) throw resError;
        if (!results || results.length === 0) {
          setError('No audit results found. Please check your database setup.');
          setLoading(false);
          return;
        }

        const currentResult = results[0];
        setResult(currentResult);

        // 2. Fetch Dimensions
        const { data: dims, error: dimError } = await supabase
          .from('maturity_audit_dimensions')
          .select('*')
          .eq('audit_id', currentResult.id);

        if (dimError) throw dimError;
        setDimensions(dims || []);

        // 3. Fetch Capabilities
        const { data: caps, error: capError } = await supabase
          .from('maturity_audit_capabilities')
          .select('*')
          .eq('audit_id', currentResult.id);

        if (capError) throw capError;
        setCapabilities(caps || []);

      } catch (err: any) {
        console.error('Error fetching data:', err);
        setError(err.message || 'An error occurred while fetching data.');
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-50">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="text-slate-500 font-medium">Loading your strategic profile...</p>
        </div>
      </div>
    );
  }

  if (error || !result) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-50">
        <div className="max-w-md p-8 bg-white rounded-2xl shadow-lg border border-red-100 text-center space-y-4">
          <div className="w-12 h-12 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
          </div>
          <h3 className="text-lg font-bold text-slate-900">Unable to Load Diagnostics</h3>
          <p className="text-slate-500 text-sm">{error || "Data unavailable"}</p>
          <button onClick={() => window.location.reload()} className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-sm font-bold transition-colors">
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // Helper to filter capabilities based on mini-tab
  const getFilteredCapabilities = () => {
    if (activeMiniTab === 'Top Priorities') {
      return capabilities.filter(c => c.is_top_priority).sort((a, b) => (a.top_priority_rank || 99) - (b.top_priority_rank || 99));
    }
    return capabilities.filter(c => c.category === activeMiniTab).sort((a, b) => (a.rank || 99) - (b.rank || 99));
  };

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
              className={`py-4 text-[10px] md:text-xs font-black uppercase tracking-widest transition-all border-b-2 whitespace-nowrap ${activeTab === tab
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
                "{result.executive_summary || "No executive summary available."}"
              </p>
            </div>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <ScoreFlipCard
              title="Maturity Score"
              score={result.global_maturity_score}
              label={result.global_maturity_score > 70 ? "Confident Momentum" : "Developing"}
              color="text-blue-600"
              definition="Maturity measures how fully your systems, processes, and operating rhythms are developed relative to best practice for your stage."
              insight="Your maturity profile suggests a well-developed operating system with selective friction points."
            />
            <ScoreFlipCard
              title="Readiness Score"
              score={result.global_readiness_score}
              label={result.global_readiness_score > 70 ? "Stable Readiness" : "Building"}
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
                "{result.benchmark_context || "Benchmark context unavailable."}"
              </p>
            </div>
            <div className="bg-slate-900 rounded-[2rem] p-10 space-y-4 text-white">
              <div className="flex items-center space-x-3 text-slate-500 mb-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 5l7 7-7 7M5 5l7 7-7 7" /></svg>
                <h4 className="text-[10px] font-black uppercase tracking-widest">Looking Ahead</h4>
              </div>
              <h3 className="text-xl font-bold text-white">Requirement for Thriving</h3>
              <p className="text-sm text-slate-400 leading-relaxed font-medium">
                "{result.looking_ahead_context || "Context unavailable."}"
              </p>
            </div>
          </section>

          <section className="space-y-6">
            <h2 className="text-xl font-black text-slate-900 uppercase tracking-widest px-1">Your Strategic Position</h2>
            <div className="bg-white border border-slate-200 rounded-[3rem] p-12 shadow-sm flex flex-col md:flex-row gap-12 items-center">
              {/* Static visual for now - could be dynamic based on scores in future */}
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
                <div className="absolute" style={{ left: `${result.global_maturity_score}%`, bottom: `${result.global_readiness_score}%` }}>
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
                    "Your position in the Scale-Ready Zone reflects strong system maturity and aligned readiness. This creates immediate opportunities to leverage your strengths."
                  </p>
                </div>
                <div className="space-y-2 pt-6 border-t border-slate-50">
                  <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Your Opportunity</h5>
                  <p className="text-sm text-slate-700 font-bold leading-relaxed italic">
                    "You can confidently accelerate, provided you focus on your highest-leverage capabilities."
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
                {/* Radar Chart Visual - Simplified/Static for now but utilizing existing SVG structure */}
                <div className="w-full aspect-square relative flex items-center justify-center">
                  {/* ... SVG drawing logic same as before ... */}
                  <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-18">
                    {[20, 40, 60, 80, 100].map(r => (
                      <circle key={r} cx="50" cy="50" r={r / 2} fill="none" stroke="#f1f5f9" strokeWidth="0.5" />
                    ))}
                    {[0, 72, 144, 216, 288].map(a => (
                      <line key={a} x1="50" y1="50" x2={50 + 50 * Math.cos(a * Math.PI / 180)} y2={50 + 50 * Math.sin(a * Math.PI / 180)} stroke="#f1f5f9" strokeWidth="0.5" />
                    ))}
                    {/* Placeholder Polygon */}
                    <polygon
                      points="50,11 86,37 72,83 18,79 16,34"
                      fill="rgba(37, 99, 235, 0.1)"
                      stroke="#2563eb"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />
                    {/* Placeholder Points */}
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
              {dimensions.map(dim => (
                <DimensionCard
                  key={dim.id}
                  title={dim.title}
                  maturity={dim.maturity_score}
                  mLabel={dim.maturity_label}
                  readiness={dim.readiness_score}
                  rLabel={dim.readiness_label}
                  stageFit={dim.stage_fit}
                  summary={dim.summary}
                  insight={dim.insight}
                />
              ))}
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
                  className={`px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${activeMiniTab === mTab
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
              {getFilteredCapabilities().map((cap, i) => (
                <CapabilityExpandable
                  key={cap.id}
                  rank={cap.rank || i + 1}
                  title={cap.title}
                  stageFit={cap.stage_fit}
                  gapScore={cap.gap_score}
                  maturity={cap.maturity_score}
                  readiness={cap.readiness_score}
                  definition={cap.definition}
                  insight={cap.insight}
                />
              ))}

              {getFilteredCapabilities().length === 0 && (
                <p className="text-center text-slate-400 py-10 font-medium">No capabilities found for this category.</p>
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

          {/* Sections C, D, E of Tab 3 - Static text logic preserved as it's general advice */}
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
          {/* Content from Tab 4 mostly static textual content, preserving it */}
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

          {/* Keeping remaining sections as they are mainly static marketing/educational content */}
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
