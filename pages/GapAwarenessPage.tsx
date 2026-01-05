
import React, { useState } from 'react';

const SectionHeader: React.FC<{ title: string; icon?: React.ReactNode }> = ({ title, icon }) => (
  <div className="flex items-center space-x-3 mb-6">
    {icon && <div className="text-slate-400">{icon}</div>}
    <h2 className="text-xl font-black text-slate-900 uppercase tracking-widest">{title}</h2>
  </div>
);

const TensionCard: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
    <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-3 border-b border-slate-50 pb-2">
      {title}
    </h3>
    <p className="text-sm text-slate-600 leading-relaxed font-medium">
      {children}
    </p>
  </div>
);

const PressureCard: React.FC<{ 
  title: string; 
  badge: string; 
  badgeColor: 'green' | 'yellow' | 'orange'; 
  children: React.ReactNode;
  context?: string;
}> = ({ title, badge, badgeColor, children, context }) => {
  const colorMap = {
    green: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    yellow: 'bg-amber-50 text-amber-600 border-amber-100',
    orange: 'bg-rose-50 text-rose-600 border-rose-100'
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col md:flex-row md:items-start justify-between gap-4">
      <div className="space-y-2">
        <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400">{title}</h3>
        <p className="text-sm text-slate-900 font-bold leading-snug">{children}</p>
        {context && <p className="text-[11px] text-slate-400 font-medium italic">{context}</p>}
      </div>
      <div className={`shrink-0 self-start px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${colorMap[badgeColor]}`}>
        {badge}
      </div>
    </div>
  );
};

