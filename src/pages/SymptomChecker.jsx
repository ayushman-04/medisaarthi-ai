import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useHealth } from '../context/HealthContext';
import { GENERAL_SYMPTOMS, SEVERITY_LEVELS, DURATION_OPTIONS, FREQUENCY_OPTIONS, BODY_REGIONS } from '../data/symptomsData';
import BodyMapViewer from '../components/body-map/BodyMapViewer';
import { extractSymptomsNLP } from '../services/api';
import { 
  Stethoscope, 
  User, 
  Search, 
  Plus, 
  Trash2, 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft, 
  AlertCircle, 
  FileText, 
  Save, 
  Layers, 
  Sparkles,
  Info,
  ShieldCheck,
  ChevronRight,
  RotateCcw,
  Bot
} from 'lucide-react';

export default function SymptomChecker() {
  const navigate = useNavigate();
  const { 
    currentAssessment, 
    updatePersonalDetails, 
    updateMedicalBackground, 
    addSymptom, 
    removeSymptom, 
    updateSymptomDetails, 
    clearSymptoms,
    selectRegion,
    saveCurrentAssessment,
    userProfile,
    t,
    language
  } = useHealth();

  const [currentStep, setCurrentStep] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [showBodyMapModal, setShowBodyMapModal] = useState(false);
  const [hoveredRegion, setHoveredRegion] = useState(null);
  const [validationError, setValidationError] = useState('');
  const [customSymptomText, setCustomSymptomText] = useState('');
  const [nlpInputText, setNlpInputText] = useState('');
  const [isExtractingNLP, setIsExtractingNLP] = useState(false);
  const [nlpExtractedResult, setNlpExtractedResult] = useState(null);

  const handleExtractNLP = async () => {
    if (!nlpInputText.trim()) return;
    setIsExtractingNLP(true);
    setValidationError('');
    try {
      const result = await extractSymptomsNLP(nlpInputText);
      if (result) {
        setNlpExtractedResult(result);
        // Add present symptoms to assessment
        if (result.present_symptoms && result.present_symptoms.length > 0) {
          result.present_symptoms.forEach(sym => {
            addSymptom(sym.charAt(0).toUpperCase() + sym.slice(1), 'General');
          });
        }
      }
    } catch (err) {
      console.error(err);
      setValidationError('NLP extraction error. Please select symptoms manually.');
    } finally {
      setIsExtractingNLP(false);
    }
  };

  const steps = [
    { number: 1, title: t?.personalDetails || 'Personal Details' },
    { number: 2, title: t?.symptomSelection || 'Symptom Selection' },
    { number: 3, title: t?.symptomDetails || 'Symptom Details' },
    { number: 4, title: t?.medicalBackground || 'Medical Background' },
    { number: 5, title: t?.reviewSubmit || 'Review & Submit' },
  ];

  const filteredSymptoms = GENERAL_SYMPTOMS.filter(sym => 
    sym.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleNext = () => {
    setValidationError('');
    if (currentStep === 1) {
      if (!currentAssessment.personalDetails.fullName || !currentAssessment.personalDetails.age) {
        setValidationError('Please provide patient name and age to proceed.');
        return;
      }
    }
    if (currentStep === 2) {
      if (currentAssessment.selectedSymptoms.length === 0) {
        setValidationError('Please select or add at least one symptom to assess.');
        return;
      }
    }
    setCurrentStep(prev => Math.min(prev + 1, 5));
  };

  const handleBack = () => {
    setValidationError('');
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const handleFinalSubmit = () => {
    saveCurrentAssessment();
    navigate('/disease-predictions');
  };

  const handleAddCustom = (e) => {
    e.preventDefault();
    if (!customSymptomText.trim()) return;
    addSymptom(customSymptomText.trim(), 'General');
    setCustomSymptomText('');
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Title & Progress Bar Header */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-card">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-100">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-teal block">
              MediSaarthi Clinical Engine
            </span>
            <h1 className="text-xl sm:text-2xl font-extrabold text-navy">
              {t?.symptomChecker || 'Smart Symptom Checker'}
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={clearSymptoms}
              className="px-3 py-1.5 text-xs text-rose-600 hover:text-rose-700 hover:bg-rose-50 rounded-xl transition-all font-semibold flex items-center gap-1 border border-rose-200"
            >
              <RotateCcw className="w-3.5 h-3.5" /> {t?.resetForm || 'Reset Form'}
            </button>
            <span className="text-xs font-bold px-3 py-1.5 bg-blue-50 text-navy rounded-xl border border-blue-100">
              {t?.step || 'Step'} {currentStep} {t?.of || 'of'} 5
            </span>
          </div>
        </div>

        {/* Step Indicators */}
        <div className="grid grid-cols-5 gap-2 pt-5">
          {steps.map(step => (
            <div 
              key={step.number}
              onClick={() => {
                if (step.number < currentStep) setCurrentStep(step.number);
              }}
              className={`flex flex-col items-center text-center cursor-pointer group`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                currentStep === step.number
                  ? 'bg-teal text-white ring-4 ring-teal/20 scale-105'
                  : currentStep > step.number
                  ? 'bg-navy text-white'
                  : 'bg-slate-100 text-slate-400'
              }`}>
                {currentStep > step.number ? <CheckCircle2 className="w-4 h-4" /> : step.number}
              </div>
              <span className={`text-[10px] mt-1.5 hidden sm:block font-medium truncate max-w-[80px] ${
                currentStep === step.number ? 'text-teal font-bold' : 'text-slate-500'
              }`}>
                {step.title}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Validation Alert */}
      {validationError && (
        <div className="bg-rose-50 border border-rose-200 text-rose-800 px-4 py-3 rounded-2xl text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
          <span>{validationError}</span>
        </div>
      )}

      {/* Step Content */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-card">
        {/* STEP 1: Personal Details */}
        {currentStep === 1 && (
          <div className="space-y-6">
            <div>
              <h3 className="text-base font-bold text-navy flex items-center gap-2">
                <User className="w-4 h-4 text-teal" /> Step 1: Patient Demographics
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Age and biological factors influence disease probability and baseline risk modeling.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={currentAssessment.personalDetails.fullName}
                  onChange={(e) => updatePersonalDetails({ fullName: e.target.value })}
                  placeholder="e.g. Alex Johnson"
                  className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal transition-all"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">Age *</label>
                <input
                  type="number"
                  required
                  min="1"
                  max="120"
                  value={currentAssessment.personalDetails.age}
                  onChange={(e) => updatePersonalDetails({ age: Number(e.target.value) })}
                  className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal transition-all"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">Biological Gender</label>
                <select
                  value={currentAssessment.personalDetails.gender}
                  onChange={(e) => updatePersonalDetails({ gender: e.target.value })}
                  className="w-full text-xs px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal transition-all"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Non-Binary">Non-Binary</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">Height (cm) (Optional)</label>
                <input
                  type="text"
                  value={currentAssessment.personalDetails.height}
                  onChange={(e) => updatePersonalDetails({ height: e.target.value })}
                  placeholder="e.g. 175"
                  className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal transition-all"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">Weight (kg) (Optional)</label>
                <input
                  type="text"
                  value={currentAssessment.personalDetails.weight}
                  onChange={(e) => updatePersonalDetails({ weight: e.target.value })}
                  placeholder="e.g. 70"
                  className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal transition-all"
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: Symptom Selection with 3D Body Map integration */}
        {currentStep === 2 && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-bold text-navy flex items-center gap-2">
                  <Stethoscope className="w-4 h-4 text-teal" /> Step 2: Select or Search Symptoms
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Choose from common conditions, enter custom symptoms, or launch the 3D Body Map.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowBodyMapModal(!showBodyMapModal)}
                className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-navy to-medical text-white text-xs font-bold flex items-center gap-2 shadow-sm hover:opacity-90 transition-all self-start sm:self-auto"
              >
                <Layers className="w-4 h-4 text-teal-light" />
                <span>{showBodyMapModal ? 'Hide 3D Body Map' : 'Open 3D Body Map Picker'}</span>
              </button>
            </div>

            {/* Embedded 3D Body Map Toggle */}
            {showBodyMapModal && (
              <div className="p-4 bg-slate-900 rounded-3xl border border-slate-800 animate-in fade-in">
                <div className="flex items-center justify-between pb-3 text-white text-xs mb-2">
                  <span className="font-bold flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-teal" /> 3D Anatomical Zone Selector
                  </span>
                  <span className="text-slate-400 text-[11px]">Click regions to map symptoms</span>
                </div>
                <BodyMapViewer
                  selectedRegions={currentAssessment.selectedRegions}
                  hoveredRegion={hoveredRegion}
                  onHoverRegion={setHoveredRegion}
                  onSelectRegion={(regionId) => {
                    selectRegion(regionId);
                    const region = BODY_REGIONS.find(r => r.id === regionId);
                    if (region && region.commonSymptoms.length > 0) {
                      addSymptom(region.commonSymptoms[0], region.name);
                    }
                  }}
                  className="h-80 sm:h-96"
                />
              </div>
            )}

            {/* Natural Language Symptom Extraction Box */}
            <div className="p-4 bg-blue-50/70 rounded-2xl border border-blue-200/80 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-navy flex items-center gap-1.5">
                  <Bot className="w-4 h-4 text-teal" /> {t?.nlpTitle || 'Describe Your Symptoms in Plain English'}
                </span>
                <span className="text-[10px] bg-white px-2 py-0.5 rounded-full text-slate-500 font-semibold border border-blue-100">
                  {t?.nlpBadge || 'Negation-Aware NLP Engine'}
                </span>
              </div>
              <p className="text-[11px] text-slate-600 leading-relaxed">
                {t?.nlpDesc || 'Describe how you feel naturally. The AI will extract present symptoms and ignore negated ones.'}
              </p>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={nlpInputText}
                  onChange={(e) => setNlpInputText(e.target.value)}
                  placeholder={t?.nlpPlaceholder || 'e.g. Having fever and sore throat for 2 days, but no chest pain...'}
                  className="flex-1 text-xs px-3.5 py-2.5 rounded-xl border border-blue-200 bg-white focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal transition-all"
                />
                <button
                  type="button"
                  disabled={isExtractingNLP || !nlpInputText.trim()}
                  onClick={handleExtractNLP}
                  className="px-4 py-2.5 bg-navy hover:bg-slate-800 disabled:opacity-50 text-white text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 shrink-0"
                >
                  <Sparkles className="w-3.5 h-3.5 text-teal-light" />
                  <span>{isExtractingNLP ? (t?.extracting || 'Extracting...') : (t?.extractBtn || 'Extract Symptoms')}</span>
                </button>
              </div>

              {nlpExtractedResult && (
                <div className="mt-2 p-3 bg-white rounded-xl border border-slate-200 space-y-2 text-xs">
                  <div className="flex items-center justify-between text-[11px] font-bold">
                    <span className="text-emerald-700">{t?.presentTitle || '✓ Extracted Present Symptoms:'}</span>
                    <span className="text-slate-400">{nlpExtractedResult.present_symptoms.length} identified</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {nlpExtractedResult.present_symptoms.map(s => (
                      <span key={s} className="px-2.5 py-1 bg-emerald-50 text-emerald-800 font-semibold rounded-lg border border-emerald-200 text-[11px]">
                        + {s}
                      </span>
                    ))}
                    {nlpExtractedResult.present_symptoms.length === 0 && (
                      <span className="text-slate-400 text-[11px]">No active symptoms recognized.</span>
                    )}
                  </div>
                  {nlpExtractedResult.negated_symptoms.length > 0 && (
                    <div className="pt-1 border-t border-slate-100">
                      <span className="text-[10px] font-bold text-rose-600 block mb-1">{t?.negatedTitle || '✕ Negated / Denied (Excluded):'}</span>
                      <div className="flex flex-wrap gap-1.5">
                        {nlpExtractedResult.negated_symptoms.map(ns => (
                          <span key={ns} className="px-2 py-0.5 bg-rose-50 text-rose-700 font-medium rounded-lg border border-rose-200 text-[10px]">
                            no {ns}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Search Bar & Custom Input */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Filter common clinical symptoms..."
                  className="w-full text-xs pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal transition-all"
                />
              </div>

              <form onSubmit={handleAddCustom} className="flex gap-2">
                <input
                  type="text"
                  value={customSymptomText}
                  onChange={(e) => setCustomSymptomText(e.target.value)}
                  placeholder="Type any specific symptom..."
                  className="flex-1 text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal transition-all"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 bg-teal hover:bg-teal-hover text-white text-xs font-bold rounded-xl transition-all"
                >
                  Add
                </button>
              </form>
            </div>

            {/* Common Symptoms Grid Chips */}
            <div>
              <span className="text-xs font-semibold text-slate-700 block mb-2">
                Select Observed Symptoms:
              </span>
              <div className="flex flex-wrap gap-2 max-h-48 overflow-y-auto p-1">
                {filteredSymptoms.map((sym) => {
                  const isSelected = currentAssessment.selectedSymptoms.some(
                    s => s.name.toLowerCase() === sym.toLowerCase()
                  );
                  return (
                    <button
                      key={sym}
                      type="button"
                      onClick={() => {
                        if (isSelected) removeSymptom(sym);
                        else addSymptom(sym, 'General');
                      }}
                      className={`text-xs px-3 py-1.5 rounded-xl font-medium transition-all flex items-center gap-1.5 border ${
                        isSelected
                          ? 'bg-teal text-white border-teal shadow-xs scale-105'
                          : 'bg-slate-50 hover:bg-blue-50 text-slate-700 border-slate-200'
                      }`}
                    >
                      {isSelected ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5 text-slate-400" />}
                      {sym}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Selected Symptoms Chips */}
            <div className="p-4 bg-blue-50/50 rounded-2xl border border-blue-100">
              <span className="text-xs font-bold text-navy block mb-2">
                Currently Selected Symptoms ({currentAssessment.selectedSymptoms.length}):
              </span>
              {currentAssessment.selectedSymptoms.length === 0 ? (
                <p className="text-xs text-slate-400">No symptoms selected yet. Select from above.</p>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {currentAssessment.selectedSymptoms.map((s) => (
                    <span 
                      key={s.name}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-teal text-navy text-xs font-semibold shadow-xs"
                    >
                      <span>{s.name}</span>
                      <button 
                        onClick={() => removeSymptom(s.name)}
                        className="text-slate-400 hover:text-rose-500"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* STEP 3: Symptom Details (Severity, Duration, Frequency, Trend) */}
        {currentStep === 3 && (
          <div className="space-y-6">
            <div>
              <h3 className="text-base font-bold text-navy flex items-center gap-2">
                <FileText className="w-4 h-4 text-teal" /> Step 3: Symptom Severity & Duration
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Specify detailed parameters for each selected symptom to calibrate risk and triage accurately.
              </p>
            </div>

            <div className="space-y-4">
              {currentAssessment.selectedSymptoms.map((sym, idx) => (
                <div key={sym.name} className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                    <span className="text-xs font-bold text-navy flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-medical text-white text-[10px] flex items-center justify-center font-bold">
                        {idx + 1}
                      </span>
                      {sym.name} ({sym.region || 'General'})
                    </span>
                    <button
                      onClick={() => removeSymptom(sym.name)}
                      className="text-xs text-rose-500 hover:underline flex items-center gap-1"
                    >
                      <Trash2 className="w-3 h-3" /> Remove
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="text-[11px] font-semibold text-slate-600 block mb-1">Severity</label>
                      <select
                        value={sym.severity || 'moderate'}
                        onChange={(e) => updateSymptomDetails(sym.name, { severity: e.target.value })}
                        className="w-full text-xs px-3 py-2 rounded-xl border border-slate-200 bg-white"
                      >
                        <option value="mild">Mild (Noticeable)</option>
                        <option value="moderate">Moderate (Interferes)</option>
                        <option value="severe">Severe (High Pain)</option>
                        <option value="critical">Critical / Intense</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-[11px] font-semibold text-slate-600 block mb-1">Duration</label>
                      <select
                        value={sym.duration || '1 to 3 days'}
                        onChange={(e) => updateSymptomDetails(sym.name, { duration: e.target.value })}
                        className="w-full text-xs px-3 py-2 rounded-xl border border-slate-200 bg-white"
                      >
                        {DURATION_OPTIONS.map(d => <option key={d} value={d}>{d}</option>)}
                      </select>
                    </div>

                    <div>
                      <label className="text-[11px] font-semibold text-slate-600 block mb-1">Trend</label>
                      <select
                        value={sym.trend || 'Unchanged'}
                        onChange={(e) => updateSymptomDetails(sym.name, { trend: e.target.value })}
                        className="w-full text-xs px-3 py-2 rounded-xl border border-slate-200 bg-white"
                      >
                        <option value="Gradually worsening">Gradually worsening</option>
                        <option value="Unchanged / Steady">Unchanged / Steady</option>
                        <option value="Gradually improving">Gradually improving</option>
                        <option value="Fluctuating">Fluctuating</option>
                      </select>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* STEP 4: Medical Background */}
        {currentStep === 4 && (
          <div className="space-y-6">
            <div>
              <h3 className="text-base font-bold text-navy flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-teal" /> Step 4: Medical Background & History
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Disclosing known conditions, current medications, and allergies allows holistic symptom evaluation.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">
                  Existing Medical Conditions (e.g. Asthma, Hypertension, Diabetes)
                </label>
                <input
                  type="text"
                  value={currentAssessment.medicalBackground.conditions || ''}
                  onChange={(e) => updateMedicalBackground({ conditions: e.target.value })}
                  placeholder="e.g. Mild seasonal asthma, no hypertension"
                  className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal transition-all"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">
                  Current Medications & Supplements
                </label>
                <input
                  type="text"
                  value={currentAssessment.medicalBackground.medications || ''}
                  onChange={(e) => updateMedicalBackground({ medications: e.target.value })}
                  placeholder="e.g. Daily Vitamin D, Inhaler as needed"
                  className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal transition-all"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">
                  Known Drug or Environmental Allergies
                </label>
                <input
                  type="text"
                  value={currentAssessment.medicalBackground.allergies || ''}
                  onChange={(e) => updateMedicalBackground({ allergies: e.target.value })}
                  placeholder="e.g. Penicillin, Pollen"
                  className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal transition-all"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">
                  Additional Notes or Observations
                </label>
                <textarea
                  rows="3"
                  value={currentAssessment.medicalBackground.additionalNotes || ''}
                  onChange={(e) => updateMedicalBackground({ additionalNotes: e.target.value })}
                  placeholder="Any other triggers, lifestyle changes, or details to note..."
                  className="w-full text-xs p-3.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal transition-all"
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 5: Review & Submit */}
        {currentStep === 5 && (
          <div className="space-y-6">
            <div>
              <h3 className="text-base font-bold text-navy flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal" /> Step 5: Complete Assessment Review
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Please verify your details before running simulated disease predictions and generating your health report.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                <span className="text-xs font-bold text-navy block mb-2">Patient Profile</span>
                <p className="text-xs text-slate-700"><strong>Name:</strong> {currentAssessment.personalDetails.fullName}</p>
                <p className="text-xs text-slate-700 mt-1"><strong>Age:</strong> {currentAssessment.personalDetails.age} years • {currentAssessment.personalDetails.gender}</p>
                <p className="text-xs text-slate-700 mt-1"><strong>Height / Weight:</strong> {currentAssessment.personalDetails.height || 'N/A'} cm / {currentAssessment.personalDetails.weight || 'N/A'} kg</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                <span className="text-xs font-bold text-navy block mb-2">Medical Background</span>
                <p className="text-xs text-slate-700 truncate"><strong>Conditions:</strong> {currentAssessment.medicalBackground.conditions || 'None'}</p>
                <p className="text-xs text-slate-700 truncate mt-1"><strong>Medications:</strong> {currentAssessment.medicalBackground.medications || 'None'}</p>
                <p className="text-xs text-slate-700 truncate mt-1"><strong>Allergies:</strong> {currentAssessment.medicalBackground.allergies || 'None'}</p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-blue-50/60 border border-blue-100">
              <span className="text-xs font-bold text-navy block mb-2">
                Reported Symptoms Summary ({currentAssessment.selectedSymptoms.length}):
              </span>
              <div className="space-y-2">
                {currentAssessment.selectedSymptoms.map((s) => (
                  <div key={s.name} className="flex items-center justify-between text-xs py-1 border-b border-blue-100/60 last:border-0">
                    <span className="font-semibold text-navy">{s.name} ({s.region || 'General'})</span>
                    <span className="text-slate-600">{s.severity} • {s.duration} • {s.trend}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between pt-6 border-t border-slate-100 mt-6">
          <button
            type="button"
            onClick={handleBack}
            disabled={currentStep === 1}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 border transition-all ${
              currentStep === 1
                ? 'opacity-40 cursor-not-allowed border-slate-200 text-slate-400'
                : 'border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Previous</span>
          </button>

          {currentStep < 5 ? (
            <button
              type="button"
              onClick={handleNext}
              className="px-6 py-2.5 rounded-xl bg-teal hover:bg-teal-hover text-white text-xs font-bold flex items-center gap-2 shadow-md shadow-teal/20 transition-all hover:scale-105"
            >
              <span>Continue</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleFinalSubmit}
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-navy via-medical to-teal text-white text-xs font-bold flex items-center gap-2 shadow-lg shadow-navy/20 transition-all hover:scale-105"
            >
              <Sparkles className="w-4 h-4" />
              <span>Compute Predictions & View Insights</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
