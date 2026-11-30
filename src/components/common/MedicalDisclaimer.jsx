import React, { useState } from 'react';
import { AlertTriangle, Info, X, ShieldAlert, PhoneCall } from 'lucide-react';

export default function MedicalDisclaimer({ compact = false }) {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed && compact) return null;

  if (compact) {
    return (
      <div className="bg-amber-50 border border-amber-200/80 text-amber-900 px-4 py-2 rounded-xl text-xs flex items-center justify-between gap-3 shadow-xs mb-4">
        <div className="flex items-center gap-2">
          <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0" />
          <span className="font-medium">
            <strong>Demonstration Prototype:</strong> Predictions, SHAP scores, and urgency levels are simulated and not clinically validated. In an emergency, dial local emergency services immediately.
          </span>
        </div>
        <button
          onClick={() => setDismissed(true)}
          className="text-amber-700 hover:text-amber-900 p-0.5 rounded-md hover:bg-amber-100"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-r from-amber-50 via-rose-50/40 to-amber-50 border border-amber-200 rounded-2xl p-4 md:p-5 shadow-xs mb-6">
      <div className="flex items-start gap-3.5">
        <div className="p-2.5 bg-amber-100 text-amber-700 rounded-xl shrink-0">
          <AlertTriangle className="w-5 h-5" />
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-bold text-amber-950 flex items-center gap-2">
              Non-Clinical AI Healthcare Prototype Notice
            </h4>
            <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 bg-amber-200 text-amber-900 rounded-md">
              Educational Simulation
            </span>
          </div>
          <p className="text-xs text-amber-800/90 mt-1 leading-relaxed">
            This platform uses simulated demonstration algorithms and synthetic rule engines to showcase how an AI-driven healthcare assistant functions. It does not provide medical diagnoses, clinical prognosis, or emergency triage. Always consult a qualified medical professional for any health concerns.
          </p>
          <div className="mt-2.5 flex items-center gap-2 text-xs font-semibold text-rose-700">
            <PhoneCall className="w-3.5 h-3.5" />
            <span>Emergency Warning: For severe chest pain, sudden breathlessness, or stroke symptoms, call emergency services (911 / 112) immediately.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
