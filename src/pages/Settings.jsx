import React, { useState } from 'react';
import { useHealth } from '../context/HealthContext';
import { 
  Settings as SettingsIcon, 
  User, 
  Globe, 
  Bell, 
  Trash2, 
  Save, 
  CheckCircle2, 
  ShieldCheck, 
  Moon, 
  Sun,
  AlertTriangle
} from 'lucide-react';

export default function Settings() {
  const { userProfile, setUserProfile, language, setLanguage, clearAllDemoData } = useHealth();
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  const [formData, setFormData] = useState({
    fullName: userProfile.fullName || '',
    email: userProfile.email || '',
    age: userProfile.age || 32,
    gender: userProfile.gender || 'Male',
    height: userProfile.height || '178',
    weight: userProfile.weight || '74',
    bloodGroup: userProfile.bloodGroup || 'O+',
    phone: userProfile.phone || '+1 (555) 234-5678',
    emergencyContact: userProfile.emergencyContact || 'Emma Johnson (+1 555-987-6543)'
  });

  const [notifications, setNotifications] = useState({
    symptomReminders: true,
    weeklyReportEmail: true,
    emergencyAlerts: true
  });

  const handleSave = (e) => {
    e.preventDefault();
    setUserProfile(prev => ({ ...prev, ...formData }));
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const handleClearData = () => {
    clearAllDemoData();
    setShowClearConfirm(false);
    window.location.reload();
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-card flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-teal block">
              Preferences & Configuration
            </span>
            <span className="px-2 py-0.5 rounded-full bg-blue-50 text-navy text-[10px] font-bold">
              User Profile
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-navy mt-1">
            Platform Settings
          </h1>
          <p className="text-xs text-slate-500 mt-1 max-w-xl leading-relaxed">
            Manage your patient profile demographics, language preferences, notifications, and local browser data cache.
          </p>
        </div>

        {savedSuccess && (
          <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 animate-in fade-in">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Preferences saved successfully!</span>
          </div>
        )}
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Profile Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-card space-y-4">
          <h3 className="text-sm font-bold text-navy flex items-center gap-2 pb-3 border-b border-slate-100">
            <User className="w-4 h-4 text-teal" /> Personal Profile Details
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">Full Legal Name</label>
              <input
                type="text"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">Email Address</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">Age</label>
              <input
                type="number"
                value={formData.age}
                onChange={(e) => setFormData({ ...formData, age: Number(e.target.value) })}
                className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">Gender</label>
              <select
                value={formData.gender}
                onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                className="w-full text-xs px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal"
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Non-Binary">Non-Binary</option>
                <option value="Prefer not to say">Prefer not to say</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">Height (cm)</label>
              <input
                type="text"
                value={formData.height}
                onChange={(e) => setFormData({ ...formData, height: e.target.value })}
                className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">Weight (kg)</label>
              <input
                type="text"
                value={formData.weight}
                onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">Blood Group</label>
              <input
                type="text"
                value={formData.bloodGroup}
                onChange={(e) => setFormData({ ...formData, bloodGroup: e.target.value })}
                className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">Emergency Contact</label>
              <input
                type="text"
                value={formData.emergencyContact}
                onChange={(e) => setFormData({ ...formData, emergencyContact: e.target.value })}
                className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal"
              />
            </div>
          </div>
        </div>

        {/* Language Preference Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-card space-y-4">
          <h3 className="text-sm font-bold text-navy flex items-center gap-2 pb-3 border-b border-slate-100">
            <Globe className="w-4 h-4 text-medical" /> Language Preference
          </h3>

          <div className="grid grid-cols-2 gap-4 max-w-md">
            <button
              type="button"
              onClick={() => setLanguage('en')}
              className={`p-4 rounded-2xl border text-left transition-all ${
                language === 'en'
                  ? 'bg-blue-50 border-teal text-navy font-bold ring-2 ring-teal/30'
                  : 'bg-slate-50 border-slate-200 text-slate-600'
              }`}
            >
              <span className="text-sm block">English</span>
              <span className="text-[10px] text-slate-400 block mt-0.5">Default Interface</span>
            </button>

            <button
              type="button"
              onClick={() => setLanguage('hi')}
              className={`p-4 rounded-2xl border text-left transition-all ${
                language === 'hi'
                  ? 'bg-blue-50 border-teal text-navy font-bold ring-2 ring-teal/30'
                  : 'bg-slate-50 border-slate-200 text-slate-600'
              }`}
            >
              <span className="text-sm block">हिन्दी (Hindi)</span>
              <span className="text-[10px] text-slate-400 block mt-0.5">Voice & Bot Support</span>
            </button>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end">
          <button
            type="submit"
            className="px-6 py-3 rounded-xl bg-teal hover:bg-teal-hover text-white text-xs font-bold flex items-center gap-2 shadow-md shadow-teal/20 transition-all hover:scale-105"
          >
            <Save className="w-4 h-4" />
            <span>Save Settings</span>
          </button>
        </div>
      </form>

      {/* Danger Zone: Clear Demo Data */}
      <div className="bg-rose-50/60 rounded-3xl p-6 border border-rose-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h4 className="text-sm font-bold text-rose-900 flex items-center gap-1.5">
            <AlertTriangle className="w-4 h-4 text-rose-600" /> Reset Browser Storage
          </h4>
          <p className="text-xs text-rose-800/80 mt-0.5">
            Clear all saved assessments, symptom mappings, and customized user profiles from LocalStorage.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowClearConfirm(true)}
          className="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition-all shrink-0"
        >
          <Trash2 className="w-4 h-4" />
          <span>Clear Local Data</span>
        </button>
      </div>

      {/* Confirmation Modal */}
      {showClearConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-dark/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white w-full max-w-sm rounded-3xl shadow-2xl border border-slate-100 p-6 text-center space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center mx-auto">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-navy">Clear All Demonstration Data?</h3>
            <p className="text-xs text-slate-500">
              This will restore all default mock values and reset your assessment history.
            </p>
            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                onClick={() => setShowClearConfirm(false)}
                className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 bg-slate-100 hover:bg-slate-200"
              >
                Cancel
              </button>
              <button
                onClick={handleClearData}
                className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-rose-600 hover:bg-rose-700 shadow-sm"
              >
                Yes, Clear Data
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
