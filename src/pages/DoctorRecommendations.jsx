import React, { useState } from 'react';
import { useHealth } from '../context/HealthContext';
import { SAMPLE_DOCTORS, SPECIALTY_CATEGORIES } from '../data/doctorsData';
import { 
  UserPlus, 
  Search, 
  Star, 
  MapPin, 
  Briefcase, 
  Bookmark, 
  BookmarkCheck, 
  Calendar, 
  PhoneCall, 
  Video, 
  ExternalLink, 
  X,
  Sparkles,
  ShieldCheck
} from 'lucide-react';

export default function DoctorRecommendations() {
  const { bookmarkedDoctors, toggleBookmarkDoctor } = useHealth();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('All Specialties');
  const [selectedDoctorModal, setSelectedDoctorModal] = useState(null);

  const filteredDoctors = SAMPLE_DOCTORS.filter(doc => {
    const matchesSearch = 
      doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.specialty.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.hospital.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.location.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesSpecialty = 
      selectedSpecialty === 'All Specialties' || 
      doc.specialty.toLowerCase() === selectedSpecialty.toLowerCase();

    return matchesSearch && matchesSpecialty;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-card flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-teal block">
              Clinical Specialist Directory
            </span>
            <span className="px-2 py-0.5 rounded-full bg-blue-50 text-navy text-[10px] font-bold">
              Simulated Profiles
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-navy mt-1">
            Doctor Recommendations
          </h1>
          <p className="text-xs text-slate-500 mt-1 max-w-2xl leading-relaxed">
            Discover and connect with qualified specialists matched to your assessment criteria and identified symptom areas.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-slate-50 px-3.5 py-2 rounded-2xl border border-slate-200 text-xs text-slate-600">
          <BookmarkCheck className="w-4 h-4 text-teal" />
          <span>Saved: <strong>{bookmarkedDoctors.length}</strong> Specialists</span>
        </div>
      </div>

      {/* Search & Specialty Filter */}
      <div className="bg-white rounded-3xl p-4 sm:p-5 border border-slate-200/80 shadow-card flex flex-col sm:flex-row items-center gap-3">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by physician name, specialty, or clinic..."
            className="w-full text-xs pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal transition-all"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <label className="text-xs font-semibold text-slate-600 shrink-0">Specialty:</label>
          <select
            value={selectedSpecialty}
            onChange={(e) => setSelectedSpecialty(e.target.value)}
            className="w-full sm:w-auto text-xs px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-navy font-semibold focus:outline-none focus:ring-2 focus:ring-teal/30"
          >
            {SPECIALTY_CATEGORIES.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Doctor Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDoctors.map((doc) => {
          const isSaved = bookmarkedDoctors.includes(doc.id);
          return (
            <div
              key={doc.id}
              className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-card hover:border-medical/40 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={doc.avatar}
                      alt={doc.name}
                      className="w-14 h-14 rounded-2xl object-cover border border-slate-200 shadow-sm"
                    />
                    <div>
                      <h3 className="text-sm font-extrabold text-navy leading-snug">
                        {doc.name}
                      </h3>
                      <span className="text-xs font-bold text-teal block mt-0.5">
                        {doc.specialty}
                      </span>
                      <span className="text-[10px] text-slate-400 block">
                        {doc.subSpecialty}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => toggleBookmarkDoctor(doc.id)}
                    className={`p-2 rounded-xl transition-colors ${
                      isSaved ? 'text-teal bg-teal-light' : 'text-slate-400 hover:bg-slate-100'
                    }`}
                    title={isSaved ? 'Remove Bookmark' : 'Bookmark Doctor'}
                  >
                    {isSaved ? <BookmarkCheck className="w-4 h-4 fill-teal" /> : <Bookmark className="w-4 h-4" />}
                  </button>
                </div>

                <div className="space-y-1.5 text-xs text-slate-600 mb-4">
                  <div className="flex items-center gap-2">
                    <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500 shrink-0" />
                    <span><strong>{doc.rating}</strong> ({doc.reviewsCount} reviews) • {doc.experienceYears}+ yrs exp.</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-500">
                    <MapPin className="w-3.5 h-3.5 text-medical shrink-0" />
                    <span className="truncate">{doc.hospital}, {doc.location}</span>
                  </div>
                </div>

                <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                  {doc.about}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                  {doc.availability}
                </span>

                <button
                  onClick={() => setSelectedDoctorModal(doc)}
                  className="px-3.5 py-1.5 rounded-xl bg-navy hover:bg-navy-light text-white text-xs font-bold transition-all shadow-xs"
                >
                  View Profile
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Profile Modal */}
      {selectedDoctorModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-dark/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl border border-slate-100 p-6 sm:p-8 relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelectedDoctorModal(null)}
              className="absolute top-5 right-5 p-2 text-slate-400 hover:text-navy hover:bg-slate-100 rounded-xl transition-all"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-4 mb-4">
              <img
                src={selectedDoctorModal.avatar}
                alt={selectedDoctorModal.name}
                className="w-16 h-16 rounded-2xl object-cover border border-slate-200"
              />
              <div>
                <h2 className="text-lg font-bold text-navy">{selectedDoctorModal.name}</h2>
                <p className="text-xs font-bold text-teal">{selectedDoctorModal.specialty}</p>
                <p className="text-[11px] text-slate-400">{selectedDoctorModal.hospital}</p>
              </div>
            </div>

            <div className="p-3 bg-blue-50/70 rounded-2xl border border-blue-100 text-xs text-slate-700 space-y-1 mb-4">
              <p><strong>Experience:</strong> {selectedDoctorModal.experienceYears} Years in Clinical Practice</p>
              <p><strong>Languages:</strong> {selectedDoctorModal.languages.join(', ')}</p>
              <p><strong>Consultation Modes:</strong> {selectedDoctorModal.consultationModes.join(' • ')}</p>
            </div>

            <div className="mb-4">
              <h4 className="text-xs font-bold text-navy mb-1 uppercase tracking-wider">Clinical Bio</h4>
              <p className="text-xs text-slate-600 leading-relaxed">{selectedDoctorModal.about}</p>
            </div>

            <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-[11px] text-amber-900 mb-6">
              * Note: Doctor profiles are simulated demonstration models. Real appointments and medical slot booking are not active in this prototype.
            </div>

            <button
              onClick={() => setSelectedDoctorModal(null)}
              className="w-full py-2.5 rounded-xl bg-navy text-white text-xs font-bold"
            >
              Close Profile
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
