
import React, { useState } from 'react';

const Field: React.FC<{ label: string; required?: boolean; helper?: string; children: React.ReactNode }> = ({ label, required, helper, children }) => (
  <div className="space-y-1.5">
    <label className="block text-sm font-semibold text-slate-700">
      {label} {required && <span className="text-rose-500">*</span>}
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

const TextArea: React.FC<React.TextareaHTMLAttributes<HTMLTextAreaElement>> = (props) => (
  <textarea
    {...props}
    className="w-full px-4 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder:text-slate-400 min-h-[80px]"
  />
);

const AgencySnapshotPage: React.FC = () => {
  const [trackUtilization, setTrackUtilization] = useState(false);
  const [pmSystem, setPmSystem] = useState('');
  const [financeMethod, setFinanceMethod] = useState('');
  const [salesMotion, setSalesMotion] = useState('');

  return (
    <div className="max-w-4xl mx-auto pb-20 animate-in fade-in duration-500">
      {/* Header Section */}
      <div className="mb-10">
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Agency Snapshot</h1>
        <p className="mt-2 text-slate-600 font-medium italic">
          Your current-state baseline — no judgment, just clarity.
        </p>
        <p className="mt-4 text-sm text-slate-500 bg-slate-100/50 inline-block px-4 py-2 rounded-lg border border-slate-100">
          Use ranges where exact numbers feel unnecessary. This should take 5-10 minutes.
        </p>
      </div>

      <div className="space-y-8">
        {/* Subsection A: Business Identity & Positioning */}
        <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 bg-slate-50/30 flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">Business Identity & Positioning</h3>
              <p className="text-xs text-slate-500 font-medium">Who you are and what world you operate in</p>
            </div>
          </div>
          <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <Field label="Agency Name" required>
              <Input placeholder="Enter your agency name" />
            </Field>
            <Field label="Agency Website">
              <Input type="url" placeholder="https://youragency.com" />
            </Field>
            <Field label="Primary Industry Focus">
              <Select defaultValue="">
                <option value="" disabled>Select primary industry</option>
                <option value="tech">Technology</option>
                <option value="healthcare">Healthcare</option>
                <option value="finance">Finance</option>
                <option value="ecommerce">E-commerce</option>
                <option value="realestate">Real Estate</option>
              </Select>
            </Field>
            <Field label="Secondary Industry Focus" helper="Optional">
              <Input placeholder="Add up to 3 secondary industries (comma separated)" />
            </Field>
            <Field label="Primary ICP / Client Type">
              <Select defaultValue="">
                <option value="" disabled>Select client type</option>
                <option value="smb">SMB</option>
                <option value="mid">Mid-market</option>
                <option value="ent">Enterprise</option>
                <option value="personal">Creator/Personal Brand</option>
              </Select>
            </Field>
            <Field label="ICP Notes" helper="Optional">
              <Input placeholder="Any nuance about your ideal client" />
            </Field>
            <Field label="Primary Service Category">
              <Select defaultValue="">
                <option value="" disabled>Select primary service</option>
                <option value="paid">Paid Media</option>
                <option value="creative">Creative</option>
                <option value="brand">Brand</option>
                <option value="web">Web/Dev</option>
                <option value="seo">SEO</option>
                <option value="strategy">Strategy</option>
              </Select>
            </Field>
            <Field label="Services Offered">
              <Input placeholder="Select all services (comma separated tags)" />
            </Field>
            <Field label="Primary Delivery Model">
              <Select defaultValue="">
                <option value="" disabled>Select delivery model</option>
                <option value="retainer">Retainer</option>
                <option value="project">Project</option>
                <option value="hybrid">Hybrid</option>
                <option value="perf">Performance</option>
                <option value="other">Other</option>
              </Select>
            </Field>
            <Field label="Engagement Structure">
              <Input placeholder="Select engagement types (e.g. Monthly, Fixed-scope)" />
            </Field>
            <Field label="Geographic Market">
              <Select defaultValue="">
                <option value="us">US</option>
                <option value="ca">Canada</option>
                <option value="uk">UK/EU</option>
                <option value="global">Global</option>
                <option value="other">Other</option>
              </Select>
            </Field>
            <div className="md:col-span-2">
              <Field label="Positioning / Category Statement" helper="Optional">
                <TextArea placeholder="Optional: Describe your positioning (e.g., 'We're the X for Y')" />
              </Field>
            </div>
          </div>
        </section>

        {/* Subsection B: Financial Snapshot */}
        <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 bg-slate-50/30 flex items-center space-x-3">
            <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">Financial Snapshot</h3>
              <p className="text-xs text-slate-500 font-medium">Scale and economic health — ranges are fine</p>
            </div>
          </div>
          <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <Field label="Reporting Currency">
              <Select defaultValue="usd">
                <option value="usd">USD</option>
                <option value="cad">CAD</option>
                <option value="gbp">GBP</option>
                <option value="eur">EUR</option>
                <option value="aud">AUD</option>
              </Select>
            </Field>
            <Field label="Annual Revenue (Range)">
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
            <Field label="AGI (Agency Gross Income) Range" helper="Optional - if different from revenue">
              <Select defaultValue="">
                <option value="" disabled>Select AGI range</option>
                <option value="0-250">$0-250K</option>
                <option value="250-500">$250K-500K</option>
                <option value="500-1m">$500K-1M</option>
                <option value="1m-2m">$1M-2M</option>
                <option value="2m-5m">$2M-5M</option>
                <option value="5m-10m">$5M-10M</option>
                <option value="10m+">$10M+</option>
              </Select>
            </Field>
            <Field label="Profit Margin (Range)">
              <Select defaultValue="">
                <option value="" disabled>Select margin range</option>
                <option value="0-10">0-10%</option>
                <option value="10-20">10-20%</option>
                <option value="20-30">20-30%</option>
                <option value="30-40">30-40%</option>
                <option value="40+">40%+</option>
              </Select>
            </Field>
            <Field label="Active Client Count (Range)">
              <Select defaultValue="">
                <option value="" disabled>Select client count</option>
                <option value="1-5">1-5</option>
                <option value="6-10">6-10</option>
                <option value="11-20">11-20</option>
                <option value="21-50">21-50</option>
                <option value="51-100">51-100</option>
                <option value="100+">100+</option>
              </Select>
            </Field>
            <Field label="Average Client Value (Range)" helper="Optional">
              <Select defaultValue="">
                <option value="" disabled>Select ACV range</option>
                {/* Fixed literal '<' in JSX to avoid parser confusion */}
                <option value="low">&lt; $1k/mo</option>
                <option value="med">$1k-5k/mo</option>
                <option value="high">$5k-15k/mo</option>
                <option value="vhigh">$15k+/mo</option>
              </Select>
            </Field>
            <Field label="Client Concentration">
              <Select defaultValue="">
                <option value="" disabled>How concentrated is your revenue?</option>
                <option value="top1">Top client {'>'} 50%</option>
                <option value="top3">Top 3 clients {'>'} 50%</option>
                <option value="distributed">Well distributed</option>
              </Select>
            </Field>
            <Field label="Revenue Trend">
              <Select defaultValue="">
                <option value="growing">Growing</option>
                <option value="flat">Flat</option>
                <option value="declining">Declining</option>
                <option value="unsure">Unsure</option>
              </Select>
            </Field>
            <Field label="Revenue Mix: Retainer vs Project" helper="Optional - skip if not relevant">
              <div className="flex space-x-2">
                <Input type="number" placeholder="% Retainer" />
                <Input type="number" placeholder="% Project" />
              </div>
            </Field>
            <Field label="Owner Compensation Style" helper="Optional">
              <Select defaultValue="">
                <option value="" disabled>Select comp style</option>
                <option value="salary">Fixed salary</option>
                <option value="profit">Variable/profit-based</option>
                <option value="reinvest">Reinvest most</option>
                <option value="mixed">Mixed</option>
              </Select>
            </Field>
            <Field label="Cash Reserve" helper="Optional">
              <Select defaultValue="">
                <option value="" disabled>Select reserve level</option>
                {/* Fixed literal '<' in JSX to avoid parser confusion */}
                <option value="<1 month">&lt; 1 month</option>
                <option value="1-3">1-3 months</option>
                <option value="3-6">3-6 months</option>
                <option value="6+">6+ months</option>
              </Select>
            </Field>
          </div>
        </section>

        {/* Subsection C: Team & Delivery Structure */}
        <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 bg-slate-50/30 flex items-center space-x-3">
            <div className="w-10 h-10 bg-violet-100 text-violet-600 rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">Team & Delivery Structure</h3>
              <p className="text-xs text-slate-500 font-medium">How your agency produces value</p>
            </div>
          </div>
          <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <Field label="Team Size (FTE) Range">
              <Select defaultValue="">
                <option value="" disabled>Select team size</option>
                <option value="solo">Just me</option>
                <option value="2-5">2-5</option>
                <option value="6-10">6-10</option>
                <option value="11-20">11-20</option>
                <option value="21-50">21-50</option>
                <option value="51+">51+</option>
              </Select>
            </Field>
            <Field label="Contractor Count (Range)" helper="Optional">
              <Select defaultValue="">
                <option value="" disabled>Select contractor count</option>
                <option value="none">None</option>
                <option value="1-3">1-3</option>
                <option value="4-7">4-7</option>
                <option value="8+">8+</option>
              </Select>
            </Field>
            <Field label="Delivery vs Non-Delivery Split">
              <Select defaultValue="">
                <option value="" disabled>Select split</option>
                <option value="mostly_del">Mostly delivery</option>
                <option value="balanced">Balanced</option>
                <option value="mostly_non">Mostly non-delivery</option>
                <option value="unsure">Unsure</option>
              </Select>
            </Field>
            <Field label="Do you track utilization?">
              <div className="flex items-center space-x-6 h-10">
                <label className="inline-flex items-center cursor-pointer">
                  <input type="radio" name="utilization" className="w-4 h-4 text-blue-600" checked={trackUtilization} onChange={() => setTrackUtilization(true)} />
                  <span className="ml-2 text-sm text-slate-700 font-medium">Yes</span>
                </label>
                <label className="inline-flex items-center cursor-pointer">
                  <input type="radio" name="utilization" className="w-4 h-4 text-blue-600" checked={!trackUtilization} onChange={() => setTrackUtilization(false)} />
                  <span className="ml-2 text-sm text-slate-700 font-medium">No</span>
                </label>
              </div>
            </Field>
            {trackUtilization && (
              <Field label="Utilization Rate">
                <Select defaultValue="">
                  <option value="" disabled>Select utilization range</option>
                  {/* Fixed literal '<' in JSX to avoid parser confusion */}
                  <option value="<50">&lt; 50%</option>
                  <option value="50-60">50-60%</option>
                  <option value="60-70">60-70%</option>
                  <option value="70-80">70-80%</option>
                  <option value="80+">80%+</option>
                </Select>
              </Field>
            )}
            <Field label="Delivery/Pod Model">
              <Select defaultValue="">
                <option value="" disabled>Select delivery model</option>
                <option value="solo">Solo execution</option>
                <option value="pods">Team pods</option>
                <option value="hybrid">Hybrid</option>
                <option value="roles">Specialized roles</option>
                <option value="unsure">Unsure</option>
              </Select>
            </Field>
            <Field label="Founder Time Allocation">
              <Select defaultValue="">
                <option value="" disabled>Where do you spend most time?</option>
                <option value="client">Mostly client work</option>
                <option value="mix">Mix of clients + ops</option>
                <option value="ops">Mostly operations</option>
                <option value="sales">Mostly sales/strategy</option>
              </Select>
            </Field>
            <Field label="Key Leadership Roles Present" helper="Optional">
              <Input placeholder="COO, CFO, Strategy Lead, etc (comma separated)" />
            </Field>
          </div>
        </section>

        {/* Subsection D: Operating Context */}
        <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 bg-slate-50/30 flex items-center space-x-3">
            <div className="w-10 h-10 bg-amber-100 text-amber-600 rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">Operating Context</h3>
              <p className="text-xs text-slate-500 font-medium">How you work and what shapes your decisions</p>
            </div>
          </div>
          <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <Field label="Team Location Model">
              <Select defaultValue="remote">
                <option value="remote">Fully remote</option>
                <option value="hybrid">Hybrid</option>
                <option value="in-person">In-person</option>
                <option value="mixed">Mixed/distributed</option>
              </Select>
            </Field>
            <Field label="Primary Sales Motion">
              <Select value={salesMotion} onChange={(e) => setSalesMotion(e.target.value)}>
                <option value="" disabled>Select primary sales approach</option>
                <option value="inbound">Inbound leads</option>
                <option value="outbound">Outbound</option>
                <option value="referrals">Referrals</option>
                <option value="partners">Partnerships</option>
                <option value="mixed">Mixed</option>
                <option value="other">Other</option>
              </Select>
              {salesMotion === 'other' && <Input placeholder="Specify other sales motion" className="mt-2" />}
            </Field>
            <Field label="Primary Pipeline Constraint">
              <Select defaultValue="">
                <option value="" disabled>What limits growth most?</option>
                <option value="leads">Lead generation</option>
                <option value="sales">Sales capacity</option>
                <option value="delivery">Delivery capacity</option>
                <option value="cash">Cash flow</option>
                <option value="none">None currently</option>
              </Select>
            </Field>
            <Field label="Sales Cycle Length">
              <Select defaultValue="">
                <option value="" disabled>Typical sales cycle</option>
                {/* Fixed literal '<' in JSX to avoid parser confusion */}
                <option value="<1 week">&lt; 1 week</option>
                <option value="1-4">1-4 weeks</option>
                <option value="1-3m">1-3 months</option>
                <option value="3-6m">3-6 months</option>
                <option value="6m+">6+ months</option>
              </Select>
            </Field>
            <Field label="Delivery Complexity">
              <Select defaultValue="mod">
                <option value="simple">Simple/templated</option>
                <option value="mod">Moderate</option>
                <option value="complex">Complex/custom</option>
                <option value="varies">Varies widely</option>
              </Select>
            </Field>
            <Field label="Tooling Maturity">
              <Select defaultValue="some">
                <option value="basic">Basic/manual</option>
                <option value="some">Some tools</option>
                <option value="well">Well-integrated</option>
                <option value="sophisticated">Sophisticated</option>
              </Select>
            </Field>
            <Field label="Primary Project Management System">
              <Select value={pmSystem} onChange={(e) => setPmSystem(e.target.value)}>
                <option value="" disabled>Select PM system</option>
                <option value="asana">Asana</option>
                <option value="clickup">ClickUp</option>
                <option value="monday">Monday</option>
                <option value="notion">Notion</option>
                <option value="spreadsheets">Spreadsheets</option>
                <option value="other">Other</option>
              </Select>
              {pmSystem === 'other' && <Input placeholder="Specify PM system" className="mt-2" />}
            </Field>
            <Field label="Primary Financial Tracking Method">
              <Select value={financeMethod} onChange={(e) => setFinanceMethod(e.target.value)}>
                <option value="" disabled>Select tracking method</option>
                <option value="accounting">Accounting software</option>
                <option value="spreadsheets">Spreadsheets</option>
                <option value="pro">Bookkeeper/CFO</option>
                <option value="minimal">Minimal tracking</option>
                <option value="other">Other</option>
              </Select>
              {financeMethod === 'other' && <Input placeholder="Specify tracking method" className="mt-2" />}
            </Field>
          </div>
        </section>
      </div>

      {/* Footer Section */}
      <div className="mt-12 pt-8 border-t border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-slate-500 font-medium italic order-2 md:order-1">
          Your snapshot will auto-save as you go.
        </p>
        <div className="flex items-center space-x-4 order-1 md:order-2">
          <button className="px-6 py-2.5 text-slate-600 font-bold hover:bg-slate-100 rounded-xl transition-colors">
            Save Progress
          </button>
          <button className="px-8 py-2.5 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-all shadow-md shadow-blue-200">
            Complete Snapshot
          </button>
        </div>
      </div>
    </div>
  );
};

export default AgencySnapshotPage;
