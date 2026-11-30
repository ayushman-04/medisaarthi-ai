import React, { createContext, useContext, useState, useEffect } from 'react';
import { computeSimulatedPredictions, computeRiskAssessment, SAMPLE_DISEASES } from '../data/diseaseData';
import { TRANSLATIONS } from '../data/translations';
import { 
  predictDiseaseConditions, 
  assessWarningRisk, 
  getAssessmentsFromDB, 
  saveAssessmentToDB, 
  deleteAssessmentFromDB,
  checkBackendHealth 
} from '../services/api';

const HealthContext = createContext(null);

const INITIAL_PROFILE = {
  fullName: 'Alex Johnson',
  age: 32,
  gender: 'Male',
  height: '178',
  weight: '74',
  bloodGroup: 'O+',
  email: 'alex.johnson@example.com',
  phone: '+1 (555) 234-5678',
  emergencyContact: 'Emma Johnson (+1 555-987-6543)'
};

const INITIAL_ASSESSMENT = {
  personalDetails: { ...INITIAL_PROFILE },
  selectedRegions: ['head', 'chest'],
  selectedSymptoms: [
    {
      name: 'Headache',
      region: 'Head',
      severity: 'moderate',
      duration: '1 to 3 days',
      frequency: 'Intermittent (Comes and goes)',
      trend: 'Gradually worsening'
    },
    {
      name: 'Chest discomfort',
      region: 'Chest',
      severity: 'mild',
      duration: 'Less than 24 hours',
      frequency: 'Rare / Triggered (Only during activity or specific moments)',
      trend: 'Unchanged'
    },
    {
      name: 'Fatigue',
      region: 'General',
      severity: 'mild',
      duration: '4 to 7 days',
      frequency: 'Constant (All day)',
      trend: 'Gradually worsening'
    }
  ],
  medicalBackground: {
    conditions: 'Mild seasonal allergies',
    medications: 'Daily Multivitamin, Cetirizine (as needed)',
    allergies: 'Penicillin, Dust mites',
    previousHistory: 'No prior surgeries or chronic cardiac conditions',
    additionalNotes: 'Working late hours with increased screen exposure'
  },
  followUpAnswers: {
    onset: '1 to 3 days ago',
    pain_intensity: '4-6 (Moderate, interfering)',
    pattern: 'Comes and goes in waves (intermittent)',
    previous_episode: 'No, this is my first time',
    headache_type: 'Frontal / Forehead',
    headache_aura: 'No'
  }
};

const INITIAL_NOTIFICATIONS = [
  {
    id: 'n1',
    title: 'Assessment Ready',
    message: 'Your recent symptom analysis is available for review in Disease Predictions.',
    time: '10 mins ago',
    read: false,
    type: 'assessment'
  },
  {
    id: 'n2',
    title: 'Health Tip of the Day',
    message: 'Stay hydrated: Maintain at least 2.5 liters of water daily to support cognitive clarity.',
    time: '2 hours ago',
    read: false,
    type: 'tip'
  },
  {
    id: 'n3',
    title: 'Doctor Recommendation',
    message: 'Based on your chest discomfort note, 3 recommended cardiologists are available.',
    time: '1 day ago',
    read: true,
    type: 'doctor'
  }
];

