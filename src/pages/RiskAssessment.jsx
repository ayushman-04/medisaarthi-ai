import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useHealth } from '../context/HealthContext';
import { 
  ShieldAlert, 
  AlertTriangle, 
  PhoneCall, 
  Clock, 
  CheckCircle2, 
  ArrowRight, 
  FileText, 
  Sparkles,
  HeartPulse,
  Info
} from 'lucide-react';
import MedicalDisclaimer from '../components/common/MedicalDisclaimer';

export default function RiskAssessment() {
  const navigate = useNavigate();
  const { riskAssessment, currentAssessment, predictions, t } = useHealth();

  const categories = [
    {
      name: 'Low Risk',
      color: 'bg-emerald-500',
      textColor: 'text-emerald-700',
      bgColor: 'bg-emerald-50',
      borderColor: 'border-emerald-200',
      desc: 'Self-limiting symptoms suitable for home observation, hydration, and monitoring.'
    },
    {
      name: 'Moderate Risk',
      color: 'bg-amber-500',
      textColor: 'text-amber-700',
      bgColor: 'bg-amber-50',
      borderColor: 'border-amber-200',
      desc: 'Symptoms may require evaluation by a general physician within 24-48 hours.'
    },
    {
      name: 'High Risk',
      color: 'bg-rose-500',
      textColor: 'text-rose-700',
      bgColor: 'bg-rose-50',
      borderColor: 'border-rose-200',
      desc: 'Significant discomfort or persistent multi-system involvement requiring same-day clinical assessment.'
    },
    {
      name: 'Emergency',
      color: 'bg-red-800',
      textColor: 'text-red-900',
      bgColor: 'bg-red-100',
      borderColor: 'border-red-300',
      desc: 'Acute, severe, or life-threatening red-flag indicators demanding immediate emergency department care.'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Prominent Safety Alert Banner */}
      <MedicalDisclaimer compact={false} />

      {/* Page Header */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-card flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-rose-600 block">
              MediSaarthi Clinical Safety Protocol
            </span>
            <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-navy mt-1">
            {t?.riskAssessment || 'Health Risk & Urgency Matrix'}
          </h1>
          <p className="text-xs text-slate-500 mt-1 max-w-2xl leading-relaxed">
            Rule-based urgency classification to help prioritize clinical follow-up based on your {currentAssessment.selectedSymptoms.length} reported symptoms.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate('/health-reports')}
            className="px-4 py-2.5 rounded-xl bg-navy hover:bg-navy-light text-white text-xs font-bold flex items-center gap-2 shadow-sm transition-all"
          >
            <FileText className="w-4 h-4 text-teal-light" />
            <span>Generate Doctor Report</span>
          </button>
        </div>
      </div>

      {/* Main Risk Gauge & Status Banner */}
      <div className={`rounded-3xl p-6 sm:p-8 border shadow-card transition-all ${riskAssessment.bgColor} ${riskAssessment.borderColor}`}>
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/90 border border-slate-200 text-xs font-bold text-navy shadow-xs">
              <HeartPulse className="w-4 h-4 text-rose-500" />
              <span>Current Assessment Status</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-navy tracking-tight">
              {riskAssessment.level}
            </h2>
            <p className="text-xs text-slate-700 max-w-xl leading-relaxed font-medium">
              {riskAssessment.summary}
            </p>
          </div>

          {/* Visual Gauge Meter */}
          <div className="bg-white/90 p-5 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col items-center min-w-[220px]">
            <span className="text-[10px] font-bold uppercase text-slate-400 mb-1">Simulated Triage Score</span>
            <div className="text-4xl font-black text-navy">{riskAssessment.score} <span className="text-base text-slate-400">/ 100</span></div>
            
            {/* Visual Gauge Bar */}
            <div className="w-44 h-3 bg-slate-200 rounded-full mt-3 overflow-hidden p-0.5">
              <div 
                className="h-full rounded-full transition-all duration-700"
                style={{ 
                  width: `${riskAssessment.score}%`, 
                  backgroundColor: riskAssessment.color 
                }}
              />
            </div>
            <span className="text-[11px] font-semibold text-slate-500 mt-2">
              Timeline: {riskAssessment.recommendedTimeline}
            </span>
          </div>
        </div>

        {/* Action Callout */}
        <div className="mt-6 pt-5 border-t border-slate-200/80 bg-white/70 p-4 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-navy text-white shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-bold text-navy block">Recommended Course of Action:</span>
              <p className="text-xs text-slate-700 font-medium">{riskAssessment.urgencyAction}</p>
            </div>
          </div>
          <button
            onClick={() => navigate('/doctor-recommendations')}
            className="px-4 py-2 bg-teal hover:bg-teal-hover text-white text-xs font-bold rounded-xl transition-all shadow-sm shrink-0 flex items-center gap-1.5"
          >
            <span>Find Specialist</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* 4 Risk Categories Grid */}
      <div>
        <h3 className="text-sm font-bold text-navy mb-3 flex items-center gap-2">
          <Info className="w-4 h-4 text-teal" />
          Clinical Triage Tiers (Standard Reference Matrix)
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {categories.map((cat) => {
            const isCurrent = riskAssessment.level.toLowerCase().includes(cat.name.toLowerCase());
            return (
              <div
                key={cat.name}
                className={`p-5 rounded-3xl border transition-all ${
                  isCurrent 
                    ? `${cat.bgColor} ${cat.borderColor} ring-2 ring-navy/20 shadow-md` 
                    : 'bg-white border-slate-200/80 shadow-xs'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className={`w-3 h-3 rounded-full ${cat.color}`} />
                    <span className="text-xs font-bold text-navy">{cat.name}</span>
                  </div>
                  {isCurrent && (
                    <span className="text-[10px] uppercase font-black px-2 py-0.5 rounded bg-navy text-white">
                      Active
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {cat.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Red Flag Warning Signs Notice */}
      <div className="bg-red-50 border border-red-200 rounded-3xl p-6 sm:p-7">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-red-600 text-white rounded-2xl shrink-0">
            <PhoneCall className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-base font-extrabold text-red-950">
              When to Seek Immediate Emergency Attention
            </h4>
            <p className="text-xs text-red-800/90 mt-1 leading-relaxed">
              Regardless of any automated recommendation, do not wait if you or anyone in your presence exhibits any of the following critical emergency symptoms:
            </p>

            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-3 text-xs text-red-900 font-medium">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-red-600" />
                <span>Crushing chest pain radiating to arm, jaw, or neck</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-red-600" />
                <span>Sudden severe shortness of breath or blue-tinted lips</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-red-600" />
                <span>Facial droop, unilateral arm numbness, or speech slurring</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-red-600" />
                <span>Sudden loss of consciousness or intense sudden confusion</span>
              </li>
            </ul>

            <div className="mt-4 flex items-center gap-2 text-xs font-bold text-red-900">
              <span>National Emergency Hotline: Call 911 / 112 or visit the nearest emergency room immediately.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
