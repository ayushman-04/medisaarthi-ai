import React, { useRef, useState } from 'react';
import { useHealth } from '../context/HealthContext';
import { jsPDF } from 'jspdf';
import { downloadDoctorReportPDF } from '../services/api';
import { 
  FileText, 
  Download, 
  Printer, 
  Save, 
  Activity, 
  ShieldCheck, 
  User, 
  Calendar, 
  CheckCircle2,
  Sparkles,
  PhoneCall,
  Clock
} from 'lucide-react';

export default function HealthReports() {
  const { currentAssessment, predictions, riskAssessment, userProfile, saveCurrentAssessment, t } = useHealth();
  const reportRef = useRef();

  const formattedDate = new Date().toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });

  const handlePrint = () => {
    window.print();
  };

  const [isGeneratingServerPDF, setIsGeneratingServerPDF] = useState(false);

  const handleDownloadServerReport = async () => {
    setIsGeneratingServerPDF(true);
    try {
      const payload = {
        id: `rpt-${Date.now()}`,
        patient_name: currentAssessment.personalDetails.fullName || userProfile.fullName,
        age: currentAssessment.personalDetails.age || userProfile.age,
        gender: currentAssessment.personalDetails.gender || userProfile.gender,
        reported_symptoms: currentAssessment.selectedSymptoms,
        prediction_results: predictions,
        risk_assessment: riskAssessment,
        allergies: currentAssessment.medicalBackground?.allergies,
        current_medications: currentAssessment.medicalBackground?.medications
      };
      const ok = await downloadDoctorReportPDF(payload);
      if (!ok) {
        // Fallback to client jsPDF
        handleDownloadPDF();
      }
    } catch (e) {
      console.warn('Backend PDF failed, falling back to browser jsPDF:', e);
      handleDownloadPDF();
    } finally {
      setIsGeneratingServerPDF(false);
    }
  };

  const handleDownloadPDF = () => {
    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'pt',
      format: 'a4'
    });

    // Medical Document Header
    doc.setFillColor(21, 59, 114); // Navy
    doc.rect(0, 0, 595, 75, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(18);
    doc.setFont('helvetica', 'bold');
    doc.text('HEALTHCARE ASSESSMENT CLINICAL SUMMARY', 40, 42);

    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    doc.text('AI-Based Symptom Triage Prototype • Prepared for In-Person Medical Review', 40, 58);

    // Disclaimer Subheader
    doc.setFillColor(254, 243, 199); // Amber-100
    doc.rect(0, 75, 595, 26, 'F');
    doc.setTextColor(146, 64, 14); // Amber-800
    doc.setFontSize(8);
    doc.setFont('helvetica', 'bold');
    doc.text('NOTICE: Simulated Educational Report. Not a final clinical diagnosis.', 40, 91);

    // Patient Info Section
    doc.setTextColor(21, 59, 114);
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('PATIENT DEMOGRAPHICS & PROFILE', 40, 125);

    doc.setDrawColor(226, 232, 240);
    doc.line(40, 130, 555, 130);

    doc.setTextColor(51, 65, 85);
    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    doc.text(`Patient Name: ${currentAssessment.personalDetails.fullName || userProfile.fullName}`, 40, 146);
    doc.text(`Age / Gender: ${currentAssessment.personalDetails.age || userProfile.age} yrs / ${currentAssessment.personalDetails.gender || userProfile.gender}`, 40, 160);
    doc.text(`Report Date: ${formattedDate}`, 350, 146);
    doc.text(`Height / Weight: ${currentAssessment.personalDetails.height || 'N/A'} cm / ${currentAssessment.personalDetails.weight || 'N/A'} kg`, 350, 160);

    // Symptoms Section
    doc.setTextColor(21, 59, 114);
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('REPORTED SYMPTOMS & ANATOMICAL REGIONS', 40, 195);
    doc.line(40, 200, 555, 200);

    let y = 216;
    doc.setTextColor(51, 65, 85);
    doc.setFontSize(9);
    currentAssessment.selectedSymptoms.forEach((s, idx) => {
      doc.setFont('helvetica', 'bold');
      doc.text(`${idx + 1}. ${s.name} (${s.region || 'General'})`, 40, y);
      doc.setFont('helvetica', 'normal');
      doc.text(`Severity: ${s.severity || 'Moderate'} | Duration: ${s.duration || '1-3 days'} | Frequency: ${s.frequency || 'Intermittent'}`, 190, y);
      y += 16;
    });

    // Medical History
    y += 10;
    doc.setTextColor(21, 59, 114);
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('PATIENT MEDICAL BACKGROUND', 40, y);
    doc.line(40, y + 5, 555, y + 5);
    y += 20;

    doc.setTextColor(51, 65, 85);
    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    doc.text(`Existing Conditions: ${currentAssessment.medicalBackground.conditions || 'None reported'}`, 40, y);
    y += 14;
    doc.text(`Current Medications: ${currentAssessment.medicalBackground.medications || 'None reported'}`, 40, y);
    y += 14;
    doc.text(`Known Allergies: ${currentAssessment.medicalBackground.allergies || 'None reported'}`, 40, y);
    y += 14;
    doc.text(`Additional Notes: ${currentAssessment.medicalBackground.additionalNotes || 'N/A'}`, 40, y);

    // Simulated Predictions & Risk Summary
    y += 24;
    doc.setTextColor(21, 59, 114);
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('SIMULATED AI PREDICTIONS & TRIAGE ASSESSMENT', 40, y);
    doc.line(40, y + 5, 555, y + 5);
    y += 20;

    const topPred = predictions[0] || { name: 'Upper Respiratory Infection', confidence: 85, category: 'Respiratory' };
    doc.setTextColor(21, 156, 154);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'bold');
    doc.text(`Top Simulated Match: ${topPred.name} (${topPred.confidence}% Model Confidence)`, 40, y);
    y += 14;

    doc.setTextColor(51, 65, 85);
    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    doc.text(`Simulated Triage Tier: ${riskAssessment.level} (${riskAssessment.badge})`, 40, y);
    y += 14;
    doc.text(`Suggested Action: ${riskAssessment.urgencyAction}`, 40, y);

    // Footer signature line
    doc.setDrawColor(203, 213, 225);
    doc.line(40, 780, 240, 780);
    doc.setFontSize(8);
    doc.setTextColor(100, 116, 139);
    doc.text('Attending Physician Signature', 40, 792);

    doc.text('Generated by AI HealthAssistant Platform • Valid for patient reference only', 300, 792);

    doc.save(`HealthReport_${currentAssessment.personalDetails.fullName || 'Patient'}_${Date.now()}.pdf`);
  };

  return (
    <div className="space-y-6">
      {/* Header Actions */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-card flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-teal block">
              Doctor-Ready Clinical Summary
            </span>
            <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
              PDF Export Ready
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-navy mt-1">
            Clinical Health Report
          </h1>
          <p className="text-xs text-slate-500 mt-1 max-w-2xl leading-relaxed">
            Consolidated summary designed for your primary care physician, detailing reported symptoms, anatomical zones, and medical background.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={saveCurrentAssessment}
            className="px-3.5 py-2 rounded-xl bg-slate-50 hover:bg-slate-100 text-navy text-xs font-semibold flex items-center gap-1.5 border border-slate-200 transition-all"
          >
            <Save className="w-4 h-4 text-medical" />
            <span>Save Record</span>
          </button>
          <button
            onClick={handlePrint}
            className="px-3.5 py-2 rounded-xl bg-slate-50 hover:bg-slate-100 text-navy text-xs font-semibold flex items-center gap-1.5 border border-slate-200 transition-all"
          >
            <Printer className="w-4 h-4 text-slate-600" />
            <span>Print</span>
          </button>
          <button
            disabled={isGeneratingServerPDF}
            onClick={handleDownloadServerReport}
            className="px-4 py-2 rounded-xl bg-teal hover:bg-teal-hover text-white text-xs font-bold flex items-center gap-2 shadow-md shadow-teal/20 transition-all hover:scale-105"
          >
            <Download className="w-4 h-4" />
            <span>{isGeneratingServerPDF ? 'Generating...' : (t?.downloadPdf || 'Download Doctor PDF')}</span>
          </button>
        </div>
      </div>

      {/* Printable Report Document Card */}
      <div 
        ref={reportRef}
        className="bg-white rounded-3xl border border-slate-200/90 shadow-2xl p-6 sm:p-12 max-w-4xl mx-auto space-y-8"
      >
        {/* Document Header */}
        <div className="border-b-2 border-navy pb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-navy">
              <Activity className="w-6 h-6 text-teal" />
              <span className="text-lg font-black tracking-tight">HEALTHCARE ASSESSMENT CLINICAL SUMMARY</span>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              AI Symptom Triage Prototype • Prepared for Medical Consultation
            </p>
          </div>
          <div className="text-right sm:text-right">
            <span className="text-xs font-bold text-navy block">Report ID: #AGY-{Date.now().toString().slice(-6)}</span>
            <span className="text-xs text-slate-500">{formattedDate}</span>
          </div>
        </div>

        {/* Disclaimer Banner on Document */}
        <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-[11px] text-amber-900 font-medium">
          <strong>Important Clinical Notice:</strong> This document summarizes self-reported symptoms and simulated algorithm suggestions. It is not an official diagnostic test or medical order.
        </div>

        {/* Section 1: Patient Profile */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-navy mb-3 pb-1 border-b border-slate-200">
            1. Patient Demographics & Profile
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
            <div>
              <span className="text-slate-400 block font-semibold">Full Name</span>
              <span className="font-bold text-navy">{currentAssessment.personalDetails.fullName || userProfile.fullName}</span>
            </div>
            <div>
              <span className="text-slate-400 block font-semibold">Age / Gender</span>
              <span className="font-bold text-navy">{currentAssessment.personalDetails.age || userProfile.age} yrs / {currentAssessment.personalDetails.gender || userProfile.gender}</span>
            </div>
            <div>
              <span className="text-slate-400 block font-semibold">Height / Weight</span>
              <span className="font-bold text-navy">{currentAssessment.personalDetails.height || 'N/A'} cm / {currentAssessment.personalDetails.weight || 'N/A'} kg</span>
            </div>
            <div>
              <span className="text-slate-400 block font-semibold">Report Generated</span>
              <span className="font-bold text-navy">{formattedDate}</span>
            </div>
          </div>
        </div>

        {/* Section 2: Symptoms & Anatomical Map */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-navy mb-3 pb-1 border-b border-slate-200">
            2. Self-Reported Symptoms & Mapped Anatomical Zones
          </h3>
          <div className="space-y-2.5">
            {currentAssessment.selectedSymptoms.map((sym, idx) => (
              <div key={sym.name} className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between text-xs gap-2">
                <div>
                  <span className="font-bold text-navy mr-2">{idx + 1}. {sym.name}</span>
                  <span className="text-teal font-semibold">({sym.region || 'General Anatomy'})</span>
                </div>
                <div className="text-slate-600 space-x-3">
                  <span><strong>Severity:</strong> {sym.severity}</span>
                  <span><strong>Duration:</strong> {sym.duration}</span>
                  <span><strong>Trend:</strong> {sym.trend}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section 3: Medical Background */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-navy mb-3 pb-1 border-b border-slate-200">
            3. Medical Background & Medication History
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-slate-400 block font-semibold">Pre-existing Conditions</span>
              <span className="font-bold text-navy mt-0.5 block">{currentAssessment.medicalBackground.conditions || 'None reported'}</span>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-slate-400 block font-semibold">Current Medications & Supplements</span>
              <span className="font-bold text-navy mt-0.5 block">{currentAssessment.medicalBackground.medications || 'None reported'}</span>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-slate-400 block font-semibold">Known Drug & Contact Allergies</span>
              <span className="font-bold text-navy mt-0.5 block">{currentAssessment.medicalBackground.allergies || 'None reported'}</span>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-slate-400 block font-semibold">Additional Patient Notes</span>
              <span className="font-bold text-navy mt-0.5 block">{currentAssessment.medicalBackground.additionalNotes || 'N/A'}</span>
            </div>
          </div>
        </div>

        {/* Section 4: Simulated AI Insights & Risk */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-navy mb-3 pb-1 border-b border-slate-200">
            4. Simulated Differential Predictions & Triage Classification
          </h3>
          <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-100 space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <span className="font-bold text-navy">Top Condition Match:</span>
              <span className="font-bold text-teal">{predictions[0]?.name} ({predictions[0]?.confidence}% simulated confidence)</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-bold text-navy">Simulated Urgency Tier:</span>
              <span className="font-bold text-amber-700">{riskAssessment.level}</span>
            </div>
            <div className="pt-2 border-t border-blue-200/60 text-slate-600">
              <strong>Recommended Action:</strong> {riskAssessment.urgencyAction}
            </div>
          </div>
        </div>

        {/* Document Footer */}
        <div className="pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <div className="border-t border-slate-300 pt-2 w-48 text-center sm:text-left">
            <span>Attending Physician Signature</span>
          </div>
          <p>© 2026 AI HealthAssistant Platform • Non-Clinical Prototype</p>
        </div>
      </div>
    </div>
  );
}
