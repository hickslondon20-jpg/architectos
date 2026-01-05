
import React, { useState } from 'react';

// --- Shared UI Components ---

const Field: React.FC<{ label: string; helper?: string; children: React.ReactNode }> = ({ label, helper, children }) => (
  <div className="space-y-1.5">
    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
      {label}
    </label>
    {children}
    {helper && <p className="text-[10px] text-slate-400 font-medium italic">{helper}</p>}
  </div>
);

const Select: React.FC<React.SelectHTMLAttributes<HTMLSelectElement>> = ({ children, ...props }) => (
  <select
    {...props}
    className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
  >
    {children}
  </select>
);

const SectionHeader: React.FC<{ title: string; description: string; status?: string; isOpen: boolean; onToggle: () => void }> = ({ title, description, status, isOpen, onToggle }) => (
  <div 
    onClick={onToggle}
    className={`p-6 flex items-center justify-between cursor-pointer transition-colors ${isOpen ? 'bg-slate-50/50' : 'hover:bg-slate-50'}`}
  >
    <div className="flex items-center space-x-4">
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${isOpen ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-400'}`}>
        <svg className={`w-6 h-6 transform transition-transform ${isOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
        </svg>
      </div>
      <div>
        <h3 className="text-xl font-bold text-slate-900">{title}</h3>
        <p className="text-sm text-slate-500 font-medium">{description}</p>
      </div>
    </div>
    {status && (
      <div className="flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200">
        <div className="w-2 h-2 rounded-full bg-slate-400"></div>
        <span className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">{status}</span>
      </div>
    )}
  </div>
);

const DimensionHeader: React.FC<{ title: string; description: string }> = ({ title, description }) => (
  <div className="mb-6 pb-2 border-b border-slate-100">
    <h4 className="text-sm font-black text-slate-900 uppercase tracking-widest">{title}</h4>
    <p className="text-xs text-slate-400 mt-0.5">{description}</p>
  </div>
);

// --- Form Sections ---

const HorizonForm: React.FC<{ horizonLabel: string }> = ({ horizonLabel }) => (
  <div className="p-8 space-y-12 animate-in fade-in duration-300">
    {/* Dimension 1: Financial Reality */}
    <section>
      <DimensionHeader title="Financial Reality" description="How does the economic shape of the business change?" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Field label="Revenue Direction">
          <Select defaultValue="">
            <option value="" disabled>Select revenue direction</option>
            <option value="modest">Modest growth</option>
            <option value="aggressive">Aggressive growth</option>
            <option value="stabilization">Stabilization</option>
            <option value="cleanup">Cleanup year</option>
          </Select>
        </Field>
        <Field label="Revenue Band">
          <Select defaultValue="">
            <option value="" disabled>Select revenue range</option>
            <option value="0-250">$0-250K</option>
            <option value="250-500">$250K-500K</option>
            <option value="500-1m">$500K-1M</option>
            <option value="1m-2m">$1M-2M</option>
            <option value="2m-5m">$2M-5M</option>
            <option value="5m-10m">$5M-10M</option>
            <option value="10m+">$10M+</option>
          </Select>
        </Field>
        <Field label="Profitability Posture">
          <Select defaultValue="">
            <option value="" disabled>Select profitability approach</option>
            <option value="expansion">Margin expansion</option>
            <option value="stability">Margin stability</option>
            <option value="tradeoff">Margin tradeoff for growth</option>
          </Select>
        </Field>
        <Field label="Cash Discipline">
          <Select defaultValue="">
            <option value="" disabled>Select cash approach</option>
            <option value="building">Building reserves</option>
            <option value="holding">Holding steady</option>
            <option value="none">Not a focus this year</option>
          </Select>
        </Field>
        <Field label="Personal Income Reliability">
          <Select defaultValue="">
            <option value="" disabled>Select income predictability</option>
            <option value="volatile">Volatile</option>
            <option value="stabilizing">Stabilizing</option>
            <option value="predictable">Predictable</option>
          </Select>
        </Field>
      </div>
    </section>

    {/* Dimension 2: Clients & Market Reality */}
    <section>
      <DimensionHeader title="Clients & Market Reality" description="How does your client mix and market positioning shift?" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Field label="Client Mix Direction">
          <Select defaultValue="">
            <option value="" disabled>Select client mix direction</option>
            <option value="fewer">Fewer/higher-value clients</option>
            <option value="more">More/smaller clients</option>
            <option value="nochange">No change</option>
          </Select>
        </Field>
        <Field label="Average Client Value Trend">
          <Select defaultValue="">
            <option value="" disabled>Select ACV trend</option>
            <option value="increasing">Increasing</option>
            <option value="stable">Stable</option>
            <option value="none">Not a focus yet</option>
          </Select>
        </Field>
        <Field label="Client Quality Bar">
          <Select defaultValue="">
            <option value="" disabled>Select quality approach</option>
            <option value="raising">Raising standards</option>
            <option value="holding">Holding steady</option>
            <option value="opportunistic">Still opportunistic</option>
          </Select>
        </Field>
        <Field label="Service Mix Direction">
          <Select defaultValue="">
            <option value="" disabled>Select service focus</option>
            <option value="narrowing">Narrowing focus</option>
            <option value="expansion">Modest expansion</option>
            <option value="unchanged">Unchanged</option>
          </Select>
        </Field>
        <Field label="Go-to-Market Emphasis">
          <Select defaultValue="">
            <option value="" disabled>Select primary approach</option>
            <option value="referrals">Referrals</option>
            <option value="inbound">Inbound</option>
            <option value="outbound">Outbound</option>
            <option value="partners">Partnerships</option>
          </Select>
        </Field>
      </div>
    </section>

    {/* Dimension 3: Operations & Systems Reality */}
    <section>
      <DimensionHeader title="Operations & Systems Reality" description="How operationally stable and repeatable is the business?" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Field label="Delivery Consistency">
          <Select defaultValue="">
            <option value="" disabled>Select delivery state</option>
            <option value="fragile">Still fragile</option>
            <option value="improving">Improving</option>
            <option value="reliable">Mostly reliable</option>
          </Select>
        </Field>
        <Field label="Core Process Maturity">
          <Select defaultValue="">
            <option value="" disabled>Select process state</option>
            <option value="documenting">Documenting basics</option>
            <option value="standardizing">Standardizing key workflows</option>
            <option value="informal">Still informal</option>
          </Select>
        </Field>
        <Field label="Project vs Retainer Stability">
          <Select defaultValue="">
            <option value="" disabled>Select delivery cadence</option>
            <option value="smoother">Smoother delivery cadence</option>
            <option value="lumpy">Still lumpy</option>
            <option value="none">Not a focus</option>
          </Select>
        </Field>
        <Field label="Tooling Alignment">
          <Select defaultValue="">
            <option value="" disabled>Select tooling state</option>
            <option value="cleaning">Cleaning up stack</option>
            <option value="adequate">Adequate as-is</option>
            <option value="none">Not a priority</option>
          </Select>
        </Field>
        <Field label="Firefighting Frequency">
          <Select defaultValue="">
            <option value="" disabled>Select firefighting level</option>
            <option value="frequent">Frequent</option>
            <option value="occasional">Occasional</option>
            <option value="rare">Rare</option>
          </Select>
        </Field>
      </div>
    </section>

    {/* Dimension 4: Team Structure & Leadership Reality */}
    <section>
      <DimensionHeader title="Team Structure & Leadership Reality" description="How responsibility and ownership shift across the team" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Field label="Team Size Direction">
          <Select defaultValue="">
            <option value="" disabled>Select team growth</option>
            <option value="small">Small additions</option>
            <option value="meaningful">Meaningful expansion</option>
            <option value="steady">Holding steady</option>
          </Select>
        </Field>
        <Field label="Role Clarity">
          <Select defaultValue="">
            <option value="" disabled>Select role clarity state</option>
            <option value="dependent">Improving but still dependent</option>
            <option value="clear">Mostly clear</option>
            <option value="founder">Still founder-centric</option>
          </Select>
        </Field>
        <Field label="Leadership Layer Emergence">
          <Select defaultValue="">
            <option value="" disabled>Select leadership state</option>
            <option value="none">No leaders yet</option>
            <option value="first">First leads emerge</option>
            <option value="managers">Managers in place</option>
          </Select>
        </Field>
        <Field label="Hiring Posture">
          <Select defaultValue="">
            <option value="" disabled>Select hiring approach</option>
            <option value="reactive">Reactive</option>
            <option value="intentional">Intentional</option>
            <option value="paused">Paused</option>
          </Select>
        </Field>
        <Field label="Decision Ownership">
          <Select defaultValue="">
            <option value="" disabled>Select decision pattern</option>
            <option value="founder">Mostly founder</option>
            <option value="shared">Shared with leads</option>
            <option value="distributed">Distributed</option>
          </Select>
        </Field>
      </div>
    </section>

    {/* Dimension 5: Founder Role & Stewardship Reality */}
    <section>
      <DimensionHeader title="Founder Role & Stewardship Reality" description="How your day-to-day experience changes" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Field label="Founder Involvement in Delivery">
          <Select defaultValue="">
            <option value="" disabled>Select delivery involvement</option>
            <option value="heavy">Still heavy</option>
            <option value="reducing">Reducing</option>
            <option value="removed">Mostly removed</option>
          </Select>
        </Field>
        <Field label="Founder Involvement in Sales">
          <Select defaultValue="">
            <option value="" disabled>Select sales involvement</option>
            <option value="primary">Primary driver</option>
            <option value="shared">Shared</option>
            <option value="system">System-supported</option>
          </Select>
        </Field>
        <Field label="Time Allocation">
          <Select defaultValue="">
            <option value="" disabled>Select time focus</option>
            <option value="execution">Execution-heavy</option>
            <option value="mixed">Mixed</option>
            <option value="strategy">Strategy-leaning</option>
          </Select>
        </Field>
        <Field label="Cognitive Load">
          <Select defaultValue="">
            <option value="" disabled>Select cognitive state</option>
            <option value="overwhelming">Overwhelming</option>
            <option value="manageable">Manageable</option>
            <option value="spacious">Spacious</option>
          </Select>
        </Field>
        <Field label="Sense of Control">
          <Select defaultValue="">
            <option value="" disabled>Select control feeling</option>
            <option value="reactive">Reactive</option>
            <option value="improving">Improving</option>
            <option value="intentional">Intentional</option>
          </Select>
        </Field>
      </div>
    </section>

    <div className="pt-8 border-t border-slate-100 flex items-center justify-between">
      <p className="text-[11px] text-slate-400 font-medium">Your {horizonLabel} snapshot will be reflected in the summary panel.</p>
      <button className="px-6 py-2 bg-slate-900 text-white text-sm font-bold rounded-xl hover:bg-slate-800 transition-colors shadow-lg">
        Save {horizonLabel} Horizon
      </button>
    </div>
  </div>
);

const UltimateVisionForm: React.FC = () => (
  <div className="p-8 space-y-8 animate-in fade-in duration-300">
    <div className="p-4 bg-blue-50 border border-blue-100 rounded-xl text-blue-800 text-xs font-medium leading-relaxed">
      Answer based on how you ultimately see this business existing in the long run — not what you're working toward right now, but what this business is being built to be.
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <Field label="Long-Term Orientation of the Business">
        <Select defaultValue="">
          <option value="" disabled>Select long-term orientation</option>
          <option value="longterm_me">Operated long-term by me</option>
          <option value="longterm_lead">Operated long-term by a leadership team</option>
          <option value="family">Passed on to family or successors</option>
          <option value="sold">Transferred or sold at some point</option>
          <option value="unsure">Unsure/open-ended</option>
        </Select>
      </Field>

      <Field label="Ownership Continuity State">
        <Select defaultValue="">
          <option value="" disabled>Select ownership expectation</option>
          <option value="founder">Founder-owned</option>
          <option value="shared">Shared ownership (partners/leadership)</option>
          <option value="external">External ownership at some point</option>
          <option value="unsure">Not sure</option>
        </Select>
      </Field>

      <Field label="Longevity vs. Transition Posture">
        <Select defaultValue="">
          <option value="" disabled>Select longevity expectation</option>
          <option value="indefinite">Indefinitely, as a long-term operating company</option>
          <option value="defined">For a defined period before a transition</option>
          <option value="unsure">Unsure</option>
        </Select>
      </Field>

      <Field label="Role of the Business in the Founder's Life">
        <Select defaultValue="">
          <option value="" disabled>Select centrality</option>
          <option value="central">Central — a long-term personal endeavor</option>
          <option value="important">Important, but not central forever</option>
          <option value="chapter">One chapter among many</option>
          <option value="unsure">Not sure</option>
        </Select>
      </Field>

      <Field label="Legacy vs. Liquidity Signal" helper="Optional">
        <Select defaultValue="">
          <option value="" disabled>Select success representation</option>
          <option value="durable">A durable, enduring company</option>
          <option value="asset">A transferable, valuable asset</option>
          <option value="platform">A platform that enabled future freedom</option>
          <option value="mix">A mix of these</option>
          <option value="unsure">Not sure</option>
        </Select>
      </Field>
    </div>

    <div className="pt-8 border-t border-slate-100 flex items-center justify-end">
      <button className="px-6 py-2 bg-slate-900 text-white text-sm font-bold rounded-xl hover:bg-slate-800 transition-colors shadow-lg">
        Save Ultimate Vision
      </button>
    </div>
  </div>
);

// --- Summary Components ---

const SummaryCard: React.FC<{ title: string; status: 'empty' | 'saved'; children: React.ReactNode }> = ({ title, status, children }) => (
  <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-3">
    <div className="flex items-center justify-between">
      <h5 className="text-[11px] font-black uppercase tracking-widest text-slate-400">{title}</h5>
      <div className={`text-[9px] font-bold px-1.5 py-0.5 rounded uppercase tracking-tighter border ${status === 'saved' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-slate-50 text-slate-400 border-slate-100'}`}>
        {status === 'saved' ? 'Saved' : 'Not yet filled'}
      </div>
    </div>
    <div className={`text-xs leading-relaxed ${status === 'empty' ? 'text-slate-400 italic' : 'text-slate-700 font-medium'}`}>
      {children}
    </div>
  </div>
);

const ClarityCompassPage: React.FC = () => {
  const [openSection, setOpenSection] = useState<string | null>('12m');

  const toggleSection = (id: string) => {
    setOpenSection(openSection === id ? null : id);
  };

  return (
    <div className="animate-in fade-in duration-700 max-w-7xl mx-auto pb-20">
      {/* Header Section */}
      <div className="mb-12">
        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Clarity Compass</h1>
        <p className="mt-2 text-lg text-slate-500 font-medium">Your future direction across time</p>
        
        <div className="mt-8 bg-white border border-slate-200 rounded-3xl p-8 grid grid-cols-1 md:grid-cols-3 gap-8 shadow-sm">
          <div className="space-y-2">
            <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center font-bold">1</div>
            <p className="text-sm text-slate-600 leading-relaxed">
              The Clarity Compass helps you declare where your agency is headed by capturing what future reality looks like at different points in time. This isn't about setting goals—it's about describing the lived reality of your business at each horizon.
            </p>
          </div>
          <div className="space-y-2">
            <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center font-bold">2</div>
            <p className="text-sm text-slate-600 leading-relaxed">
              For each time horizon, describe what IS true at that point—not what you're working toward. Think of this as taking snapshots of your future state across five key dimensions: Financial, Clients, Operations, Team, and Your Role.
            </p>
          </div>
          <div className="space-y-2">
            <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center font-bold">3</div>
            <p className="text-sm text-slate-600 leading-relaxed">
              As you complete each horizon, your declared direction will appear in the summary panel. This creates the interpretive lens for all downstream diagnostics, insights, and strategic planning in ArchitectOS.
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-10 items-start">
        {/* Form Area */}
        <div className="flex-1 space-y-6 w-full lg:w-3/4">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            <SectionHeader 
              title="12-Month Future Reality" 
              description="Describe what exists one year from now — achievable, grounded, execution-adjacent" 
              status="Not Started"
              isOpen={openSection === '12m'}
              onToggle={() => toggleSection('12m')}
            />
            {openSection === '12m' && <HorizonForm horizonLabel="12-Month" />}
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            <SectionHeader 
              title="18-36 Month Future Reality" 
              description="Describe the transitional state — structural shifts and role evolution" 
              status="Not Started"
              isOpen={openSection === '36m'}
              onToggle={() => toggleSection('36m')}
            />
            {openSection === '36m' && <HorizonForm horizonLabel="18-36 Month" />}
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            <SectionHeader 
              title="3-5 Year Future Reality" 
              description="Describe the destination state — end-state architecture and strategic posture" 
              status="Not Started"
              isOpen={openSection === '5y'}
              onToggle={() => toggleSection('5y')}
            />
            {openSection === '5y' && <HorizonForm horizonLabel="3-5 Year" />}
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            <SectionHeader 
              title="Ultimate Vision" 
              description="How you fundamentally relate to this agency over the long arc (5-10+ years)" 
              status="Not Started"
              isOpen={openSection === 'ultimate'}
              onToggle={() => toggleSection('ultimate')}
            />
            {openSection === 'ultimate' && <UltimateVisionForm />}
          </div>
        </div>

        {/* Summary Panel */}
        <div className="w-full lg:w-1/4 lg:sticky lg:top-24 space-y-6">
          <div className="space-y-4">
            <h4 className="text-sm font-black text-slate-900 uppercase tracking-widest px-1">Your Declared Direction</h4>
            <p className="text-[11px] text-slate-400 font-medium px-1 leading-tight">Updates as you complete each horizon. Use these snapshots to align your current decisions.</p>
          </div>

          <div className="space-y-4">
            <SummaryCard title="12-Month Reality" status="empty">
              Complete the 12-month horizon to see your near-term direction.
            </SummaryCard>

            <SummaryCard title="18-36 Month Reality" status="empty">
              Complete the mid-term horizon to see your transitional state.
            </SummaryCard>

            <SummaryCard title="3-5 Year Reality" status="empty">
              Complete the long-term horizon to see your destination state.
            </SummaryCard>

            <div className="bg-slate-900 rounded-2xl p-5 space-y-4 shadow-xl">
              <h5 className="text-[11px] font-black uppercase tracking-widest text-slate-400">Key Tensions & Patterns</h5>
              <div className="text-xs text-slate-500 italic text-center py-4">
                Complete at least 2 horizons to see emerging strategic patterns.
              </div>
              
              <div className="pt-4 border-t border-slate-800">
                <button className="w-full flex items-center justify-center space-x-2 py-2.5 bg-slate-800 text-slate-400 text-[10px] font-bold uppercase rounded-lg cursor-not-allowed group">
                  <svg className="w-3.5 h-3.5 text-amber-500" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                  <span>Generate Full Synthesis</span>
                </button>
                <p className="text-[9px] text-slate-600 text-center mt-2 font-bold uppercase tracking-tighter">Available in Pro Tier</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClarityCompassPage;
