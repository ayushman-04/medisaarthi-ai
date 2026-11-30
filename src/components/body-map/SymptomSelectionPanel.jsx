import React, { useState } from 'react';
import { BODY_REGIONS } from '../../data/symptomsData';
import { 
  Plus, 
  X, 
  Trash2, 
  CheckCircle2, 
  ArrowRight, 
  AlertCircle,
  Sparkles,
  ShieldAlert
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function SymptomSelectionPanel({
  selectedRegions = [],
  activeRegionId,
  selectedSymptoms = [],
  onSelectRegion,
  onAddSymptom,
  onRemoveSymptom,
  onClearAll
}) {
  const navigate = useNavigate();
  const [customSymptomInput, setCustomSymptomInput] = useState('');

  const activeRegion = BODY_REGIONS.find(r => r.id === activeRegionId) || 
                       BODY_REGIONS.find(r => r.id === selectedRegions[selectedRegions.length - 1]) ||
                       BODY_REGIONS[0];

  const handleAddCustom = (e) => {
    e.preventDefault();
    if (!customSymptomInput.trim()) return;
    onAddSymptom(customSymptomInput.trim(), activeRegion.name);
    setCustomSymptomInput('');
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200/80 shadow-card p-5 lg:p-6 flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-100">
        <div>
          <span className="text-[11px] uppercase tracking-wider font-bold text-teal block">
            Interactive Diagnostics
          </span>
          <h3 className="text-lg font-bold text-navy">
            {activeRegion.name} Region
          </h3>
        </div>
        <span className="text-xs font-semibold px-2.5 py-1 bg-medical-light text-navy rounded-full">
          {activeRegion.category}
        </span>
      </div>

      <p className="text-xs text-slate-500 mt-2.5 mb-4">
        {activeRegion.description}. Click below to add symptoms associated with this anatomical zone.
      </p>

      {/* Recommended Symptoms Chips for this region */}
      <div className="mb-5">
        <label className="text-xs font-semibold text-slate-700 block mb-2 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-teal" /> Common {activeRegion.name} Symptoms:
        </label>
        <div className="flex flex-wrap gap-2">
          {activeRegion.commonSymptoms.map(sym => {
            const isAdded = selectedSymptoms.some(s => s.name.toLowerCase() === sym.toLowerCase());
            return (
              <button
                key={sym}
                onClick={() => {
                  if (isAdded) {
                    onRemoveSymptom(sym);
                  } else {
                    onAddSymptom(sym, activeRegion.name);
                  }
                }}
                className={`text-xs px-3 py-1.5 rounded-xl font-medium transition-all flex items-center gap-1.5 border ${
                  isAdded
                    ? 'bg-teal text-white border-teal shadow-sm shadow-teal/30 scale-[1.02]'
                    : 'bg-slate-50 hover:bg-blue-50 text-slate-700 border-slate-200 hover:border-medical/40'
                }`}
              >
                {isAdded ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5 text-slate-400" />}
                {sym}
              </button>
            );
          })}
        </div>
      </div>

      {/* Custom Symptom Input */}
      <form onSubmit={handleAddCustom} className="flex gap-2 mb-5">
        <input
          type="text"
          value={customSymptomInput}
          onChange={(e) => setCustomSymptomInput(e.target.value)}
          placeholder={`Add another symptom for ${activeRegion.name}...`}
          className="flex-1 text-xs px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal transition-all"
        />
        <button
          type="submit"
          className="px-3.5 py-2.5 bg-navy hover:bg-navy-light text-white text-xs font-semibold rounded-xl transition-all"
        >
          Add
        </button>
      </form>

      {/* Currently Selected Symptoms Summary */}
      <div className="flex-1 flex flex-col justify-between border-t border-slate-100 pt-4">
        <div>
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-xs font-bold text-navy flex items-center gap-1.5">
              Mapped Assessment Symptoms ({selectedSymptoms.length})
            </span>
            {selectedSymptoms.length > 0 && (
              <button
                onClick={onClearAll}
                className="text-[11px] text-rose-600 hover:text-rose-700 font-semibold flex items-center gap-1"
              >
                <Trash2 className="w-3 h-3" /> Clear All
              </button>
            )}
          </div>

          {selectedSymptoms.length === 0 ? (
            <div className="text-center py-6 px-4 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
              <AlertCircle className="w-6 h-6 text-slate-400 mx-auto mb-1.5" />
              <p className="text-xs font-medium text-slate-600">No symptoms selected yet</p>
              <p className="text-[11px] text-slate-400 mt-0.5">Click tags above or on the 3D model to begin mapping</p>
            </div>
          ) : (
            <div className="max-h-48 overflow-y-auto space-y-2 pr-1">
              {selectedSymptoms.map((symptom) => (
                <div
                  key={symptom.name}
                  className="flex items-center justify-between p-2.5 bg-blue-50/60 border border-blue-100 rounded-xl"
                >
                  <div>
                    <span className="text-xs font-bold text-navy block">{symptom.name}</span>
                    <span className="text-[10px] text-medical font-medium">{symptom.region || 'General'}</span>
                  </div>
                  <button
                    onClick={() => onRemoveSymptom(symptom.name)}
                    className="p-1 text-slate-400 hover:text-rose-500 rounded-lg transition-colors"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* CTA to complete symptom checker */}
        <div className="pt-4 mt-4 border-t border-slate-100">
          <button
            onClick={() => navigate('/symptom-checker')}
            disabled={selectedSymptoms.length === 0}
            className={`w-full py-3 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md ${
              selectedSymptoms.length > 0
                ? 'bg-gradient-to-r from-navy to-medical text-white hover:shadow-lg hover:shadow-medical/20'
                : 'bg-slate-100 text-slate-400 cursor-not-allowed'
            }`}
          >
            <span>Proceed to Symptom Assessment</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <p className="text-[10px] text-slate-400 text-center mt-2 flex items-center justify-center gap-1">
            <ShieldAlert className="w-3 h-3 text-amber-500" />
            Simulated educational mapping only
          </p>
        </div>
      </div>
    </div>
  );
}
