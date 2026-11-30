import React, { useState } from 'react';
import BodyMapViewer from '../components/body-map/BodyMapViewer';
import SymptomSelectionPanel from '../components/body-map/SymptomSelectionPanel';
import { useHealth } from '../context/HealthContext';
import { BODY_REGIONS } from '../data/symptomsData';
import { 
  UserCheck, 
  HelpCircle, 
  Sparkles, 
  Layers, 
  CheckCircle2, 
  Info,
  Maximize2,
  ChevronDown
} from 'lucide-react';

export default function BodyMapPage() {
  const { 
    currentAssessment, 
    selectRegion, 
    toggleRegion, 
    addSymptom, 
    removeSymptom, 
    clearSymptoms 
  } = useHealth();

  const [activeRegionId, setActiveRegionId] = useState(
    currentAssessment.selectedRegions[currentAssessment.selectedRegions.length - 1] || 'head'
  );
  const [hoveredRegion, setHoveredRegion] = useState(null);

  const handleRegionClick = (regionId) => {
    setActiveRegionId(regionId);
    selectRegion(regionId);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-card flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-teal block">
              WebGL 3D Anatomical Interaction
            </span>
            <span className="w-2 h-2 rounded-full bg-teal animate-pulse" />
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-navy mt-1">
            Interactive 3D Human Body Map
          </h1>
          <p className="text-xs text-slate-500 mt-1 max-w-2xl leading-relaxed">
            Rotate the human anatomical model in 360°, inspect cranial, thoracic, spinal, and extremity zones, and select symptoms directly into your active assessment.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-medical-light/70 px-3.5 py-2 rounded-2xl border border-medical/20">
          <Layers className="w-4 h-4 text-medical" />
          <div className="text-left">
            <span className="text-[10px] text-slate-500 font-semibold block uppercase">Mapped Zones</span>
            <span className="text-xs font-bold text-navy">
              {currentAssessment.selectedRegions.length} Regions • {currentAssessment.selectedSymptoms.length} Symptoms
            </span>
          </div>
        </div>
      </div>

      {/* Main 3D Layout: Left Info, Center 3D Viewer, Right Symptom Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Instructions & Anatomical Region Directory */}
        <div className="lg:col-span-3 space-y-4 order-2 lg:order-1">
          {/* Quick Guide Card */}
          <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-card space-y-3">
            <h3 className="text-xs font-bold text-navy flex items-center gap-1.5 uppercase tracking-wider">
              <HelpCircle className="w-4 h-4 text-medical" /> How to Interact
            </h3>
            <ul className="text-xs text-slate-600 space-y-2 leading-relaxed">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-teal mt-1.5 shrink-0" />
                <span><strong>Rotate:</strong> Click and drag with mouse or touch on mobile.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-teal mt-1.5 shrink-0" />
                <span><strong>Zoom:</strong> Scroll or click zoom controls (+/-).</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-teal mt-1.5 shrink-0" />
                <span><strong>Click Body Parts:</strong> Highlights the zone and opens its symptom palette.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-teal mt-1.5 shrink-0" />
                <span><strong>Preset Views:</strong> Toggle Front, Back, Left, Right perspectives.</span>
              </li>
            </ul>
          </div>

          {/* Quick Region Picker List */}
          <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-card">
            <h4 className="text-xs font-bold text-navy mb-2.5 flex items-center justify-between">
              <span>Quick Zone Directory</span>
              <span className="text-[10px] text-slate-400 font-normal">18 Regions</span>
            </h4>
            <div className="max-h-80 overflow-y-auto space-y-1 pr-1">
              {BODY_REGIONS.map((region) => {
                const isSelected = currentAssessment.selectedRegions.includes(region.id);
                const isActive = activeRegionId === region.id;
                return (
                  <button
                    key={region.id}
                    onClick={() => handleRegionClick(region.id)}
                    onMouseEnter={() => setHoveredRegion(region.id)}
                    onMouseLeave={() => setHoveredRegion(null)}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium transition-all flex items-center justify-between ${
                      isActive
                        ? 'bg-teal text-white shadow-xs'
                        : isSelected
                        ? 'bg-blue-50 text-navy font-bold border border-medical/20'
                        : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <span>{region.name}</span>
                    <span className="text-[10px] opacity-75">{region.category}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Center Column: 3D Body Canvas Viewer */}
        <div className="lg:col-span-5 order-1 lg:order-2">
          <BodyMapViewer
            selectedRegions={currentAssessment.selectedRegions}
            hoveredRegion={hoveredRegion}
            onHoverRegion={setHoveredRegion}
            onSelectRegion={handleRegionClick}
            className="h-[520px] md:h-[620px]"
          />
        </div>

        {/* Right Column: Symptom Selection & Tagging Panel */}
        <div className="lg:col-span-4 order-3">
          <SymptomSelectionPanel
            selectedRegions={currentAssessment.selectedRegions}
            activeRegionId={activeRegionId}
            selectedSymptoms={currentAssessment.selectedSymptoms}
            onSelectRegion={handleRegionClick}
            onAddSymptom={addSymptom}
            onRemoveSymptom={removeSymptom}
            onClearAll={clearSymptoms}
          />
        </div>
      </div>
    </div>
  );
}
