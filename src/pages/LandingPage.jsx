import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Activity, 
  ArrowRight, 
  BrainCircuit, 
  ShieldCheck, 
  UserCheck, 
  Stethoscope, 
  FileText, 
  Mic, 
  ChevronRight, 
  CheckCircle2, 
  Sparkles, 
  HeartPulse, 
  Lock,
  Layers
} from 'lucide-react';
import AuthModal from '../components/layout/AuthModal';

export default function LandingPage() {
  const navigate = useNavigate();
  const [showAuthModal, setShowAuthModal] = useState(false);

  return (
    <div className="min-h-screen bg-healthBg text-slate-800">
      {/* Top Floating Glass Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-200/80 px-4 sm:px-8 py-3.5 transition-all">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-navy to-teal flex items-center justify-center text-white shadow-md shadow-navy/20">
              <Activity className="w-5 h-5" />
            </div>
            <div>
              <span className="text-base font-extrabold text-navy tracking-tight block">
                MediSaarthi AI
              </span>
              <span className="text-[10px] text-teal font-bold uppercase tracking-wider block">
                Evidence-Grounded Healthcare Assistant
              </span>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-6 text-xs font-semibold text-slate-600">
            <a href="#features" className="hover:text-medical transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-medical transition-colors">How It Works</a>
            <a href="#3d-bodymap" className="hover:text-medical transition-colors">3D Body Map</a>
            <a href="#disclaimer" className="hover:text-medical transition-colors">Safety Standards</a>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => navigate('/symptom-checker')}
              className="text-xs font-semibold px-4 py-2 text-navy hover:text-medical transition-colors"
            >
              Start Assessment
            </button>
            <button
              onClick={() => navigate('/dashboard')}
              className="text-xs font-bold px-4 py-2 rounded-xl bg-gradient-to-r from-navy via-medical to-teal text-white shadow-md shadow-navy/20 hover:opacity-95 transition-all flex items-center gap-1.5"
            >
              <span>Launch Platform</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-28 pb-16 sm:pt-36 sm:pb-24 px-4 sm:px-8 overflow-hidden relative">
        {/* Glow ambient background orbs */}
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[700px] h-[450px] bg-gradient-to-tr from-blue-200/40 via-teal-100/30 to-indigo-100/40 rounded-full blur-3xl pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Text */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-medical-light border border-medical/20 text-navy text-xs font-semibold shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-teal" />
              <span>Next-Gen Healthcare Intelligence Platform</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-navy tracking-tight leading-[1.12]">
              Your Health, <br />
              <span className="bg-gradient-to-r from-medical via-teal to-teal text-transparent bg-clip-text">
                Smarter with AI.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
              Understand your symptoms, explore possible health conditions, and make more informed healthcare decisions with an intelligent healthcare assistant.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
              <button
                onClick={() => navigate('/symptom-checker')}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-gradient-to-r from-navy via-medical to-teal text-white font-bold text-sm shadow-xl shadow-navy/20 hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
              >
                <span>Get Started — Check Symptoms</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => navigate('/body-map')}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white border border-slate-200 text-navy font-bold text-sm shadow-sm hover:bg-slate-50 transition-all flex items-center justify-center gap-2"
              >
                <Layers className="w-4 h-4 text-teal" />
                <span>Explore 3D Body Map</span>
              </button>
            </div>

            {/* Quick trust metrics */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-200/80 max-w-lg mx-auto lg:mx-0">
              <div>
                <span className="text-2xl font-black text-navy block">18+</span>
                <span className="text-xs text-slate-500 font-medium">Anatomical 3D Zones</span>
              </div>
              <div>
                <span className="text-2xl font-black text-teal block">XAI</span>
                <span className="text-xs text-slate-500 font-medium">SHAP Explainability</span>
              </div>
              <div>
                <span className="text-2xl font-black text-medical block">100%</span>
                <span className="text-xs text-slate-500 font-medium">Client-Side Privacy</span>
              </div>
            </div>
          </div>

          {/* Right Hero Visual Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none rounded-3xl bg-gradient-to-b from-[#153B72] to-[#0A1B36] p-6 text-white shadow-2xl border border-blue-900/40">
              <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-5">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-teal animate-pulse" />
                  <span className="text-xs font-bold text-slate-200 uppercase tracking-wider">3D Anatomical Engine</span>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded-md bg-white/10 text-teal-light font-semibold">
                  WebGL Live
                </span>
              </div>

              {/* Stylized Visual Mock */}
              <div className="h-64 sm:h-72 rounded-2xl bg-gradient-to-t from-navy-dark to-slate-900/80 border border-white/10 flex flex-col items-center justify-center p-6 text-center relative overflow-hidden group">
                <div className="absolute inset-0 bg-[radial-gradient(#159C9A_1px,transparent_1px)] [background-size:16px_16px] opacity-25" />
                <div className="w-20 h-20 rounded-full bg-teal/20 border-2 border-teal flex items-center justify-center text-teal mb-4 pulse-animation">
                  <UserCheck className="w-10 h-10" />
                </div>
                <h4 className="text-sm font-bold text-white relative z-10">
                  Interactive 3D Human Anatomy
                </h4>
                <p className="text-xs text-slate-300 max-w-xs mt-1 relative z-10">
                  Rotate 360°, inspect cranial, thoracic, abdominal, and extremity regions with instant symptom tagging.
                </p>
                <button
                  onClick={() => navigate('/body-map')}
                  className="mt-4 px-4 py-1.5 rounded-lg bg-teal hover:bg-teal-hover text-white text-xs font-bold transition-all relative z-10 shadow-md"
                >
                  Launch 3D Viewer
                </button>
              </div>

              {/* Floating notification pills */}
              <div className="mt-4 p-3 rounded-xl bg-white/10 backdrop-blur-md border border-white/10 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <HeartPulse className="w-4 h-4 text-emerald-400" />
                  <span className="text-slate-200 font-medium">Symptom Risk Assessment</span>
                </div>
                <span className="font-bold text-emerald-400 bg-emerald-500/20 px-2 py-0.5 rounded">
                  Calibrated
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Feature Cards */}
      <section id="features" className="py-16 sm:py-20 px-4 sm:px-8 bg-white border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-teal block mb-2">
              End-to-End Healthcare Intelligence
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy tracking-tight">
              Clinical Insights Made Accessible
            </h2>
            <p className="text-sm text-slate-500 mt-2">
              Engineered with advanced algorithms, explainable AI visualizations, and patient-centered workflows.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Card 1 */}
            <div className="bg-healthBg rounded-2xl p-6 border border-slate-200/80 hover:shadow-card hover:border-medical/30 transition-all flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-blue-100 text-medical flex items-center justify-center mb-4">
                  <Stethoscope className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-navy mb-2">
                  Smart Assessment
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Multi-step clinical questionnaire capturing symptom onset, severity, duration, and patient medical background.
                </p>
              </div>
              <button 
                onClick={() => navigate('/symptom-checker')}
                className="mt-4 text-xs font-bold text-medical hover:text-navy flex items-center gap-1"
              >
                Start Assessment <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Card 2 */}
            <div className="bg-healthBg rounded-2xl p-6 border border-slate-200/80 hover:shadow-card hover:border-teal/30 transition-all flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-teal-light text-teal flex items-center justify-center mb-4">
                  <BrainCircuit className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-navy mb-2">
                  Disease Insights & XAI
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Predictive disease matching with SHAP-style explainable contributions, highlighting positive and negative factors.
                </p>
              </div>
              <button 
                onClick={() => navigate('/explainable-ai')}
                className="mt-4 text-xs font-bold text-teal hover:text-navy flex items-center gap-1"
              >
                View Explainable AI <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Card 3 */}
            <div className="bg-healthBg rounded-2xl p-6 border border-slate-200/80 hover:shadow-card hover:border-amber-300 transition-all flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center mb-4">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-navy mb-2">
                  Risk & Urgency Awareness
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Visual triage gauges categorizing Low, Moderate, High, and Emergency risks with immediate safety guidance.
                </p>
              </div>
              <button 
                onClick={() => navigate('/risk-assessment')}
                className="mt-4 text-xs font-bold text-amber-700 hover:text-navy flex items-center gap-1"
              >
                Review Risk Matrix <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Card 4 */}
            <div className="bg-healthBg rounded-2xl p-6 border border-slate-200/80 hover:shadow-card hover:border-indigo-300 transition-all flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center mb-4">
                  <FileText className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-navy mb-2">
                  Connected Care & Reports
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Generate doctor-ready PDF reports and explore curated specialist directory recommendations.
                </p>
              </div>
              <button 
                onClick={() => navigate('/health-reports')}
                className="mt-4 text-xs font-bold text-indigo-700 hover:text-navy flex items-center gap-1"
              >
                Generate Report <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-16 sm:py-20 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-medical block mb-2">
              Four Streamlined Steps
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy tracking-tight">
              How the Assistant Works
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              {
                step: '01',
                title: 'Map Anatomy & Symptoms',
                desc: 'Use the 3D body map or fast search to pinpoint symptoms and select affected regions.'
              },
              {
                step: '02',
                title: 'Answer Adaptive Follow-ups',
                desc: 'Provide detail on duration, pain intensity, frequency, and personal health background.'
              },
              {
                step: '03',
                title: 'Review Predictions & XAI',
                desc: 'Explore condition probabilities and SHAP feature importance charts detailing symptom impact.'
              },
              {
                step: '04',
                title: 'Export Doctor-Ready PDF',
                desc: 'Download a structured clinical report to share directly with your licensed physician.'
              }
            ].map((s) => (
              <div key={s.step} className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs relative">
                <span className="text-3xl font-black text-slate-200 block mb-3">{s.step}</span>
                <h4 className="text-sm font-bold text-navy mb-2">{s.title}</h4>
                <p className="text-xs text-slate-500 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety Notice & Footer */}
      <section id="disclaimer" className="py-12 px-4 sm:px-8 bg-amber-50/60 border-t border-amber-200/60">
        <div className="max-w-4xl mx-auto text-center space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-200/80 text-amber-900">
            <ShieldCheck className="w-3.5 h-3.5" /> Medical Disclaimer & Educational Notice
          </span>
          <p className="text-xs text-amber-900/90 leading-relaxed">
            This application is an educational and technological demonstration prototype. It is not a licensed medical device and does not provide real clinical diagnoses or emergency triage. For medical emergencies, immediately contact your local emergency response services.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-navy-dark text-slate-400 py-10 px-4 sm:px-8 border-t border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-xs">
          <div className="flex items-center gap-2 text-white font-bold">
            <Activity className="w-4 h-4 text-teal" />
            <span>AI-Based Disease Prediction & Healthcare Assistant</span>
          </div>
          <div className="flex items-center gap-6">
            <button onClick={() => navigate('/dashboard')} className="hover:text-white transition-colors">Dashboard</button>
            <button onClick={() => navigate('/symptom-checker')} className="hover:text-white transition-colors">Symptom Checker</button>
            <button onClick={() => navigate('/body-map')} className="hover:text-white transition-colors">3D Body Map</button>
            <button onClick={() => navigate('/health-reports')} className="hover:text-white transition-colors">Reports</button>
          </div>
          <span>© 2026 AI Healthcare SaaS Platform • All Rights Reserved</span>
        </div>
      </footer>

      {/* Auth Modal */}
      <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />
    </div>
  );
}
