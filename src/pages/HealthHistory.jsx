import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useHealth } from '../context/HealthContext';
import { 
  History, 
  Search, 
  Trash2, 
  Eye, 
  Calendar, 
  Clock, 
  Activity, 
  ChevronRight, 
  X, 
  FileText, 
  ArrowRight,
  Sparkles,
  AlertTriangle
} from 'lucide-react';

export default function HealthHistory() {
  const navigate = useNavigate();
  const { assessmentsHistory, deleteAssessmentRecord, loadAssessmentRecord } = useHealth();

  const [searchTerm, setSearchTerm] = useState('');
  const [filterRisk, setFilterRisk] = useState('all');
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);

  const filteredHistory = assessmentsHistory.filter(rec => {
    const matchesSearch = 
      rec.topPrediction.toLowerCase().includes(searchTerm.toLowerCase()) ||
      rec.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      rec.selectedSymptoms.some(s => s.name.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesRisk = 
      filterRisk === 'all' || 
      rec.riskLevel.toLowerCase().includes(filterRisk.toLowerCase());

    return matchesSearch && matchesRisk;
  });

  const handleDelete = (id) => {
    deleteAssessmentRecord(id);
    setDeleteConfirmId(null);
    if (selectedRecord?.id === id) setSelectedRecord(null);
  };

  const handleLoadAndResume = (record) => {
    loadAssessmentRecord(record);
    navigate('/symptom-checker');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-card flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-teal block">
              Patient Longitudinal Records
            </span>
            <span className="px-2 py-0.5 rounded-full bg-blue-50 text-navy text-[10px] font-bold">
              LocalStorage Persisted
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-navy mt-1">
            Personal Health Assessment History
          </h1>
          <p className="text-xs text-slate-500 mt-1 max-w-2xl leading-relaxed">
            Review previous symptom evaluations, tracked conditions, and clinical risk classifications.
          </p>
        </div>

        <button
          onClick={() => navigate('/symptom-checker')}
          className="px-4 py-2.5 rounded-xl bg-teal hover:bg-teal-hover text-white text-xs font-bold flex items-center gap-2 shadow-sm transition-all"
        >
          <Activity className="w-4 h-4" />
          <span>New Assessment</span>
        </button>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-white rounded-3xl p-4 sm:p-5 border border-slate-200/80 shadow-card flex flex-col sm:flex-row items-center gap-3">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by condition, patient, or symptom..."
            className="w-full text-xs pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal transition-all"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <label className="text-xs font-semibold text-slate-600 shrink-0">Filter:</label>
          <select
            value={filterRisk}
            onChange={(e) => setFilterRisk(e.target.value)}
            className="w-full sm:w-auto text-xs px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-navy font-semibold focus:outline-none focus:ring-2 focus:ring-teal/30"
          >
            <option value="all">All Risk Levels</option>
            <option value="low">Low Risk</option>
            <option value="moderate">Moderate Risk</option>
            <option value="high">High Risk</option>
          </select>
        </div>
      </div>

      {/* Records Table / Cards */}
      <div className="space-y-3">
        {filteredHistory.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200/80 shadow-card">
            <History className="w-10 h-10 text-slate-300 mx-auto mb-3" />
            <h3 className="text-sm font-bold text-navy">No assessment records found</h3>
            <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
              Run a new symptom check to log an assessment into your longitudinal health archive.
            </p>
          </div>
        ) : (
          filteredHistory.map((rec) => (
            <div
              key={rec.id}
              className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-card hover:border-medical/40 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold text-slate-500 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-medical" />
                    {rec.formattedDate}
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-teal-light text-teal">
                    {rec.confidence}% Match
                  </span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    rec.riskLevel.includes('Low') 
                      ? 'bg-emerald-50 text-emerald-700' 
                      : rec.riskLevel.includes('Moderate')
                      ? 'bg-amber-50 text-amber-700'
                      : 'bg-rose-50 text-rose-700'
                  }`}>
                    {rec.riskLevel}
                  </span>
                </div>

                <h3 className="text-base font-extrabold text-navy">
                  {rec.topPrediction}
                </h3>

                <p className="text-xs text-slate-500">
                  Patient: <span className="font-semibold text-slate-700">{rec.patientName}</span> ({rec.age} yrs, {rec.gender}) • Symptoms: {rec.selectedSymptoms.map(s => s.name).join(', ')}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setSelectedRecord(rec)}
                  className="px-3.5 py-2 rounded-xl bg-slate-50 hover:bg-slate-100 text-navy text-xs font-semibold flex items-center gap-1.5 border border-slate-200 transition-all"
                >
                  <Eye className="w-3.5 h-3.5 text-medical" />
                  <span>View Details</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleLoadAndResume(rec)}
                  className="px-3.5 py-2 rounded-xl bg-medical-light hover:bg-blue-100 text-navy text-xs font-semibold flex items-center gap-1.5 border border-medical/20 transition-all"
                >
                  <Sparkles className="w-3.5 h-3.5 text-teal" />
                  <span>Load Into Checker</span>
                </button>

                <button
                  type="button"
                  onClick={() => setDeleteConfirmId(rec.id)}
                  className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                  title="Delete Record"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Record Details Modal */}
      {selectedRecord && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-dark/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl border border-slate-100 p-6 sm:p-8 relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelectedRecord(null)}
              className="absolute top-5 right-5 p-2 text-slate-400 hover:text-navy hover:bg-slate-100 rounded-xl transition-all"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-teal">
                Historical Assessment File
              </span>
              <span className="text-xs text-slate-400">• {selectedRecord.formattedDate}</span>
            </div>

            <h2 className="text-xl font-black text-navy leading-snug">
              {selectedRecord.topPrediction}
            </h2>

            <div className="grid grid-cols-2 gap-3 my-4">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-[10px] font-semibold text-slate-400 block uppercase">Patient</span>
                <span className="text-xs font-bold text-navy">{selectedRecord.patientName} ({selectedRecord.age} yrs, {selectedRecord.gender})</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-[10px] font-semibold text-slate-400 block uppercase">Risk Level</span>
                <span className="text-xs font-bold text-teal">{selectedRecord.riskLevel}</span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-blue-50/60 border border-blue-100 mb-4">
              <span className="text-xs font-bold text-navy block mb-2">Selected Symptoms:</span>
              <div className="flex flex-wrap gap-2">
                {selectedRecord.selectedSymptoms.map((s) => (
                  <span key={s.name} className="px-2.5 py-1 bg-white border border-slate-200 rounded-lg text-xs font-medium text-slate-700">
                    {s.name} ({s.severity || 'moderate'})
                  </span>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 mb-6">
              <span className="text-xs font-bold text-navy block mb-1">Assessment Notes:</span>
              <p className="text-xs text-slate-600 leading-relaxed">
                {selectedRecord.notes}
              </p>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              <button
                onClick={() => {
                  handleLoadAndResume(selectedRecord);
                  setSelectedRecord(null);
                }}
                className="px-4 py-2 bg-teal hover:bg-teal-hover text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-sm"
              >
                <span>Resume in Symptom Checker</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => setSelectedRecord(null)}
                className="px-4 py-2 bg-slate-100 text-slate-700 text-xs font-bold rounded-xl"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Dialog */}
      {deleteConfirmId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-dark/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white w-full max-w-sm rounded-3xl shadow-2xl border border-slate-100 p-6 text-center space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center mx-auto">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-navy">Delete Assessment Record?</h3>
            <p className="text-xs text-slate-500">
              This record will be permanently removed from your browser storage.
            </p>
            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                onClick={() => setDeleteConfirmId(null)}
                className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 bg-slate-100 hover:bg-slate-200"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(deleteConfirmId)}
                className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-rose-600 hover:bg-rose-700 shadow-sm"
              >
                Confirm Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
