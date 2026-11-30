import React, { useState } from 'react';
import { useHealth } from '../../context/HealthContext';
import { 
  Bell, 
  Globe, 
  Menu, 
  X, 
  Search, 
  User, 
  Check, 
  Activity, 
  Sparkles,
  ShieldCheck,
  ChevronDown
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Navbar({ onToggleSidebar, isSidebarOpen }) {
  const { 
    userProfile, 
    notifications, 
    markAllNotificationsRead, 
    language, 
    setLanguage,
    currentAssessment
  } = useHealth();
  const navigate = useNavigate();

  const [showNotifications, setShowNotifications] = useState(false);
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200/80 px-4 lg:px-8 py-3 transition-all">
      <div className="flex items-center justify-between gap-4">
        {/* Left: Mobile hamburger & branding */}
        <div className="flex items-center gap-3">
          <button
            onClick={onToggleSidebar}
            className="p-2 rounded-xl text-slate-600 hover:text-navy hover:bg-slate-100 lg:hidden transition-colors"
            aria-label="Toggle navigation"
          >
            {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <div 
            onClick={() => navigate('/dashboard')}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-navy via-medical to-teal flex items-center justify-center text-white shadow-md shadow-navy/20 group-hover:scale-105 transition-transform">
              <Activity className="w-5 h-5" />
            </div>
            <div className="hidden sm:block">
              <span className="text-sm font-extrabold tracking-tight text-navy flex items-center gap-1.5">
                AI HealthAssistant
                <span className="text-[10px] uppercase font-bold px-1.5 py-0.5 rounded bg-teal-light text-teal border border-teal/20">
                  SaaS Demo
                </span>
              </span>
              <span className="text-[10px] text-slate-400 block -mt-0.5 font-medium">
                Intelligent Disease Prediction
              </span>
            </div>
          </div>
        </div>

        {/* Center: Live Assessment Badge */}
        <div className="hidden md:flex items-center gap-3">
          <button 
            onClick={() => navigate('/symptom-checker')}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-medical-light/70 border border-medical/20 text-navy text-xs font-medium hover:bg-medical-light transition-all"
          >
            <span className="w-2 h-2 rounded-full bg-teal animate-pulse" />
            <span>Active Assessment:</span>
            <span className="font-bold text-teal">
              {currentAssessment.selectedSymptoms.length} Symptoms Mapped
            </span>
          </button>
        </div>

        {/* Right Action Icons: Language, Notifications, User */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Language Selector */}
          <div className="relative">
            <button
              onClick={() => {
                setShowLangMenu(!showLangMenu);
                setShowNotifications(false);
                setShowUserMenu(false);
              }}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold text-slate-600 hover:text-navy hover:bg-slate-100 border border-slate-200 transition-all"
            >
              <Globe className="w-4 h-4 text-medical" />
              <span>{language === 'en' ? 'EN' : 'HI'}</span>
              <ChevronDown className="w-3 h-3 text-slate-400" />
            </button>

            {showLangMenu && (
              <div className="absolute right-0 mt-2 w-36 bg-white rounded-2xl shadow-xl border border-slate-100 py-1.5 z-40 animate-in fade-in zoom-in-95">
                <button
                  onClick={() => {
                    setLanguage('en');
                    setShowLangMenu(false);
                  }}
                  className={`w-full px-3.5 py-2 text-left text-xs font-medium flex items-center justify-between ${
                    language === 'en' ? 'bg-blue-50 text-navy font-bold' : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <span>English</span>
                  {language === 'en' && <Check className="w-3.5 h-3.5 text-teal" />}
                </button>
                <button
                  onClick={() => {
                    setLanguage('hi');
                    setShowLangMenu(false);
                  }}
                  className={`w-full px-3.5 py-2 text-left text-xs font-medium flex items-center justify-between ${
                    language === 'hi' ? 'bg-blue-50 text-navy font-bold' : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <span>हिन्दी (Hindi)</span>
                  {language === 'hi' && <Check className="w-3.5 h-3.5 text-teal" />}
                </button>
              </div>
            )}
          </div>

          {/* Notifications Dropdown */}
          <div className="relative">
            <button
              onClick={() => {
                setShowNotifications(!showNotifications);
                setShowLangMenu(false);
                setShowUserMenu(false);
              }}
              className="relative p-2 rounded-xl text-slate-600 hover:text-navy hover:bg-slate-100 border border-slate-200 transition-all"
              aria-label="Notifications"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center animate-bounce">
                  {unreadCount}
                </span>
              )}
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 sm:w-88 bg-white rounded-2xl shadow-xl border border-slate-100 p-4 z-40">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <h4 className="text-xs font-bold text-navy flex items-center gap-1.5">
                    <Bell className="w-3.5 h-3.5 text-medical" /> Notifications
                  </h4>
                  {unreadCount > 0 && (
                    <button
                      onClick={markAllNotificationsRead}
                      className="text-[11px] font-semibold text-teal hover:underline"
                    >
                      Mark all as read
                    </button>
                  )}
                </div>

                <div className="divide-y divide-slate-100 max-h-72 overflow-y-auto mt-2">
                  {notifications.length === 0 ? (
                    <p className="text-xs text-slate-400 text-center py-4">No notifications yet</p>
                  ) : (
                    notifications.map(n => (
                      <div key={n.id} className={`py-2.5 px-1.5 rounded-lg ${!n.read ? 'bg-blue-50/50' : ''}`}>
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-navy">{n.title}</span>
                          <span className="text-[10px] text-slate-400">{n.time}</span>
                        </div>
                        <p className="text-[11px] text-slate-600 mt-0.5 leading-relaxed">{n.message}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* User Profile Pill */}
          <div className="relative">
            <button
              onClick={() => {
                setShowUserMenu(!showUserMenu);
                setShowNotifications(false);
                setShowLangMenu(false);
              }}
              className="flex items-center gap-2 p-1.5 sm:px-3 sm:py-1.5 rounded-xl hover:bg-slate-100 border border-slate-200 transition-all text-left"
            >
              <div className="w-7 h-7 rounded-lg bg-navy text-white flex items-center justify-center text-xs font-bold shadow-xs">
                {userProfile.fullName ? userProfile.fullName.charAt(0) : 'U'}
              </div>
              <div className="hidden sm:block">
                <span className="text-xs font-bold text-navy block leading-tight">
                  {userProfile.fullName}
                </span>
                <span className="text-[10px] text-slate-400 block leading-none">
                  Age {userProfile.age} • {userProfile.gender}
                </span>
              </div>
            </button>

            {showUserMenu && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-2xl shadow-xl border border-slate-100 py-2 z-40">
                <div className="px-4 py-2 border-b border-slate-100">
                  <p className="text-xs font-bold text-navy">{userProfile.fullName}</p>
                  <p className="text-[11px] text-slate-400">{userProfile.email}</p>
                </div>
                <button
                  onClick={() => {
                    navigate('/settings');
                    setShowUserMenu(false);
                  }}
                  className="w-full px-4 py-2 text-left text-xs text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                >
                  <User className="w-3.5 h-3.5 text-medical" /> Edit Profile & Settings
                </button>
                <button
                  onClick={() => {
                    navigate('/health-history');
                    setShowUserMenu(false);
                  }}
                  className="w-full px-4 py-2 text-left text-xs text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                >
                  <Activity className="w-3.5 h-3.5 text-teal" /> Health History
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