const GapAwarenessPage: React.FC = () => {
  const [ladderCompleted, setLadderCompleted] = useState(false);

  return (
    <div className="max-w-[900px] mx-auto pb-24 animate-in fade-in duration-700">
      {/* Page Header */}
      <div className="mb-16">
        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Strategic Synthesis</h1>
        <p className="mt-2 text-lg text-slate-500 font-medium">Understanding the complete picture</p>
        <p className="mt-6 text-slate-600 text-base leading-relaxed max-w-2xl">
          This synthesis weaves together everything you've shared about where you are, where you're headed, and what you're optimizing for. It surfaces natural tensions and structural pressures—not as problems to fix, but as design constraints to understand before you plan.
        </p>
      </div>

      <div className="space-y-20">
        {/* SECTION 1: Current Operating Picture */}
        <section>
          <SectionHeader 
            title="Your Current Operating Picture" 
            icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>}
          />
          <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm">
            <p className="text-lg text-slate-700 leading-relaxed font-medium">
              Today, your agency operates at mid-scale with a focused team and a balanced client portfolio. As a Manager, you're closely involved in coordinating work, resolving issues, and ensuring quality throughout delivery. Your natural operating style as a Strategist shows up in how you navigate tradeoffs and bridge vision with execution. The business extends beyond you but still relies significantly on your oversight and judgment. Day-to-day operations are functional, though meaningful founder involvement remains central to momentum and outcomes.
            </p>
          </div>
        </section>

        {/* SECTION 2: Declared Direction */}
        <section>
          <SectionHeader 
            title="Declared Direction" 
            icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 5l7 7-7 7M5 5l7 7-7 7" /></svg>}
          />
          <div className="bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden flex flex-col">
            <div className="p-8 border-b border-slate-50 bg-slate-50/30">
              <p className="text-xl font-bold text-slate-900">
                You're moving toward a business that operates with greater consistency, expanded capacity, and reduced founder dependency.
              </p>
            </div>
            
            <div className="divide-y divide-slate-50">
              <div className="p-8 flex items-start space-x-6">
                <div className="shrink-0 flex flex-col items-center">
                  <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 font-black text-xs">12M</div>
                  <div className="w-px h-full bg-slate-100 mt-2"></div>
                </div>
                <div>
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Near Term</h4>
                  <p className="text-slate-700 font-medium">The business stabilizes operationally, revenue grows modestly, and early leadership support reduces day-to-day coordination burden.</p>
                </div>
              </div>

              <div className="p-8 flex items-start space-x-6">
                <div className="shrink-0 flex flex-col items-center">
                  <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600 font-black text-xs">36M</div>
                  <div className="w-px h-full bg-slate-100 mt-2"></div>
                </div>
                <div>
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Mid Term</h4>
                  <p className="text-slate-700 font-medium">Team structure matures with clear roles and distributed decision-making, allowing the business to function more independently of founder oversight.</p>
                </div>
              </div>

              <div className="p-8 flex items-start space-x-6">
                <div className="shrink-0">
                  <div className="w-10 h-10 bg-violet-50 rounded-xl flex items-center justify-center text-violet-600 font-black text-xs">5Y</div>
                </div>
                <div>
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Long Term</h4>
                  <p className="text-slate-700 font-medium">The agency operates as a well-structured organization with established systems, professional leadership, and optionality for the founder's future role.</p>
                </div>
              </div>
            </div>

            <div className="p-8 bg-slate-50/50 border-t border-slate-50 italic">
              <p className="text-slate-600 font-medium">
                This trajectory reflects an intentional shift from hands-on coordination toward strategic oversight and organizational stewardship.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 3: Emergent Tension */}
        <section>
          <SectionHeader 
            title="Emergent Tension" 
            icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" /></svg>}
          />
          <p className="text-slate-600 mb-8 font-medium italic">
            When current reality and future direction are viewed together, certain points of tension naturally emerge. These aren't signals of misalignment—they're signs of transition.
          </p>
          <div className="space-y-4">
            <TensionCard title="Role Transition">
              As the business moves toward greater operational independence, your current role as Manager will be asked to shift in meaningful ways. The coordination and oversight that define your current contribution will need to distribute across emerging leadership.
            </TensionCard>
            <TensionCard title="Structural Evolution">
              Your declared direction implies a business architecture that differs from how the agency currently operates. Systems, processes, and decision flows will need to mature alongside growth.
            </TensionCard>
            <TensionCard title="Pace & Capacity">
              The growth trajectory you've described introduces sustained demand on both delivery capacity and organizational bandwidth. Maintaining momentum will require intentional attention to both efficiency and expansion.
            </TensionCard>
          </div>
          <p className="mt-8 text-center text-slate-400 text-sm font-medium">
            The presence of tension doesn't mean the vision is unrealistic—it means the system will need to evolve to support it.
          </p>
        </section>

        {/* SECTION 4: Structural Pressure */}
        <section>
          <SectionHeader 
            title="Structural Pressure" 
            icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>}
          />
          <p className="text-slate-600 mb-8 font-medium italic">
            Here's what your growth direction implies structurally—based on the inputs you provided.
          </p>
          <div className="space-y-4">
            <PressureCard title="GROWTH PACE" badge="Moderate Pressure" badgeColor="yellow">
              This target implies sustained acceleration across pipeline and delivery. The key pressure is consistency over bursts.
            </PressureCard>
            <PressureCard title="CAPACITY REQUIREMENTS" badge="Meaningful Change Needed" badgeColor="orange" context="Industry benchmark: $180k-220k per FTE">
              Reaching this target likely requires expanding team capacity or improving revenue efficiency per team member.
            </PressureCard>
            <PressureCard title="RETENTION SENSITIVITY" badge="Moderate" badgeColor="yellow">
              A meaningful portion of growth effort goes toward maintaining baseline revenue. Client retention becomes increasingly important to net progress.
            </PressureCard>
            <PressureCard title="PROFITABILITY CONTEXT" badge="Adequate Margins" badgeColor="green">
              Current margin posture provides room to invest in growth infrastructure with operational discipline.
            </PressureCard>
          </div>
          <p className="mt-8 text-center text-slate-400 text-sm font-medium">
            These pressures aren't warnings—they're design constraints you can plan around.
          </p>
        </section>

        {/* SECTION 5: Why This Matters */}
        <section className="py-12">
          <div className="bg-slate-900 rounded-[3rem] p-12 md:p-16 text-white shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px] -mr-48 -mt-48 transition-opacity duration-1000 group-hover:opacity-100 opacity-50"></div>
            
            <div className="relative space-y-8 max-w-2xl mx-auto text-center">
              <h2 className="text-2xl font-black uppercase tracking-[0.2em] text-blue-400">Why This Matters</h2>
              <div className="space-y-6 text-lg md:text-xl font-medium leading-relaxed opacity-90">
                <p>
                  Nothing you're seeing here is a warning. It's a description of what growth asks for when it's taken seriously.
                </p>
                <p>
                  Growth always creates constraints. Pressure isn't a sign of being unready—it's a sign of ambition meeting reality. The difference between frustration and progress often comes down to seeing these tensions clearly before you try to act on them.
                </p>
                <p>
                  Clarity doesn't force a decision. It simply gives you more control over the ones you'll eventually make.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 6: Stage Calibration (Conditional) */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <SectionHeader 
              title="Stage Context" 
              icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>}
            />
            {/* Demo Toggle */}
            <button 
              onClick={() => setLadderCompleted(!ladderCompleted)}
              className="px-3 py-1 bg-slate-100 hover:bg-slate-200 text-[10px] font-black uppercase tracking-tighter text-slate-400 rounded-lg transition-colors border border-slate-200"
            >
              Demo: Toggle Stage {ladderCompleted ? 'Incomplete' : 'Complete'}
            </button>
          </div>

          {!ladderCompleted ? (
            <div className="bg-white border-2 border-dashed border-slate-200 rounded-3xl p-12 text-center space-y-4">
              <div className="w-12 h-12 bg-slate-50 text-slate-300 rounded-full flex items-center justify-center mx-auto mb-2">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
              </div>
              <h3 className="text-lg font-bold text-slate-900">Stage Context Available</h3>
              <p className="text-sm text-slate-500 max-w-md mx-auto leading-relaxed">
                Agency stage adds an important layer of context to everything you've just seen. Once you complete the AE Ladder assessment, this section will help interpret your vision, operating posture, and growth pressure through the lens of where your agency is today.
              </p>
              <div className="pt-4">
                <button className="px-6 py-2.5 bg-blue-600 text-white text-sm font-bold rounded-xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-100">
                  Take AE Ladder Assessment
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm space-y-6 animate-in zoom-in-95 duration-500">
              <div className="flex items-center space-x-3">
                <div className="px-3 py-1 bg-amber-50 text-amber-700 rounded-full text-[10px] font-black uppercase border border-amber-100">
                  Stage Context: Striving
                </div>
              </div>
              <div className="space-y-4">
                <p className="text-lg text-slate-700 font-medium leading-relaxed">
                  At the Striving stage, agencies are typically navigating the gap between founder-driven momentum and organizational capacity. The pressures you're experiencing—particularly around role transition and structural evolution—are characteristic of this stage. Your vision implies a shift toward the Thriving stage, where systems and leadership increasingly carry what you currently manage personally.
                </p>
                <p className="text-base text-slate-500 font-medium italic">
                  This is where stage-aware planning becomes valuable—not to change your vision, but to sequence it.
                </p>
              </div>
            </div>
          )}
        </section>
      </div>

      <div className="mt-24 pt-12 border-t border-slate-100 flex flex-col items-center">
        <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mb-4">Complete Your Strategic Picture</p>
        <div className="flex items-center space-x-4">
          <button className="px-8 py-3 bg-slate-100 text-slate-600 font-bold rounded-xl hover:bg-slate-200 transition-colors">
            Export Synthesis PDF
          </button>
          <button className="px-8 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-colors shadow-xl shadow-blue-100">
            Proceed to Action Items
          </button>
        </div>
      </div>
    </div>
  );
};

export default GapAwarenessPage;
