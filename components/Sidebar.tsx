
import React from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { NavItem } from '../types';
import { useAuth } from '../context/AuthContext';
import { hasAccess } from '../utils/tierAccess';

interface SidebarProps {
  isCollapsed: boolean;
  onToggle: () => void;
}

const NAVIGATION: NavItem[] = [
  { label: 'Home', path: '/home' },
  { 
    label: 'Vision & Identity', 
    path: '/vision-identity',
    children: [
      { label: 'Agency Snapshot', path: '/vision-identity/agency-snapshot' },
      { label: 'Clarity Compass', path: '/vision-identity/clarity-compass' },
      { label: 'Growth Velocity Calculator', path: '/vision-identity/growth-velocity' },
      { label: 'Optimization Orientation', path: '/vision-identity/optimization-orientation' },
      { label: 'Founder Evolution', path: '/vision-identity/founder-evolution' },
      { label: 'Gap Awareness', path: '/vision-identity/gap-awareness' },
    ]
  },
  { 
    label: 'Diagnostics', 
    path: '/diagnostics',
    children: [
      { label: 'AE Ladder', path: '/diagnostics/ae-ladder', requiredTier: 'snapshot' },
      { label: 'Maturity Audit', path: '/diagnostics/maturity-audit', requiredTier: 'diagnostic' },
    ]
  },
  { label: 'Dashboards', path: '/dashboards' },
  { label: 'Architect OS', path: '/architect-os', requiredTier: 'pro' },
  { label: 'Resources', path: '/resources' },
];

const getParentIcon = (label: string) => {
  switch (label) {
    case 'Home': return (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    );
    case 'Vision & Identity': return (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
      </svg>
    );
    case 'Diagnostics': return (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    );
    case 'Dashboards': return (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
      </svg>
    );
    case 'Architect OS': return (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    );
    case 'Resources': return (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    );
    default: return (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    );
  }
};

const Sidebar: React.FC<SidebarProps> = ({ isCollapsed, onToggle }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleNavClick = (e: React.MouseEvent, item: NavItem) => {
    if (item.path === '#') {
      e.preventDefault();
      return;
    }
    if (item.requiredTier && !hasAccess(user.subscription_tier, item.requiredTier)) {
      e.preventDefault();
      navigate(`/upgrade/${item.requiredTier}`, { state: { from: location.pathname } });
    }
  };

  const activeParent = NAVIGATION.find(item => 
    location.pathname === item.path || (item.children?.some(child => location.pathname === child.path))
  );

  const renderNavItem = (item: NavItem, isChild = false) => {
    const isLocked = item.requiredTier && !hasAccess(user.subscription_tier, item.requiredTier);
    const isActive = location.pathname === item.path || (item.children?.some(child => location.pathname === child.path));

    if (isCollapsed) return null;

    if (item.children) {
      return (
        <div key={item.label} className="mb-2">
          <div className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
            {item.label}
          </div>
          <div className="space-y-1">
            {item.children.map(child => renderNavItem(child, true))}
          </div>
        </div>
      );
    }

    return (
      <NavLink
        key={item.path}
        to={isLocked ? '#' : item.path}
        onClick={(e) => handleNavClick(e, item)}
        title={isLocked ? `Requires ${item.requiredTier} tier` : ''}
        className={({ isActive: isLinkActive }) => `
          flex items-center px-4 py-2.5 text-sm font-medium transition-all duration-200 rounded-lg group relative
          ${isLinkActive && !isLocked
            ? 'bg-blue-50 text-blue-700 shadow-sm' 
            : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}
          ${isChild ? 'ml-2' : ''}
          ${isLocked ? 'opacity-60 cursor-pointer' : ''}
        `}
      >
        <span className="flex-1 truncate">{item.label}</span>
        {isLocked && (
          <span className="ml-2 text-slate-400">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </span>
        )}
        {isActive && !isChild && !isLocked && (
          <div className="w-1.5 h-1.5 rounded-full bg-blue-600 ml-2" />
        )}
      </NavLink>
    );
  };

  return (
    <aside 
      className={`h-screen bg-white border-r border-slate-200 flex flex-col transition-all duration-300 relative shrink-0 ${isCollapsed ? 'w-16' : 'w-64'}`}
    >
      {/* Sidebar Header/Toggle Area */}
      <div className={`h-16 flex items-center px-4 border-b border-slate-100 ${isCollapsed ? 'justify-center' : 'justify-between'}`}>
        {!isCollapsed && (
          <div className="flex items-center space-x-2 overflow-hidden">
            <div className="w-8 h-8 bg-slate-900 rounded flex items-center justify-center shrink-0">
              <span className="text-white font-bold text-lg">A</span>
            </div>
            <span className="text-lg font-bold tracking-tight text-slate-900 truncate">ArchitectOS</span>
          </div>
        )}
        
        <button 
          onClick={onToggle}
          className={`p-2 rounded-md text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-all ${isCollapsed ? 'w-10 h-10 flex items-center justify-center' : ''}`}
          aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {isCollapsed ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          ) : (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
            </svg>
          )}
        </button>
      </div>

      {/* Collapsed Strip View */}
      {isCollapsed && (
        <div className="flex-1 flex flex-col items-center pt-4 space-y-4">
          {/* Signifier of active parent category */}
          {activeParent ? (
            <div 
              className="w-10 h-10 flex items-center justify-center text-blue-600 bg-blue-50 rounded-xl border border-blue-100 shadow-sm"
              title={activeParent.label}
            >
              {getParentIcon(activeParent.label)}
            </div>
          ) : (
            <div className="w-10 h-10 flex items-center justify-center text-slate-300 bg-slate-50 rounded-xl border border-slate-100">
               <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          )}
          <div className="w-8 h-px bg-slate-100 mx-auto" />
          {/* Simple list of icons for top-level nav when collapsed */}
          <div className="flex flex-col items-center space-y-2">
            {NAVIGATION.filter(n => n.label !== activeParent?.label).slice(0, 3).map(item => (
              <div key={item.path} className="text-slate-300 p-2 hover:text-slate-400 transition-colors cursor-pointer" title={item.label} onClick={() => navigate(item.path)}>
                {getParentIcon(item.label)}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Expanded Menu View */}
      {!isCollapsed && (
        <nav className="flex-1 overflow-y-auto py-6 px-3 space-y-4">
          {NAVIGATION.map(item => renderNavItem(item))}
        </nav>
      )}

      {/* Footer Info */}
      <div className="p-4 border-t border-slate-100 bg-slate-50/50">
        <div className={`flex items-center rounded-lg transition-colors ${isCollapsed ? 'justify-center py-1' : 'space-x-3 p-2 hover:bg-slate-100 cursor-pointer'}`}>
          <div className="w-8 h-8 rounded-full bg-slate-300 flex items-center justify-center text-slate-600 border border-slate-200 shrink-0">
            <span className="text-[10px] font-semibold">JD</span>
          </div>
          {!isCollapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-slate-900 truncate">{user.name}</p>
              <p className="text-[10px] text-slate-500 truncate capitalize">{user.subscription_tier} Tier</p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
