import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useHealth } from '../context/HealthContext';
import { 
  Activity, 
  Sparkles, 
  BrainCircuit, 
  ShieldAlert, 
  ChevronRight, 
  BarChart2, 
  ArrowRight, 
  Check, 
  X, 
  Info,
  Scale,
  ExternalLink,
  CheckCircle2
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  Cell 
} from 'recharts';

export default function DiseasePredictions() {
  const navigate = useNavigate();
  const { predictions, currentAssessment, t } = useHealth();

  const [selectedConditionModal, setSelectedConditionModal] = useState(null);
  const [compareList, setCompareList] = useState([]);
  const [showCompareModal, setShowCompareModal] = useState(false);

  const toggleCompare = (condition) => {
    setCompareList(prev => {
      const exists = prev.some(c => c.id === condition.id);
      if (exists) return prev.filter(c => c.id !== condition.id);
      if (prev.length >= 3) return [prev[1], prev[2], condition];
      return [...prev, condition];
    });
  };

  const chartData = predictions.slice(0, 5).map(p => ({
    name: p.name.length > 24 ? p.name.slice(0, 22) + '...' : p.name,
    fullName: p.name,
    confidence: p.confidence
  }));

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-card flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-teal block">
              Multi-Condition Statistical Modeling
            </span>
            <span className="px-2 py-0.5 rounded-full bg-teal-light text-teal text-[10px] font-bold">
              Machine Learning Model (MNB)
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-navy mt-1">
            {t?.predictions || 'Disease Predictions & Clinical Insights'}
          </h1>
          <p className="text-xs text-slate-500 mt-1 max-w-2xl leading-relaxed">
            Multi-hypothesis condition scoring matching your {currentAssessment.selectedSymptoms.length} reported symptoms against known clinical symptom vectors.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          {compareList.length > 0 && (
            <button
              onClick={() => setShowCompareModal(true)}
              className="px-4 py-2.5 rounded-xl bg-teal text-white text-xs font-bold flex items-center gap-2 shadow-md shadow-teal/20 transition-all hover:scale-105"
            >
              <Scale className="w-4 h-4" />
              <span>Compare ({compareList.length})</span>
            </button>
          )}
          <button
            onClick={() => navigate('/explainable-ai')}
            className="px-4 py-2.5 rounded-xl bg-navy hover:bg-navy-light text-white text-xs font-bold flex items-center gap-2 shadow-sm transition-all"
          >
            <BrainCircuit className="w-4 h-4 text-teal-light" />
            <span>Explainable AI (XAI)</span>
          </button>
        </div>
      </div>

      {/* Top Interactive Probability Overview Chart */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-card">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
          <div>
            <h3 className="text-sm font-bold text-navy flex items-center gap-2">
              <BarChart2 className="w-4 h-4 text-medical" />
              Comparative Match Probabilities (Illustrative)
            </h3>
            <p className="text-xs text-slate-400">Relative confidence distribution for top matched health profiles</p>
          </div>
          <span className="text-xs text-slate-400 font-medium">Top 5 Conditions</span>
        </div>

        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} layout="vertical" margin={{ top: 5, right: 30, left: 40, bottom: 5 }}>
              <XAxis type="number" domain={[0, 100]} unit="%" tick={{ fontSize: 11 }} />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 11, fill: '#153B72' }} width={160} />
              <Tooltip 
                formatter={(val) => [`${val}% Match`, 'Confidence']}
                contentStyle={{ backgroundColor: '#153B72', borderRadius: '12px', border: 'none', color: '#fff', fontSize: '12px' }}
              />
              <Bar dataKey="confidence" radius={[0, 8, 8, 0]}>
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={index === 0 ? '#159C9A' : index === 1 ? '#3478C8' : '#8EAEDB'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Prediction Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {predictions.map((cond, idx) => {
          const isComparing = compareList.some(c => c.id === cond.id);
          return (
            <div
              key={cond.id}
              className={`bg-white rounded-3xl p-6 border transition-all duration-200 flex flex-col justify-between ${
                idx === 0 
                  ? 'border-teal shadow-lg shadow-teal/10 ring-2 ring-teal/20' 
                  : 'border-slate-200/80 shadow-card hover:border-medical/40'
              }`}
            >
              <div>
                {/* Badge Header */}
                <div className="flex items-center justify-between mb-3">
                  <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-md ${
                    idx === 0 ? 'bg-teal text-white' : 'bg-slate-100 text-slate-600'
                  }`}>
                    {idx === 0 ? 'Primary Match' : `Differential #${idx + 1}`}
                  </span>
                  <span className="text-xs font-black text-teal">
                    {cond.confidence}% Confidence
                  </span>
                </div>

                <h3 className="text-base font-extrabold text-navy leading-snug">
                  {cond.name}
                </h3>
                <span className="text-[11px] font-semibold text-medical block mt-0.5">
                  Category: {cond.category} • ICD-10 {cond.icdCode}
                </span>

                <p className="text-xs text-slate-500 mt-2.5 leading-relaxed line-clamp-3">
                  {cond.description}
                </p>

                {/* Match Progress Bar */}
                <div className="mt-4">
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full ${
                        idx === 0 ? 'bg-gradient-to-r from-teal to-emerald-500' : 'bg-medical'
                      }`}
                      style={{ width: `${cond.confidence}%` }}
                    />
                  </div>
                </div>

                {/* Contributing Symptoms Pills */}
                <div className="mt-4 pt-3 border-t border-slate-100">
                  <span className="text-[11px] font-bold text-navy block mb-1.5">
                    Associated Symptoms:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {cond.commonSymptoms.slice(0, 4).map(sym => (
                      <span
                        key={sym}
                        className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-blue-50 text-slate-700"
                      >
                        {sym}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => toggleCompare(cond)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                    isComparing 
                      ? 'bg-teal text-white border-teal' 
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {isComparing ? 'Comparing' : 'Compare'}
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedConditionModal(cond)}
                  className="px-3.5 py-1.5 rounded-xl bg-navy hover:bg-navy-light text-white text-xs font-bold flex items-center gap-1.5 shadow-xs transition-all"
                >
                  <span>Details</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Condition Details Modal */}
      {selectedConditionModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-dark/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl border border-slate-100 p-6 sm:p-8 relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelectedConditionModal(null)}
              className="absolute top-5 right-5 p-2 text-slate-400 hover:text-navy hover:bg-slate-100 rounded-xl transition-all"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-teal">
                Clinical Condition Breakdown
              </span>
              <span className="text-[10px] px-2 py-0.5 bg-blue-50 text-navy rounded font-bold">
                Clinical Reference Profile
              </span>
            </div>

            <h2 className="text-xl font-black text-navy leading-snug">
              {selectedConditionModal.name}
            </h2>
            <p className="text-xs text-medical font-semibold mt-1">
              Category: {selectedConditionModal.category} • ICD Code: {selectedConditionModal.icdCode}
            </p>

            <p className="text-xs text-slate-600 mt-3 leading-relaxed">
              {selectedConditionModal.description}
            </p>

            {/* Contributing Red Flags */}
            <div className="mt-5 p-4 rounded-2xl bg-rose-50 border border-rose-200">
              <h4 className="text-xs font-bold text-rose-900 flex items-center gap-1.5 mb-2">
                <ShieldAlert className="w-4 h-4 text-rose-600" /> Clinical Warning Signs / Red Flags:
              </h4>
              <ul className="text-xs text-rose-800 space-y-1 list-disc list-inside">
                {selectedConditionModal.redFlags.map((rf, i) => (
                  <li key={i}>{rf}</li>
                ))}
              </ul>
            </div>

            {/* Lifestyle & Supportive Care Advice */}
            <div className="mt-4 p-4 rounded-2xl bg-blue-50/60 border border-blue-100">
              <h4 className="text-xs font-bold text-navy mb-2 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-teal" /> General Supportive Advice:
              </h4>
              <ul className="text-xs text-slate-700 space-y-1.5">
                {selectedConditionModal.lifestyleAdvice.map((la, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal mt-1.5 shrink-0" />
                    <span>{la}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
              <button
                onClick={() => {
                  setSelectedConditionModal(null);
                  navigate('/explainable-ai');
                }}
                className="text-xs font-bold text-teal hover:underline flex items-center gap-1"
              >
                Inspect SHAP Feature Importance <ChevronRight className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => setSelectedConditionModal(null)}
                className="px-4 py-2 rounded-xl bg-navy text-white text-xs font-bold"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Comparison Modal */}
      {showCompareModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-dark/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white w-full max-w-4xl rounded-3xl shadow-2xl border border-slate-100 p-6 sm:p-8 relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setShowCompareModal(false)}
              className="absolute top-5 right-5 p-2 text-slate-400 hover:text-navy hover:bg-slate-100 rounded-xl transition-all"
            >
              <X className="w-5 h-5" />
            </button>

            <h2 className="text-xl font-black text-navy mb-1 flex items-center gap-2">
              <Scale className="w-5 h-5 text-teal" /> Condition Comparison Matrix
            </h2>
            <p className="text-xs text-slate-400 mb-6">Compare matched features, risk factors, and specialists</p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {compareList.map(c => (
                <div key={c.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-navy truncate">{c.name}</span>
                    <span className="text-xs font-black text-teal">{c.confidence}%</span>
                  </div>
                  <p className="text-[11px] text-slate-500 mb-3">{c.category}</p>
                  
                  <div className="space-y-2 text-xs">
                    <div>
                      <span className="font-semibold text-slate-700 block">Primary Specialist:</span>
                      <span className="text-medical font-medium">{c.primarySpecialist}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-slate-700 block">Base Urgency:</span>
                      <span className="text-amber-700 font-medium">{c.urgency}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-slate-700 block">Associated Symptoms:</span>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {c.commonSymptoms.map(s => (
                          <span key={s} className="text-[10px] bg-white border border-slate-200 px-1.5 py-0.5 rounded">
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
