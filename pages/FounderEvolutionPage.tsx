
import React, { useState } from 'react';

interface QuestionProps {
  label: string;
  options: string[];
  name: string;
}

const Question: React.FC<QuestionProps> = ({ label, options, name }) => (
  <div className="py-6 border-b border-slate-100 last:border-0 group">
    <p className="text-base font-medium text-slate-800 mb-4 group-hover:text-blue-900 transition-colors">
      {label}
    </p>
    <div className="flex flex-wrap gap-4">
      {options.map((option) => (
        <label key={option} className="flex items-center space-x-2 cursor-pointer group/opt">
          <div className="relative flex items-center justify-center">
            <input 
              type="radio" 
              name={name} 
              className="peer appearance-none w-5 h-5 border-2 border-slate-200 rounded-full checked:border-blue-600 transition-all"
            />
            <div className="absolute w-2.5 h-2.5 rounded-full bg-blue-600 scale-0 peer-checked:scale-100 transition-transform"></div>
          </div>
          <span className="text-sm text-slate-600 group-checked/opt:text-blue-600 font-medium">
            {option}
          </span>
        </label>
      ))}
    </div>
  </div>
);

const FounderEvolutionPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  // Example result states for the scaffold demo
  const [identityResult, setIdentityResult] = useState<'Practitioner' | 'Manager' | 'CEO' | 'Advisor' | 'Investor'>('Manager');
  const [typeResult, setTypeResult] = useState<'Visionary' | 'Strategist' | 'Operator'>('Strategist');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In the actual app, this would calculate scores. For now, it just toggles the UI.
    setSubmitted(true);
  };

  return (
    <div className="max-w-7xl mx-auto pb-20 animate-in fade-in duration-700">
      <div className="flex flex-col lg:flex-row gap-12 items-start">
        
        {/* LEFT ZONE: QUESTION STACK */}
        <div className="flex-1 w-full lg:w-[65%]">
          <div className="mb-10">
            <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Founder Evolution</h1>
            <p className="mt-2 text-lg text-slate-500 font-medium italic">Understand how you currently show up in your business</p>
            
            <div className="mt-6 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
              <p className="text-slate-600 leading-relaxed">
                This quick assessment helps identify your current founder role and operating style. There are no right or wrong answers—just an honest snapshot of how you tend to operate today.
              </p>
              <div className="mt-4 flex items-center space-x-3 text-xs font-bold uppercase tracking-widest text-slate-400">
                <span>Takes about 3 minutes</span>
                <span className="text-slate-200">|</span>
                <span>13 questions</span>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-12">
            {/* Section 1: Founder Identity */}
            <section className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="px-8 py-6 border-b border-slate-100 bg-slate-50/30">
                <h2 className="text-xl font-bold text-slate-900">Your Founder Role</h2>
                <p className="text-sm text-slate-500 font-medium">These questions explore where you spend your time and how responsibility flows</p>
              </div>
              <div className="p-8">
                <Question 
                  name="q1"
                  label="1. When work quality or client outcomes are at risk, I personally step in to do or directly address the work."
                  options={["Often", "Sometimes", "Rarely"]}
                />
                <Question 
                  name="q2"
                  label="2. A meaningful portion of the value clients receive comes directly from my personal expertise or contribution."
                  options={["Yes", "In some cases", "No"]}
                />
                <Question 
                  name="q3"
                  label="3. Most days, my attention is focused on coordinating people, resolving issues, and keeping work moving forward."
                  options={["Yes", "Some days", "Rarely"]}
                />
                <Question 
                  name="q4"
                  label="4. Operational decisions frequently come to me for review or approval before moving forward."
                  options={["Most of the time", "Occasionally", "Rarely"]}
                />
                <Question 
                  name="q5"
                  label="5. My primary contribution to the business is setting direction, priorities, and making high-level decisions."
                  options={["Yes", "Sometimes", "No"]}
                />
                <Question 
                  name="q6"
                  label="6. I influence outcomes mainly through guidance and perspective rather than by owning decisions or execution."
                  options={["Yes", "Occasionally", "Rarely"]}
                />
                <Question 
                  name="q7"
                  label="7. I relate to the business primarily through its results and outcomes rather than through day-to-day leadership or operations."
                  options={["Yes", "In part", "No"]}
                />
              </div>
            </section>

            {/* Section 2: Founder Type */}
            <section className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="px-8 py-6 border-b border-slate-100 bg-slate-50/30">
                <h2 className="text-xl font-bold text-slate-900">Your Operating Style</h2>
                <p className="text-sm text-slate-500 font-medium">These questions explore how you naturally show up and where you prefer to engage</p>
              </div>
              <div className="p-8">
                <Question 
                  name="q8"
                  label="8. I naturally talk with the team about where we're going, what we're building toward, and what's possible next."
                  options={["Often", "Sometimes", "Rarely"]}
                />
                <Question 
                  name="q9"
                  label="9. I'm most energized when I'm helping people see the bigger picture and how their work fits into it."
                  options={["Yes", "In some cases", "No"]}
                />
                <Question 
                  name="q10"
                  label="10. I prefer to be close to the work—seeing it happen, jumping in when needed, and working through issues alongside the team."
                  options={["Yes", "Sometimes", "No"]}
                />
                <Question 
                  name="q11"
                  label="11. I feel most useful when I'm actively involved in solving day-to-day problems as they come up."
                  options={["Often", "Sometimes", "Rarely"]}
                />
                <Question 
                  name="q12"
                  label="12. I tend to create momentum by coordinating people, priorities, and resources so things move in the right order."
                  options={["Yes", "In some cases", "No"]}
                />
                <Question 
                  name="q13"
                  label="13. When things get complex, I naturally step into a role of sorting through options and helping decide what should happen next."
                  options={["Often", "Sometimes", "Rarely"]}
                />
              </div>
            </section>

            <div className="flex flex-col items-center space-y-4 pt-4">
              <button 
                type="submit"
                className="px-12 py-4 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 transition-all shadow-xl shadow-blue-100 transform active:scale-95"
              >
                Complete Assessment
              </button>
              <p className="text-sm text-slate-400 font-medium italic">
                Your results will appear on the right
              </p>
            </div>
          </form>
        </div>

        {/* RIGHT ZONE: CONTEXT/RESULTS PANEL */}
        <div className="w-full lg:w-[35%] lg:sticky lg:top-24">
          {!submitted ? (
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden p-8 space-y-8 animate-in fade-in duration-500">
              <div className="flex items-center space-x-3 pb-4 border-b border-slate-50">
                <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h4 className="text-xl font-bold text-slate-900">About This Assessment</h4>
              </div>

              <div className="space-y-6">
                <div className="space-y-2">
                  <h5 className="text-[10px] font-black uppercase tracking-widest text-slate-400">What This Is</h5>
                  <p className="text-sm text-slate-600 leading-relaxed font-medium">
                    This assessment identifies how you currently operate within your business—both your functional role and your natural operating style.
                  </p>
                </div>

                <div className="space-y-2">
                  <h5 className="text-[10px] font-black uppercase tracking-widest text-slate-400">What This Isn't</h5>
                  <p className="text-sm text-slate-600 leading-relaxed font-medium">
                    This isn't about right or wrong roles. Each role and style has a place. This is simply a snapshot of how you tend to show up today.
                  </p>
                </div>

                <div className="space-y-2">
                  <h5 className="text-[10px] font-black uppercase tracking-widest text-slate-400">What Happens Next</h5>
                  <p className="text-sm text-slate-600 leading-relaxed font-medium">
                    You'll receive two insights: your Founder Identity (role stage) and your Founder Type (operating orientation). These become more meaningful when viewed alongside your agency stage and strategic direction.
                  </p>
                </div>
              </div>

              {/* Dev Note/Preview Toggle */}
              <div className="pt-6 border-t border-slate-50">
                <button 
                  onClick={() => setSubmitted(true)}
                  className="w-full text-[10px] font-bold uppercase tracking-widest text-slate-300 hover:text-blue-400 transition-colors text-center"
                >
                  (Dev: Click to preview results state)
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
              <div className="bg-slate-900 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl -mr-16 -mt-16"></div>
                
                <h4 className="text-xl font-bold text-white mb-8">Your Founder Snapshot</h4>

                <div className="space-y-10">
                  {/* RESULT BLOCK 1: FOUNDER IDENTITY */}
                  <div className="space-y-4">
                    <h5 className="text-[10px] font-black uppercase tracking-widest text-slate-500">Founder Identity</h5>
                    <div className="flex items-center space-x-3">
                      <div className="px-4 py-2 bg-blue-600 text-white rounded-xl text-lg font-black tracking-tight">
                        {identityResult}
                      </div>
                    </div>
                    <p className="text-sm text-slate-300 leading-relaxed font-medium opacity-90">
                      {identityResult === 'Practitioner' && "You are deeply embedded in the work. As a Practitioner, you are closely involved in delivering client work and solving problems firsthand."}
                      {identityResult === 'Manager' && "You are coordinating people and outcomes. As a Manager, your focus shifts from doing the work to ensuring the work gets done."}
                      {identityResult === 'CEO' && "You are directing the organization. As a CEO, your primary role is setting direction and making decisions that shape the business as a whole."}
                      {identityResult === 'Advisor' && "You are guiding rather than operating. As an Advisor, you influence the business through perspective, counsel, and selective involvement."}
                      {identityResult === 'Investor' && "You are an owner, not an operator. As an Investor, your relationship to the business is primarily ownership-based."}
                    </p>
                  </div>

                  {/* RESULT BLOCK 2: FOUNDER TYPE */}
                  <div className="space-y-4">
                    <h5 className="text-[10px] font-black uppercase tracking-widest text-slate-500">Founder Type</h5>
                    <div className="flex items-center space-x-3">
                      <div className="px-4 py-2 bg-indigo-600 text-white rounded-xl text-lg font-black tracking-tight">
                        {typeResult}
                      </div>
                    </div>
                    <p className="text-sm text-slate-300 leading-relaxed font-medium opacity-90">
                      {typeResult === 'Visionary' && "You are drawn toward possibility, direction, and what could exist next. Your attention naturally gravitates toward future opportunities."}
                      {typeResult === 'Strategist' && "You are drawn toward problem-solving, synthesis, and decision-making. You naturally sit between vision and execution."}
                      {typeResult === 'Operator' && "You are drawn toward execution, systems, and tangible progress. Your focus naturally centers on how work gets done."}
                    </p>
                  </div>
                </div>

                {/* Interpretive Bridge */}
                <div className="mt-12 pt-8 border-t border-slate-800 space-y-4">
                  <h5 className="text-[10px] font-black uppercase tracking-widest text-slate-500">What This Means</h5>
                  <p className="text-xs text-slate-400 font-medium leading-relaxed italic">
                    This snapshot describes how you tend to operate today. When combined with your agency's growth stage and strategic goals, it helps explain where pressure shows up—and why.
                  </p>
                </div>
              </div>

              <button 
                onClick={() => setSubmitted(false)}
                className="w-full py-3 text-sm font-bold text-slate-400 hover:text-slate-600 transition-colors"
              >
                Retake Assessment
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default FounderEvolutionPage;
