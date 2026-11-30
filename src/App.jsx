import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { HealthProvider } from './context/HealthContext';
import AppLayout from './components/layout/AppLayout';

// Pages
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import SymptomChecker from './pages/SymptomChecker';
import BodyMapPage from './pages/BodyMapPage';
import DiseasePredictions from './pages/DiseasePredictions';
import ExplainableAI from './pages/ExplainableAI';
import RiskAssessment from './pages/RiskAssessment';
import FollowUpQuestionsPage from './pages/FollowUpQuestionsPage';
import HealthHistory from './pages/HealthHistory';
import HealthReports from './pages/HealthReports';
import AIHealthChatbot from './pages/AIHealthChatbot';
import VoiceAssistant from './pages/VoiceAssistant';
import HealthScorecard from './pages/HealthScorecard';
import DoctorRecommendations from './pages/DoctorRecommendations';
import Settings from './pages/Settings';

export default function App() {
  return (
    <HealthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Landing Page */}
          <Route path="/" element={<LandingPage />} />

          {/* Main App Layout with Sidebar, Topbar, Medical Disclaimer */}
          <Route element={<AppLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/symptom-checker" element={<SymptomChecker />} />
            <Route path="/body-map" element={<BodyMapPage />} />
            <Route path="/disease-predictions" element={<DiseasePredictions />} />
            <Route path="/explainable-ai" element={<ExplainableAI />} />
            <Route path="/risk-assessment" element={<RiskAssessment />} />
            <Route path="/follow-up-questions" element={<FollowUpQuestionsPage />} />
            <Route path="/health-history" element={<HealthHistory />} />
            <Route path="/health-reports" element={<HealthReports />} />
            <Route path="/ai-assistant" element={<AIHealthChatbot />} />
            <Route path="/voice-assistant" element={<VoiceAssistant />} />
            <Route path="/health-scorecard" element={<HealthScorecard />} />
            <Route path="/doctor-recommendations" element={<DoctorRecommendations />} />
            <Route path="/settings" element={<Settings />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </BrowserRouter>
    </HealthProvider>
  );
}