export const HealthProvider = ({ children }) => {
  // User Profile
  const [userProfile, setUserProfile] = useState(() => {
    const saved = localStorage.getItem('agy_user_profile');
    return saved ? JSON.parse(saved) : INITIAL_PROFILE;
  });

  // Current Working Assessment
  const [currentAssessment, setCurrentAssessment] = useState(() => {
    const saved = localStorage.getItem('agy_current_assessment');
    return saved ? JSON.parse(saved) : INITIAL_ASSESSMENT;
  });

  // Past History
  const [assessmentsHistory, setAssessmentsHistory] = useState(() => {
    const saved = localStorage.getItem('agy_assessments_history');
    if (saved) return JSON.parse(saved);
    // Default initial seed past record
    return [
      {
        id: 'rec-2026-001',
        date: '2026-11-15T10:30:00Z',
        formattedDate: 'Nov 15, 2026',
        patientName: 'Alex Johnson',
        age: 32,
        gender: 'Male',
        selectedRegions: ['Head', 'Chest'],
        selectedSymptoms: [
          { name: 'Headache', severity: 'moderate', duration: '2 days' },
          { name: 'Fatigue', severity: 'mild', duration: '5 days' }
        ],
        topPrediction: 'Tension-Type Headache & Cervical Strain',
        confidence: 84,
        riskLevel: 'Low Risk',
        urgency: 'Low Risk',
        notes: 'Followed up with rest and screen breaks. Resolved within 48 hours.'
      },
      {
        id: 'rec-2026-002',
        date: '2026-10-28T14:15:00Z',
        formattedDate: 'Oct 28, 2026',
        patientName: 'Alex Johnson',
        age: 32,
        gender: 'Male',
        selectedRegions: ['Chest', 'Neck'],
        selectedSymptoms: [
          { name: 'Cough', severity: 'moderate', duration: '4 days' },
          { name: 'Sore throat', severity: 'moderate', duration: '3 days' }
        ],
        topPrediction: 'Upper Respiratory Tract Infection',
        confidence: 88,
        riskLevel: 'Moderate Risk',
        urgency: 'Moderate Risk',
        notes: 'Advised warm fluids and saline gargles.'
      }
    ];
  });

  // Saved Doctors Bookmarks
  const [bookmarkedDoctors, setBookmarkedDoctors] = useState(() => {
    const saved = localStorage.getItem('agy_bookmarked_doctors');
    return saved ? JSON.parse(saved) : ['doc-1', 'doc-3'];
  });

  // System Notifications
  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem('agy_notifications');
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
  });

  // Language & UI Settings
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem('agy_language') || 'en';
  });

  // Accessible Text Size Controller ('normal', 'large', 'xl')
  const [textSize, setTextSize] = useState(() => {
    return localStorage.getItem('agy_text_size') || 'normal';
  });

  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

  // Computed Predictions & Risk for current assessment
  const [predictions, setPredictions] = useState(() => {
    return computeSimulatedPredictions(
      currentAssessment.selectedSymptoms,
      currentAssessment.selectedRegions
    );
  });

  const [riskAssessment, setRiskAssessment] = useState(() => {
    return computeRiskAssessment(
      currentAssessment.selectedSymptoms,
      predictions
    );
  });

  // Recompute predictions whenever symptoms change
  useEffect(() => {
    let isMounted = true;
    const fetchRealPredictions = async () => {
      try {
        const [apiPred, apiRisk] = await Promise.all([
          predictDiseaseConditions(currentAssessment.selectedSymptoms, currentAssessment.followUpAnswers),
          assessWarningRisk(currentAssessment.selectedSymptoms, currentAssessment.followUpAnswers)
        ]);
        
        if (isMounted && apiPred && apiPred.conditions && apiPred.conditions.length > 0) {
          // Transform API output to fit frontend representation with genuine confidence & XAI
          const mapped = apiPred.conditions.map(c => ({
            id: c.id,
            name: c.name,
            category: c.category,
            confidence: Math.round(c.model_score * 100),
            matchCount: c.matched_symptoms.length,
            matchedSymptoms: c.matched_symptoms,
            commonSymptoms: [...c.matched_symptoms, ...c.unmatched_symptoms],
            icdCode: c.icd_code,
            urgency: c.urgency,
            primarySpecialist: c.primary_specialist,
            lifestyleAdvice: c.lifestyle_advice,
            redFlags: c.red_flags,
            limitations: c.limitations,
            shapContributions: c.feature_contributions
          }));
          setPredictions(mapped);
          
          if (apiRisk) {
            setRiskAssessment({
              level: apiRisk.risk_level,
              isEmergency: apiRisk.is_emergency,
              summary: apiRisk.summary,
              detectedWarningSigns: apiRisk.detected_warning_signs,
              recommendedTimeline: apiRisk.recommended_timeframe,
              urgencyAction: apiRisk.immediate_actions ? apiRisk.immediate_actions[0] : 'Consult a doctor',
              badge: apiRisk.is_emergency ? 'Immediate Emergency Evaluation' : (apiRisk.risk_level === 'Moderate Risk' ? 'Clinical Consultation Advised' : 'Mild / Monitor at Home'),
              textColor: apiRisk.is_emergency ? 'text-red-700' : (apiRisk.risk_level === 'Moderate Risk' ? 'text-amber-700' : 'text-emerald-700'),
              bgColor: apiRisk.is_emergency ? 'bg-red-50' : (apiRisk.risk_level === 'Moderate Risk' ? 'bg-amber-50' : 'bg-emerald-50'),
              borderColor: apiRisk.is_emergency ? 'border-red-300' : (apiRisk.risk_level === 'Moderate Risk' ? 'border-amber-300' : 'border-emerald-300'),
              color: apiRisk.is_emergency ? '#991B1B' : (apiRisk.risk_level === 'Moderate Risk' ? '#F59E0B' : '#10B981')
            });
          }
          return;
        }
      } catch (err) {
        console.warn('API sync failed, using fallback:', err);
      }
      
      // Fallback to local simulation if backend unavailable
      const newPredictions = computeSimulatedPredictions(
        currentAssessment.selectedSymptoms,
        currentAssessment.selectedRegions
      );
      if (isMounted) {
        setPredictions(newPredictions);
        setRiskAssessment(computeRiskAssessment(currentAssessment.selectedSymptoms, newPredictions));
      }
    };

    fetchRealPredictions();
    localStorage.setItem('agy_current_assessment', JSON.stringify(currentAssessment));
    return () => { isMounted = false; };
  }, [currentAssessment.selectedSymptoms, currentAssessment.selectedRegions, currentAssessment.followUpAnswers]);

  // Persist storage helpers
  useEffect(() => {
    localStorage.setItem('agy_user_profile', JSON.stringify(userProfile));
  }, [userProfile]);

  useEffect(() => {
    localStorage.setItem('agy_assessments_history', JSON.stringify(assessmentsHistory));
  }, [assessmentsHistory]);

  useEffect(() => {
    localStorage.setItem('agy_bookmarked_doctors', JSON.stringify(bookmarkedDoctors));
  }, [bookmarkedDoctors]);

  useEffect(() => {
    localStorage.setItem('agy_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('agy_language', language);
  }, [language]);

  useEffect(() => {
    localStorage.setItem('agy_text_size', textSize);
    if (textSize === 'large') {
      document.documentElement.classList.add('text-size-large');
      document.documentElement.classList.remove('text-size-xl');
    } else if (textSize === 'xl') {
      document.documentElement.classList.add('text-size-xl');
      document.documentElement.classList.remove('text-size-large');
    } else {
      document.documentElement.classList.remove('text-size-large', 'text-size-xl');
    }
  }, [textSize]);

  // Helper actions
  const selectRegion = (regionId) => {
    setCurrentAssessment(prev => {
      const exists = prev.selectedRegions.includes(regionId);
      const updated = exists 
        ? prev.selectedRegions 
        : [...prev.selectedRegions, regionId];
      return { ...prev, selectedRegions: updated };
    });
  };

  const toggleRegion = (regionId) => {
    setCurrentAssessment(prev => {
      const exists = prev.selectedRegions.includes(regionId);
      const updated = exists
        ? prev.selectedRegions.filter(id => id !== regionId)
        : [...prev.selectedRegions, regionId];
      return { ...prev, selectedRegions: updated };
    });
  };

  const addSymptom = (symptomName, regionName = 'General') => {
    if (!symptomName) return;
    setCurrentAssessment(prev => {
      if (prev.selectedSymptoms.some(s => s.name.toLowerCase() === symptomName.toLowerCase())) {
        return prev;
      }
      const newSymptom = {
        name: symptomName,
        region: regionName,
        severity: 'moderate',
        duration: '1 to 3 days',
        frequency: 'Intermittent (Comes and goes)',
        trend: 'Unchanged'
      };
      return {
        ...prev,
        selectedSymptoms: [...prev.selectedSymptoms, newSymptom]
      };
    });
  };

  const removeSymptom = (symptomName) => {
    setCurrentAssessment(prev => ({
      ...prev,
      selectedSymptoms: prev.selectedSymptoms.filter(s => s.name.toLowerCase() !== symptomName.toLowerCase())
    }));
  };

  const clearSymptoms = () => {
    setCurrentAssessment(prev => ({
      ...prev,
      selectedSymptoms: [],
      selectedRegions: []
    }));
  };

  const updateSymptomDetails = (symptomName, updatedFields) => {
    setCurrentAssessment(prev => ({
      ...prev,
      selectedSymptoms: prev.selectedSymptoms.map(s => 
        s.name.toLowerCase() === symptomName.toLowerCase() 
          ? { ...s, ...updatedFields } 
          : s
      )
    }));
  };

  const updatePersonalDetails = (fields) => {
    setCurrentAssessment(prev => ({
      ...prev,
      personalDetails: { ...prev.personalDetails, ...fields }
    }));
  };

  const updateMedicalBackground = (fields) => {
    setCurrentAssessment(prev => ({
      ...prev,
      medicalBackground: { ...prev.medicalBackground, ...fields }
    }));
  };

  const setFollowUpAnswer = (questionId, answer) => {
    setCurrentAssessment(prev => ({
      ...prev,
      followUpAnswers: {
        ...prev.followUpAnswers,
        [questionId]: answer
      }
    }));
  };

  const saveCurrentAssessment = async () => {
    const topPred = predictions[0] || { name: 'Undetermined (General Malaise)', confidence: 60 };
    const newRecord = {
      id: `rec-${Date.now()}`,
      date: new Date().toISOString(),
      formattedDate: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      patientName: currentAssessment.personalDetails.fullName || userProfile.fullName,
      age: currentAssessment.personalDetails.age || userProfile.age,
      gender: currentAssessment.personalDetails.gender || userProfile.gender,
      selectedRegions: [...currentAssessment.selectedRegions],
      selectedSymptoms: [...currentAssessment.selectedSymptoms],
      medicalBackground: { ...currentAssessment.medicalBackground },
      followUpAnswers: { ...currentAssessment.followUpAnswers },
      topPrediction: topPred.name,
      confidence: topPred.confidence,
      riskLevel: riskAssessment.level,
      urgency: riskAssessment.badge || riskAssessment.level,
      notes: currentAssessment.medicalBackground.additionalNotes || 'Self-assessment record.'
    };

    setAssessmentsHistory(prev => [newRecord, ...prev]);

    // Also persist asynchronously to SQLite backend
    try {
      await saveAssessmentToDB({
        patient_name: newRecord.patientName,
        age: parseInt(newRecord.age) || 30,
        gender: newRecord.gender,
        reported_symptoms: newRecord.selectedSymptoms,
        follow_up_answers: newRecord.followUpAnswers,
        prediction_results: predictions,
        risk_assessment: riskAssessment
      });
    } catch (e) {
      console.warn('Backend SQLite save error (using local state fallback):', e);
    }

    // Add notification
    const newNotif = {
      id: `n-${Date.now()}`,
      title: 'Assessment Saved',
      message: `Assessment for ${newRecord.patientName} saved to your Health History.`,
      time: 'Just now',
      read: false,
      type: 'assessment'
    };
    setNotifications(prev => [newNotif, ...prev]);

    return newRecord;
  };

  const deleteAssessmentRecord = async (id) => {
    setAssessmentsHistory(prev => prev.filter(rec => rec.id !== id));
    try {
      await deleteAssessmentFromDB(id);
    } catch (e) {
      console.warn('Backend SQLite delete error:', e);
    }
  };

  const loadAssessmentRecord = (record) => {
    setCurrentAssessment({
      personalDetails: {
        fullName: record.patientName,
        age: record.age,
        gender: record.gender,
        height: userProfile.height,
        weight: userProfile.weight
      },
      selectedRegions: record.selectedRegions || [],
      selectedSymptoms: record.selectedSymptoms || [],
      medicalBackground: record.medicalBackground || { ...INITIAL_ASSESSMENT.medicalBackground },
      followUpAnswers: record.followUpAnswers || {}
    });
  };

  const toggleBookmarkDoctor = (docId) => {
    setBookmarkedDoctors(prev => 
      prev.includes(docId) ? prev.filter(id => id !== docId) : [...prev, docId]
    );
  };

  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const clearAllDemoData = () => {
    localStorage.removeItem('agy_user_profile');
    localStorage.removeItem('agy_current_assessment');
    localStorage.removeItem('agy_assessments_history');
    localStorage.removeItem('agy_bookmarked_doctors');
    localStorage.removeItem('agy_notifications');
    setUserProfile(INITIAL_PROFILE);
    setCurrentAssessment(INITIAL_ASSESSMENT);
    setAssessmentsHistory([]);
    setBookmarkedDoctors([]);
    setNotifications([]);
  };

  // Health Score calculation (simulated 0-100 wellness index)
  const healthScore = React.useMemo(() => {
    let score = 84;
    if (riskAssessment.level.includes('Emergency')) score -= 35;
    else if (riskAssessment.level.includes('Moderate')) score -= 14;
    else score -= 4;

    if (currentAssessment.selectedSymptoms.length > 3) score -= 8;
    return Math.max(score, 38);
  }, [riskAssessment, currentAssessment.selectedSymptoms]);

  return (
    <HealthContext.Provider
      value={{
        userProfile,
        setUserProfile,
        currentAssessment,
        setCurrentAssessment,
        assessmentsHistory,
        setAssessmentsHistory,
        bookmarkedDoctors,
        toggleBookmarkDoctor,
        notifications,
        markAllNotificationsRead,
        language,
        setLanguage,
        textSize,
        setTextSize,
        t,
        predictions,
        riskAssessment,
        healthScore,
        selectRegion,
        toggleRegion,
        addSymptom,
        removeSymptom,
        clearSymptoms,
        updateSymptomDetails,
        updatePersonalDetails,
        updateMedicalBackground,
        setFollowUpAnswer,
        saveCurrentAssessment,
        deleteAssessmentRecord,
        loadAssessmentRecord,
        clearAllDemoData
      }}
    >
      {children}
    </HealthContext.Provider>
  );
};

export const useHealth = () => {
  const context = useContext(HealthContext);
  if (!context) {
    throw new Error('useHealth must be used within a HealthProvider');
  }
  return context;
};
