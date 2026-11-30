import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Stethoscope, 
  UserCheck, 
  Activity, 
  BrainCircuit, 
  ShieldAlert, 
  FileText, 
  History, 
  MessageSquareText, 
  Mic, 
  BarChart3, 
  UserPlus, 
  Settings, 
  HelpCircle,
  Sparkles,
  ChevronRight,
  LogOut,
  ChevronLeft
} from 'lucide-react';
import { useHealth } from '../../context/HealthContext';

const NAV_ITEMS = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/symptom-checker', label: 'Symptom Checker', icon: Stethoscope, badge: 'Step 1' },
  { path: '/body-map', label: '3D Anatomical Map', icon: UserCheck, badge: '3D View' },
  { path: '/follow-up-questions', label: 'Adaptive Questions', icon: HelpCircle, badge: 'Step 2' },
  { path: '/disease-predictions', label: 'Condition Predictions', icon: Activity, badge: 'Step 3' },
  { path: '/explainable-ai', label: 'Model Explainability (XAI)', icon: BrainCircuit, badge: 'Insights' },
  { path: '/risk-assessment', label: 'Safety & Triage Assessment', icon: ShieldAlert, badge: 'Safety' },
  { path: '/health-reports', label: 'Clinical Report (PDF)', icon: FileText, badge: 'Doctor PDF' },
  { path: '/health-history', label: 'Assessment History', icon: History },
  { path: '/ai-assistant', label: 'Medical Assistant Chat', icon: MessageSquareText },
  { path: '/doctor-recommendations', label: 'Specialist Directory', icon: UserPlus },
  { path: '/settings', label: 'Settings', icon: Settings },
];

export default function Sidebar({ isOpen, onClose }) {
  const { userProfile, currentAssessment, healthScore, t } = useHealth();
  const navigate = useNavigate();

  const localizedNavItems = [
    { path: '/dashboard', label: t?.dashboard || 'Dashboard', icon: LayoutDashboard },
    { path: '/symptom-checker', label: t?.symptomChecker || 'Symptom Checker', icon: Stethoscope, badge: 'Step 1' },
    { path: '/body-map', label: t?.bodyMap || '3D Anatomical Map', icon: UserCheck, badge: '3D View' },
    { path: '/follow-up-questions', label: t?.followUp || 'Adaptive Questions', icon: HelpCircle, badge: 'Step 2' },
    { path: '/disease-predictions', label: t?.predictions || 'Condition Predictions', icon: Activity, badge: 'Step 3' },
    { path: '/explainable-ai', label: t?.explainableAi || 'Model Explainability (XAI)', icon: BrainCircuit, badge: 'Insights' },
    { path: '/risk-assessment', label: t?.riskAssessment || 'Safety & Triage Assessment', icon: ShieldAlert, badge: 'Safety' },
    { path: '/health-reports', label: t?.healthReports || 'Clinical Report (PDF)', icon: FileText, badge: 'Doctor PDF' },
    { path: '/health-history', label: t?.healthHistory || 'Assessment History', icon: History },
    { path: '/ai-assistant', label: t?.aiAssistant || 'Medical Assistant Chat', icon: MessageSquareText },
    { path: '/doctor-recommendations', label: t?.doctorRecommendations || 'Specialist Directory', icon: UserPlus },
    { path: '/settings', label: t?.settings || 'Settings', icon: Settings },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          onClick={onClose}
          className="fixed inset-0 bg-navy-dark/40 backdrop-blur-xs z-30 lg:hidden"
        />
      )}

      {/* Sidebar Panel */}
      <aside 
        className={`fixed top-0 bottom-0 left-0 z-40 w-72 bg-white border-r border-slate-200/90 flex flex-col transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand header */}
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <div 
            onClick={() => { navigate('/dashboard'); onClose?.(); }}
            className="flex items-center gap-2.5 cursor-pointer"
          >
            <img 
              src="/medisaarthi-logo.png" 
              alt="MediSaarthi" 
              className="w-10 h-10 rounded-full object-cover shadow-md shadow-navy/20 border border-teal/30"
            />
            <div>
              <span className="text-sm font-extrabold text-navy tracking-tight block">
                {t?.appName || 'MediSaarthi AI'}
              </span>
              <span className="text-[10px] text-teal font-semibold tracking-wide block uppercase">
                {t?.appSubtitle || 'Decision Support Assistant'}
              </span>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-navy rounded-lg lg:hidden"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Health Summary Pill */}
        <div className="px-4 py-3 bg-gradient-to-r from-medical-light/80 to-blue-50/50 border-b border-slate-100">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[11px] font-bold text-navy flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-teal" /> Wellness Index
            </span>
            <span className="text-xs font-black text-teal">{healthScore} / 100</span>
          </div>
          <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
            <div 
              className="bg-gradient-to-r from-teal to-medical h-full rounded-full transition-all duration-500"
              style={{ width: `${healthScore}%` }}
            />
          </div>
        </div>

        {/* Navigation list */}
        <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-1">
          {localizedNavItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={({ isActive }) => `
                  flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-medium transition-all group ${
                    isActive 
                      ? 'bg-gradient-to-r from-navy to-medical text-white shadow-sm shadow-navy/20 font-semibold'
                      : 'text-slate-600 hover:text-navy hover:bg-slate-50'
                  }
                `}
              >
                {({ isActive }) => (
                  <>
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Icon className={`w-4 h-4 shrink-0 transition-transform group-hover:scale-110 ${
                        isActive ? 'text-teal-light' : 'text-slate-400 group-hover:text-medical'
                      }`} />
                      <span className="truncate">{item.label}</span>
                    </div>

                    {item.badge && (
                      <span className={`text-[9px] uppercase font-bold px-1.5 py-0.5 rounded-md shrink-0 ${
                        isActive 
                          ? 'bg-white/20 text-white' 
                          : 'bg-teal-light text-teal'
                      }`}>
                        {item.badge}
                      </span>
                    )}
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Footer info & Logout simulation */}
        <div className="p-3.5 border-t border-slate-100 bg-slate-50/70">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-navy/10 text-navy font-bold text-xs flex items-center justify-center">
                {userProfile.fullName ? userProfile.fullName.charAt(0) : 'U'}
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-navy truncate">{userProfile.fullName}</p>
                <p className="text-[10px] text-teal font-medium truncate">Active Patient Session</p>
              </div>
            </div>
            <button
              onClick={() => navigate('/')}
              className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
              title="Return to Landing Page"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
          <p className="text-[10px] text-slate-500 font-medium text-center leading-tight">
            MediSaarthi AI • CSE Final Year Project
          </p>
        </div>
      </aside>
    </>
  );
}
