import React, { useState } from 'react';
import { X, ShieldCheck, UserCheck, ArrowRight, Activity, Lock, Mail } from 'lucide-react';
import { useHealth } from '../../context/HealthContext';
import { useNavigate } from 'react-router-dom';

export default function AuthModal({ isOpen, onClose }) {
  const { userProfile, setUserProfile } = useHealth();
  const navigate = useNavigate();

  const [isSignUp, setIsSignUp] = useState(false);
  const [formData, setFormData] = useState({
    fullName: userProfile.fullName || 'Alex Johnson',
    email: userProfile.email || 'alex.johnson@example.com',
    age: userProfile.age || 32,
    gender: userProfile.gender || 'Male'
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setUserProfile(prev => ({ ...prev, ...formData }));
    onClose();
    navigate('/dashboard');
  };

  const handleDemoSignIn = (role) => {
    if (role === 'patient') {
      setUserProfile(prev => ({
        ...prev,
        fullName: 'Sarah Connor',
        age: 29,
        gender: 'Female',
        email: 'sarah.connor@example.com'
      }));
    } else {
      setUserProfile(prev => ({
        ...prev,
        fullName: 'Robert Sterling',
        age: 54,
        gender: 'Male',
        email: 'r.sterling@healthdemo.org'
      }));
    }
    onClose();
    navigate('/dashboard');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-dark/60 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl border border-slate-100 p-6 sm:p-8 relative">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-slate-400 hover:text-navy hover:bg-slate-100 rounded-xl transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-navy to-teal flex items-center justify-center text-white shadow-md shadow-navy/20">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-extrabold text-navy">
              {isSignUp ? 'Create Health Profile' : 'Access Healthcare Demo'}
            </h3>
            <p className="text-xs text-slate-400">Simulated Frontend Session</p>
          </div>
        </div>

        {/* Demo Fast Access Buttons */}
        <div className="mb-6 p-3 bg-blue-50/70 border border-blue-100 rounded-2xl">
          <span className="text-[11px] font-bold text-navy block mb-2 flex items-center gap-1.5">
            <UserCheck className="w-3.5 h-3.5 text-teal" /> Instant 1-Click Demo Profiles:
          </span>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleDemoSignIn('patient')}
              className="py-2 px-3 text-xs font-semibold bg-white hover:bg-teal hover:text-white text-navy border border-slate-200 rounded-xl transition-all shadow-xs"
            >
              Sarah (29, Female)
            </button>
            <button
              type="button"
              onClick={() => handleDemoSignIn('senior')}
              className="py-2 px-3 text-xs font-semibold bg-white hover:bg-teal hover:text-white text-navy border border-slate-200 rounded-xl transition-all shadow-xs"
            >
              Robert (54, Male)
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-1">Full Name</label>
            <input
              type="text"
              required
              value={formData.fullName}
              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
              className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal transition-all"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-1">Email Address</label>
            <div className="relative">
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal transition-all"
              />
              <Mail className="w-4 h-4 text-slate-400 absolute right-3 top-3 pointer-events-none" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">Age</label>
              <input
                type="number"
                min="1"
                max="120"
                value={formData.age}
                onChange={(e) => setFormData({ ...formData, age: Number(e.target.value) })}
                className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal transition-all"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">Gender</label>
              <select
                value={formData.gender}
                onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                className="w-full text-xs px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal transition-all"
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Non-Binary">Non-Binary</option>
                <option value="Prefer not to say">Prefer not to say</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-navy via-medical to-teal text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-navy/20 hover:opacity-95 transition-all mt-4"
          >
            <span>{isSignUp ? 'Initialize Profile & Launch' : 'Enter Healthcare Platform'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="mt-4 text-center">
          <button
            type="button"
            onClick={() => setIsSignUp(!isSignUp)}
            className="text-xs text-medical font-medium hover:underline"
          >
            {isSignUp ? 'Already have a demo account? Sign In' : 'Need a new customized profile? Register'}
          </button>
        </div>

        <p className="text-[10px] text-slate-400 text-center mt-4">
          Demo Authentication • Data stored locally in browser LocalStorage
        </p>
      </div>
    </div>
  );
}
