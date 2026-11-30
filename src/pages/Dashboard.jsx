import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useHealth } from '../context/HealthContext';
import { 
  Activity, 
  Stethoscope, 
  UserCheck, 
  FileText, 
  MessageSquareText, 
  ArrowRight, 
  TrendingUp, 
  Calendar, 
  ShieldCheck, 
  Heart, 
  Sparkles, 
  Clock, 
  PlusCircle,
  AlertTriangle,
  ChevronRight,
  ExternalLink
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar
} from 'recharts';

const ACTIVITY_DATA = [
  { day: 'Mon', score: 82, hydration: 2.2, sleep: 7.5 },
  { day: 'Tue', score: 80, hydration: 2.0, sleep: 7.0 },
  { day: 'Wed', score: 85, hydration: 2.5, sleep: 8.0 },
  { day: 'Thu', score: 79, hydration: 1.9, sleep: 6.5 },
  { day: 'Fri', score: 83, hydration: 2.4, sleep: 7.8 },
  { day: 'Sat', score: 88, hydration: 2.8, sleep: 8.5 },
  { day: 'Sun', score: 86, hydration: 2.6, sleep: 8.0 },
];

export default function Dashboard() {
  const navigate = useNavigate();
  const { 
    userProfile, 
    currentAssessment, 
    assessmentsHistory, 
    predictions, 
    riskAssessment, 
    healthScore,
    t
  } = useHealth();

  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  const topPrediction = predictions[0] || {
    name: 'Upper Respiratory Tract Infection',
    confidence: 86,
    category: 'Respiratory'
  };

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-navy via-navy-light to-medical rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        {/* Decorative backdrop glow */}
        <div className="absolute right-0 top-0 bottom-0 w-96 bg-teal/20 blur-3xl rounded-full pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-teal-light text-xs font-semibold">
              <Calendar className="w-3.5 h-3.5" />
              <span>{currentDate}</span>
              <span className="opacity-40">•</span>
              <span className="px-2 py-0.5 rounded-full bg-white/10 text-[10px] uppercase font-bold">
                MediSaarthi AI Portal
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Good day, {userProfile.fullName}
            </h1>
            <p className="text-xs sm:text-sm text-slate-200 max-w-xl leading-relaxed">
              Welcome to your personal AI healthcare portal. Track symptoms, explore 3D anatomical mapping, and review AI explainability metrics.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={() => navigate('/symptom-checker')}
              className="px-4 py-2.5 rounded-xl bg-teal hover:bg-teal-hover text-white text-xs font-bold shadow-md flex items-center gap-2 transition-all hover:scale-105"
            >
              <Stethoscope className="w-4 h-4" />
              <span>{t?.startAssessment || 'Start Symptom Check'}</span>
            </button>
            <button
              onClick={() => navigate('/body-map')}
              className="px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-semibold backdrop-blur-md border border-white/20 flex items-center gap-2 transition-all"
            >
              <UserCheck className="w-4 h-4 text-teal-light" />
              <span>{t?.bodyMap || '3D Body Map'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* 4 Stat Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Stat 1: Total Assessments */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-card flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 font-semibold block">Total Assessments</span>
            <span className="text-2xl font-black text-navy mt-1 block">
              {assessmentsHistory.length + 1}
            </span>
            <span className="text-[11px] text-teal font-medium flex items-center gap-1 mt-1">
              <TrendingUp className="w-3 h-3" /> 2 saved in history
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-blue-50 text-medical flex items-center justify-center">
            <Activity className="w-6 h-6" />
          </div>
        </div>

        {/* Stat 2: Active Symptoms */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-card flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 font-semibold block">Active Symptoms</span>
            <span className="text-2xl font-black text-teal mt-1 block">
              {currentAssessment.selectedSymptoms.length}
            </span>
            <span className="text-[11px] text-slate-500 font-medium flex items-center gap-1 mt-1">
              Across {currentAssessment.selectedRegions.length} body zones
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-teal-light text-teal flex items-center justify-center">
            <Stethoscope className="w-6 h-6" />
          </div>
        </div>

        {/* Stat 3: Wellness Score */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-card flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 font-semibold block">Health Index</span>
            <span className="text-2xl font-black text-navy mt-1 block">
              {healthScore} <span className="text-xs font-bold text-slate-400">/ 100</span>
            </span>
            <span className="text-[11px] text-emerald-600 font-medium flex items-center gap-1 mt-1">
              <Sparkles className="w-3 h-3" /> Health Index
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <Heart className="w-6 h-6" />
          </div>
        </div>

        {/* Stat 4: Risk Status */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-card flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 font-semibold block">Urgency Triage</span>
            <span className="text-base font-bold text-navy mt-1 block truncate max-w-[130px]">
              {riskAssessment.level}
            </span>
            <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded mt-1 inline-block ${riskAssessment.bgColor} ${riskAssessment.textColor}`}>
              {riskAssessment.badge.slice(0, 18)}...
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
            <ShieldCheck className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Main Grid: Health Chart & Active Triage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Interactive 7-Day Activity & Wellness Chart */}
        <div className="lg:col-span-8 bg-white rounded-3xl p-6 border border-slate-200/80 shadow-card">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-100 gap-2 mb-4">
            <div>
              <h3 className="text-sm font-bold text-navy flex items-center gap-2">
                <Activity className="w-4 h-4 text-teal" />
                7-Day Health & Wellness Activity Trend
              </h3>
              <p className="text-xs text-slate-400">Weekly vitals tracking</p>
            </div>
            <span className="text-[11px] font-semibold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full w-fit">
              Last 7 Days
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={ACTIVITY_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="scoreGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#159C9A" stopOpacity={0.35}/>
                    <stop offset="95%" stopColor="#159C9A" stopOpacity={0.0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#64748b' }} stroke="#cbd5e1" />
                <YAxis domain={[60, 100]} tick={{ fontSize: 11, fill: '#64748b' }} stroke="#cbd5e1" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#153B72', borderRadius: '12px', border: 'none', color: '#fff', fontSize: '12px' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="score" 
                  name="Wellness Score" 
                  stroke="#159C9A" 
                  strokeWidth={2.5} 
                  fillOpacity={1} 
                  fill="url(#scoreGrad)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-3 gap-2 pt-4 border-t border-slate-100 text-center mt-2">
            <div className="p-2 rounded-xl bg-slate-50">
              <span className="text-[10px] text-slate-400 block font-semibold">Average Sleep</span>
              <span className="text-xs font-bold text-navy">7.6 hrs/night</span>
            </div>
            <div className="p-2 rounded-xl bg-slate-50">
              <span className="text-[10px] text-slate-400 block font-semibold">Average Hydration</span>
              <span className="text-xs font-bold text-navy">2.4 Liters/day</span>
            </div>
            <div className="p-2 rounded-xl bg-slate-50">
              <span className="text-[10px] text-slate-400 block font-semibold">Symptom Stability</span>
              <span className="text-xs font-bold text-teal">Stable (Mild)</span>
            </div>
          </div>
        </div>

        {/* Right: Active Prediction & Quick Triage Card */}
        <div className="lg:col-span-4 bg-white rounded-3xl p-6 border border-slate-200/80 shadow-card flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
              <span className="text-xs font-bold text-navy uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-teal" /> Top Assessment Match
              </span>
              <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-medical-light text-navy">
                {topPrediction.confidence}% Match
              </span>
            </div>

            <h4 className="text-base font-extrabold text-navy leading-snug">
              {topPrediction.name}
            </h4>
            <p className="text-xs text-slate-500 mt-2 leading-relaxed">
              Based on {currentAssessment.selectedSymptoms.length} reported symptoms including {currentAssessment.selectedSymptoms.map(s => s.name).slice(0, 3).join(', ')}.
            </p>

            {/* Confidence Progress Bar */}
            <div className="mt-4">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-600 mb-1">
                <span>Model Confidence:</span>
                <span className="text-teal font-bold">{topPrediction.confidence}%</span>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-medical to-teal h-full rounded-full"
                  style={{ width: `${topPrediction.confidence}%` }}
                />
              </div>
            </div>

            <div className="mt-4 p-3 rounded-2xl bg-blue-50/60 border border-blue-100">
              <span className="text-[11px] font-bold text-navy block mb-1">Primary Associated Category:</span>
              <span className="text-xs font-semibold text-medical">{topPrediction.category || 'General Internal Medicine'}</span>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 mt-4 space-y-2">
            <button
              onClick={() => navigate('/disease-predictions')}
              className="w-full py-2.5 px-4 rounded-xl bg-navy hover:bg-navy-light text-white text-xs font-bold flex items-center justify-center gap-2 transition-all shadow-xs"
            >
              <span>Explore All Disease Insights</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => navigate('/explainable-ai')}
              className="w-full py-2.5 px-4 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-semibold flex items-center justify-center gap-2 transition-all border border-slate-200"
            >
              <span>View SHAP Explainability</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Grid: Recent Assessment History & Quick Assistant */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Recent Assessments List */}
        <div className="lg:col-span-8 bg-white rounded-3xl p-6 border border-slate-200/80 shadow-card">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
            <div>
              <h3 className="text-sm font-bold text-navy flex items-center gap-2">
                <Clock className="w-4 h-4 text-medical" />
                Assessment History Records
              </h3>
              <p className="text-xs text-slate-400">Stored in browser LocalStorage</p>
            </div>
            <button
              onClick={() => navigate('/health-history')}
              className="text-xs font-bold text-teal hover:underline flex items-center gap-1"
            >
              View Full History <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            {assessmentsHistory.slice(0, 3).map((rec) => (
              <div 
                key={rec.id}
                onClick={() => navigate('/health-history')}
                className="p-3.5 rounded-2xl bg-slate-50 hover:bg-blue-50/50 border border-slate-200/70 hover:border-medical/30 transition-all cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-navy">{rec.topPrediction}</span>
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-teal-light text-teal">
                      {rec.confidence}% match
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 mt-1">
                    Symptoms: {rec.selectedSymptoms.map(s => s.name).join(', ')} • {rec.formattedDate}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-medium text-slate-600">{rec.riskLevel}</span>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: AI Assistant & Quick Voice launcher */}
        <div className="lg:col-span-4 bg-gradient-to-br from-teal-light/50 via-white to-blue-50/40 rounded-3xl p-6 border border-teal/20 shadow-card flex flex-col justify-between">
          <div>
            <div className="w-12 h-12 rounded-2xl bg-teal text-white flex items-center justify-center mb-4 shadow-md shadow-teal/30">
              <MessageSquareText className="w-6 h-6" />
            </div>
            <h4 className="text-base font-extrabold text-navy">
              AI Health Assistant
            </h4>
            <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
              Have questions about your symptoms, medical terms, or preparing for an in-person doctor appointment? Ask in English or Hindi.
            </p>

            <div className="mt-4 p-3 rounded-2xl bg-white/90 border border-slate-200 text-xs text-slate-600 space-y-1.5">
              <p className="font-semibold text-navy">Try asking:</p>
              <p className="text-[11px] text-teal cursor-pointer hover:underline" onClick={() => navigate('/ai-assistant')}>
                "What can cause a tension headache?"
              </p>
              <p className="text-[11px] text-teal cursor-pointer hover:underline" onClick={() => navigate('/ai-assistant')}>
                "How do I prepare for my doctor visit?"
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200/60 mt-4 flex gap-2">
            <button
              onClick={() => navigate('/ai-assistant')}
              className="flex-1 py-2.5 px-3 rounded-xl bg-teal hover:bg-teal-hover text-white text-xs font-bold transition-all shadow-sm flex items-center justify-center gap-1.5"
            >
              <MessageSquareText className="w-3.5 h-3.5" />
              <span>Open Chat</span>
            </button>
            <button
              onClick={() => navigate('/voice-assistant')}
              className="py-2.5 px-3 rounded-xl bg-white hover:bg-slate-50 text-navy text-xs font-bold transition-all border border-slate-200 flex items-center justify-center gap-1.5"
            >
              <span>Voice</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
