-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- 1. Maturity Audit Results Table
create table if not exists public.maturity_audit_results (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid, -- Can be linked to auth.users later
  global_maturity_score integer not null,
  global_readiness_score integer not null,
  executive_summary text,
  benchmark_context text,
  looking_ahead_context text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. Maturity Audit Dimensions Table
create table if not exists public.maturity_audit_dimensions (
  id uuid default uuid_generate_v4() primary key,
  audit_id uuid references public.maturity_audit_results(id) on delete cascade,
  title text not null,
  maturity_score integer not null,
  maturity_label text not null,
  readiness_score integer not null,
  readiness_label text not null,
  stage_fit text not null, -- 'BELOW', 'AT', 'AHEAD'
  summary text not null,
  insight text not null
);

-- 3. Maturity Audit Capabilities Table
create table if not exists public.maturity_audit_capabilities (
  id uuid default uuid_generate_v4() primary key,
  audit_id uuid references public.maturity_audit_results(id) on delete cascade,
  category text not null, -- 'Vision & Strategy', etc.
  title text not null,
  rank integer, -- Rank within category 
  stage_fit text not null, -- 'BELOW STAGE', 'AT STAGE', 'AHEAD OF STAGE'
  gap_score numeric(3,1) not null,
  maturity_score integer not null,
  readiness_score integer not null,
  definition text not null,
  insight text not null,
  is_top_priority boolean default false,
  top_priority_rank integer -- 1-5 if is_top_priority is true
);

-- SEED DATA --

-- Insert a dummy result
with new_audit as (
  insert into public.maturity_audit_results (
    global_maturity_score, 
    global_readiness_score, 
    executive_summary, 
    benchmark_context, 
    looking_ahead_context
  )
  values (
    74, 
    76,
    'Your agency has solid structural maturity (74%) and strong readiness momentum (76%), indicating you''re well-positioned to advance beyond Striving. The biggest leverage points shaping your growth trajectory right now are Team and Stewardship, while Clients and Operations serve as stabilizers.',
    'At the Striving stage, healthy agencies begin transitioning from founder-driven execution to systems-supported operations. Predictable delivery, reliable financial visibility, and clearer team roles emerge as core structural markers. Momentum is created by stabilizing client acquisition and strengthening delivery consistency.',
    'To evolve into Thriving, agencies typically reinforce business independence, increase operational leverage, and strengthen leadership capacity. The shift is from managing projects to managing systems.'
  )
  returning id
)
insert into public.maturity_audit_dimensions (audit_id, title, maturity_score, maturity_label, readiness_score, readiness_label, stage_fit, summary, insight)
select 
  id, 
  title, 
  maturity_score, 
  maturity_label, 
  readiness_score, 
  readiness_label, 
  stage_fit, 
  summary, 
  insight
from new_audit, (values 
  ('Vision & Strategy', 78, 'Strategic Clarity', 76, 'Aligned', 'AT', 'At this maturity level within the Striving stage, agencies demonstrate clear direction and structured planning rhythms with defined accountability for strategic outcomes.', 'This dimension shows solid development and provides strategic leverage for your growth.'),
  ('Client & Market', 72, 'Leveraged Design', 74, 'Stable', 'AT', 'At this maturity level, client systems demonstrate consistent qualification and predictable acquisition patterns that support sustainable growth without overloading delivery.', 'Your client systems provide stability while showing opportunity for expanded positioning.'),
  ('Operations & Delivery', 76, 'Reliable Systems', 75, 'Stable', 'AHEAD', 'At this maturity level, operational systems demonstrate consistency and predictability with documented workflows and reliable delivery milestones.', 'This dimension leads your structural profile and creates operational leverage across the business.'),
  ('Team & Leadership', 65, 'Emerging Structure', 68, 'Developing', 'BELOW', 'At this maturity level, team structures are forming but delegation and role clarity remain inconsistent, leading to sustained founder oversight in functional areas.', 'This dimension shows meaningful development opportunity and currently influences overall readiness most significantly.'),
  ('Stewardship & Growth', 69, 'Active Leadership', 71, 'Developing', 'AT', 'At this maturity level, financial visibility and growth planning show structured patterns with selective gaps in weekly review cadence and forecasting predictability.', 'This dimension demonstrates emerging capability with specific opportunities in financial cadence.')
) as d(title, maturity_score, maturity_label, readiness_score, readiness_label, stage_fit, summary, insight);

-- Insert Capabilities (linking to the same audit we just created - simplified for one-shot execution, assuming only one audit exists or using the most recent)

do $$
declare
  v_audit_id uuid;
begin
  select id into v_audit_id from public.maturity_audit_results order by created_at desc limit 1;

  -- Vision & Strategy
  insert into public.maturity_audit_capabilities (audit_id, category, title, rank, stage_fit, gap_score, maturity_score, readiness_score, definition, insight, is_top_priority, top_priority_rank) values
  (v_audit_id, 'Vision & Strategy', 'Vision Documentation', 1, 'AT STAGE', 3.2, 80, 82, 'Capturing the long-term direction of the business in a shareable format.', 'Your vision is well-documented but requires more frequent communication to the broader team.', false, null),
  (v_audit_id, 'Vision & Strategy', 'Strategic Goal Setting', 2, 'AT STAGE', 4.1, 75, 78, 'Setting quarterly and annual objectives aligned with the long-term vision.', 'Your goal-setting process is functional but could benefit from tighter integration with daily tasks.', false, null),
  (v_audit_id, 'Vision & Strategy', 'Market Positioning Clarity', 3, 'AHEAD OF STAGE', 2.1, 88, 90, 'Clearly defining what makes your agency distinct in the marketplace.', 'This is a significant strength. Your positioning provides clear leverage for sales and marketing.', false, null),
  (v_audit_id, 'Vision & Strategy', 'Value Proposition Definition', 4, 'AT STAGE', 4.5, 70, 75, 'Articulating the specific outcomes and value provided to clients.', 'Stable, with room for more specific outcome-based language in your outreach.', false, null),
  (v_audit_id, 'Vision & Strategy', 'Core Values Integration', 5, 'AT STAGE', 5.0, 65, 68, 'Weaving agency values into hiring, reviews, and daily operations.', 'Values exist but aren''t yet fully used as operational decision filters.', false, null);

  -- Client & Market
  insert into public.maturity_audit_capabilities (audit_id, category, title, rank, stage_fit, gap_score, maturity_score, readiness_score, definition, insight, is_top_priority, top_priority_rank) values
  (v_audit_id, 'Client & Market', 'Client Qualification Process', 1, 'AT STAGE', 6.2, 68, 70, 'Filtering prospects to ensure alignment with agency capacity and profit targets.', 'This is your primary growth lever. Tightening the qualification bar will protect delivery margins.', true, 3),
  (v_audit_id, 'Client & Market', 'Sales Pipeline Management', 2, 'AT STAGE', 5.8, 70, 72, 'Tracking prospects through defined stages to ensure predictable revenue.', 'Functional and stable. Focus on improving conversion velocity at the proposal stage.', false, null),
  (v_audit_id, 'Client & Market', 'Client Onboarding Workflow', 3, 'AHEAD OF STAGE', 2.4, 85, 87, 'Standardized experience for welcoming new clients into the agency.', 'A clear strength that provides a foundation for predictable delivery starts.', false, null),
  (v_audit_id, 'Client & Market', 'Account Management Cadence', 4, 'AT STAGE', 4.8, 72, 75, 'Regular communication and reporting rhythms to ensure client satisfaction.', 'Good consistency. Increasing the focus on strategic upsell opportunities is the next step.', false, null),
  (v_audit_id, 'Client & Market', 'Referrer Network Development', 5, 'BELOW STAGE', 7.1, 50, 55, 'Intentional outreach to partners who can provide steady lead flow.', 'An underdeveloped lever for your stage. Formalizing this could reduce inbound volatility.', false, null);

  -- Operations & Delivery
  insert into public.maturity_audit_capabilities (audit_id, category, title, rank, stage_fit, gap_score, maturity_score, readiness_score, definition, insight, is_top_priority, top_priority_rank) values
  (v_audit_id, 'Operations & Delivery', 'Delivery Process Documentation', 1, 'AT STAGE', 5.4, 72, 74, 'Documenting the ''how-to'' for all core service offerings.', 'Well-established foundations. Focus on keeping documentation current as services evolve.', true, 5),
  (v_audit_id, 'Operations & Delivery', 'Project Resource Allocation', 2, 'BELOW STAGE', 7.5, 55, 58, 'Balancing team workload across active projects to prevent burnout.', 'Currently reactive. Moving to a forward-looking resource plan is critical for scaling.', false, null),
  (v_audit_id, 'Operations & Delivery', 'Quality Assurance System', 3, 'AT STAGE', 6.0, 65, 68, 'Internal checks and balances to ensure work meets agency standards.', 'Effective but requires too much founder oversight. Empower leads to own QA.', false, null),
  (v_audit_id, 'Operations & Delivery', 'Tooling Automation Level', 4, 'AT STAGE', 4.2, 78, 80, 'Using software to automate repetitive manual tasks across the agency.', 'Appropriate for your stage. Further automation should target client reporting.', false, null),
  (v_audit_id, 'Operations & Delivery', 'Documentation Accessibility', 5, 'AT STAGE', 3.8, 82, 84, 'How easily team members can find and use documented processes.', 'Strong structure. Ensure new hires are fully trained on using the internal library.', false, null);

  -- Team & Leadership
  insert into public.maturity_audit_capabilities (audit_id, category, title, rank, stage_fit, gap_score, maturity_score, readiness_score, definition, insight, is_top_priority, top_priority_rank) values
  (v_audit_id, 'Team & Leadership', 'Team Decision Delegation', 1, 'BELOW STAGE', 8.4, 48, 52, 'Allowing leads to own decisions within their domain without founder approval.', 'The biggest drag on your time. Transitioning ownership is the highest-leverage move possible.', true, 1),
  (v_audit_id, 'Team & Leadership', 'Weekly Leadership Cadence', 2, 'BELOW STAGE', 5.9, 55, 60, 'A dedicated time for agency leads to coordinate and solve cross-functional issues.', 'Establishing this will reduce ad-hoc interruptions and improve alignment.', true, 4),
  (v_audit_id, 'Team & Leadership', 'Role Clarity & Expectations', 3, 'BELOW STAGE', 6.5, 58, 62, 'Clearly defined responsibilities and success metrics for every team member.', 'Ambiguity here creates friction. Tightening job scorecards will improve performance.', false, null),
  (v_audit_id, 'Team & Leadership', 'Performance Review Cycle', 4, 'AT STAGE', 5.2, 65, 68, 'A regular feedback loop to align individual growth with agency goals.', 'Functional, but could be more frequent and focused on developmental goals.', false, null),
  (v_audit_id, 'Team & Leadership', 'Talent Acquisition Engine', 5, 'AT STAGE', 4.4, 75, 78, 'A reliable process for identifying and hiring high-quality team members.', 'Solid capability. Focus on building a deeper bench of pre-vetted contractors.', false, null);

  -- Stewardship & Growth
  insert into public.maturity_audit_capabilities (audit_id, category, title, rank, stage_fit, gap_score, maturity_score, readiness_score, definition, insight, is_top_priority, top_priority_rank) values
  (v_audit_id, 'Stewardship & Growth', 'Financial Forecasting Cadence', 1, 'BELOW STAGE', 7.8, 52, 56, 'A weekly or monthly practice of projecting cash flow and revenue.', 'Lack of weekly visibility creates unnecessary stress. Formalizing this is a priority.', true, 2),
  (v_audit_id, 'Stewardship & Growth', 'Weekly Cash Visibility', 2, 'BELOW STAGE', 6.9, 58, 62, 'Real-time access to available cash vs. upcoming obligations.', 'Crucial for planning confidence. Moving from month-end reports to a weekly tracker is key.', false, null),
  (v_audit_id, 'Stewardship & Growth', 'Growth Initiative Tracking', 3, 'AT STAGE', 5.1, 68, 70, 'Measuring the ROI and progress of strategic growth projects.', 'Good focus. Ensure these initiatives aren''t getting crowded out by delivery work.', false, null),
  (v_audit_id, 'Stewardship & Growth', 'Owner Compensation Structure', 4, 'AT STAGE', 3.5, 80, 82, 'A transparent and sustainable method for paying agency owners.', 'A clear strength that provides personal financial stability and clarity.', false, null),
  (v_audit_id, 'Stewardship & Growth', 'Tax & Liability Management', 5, 'AHEAD OF STAGE', 1.8, 92, 94, 'Proactive planning for tax obligations and business risk mitigation.', 'Excellently managed. This provides a safe foundation for aggressive growth.', false, null);

end $$;
