
import React, { useState } from 'react';

const Field: React.FC<{ label: string; helper?: string; optional?: boolean; children: React.ReactNode }> = ({ label, helper, optional, children }) => (
  <div className="space-y-1.5">
    <label className="block text-sm font-semibold text-slate-700">
      {label} {optional && <span className="text-slate-400 font-normal ml-1">(Optional)</span>}
    </label>
    {children}
    {helper && <p className="text-[11px] text-slate-400 font-medium">{helper}</p>}
  </div>
);

const Input: React.FC<React.InputHTMLAttributes<HTMLInputElement>> = (props) => (
  <input
    {...props}
    className="w-full px-4 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder:text-slate-400"
  />
);

const Select: React.FC<React.SelectHTMLAttributes<HTMLSelectElement>> = ({ children, ...props }) => (
  <select
    {...props}
    className="w-full px-4 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
  >
    {children}
  </select>
);

const InsightBlock: React.FC<{ label: string; helper: string; children: React.ReactNode }> = ({ label, helper, children }) => (
  <div className="p-5 bg-white border border-slate-100 rounded-2xl space-y-2">
    <h5 className="text-[10px] font-black uppercase tracking-widest text-slate-400">{label}</h5>
    <div className="flex flex-col space-y-1">
      {children}
    </div>
    <p className="text-[10px] text-slate-400 font-medium italic border-t border-slate-50 pt-2 mt-2">{helper}</p>
  </div>
);

