import React from 'react';
import { Link } from 'react-router-dom';
import { Activity, ShieldAlert, Heart, ExternalLink } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200/80 py-8 px-4 sm:px-8 mt-12 transition-all">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-navy to-teal flex items-center justify-center text-white">
            <Activity className="w-4 h-4" />
          </div>
          <div>
            <span className="text-xs font-bold text-navy">
              AI-Based Disease Prediction & Intelligent Healthcare Assistant
            </span>
            <p className="text-[11px] text-slate-400">
              High-fidelity prototype for AI-assisted clinical triage and patient health intelligence.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-500">
          <Link to="/dashboard" className="hover:text-medical transition-colors">Dashboard</Link>
          <Link to="/symptom-checker" className="hover:text-medical transition-colors">Symptom Checker</Link>
          <Link to="/body-map" className="hover:text-medical transition-colors">3D Body Map</Link>
          <Link to="/health-reports" className="hover:text-medical transition-colors">Reports</Link>
          <Link to="/settings" className="hover:text-medical transition-colors">Settings</Link>
        </div>

        <div className="text-[11px] text-slate-400 flex items-center gap-1.5 text-center sm:text-right">
          <span>Crafted with</span>
          <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 inline" />
          <span>• Simulated Demo Architecture</span>
        </div>
      </div>
    </footer>
  );
}