const GrowthVelocityPage: React.FC = () => {
  const [showResults, setShowResults] = useState(false);
  const [showVisionBox, setShowVisionBox] = useState(true); // Default to true for demo/scaffold
  const [useGrowthRate, setUseGrowthRate] = useState(false);

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    setShowResults(true);
  };

  const handleClear = () => {
    setShowResults(false);
  };

  return (
    <div className="max-w-7xl mx-auto pb-20 animate-in fade-in duration-700">
      {/* Page Header */}
      <div className="mb-10">
        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Growth Velocity Calculator</h1>
        <p className="mt-2 text-lg text-slate-500 font-medium">Understand the structural pressure your vision creates</p>
        <p className="mt-4 text-sm text-slate-600 max-w-3xl leading-relaxed">
          This calculator translates your declared future reality into tangible requirements—showing what rate of change, team growth, and operational shifts your vision implies. This isn't about judging your goals, but understanding what they demand from the system.
        </p>
      </div>

      {/* Vision Reference Box */}
      {showVisionBox && (
        <div className="mb-8 bg-blue-50 border border-blue-100 rounded-2xl p-4 flex items-center justify-between animate-in slide-in-from-top-4 duration-500">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <p className="text-sm font-bold text-blue-900">Based on your 12-Month Future Reality: Target Revenue $2.5M</p>
              <p className="text-[11px] text-blue-500 font-medium">This value is pulled from your Clarity Compass. You can adjust it below if needed.</p>
            </div>
          </div>
          <button 
            onClick={() => setShowVisionBox(false)}
            className="text-blue-300 hover:text-blue-500 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      )}

      <div className="flex flex-col lg:flex-row gap-10 items-start">
        {/* INPUT CARD (Left Panel) */}
        <div className="flex-1 w-full lg:w-1/2">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden flex flex-col h-full">
            <div className="p-6 border-b border-slate-100 bg-slate-50/30">
              <h3 className="text-xl font-bold text-slate-900">Growth Inputs</h3>
              <p className="text-sm text-slate-500 font-medium">Enter your current state and target reality</p>
            </div>
            
            <form onSubmit={handleCalculate} className="p-8 space-y-8 flex-1">
              {/* Current State */}
              <div className="space-y-6">
                <div className="pb-2 border-b border-slate-50">
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400">Where You Are Today</h4>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Field label="Current Annual Revenue" helper="Your most recent 12-month revenue">
                    <Input type="text" placeholder="$1,500,000" />
                  </Field>
                  <Field label="Team Size (FTEs)" helper="Include contractors as fractional FTEs">
                    <Input type="number" step="0.5" placeholder="8.5" />
                  </Field>
                </div>
              </div>

              {/* Target State */}
              <div className="space-y-6">
                <div className="pb-2 border-b border-slate-50 flex items-center justify-between">
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400">Where You're Headed</h4>
                  <button 
                    type="button"
                    onClick={() => setUseGrowthRate(!useGrowthRate)}
                    className="text-[10px] font-bold text-blue-600 hover:text-blue-700 transition-colors"
                  >
                    {useGrowthRate ? 'Use Revenue Target' : 'Use Growth Rate'}
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {!useGrowthRate ? (
                    <Field label="Target Revenue" helper="The revenue goal you're working toward">
                      <Input type="text" placeholder="$2,500,000" />
                    </Field>
                  ) : (
                    <Field label="Desired Growth Rate" helper="Annual growth rate percentage">
                      <Input type="text" placeholder="35%" />
                    </Field>
                  )}
                  <Field label="Timeframe to Reach Target">
                    <Select defaultValue="12">
                      <option value="12">12 months</option>
                      <option value="18">18 months</option>
                      <option value="24">24 months</option>
                      <option value="36">36 months</option>
                      <option value="60">5 years</option>
                    </Select>
                  </Field>
                </div>
              </div>

              {/* Operational Context */}
              <div className="space-y-6">
                <div className="pb-2 border-b border-slate-50">
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400">Key Operating Metrics</h4>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Field label="Annual Client Retention Rate" helper="What percentage of clients stay year-over-year">
                    <Select defaultValue="assume">
                      <option value="<70">Below 70%</option>
                      <option value="70">70-79%</option>
                      <option value="80">80-84%</option>
                      <option value="85">85-89%</option>
                      <option value="90">90-94%</option>
                      <option value="95">95%+</option>
                      <option value="assume">Not sure (assume 85%)</option>
                    </Select>
                  </Field>
                  <Field label="Current Profit Margin" helper="Net profit as percentage of revenue">
                    <Select defaultValue="unsure">
                      <option value="<10">Below 10%</option>
                      <option value="10">10-14%</option>
                      <option value="15">15-19%</option>
                      <option value="20">20-24%</option>
                      <option value="25">25-29%</option>
                      <option value="30">30%+</option>
                      <option value="unsure">Not sure</option>
                    </Select>
                  </Field>
                  <Field label="Average Client Value (ACV)" helper="Optional - average annual client spend" optional>
                    <Input type="text" placeholder="$50,000" />
                  </Field>
                </div>
              </div>

              <div className="pt-8 border-t border-slate-50 flex items-center justify-between gap-4">
                <button 
                  type="button"
                  onClick={handleClear}
                  className="px-6 py-2.5 text-slate-400 hover:text-slate-600 font-bold transition-colors"
                >
                  Clear Form
                </button>
                <div className="flex-1 flex flex-col items-end space-y-2">
                  <button 
                    type="submit"
                    className="px-10 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-100"
                  >
                    Calculate
                  </button>
                  <p className="text-[10px] text-slate-400 font-medium italic">Calculations are directional estimates based on industry benchmarks</p>
                </div>
              </div>
            </form>
          </div>
        </div>

        {/* RESULTS CARD (Right Panel) */}
        <div className="w-full lg:w-1/2 lg:sticky lg:top-24">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
            <div className="p-6 border-b border-slate-100 bg-slate-50/30">
              <h3 className="text-xl font-bold text-slate-900">Structural Implications</h3>
              <p className="text-sm text-slate-500 font-medium">What this vision requires from your system</p>
            </div>

            {!showResults ? (
              <div className="p-20 text-center flex flex-col items-center justify-center space-y-4">
                <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center text-slate-200">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <p className="text-slate-400 text-sm font-medium leading-relaxed max-w-xs">
                  Complete the inputs and click Calculate to see what your target implies for team growth, retention sensitivity, and operational pressure.
                </p>
              </div>
            ) : (
              <div className="p-8 space-y-6 animate-in fade-in duration-500">
                {/* Insight Block 1: Structural Pressure */}
                <InsightBlock label="Structural Pressure" helper="This measures the intensity of change required across your organization">
                  <div className="flex items-center space-x-3">
                    <div className="px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-[10px] font-black uppercase border border-amber-200">
                      Meaningful Pressure
                    </div>
                  </div>
                  <p className="text-sm text-slate-700 font-bold mt-1">Requires capacity or efficiency improvements</p>
                </InsightBlock>

                {/* Insight Block 2: Revenue per FTE */}
                <InsightBlock label="Revenue per FTE" helper="Industry benchmark for sustainable agency operations: $180k-220k per FTE">
                  <p className="text-xl font-black text-slate-900 leading-none">At your target: $215,000</p>
                  <p className="text-sm text-emerald-600 font-bold">Within healthy agency benchmarks ($180k-220k)</p>
                </InsightBlock>

                {/* Insight Block 3: Team Growth Requirement */}
                <InsightBlock label="Implied Team Growth" helper="Based on maintaining current revenue per team member ratio">
                  <div className="flex items-baseline space-x-2">
                    <span className="text-xl font-black text-slate-900">+4.5</span>
                    <span className="text-sm text-slate-500 font-bold">New Hires</span>
                  </div>
                  <p className="text-sm text-slate-700 font-bold">53% team expansion required</p>
                </InsightBlock>

                {/* Insight Block 4: Retention Sensitivity */}
                <InsightBlock label="Retention Pressure" helper="How much of your growth effort goes to replacing vs. net-new revenue">
                  <div className="px-2 py-0.5 bg-rose-50 text-rose-600 rounded text-[9px] font-black uppercase border border-rose-100 w-fit">
                    High Sensitivity
                  </div>
                  <p className="text-sm text-slate-700 font-medium mt-1">Significant portion of growth effort replaces churn</p>
                </InsightBlock>

                {/* Insight Block 5: Profitability Context */}
                <InsightBlock label="Margin Health" helper="Profitability context for evaluating growth investment capacity">
                  <div className="px-2 py-0.5 bg-blue-50 text-blue-600 rounded text-[9px] font-black uppercase border border-blue-100 w-fit">
                    Adequate Margins
                  </div>
                  <p className="text-sm text-slate-700 font-medium mt-1">Sustainable with operational discipline</p>
                </InsightBlock>

                {/* Insight Block 6: Directional Insight */}
                <InsightBlock label="Directional Insight" helper="The dimension most likely to shape your growth path">
                  <p className="text-sm text-slate-700 font-bold leading-snug">
                    Client retention becomes critical for sustainable growth at this pace.
                  </p>
                </InsightBlock>

                <div className="pt-6 border-t border-slate-50 flex flex-col items-center">
                  <button className="w-full flex items-center justify-center space-x-2 py-3 bg-slate-900 text-white text-xs font-bold uppercase tracking-widest rounded-xl shadow-lg hover:bg-slate-800 transition-colors">
                    <svg className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                    <span>See Full Analysis</span>
                  </button>
                  <p className="text-[9px] text-slate-400 font-black uppercase tracking-widest mt-3">Available in Pro Tier</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GrowthVelocityPage;
