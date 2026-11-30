// Bilingual localization dictionary for MediSaarthi AI

export const TRANSLATIONS = {
  en: {
    // Navigation
    dashboard: "Dashboard",
    symptomChecker: "Symptom Checker",
    bodyMap: "3D Anatomical Map",
    followUp: "Adaptive Questions",
    predictions: "Condition Predictions",
    explainableAi: "Model Explainability (XAI)",
    riskAssessment: "Safety & Triage Assessment",
    healthReports: "Clinical Report (PDF)",
    healthHistory: "Assessment History",
    aiAssistant: "Medical Assistant Chat",
    doctorRecommendations: "Specialist Directory",
    settings: "Settings",
    
    // Header & Titles
    appName: "MediSaarthi AI",
    appSubtitle: "Decision Support Assistant",
    startAssessment: "Start Symptom Check",
    resetForm: "Reset Form",
    step: "Step",
    of: "of",
    
    // Symptom Checker Steps
    personalDetails: "Personal Details",
    symptomSelection: "Symptom Selection",
    symptomDetails: "Symptom Details",
    medicalBackground: "Medical Background",
    reviewSubmit: "Review & Submit",
    
    // Form Labels
    fullName: "Patient Full Name",
    age: "Age (Years)",
    gender: "Biological Gender",
    height: "Height (cm)",
    weight: "Weight (kg)",
    next: "Continue",
    back: "Previous Step",
    submit: "Analyze Symptoms",
    
    // NLP Box
    nlpTitle: "Describe Your Symptoms in Plain English",
    nlpBadge: "Negation-Aware NLP Engine",
    nlpDesc: "Describe how you feel naturally (e.g., 'I have fever and severe headache, but no cough or vomiting'). The AI will extract present symptoms and ignore negated ones.",
    nlpPlaceholder: "e.g. Having fever and sore throat for 2 days, but no chest pain or breathing issues...",
    extractBtn: "Extract Symptoms",
    extracting: "Extracting...",
    presentTitle: "✓ Extracted Present Symptoms:",
    negatedTitle: "✕ Negated / Denied (Excluded):",
    
    // Safety & Risk
    emergencyAlert: "CRITICAL EMERGENCY WARNING SIGNS DETECTED",
    lowRisk: "Low Risk - Home Care",
    moderateRisk: "Moderate Risk - Clinical Visit Advised",
    emergencyRisk: "High / Emergency Evaluation Required",
    safetyPriorityNotice: "Emergency safety triage strictly takes precedence over statistical condition probabilities.",
    
    // Disclaimer
    disclaimerTitle: "Important Medical Disclaimer",
    disclaimerBody: "MediSaarthi AI is an educational decision-support prototype and NOT a diagnostic device. Always consult a certified healthcare professional for medical emergencies and clinical diagnosis.",
    
    // Actions & Tools
    downloadPdf: "Download Doctor PDF",
    printReport: "Print Summary",
    textSize: "Text Size",
    normalText: "Normal",
    largeText: "Large",
    extraLargeText: "X-Large",
    evidenceSources: "Evidence & Citations",
    evidenceBadge: "WHO & CDC Verified",
    wellnessIndex: "Wellness Index"
  },
  hi: {
    // Navigation
    dashboard: "डैशबोर्ड",
    symptomChecker: "लक्षण जांच (चेकर)",
    bodyMap: "3D शरीर संरचना मैप",
    followUp: "नैदानिक प्रश्नोत्तरी",
    predictions: "स्वास्थ्य स्थिति अनुमान",
    explainableAi: "एआई स्पष्टीकरण (XAI)",
    riskAssessment: "सुरक्षा एवं आपातकालीन वर्गीकरण",
    healthReports: "डॉक्टर क्लिनिकल रिपोर्ट (PDF)",
    healthHistory: "स्वास्थ्य इतिहास",
    aiAssistant: "चिकित्सा सहायक चैट",
    doctorRecommendations: "विशेषज्ञ डॉक्टर सूची",
    settings: "सेटिंग्स",
    
    // Header & Titles
    appName: "मेडीसारथी एआई (MediSaarthi)",
    appSubtitle: "स्वास्थ्य निर्णय सहायक",
    startAssessment: "लक्षण जांच शुरू करें",
    resetForm: "फ़ॉर्म रीसेट करें",
    step: "चरण",
    of: "का",
    
    // Symptom Checker Steps
    personalDetails: "व्यक्तिगत विवरण",
    symptomSelection: "लक्षण चयन",
    symptomDetails: "लक्षणों का विवरण",
    medicalBackground: "चिकित्सा पृष्ठभूमि",
    reviewSubmit: "समीक्षा और सबमिट",
    
    // Form Labels
    fullName: "मरीज का पूरा नाम",
    age: "आयु (वर्ष)",
    gender: "लिंग",
    height: "ऊँचाई (सेमी)",
    weight: "वज़न (किग्रा)",
    next: "आगे बढ़ें",
    back: "पिछला चरण",
    submit: "लक्षणों का विश्लेषण करें",
    
    // NLP Box
    nlpTitle: "अपने लक्षण सरल भाषा में लिखें",
    nlpBadge: "नकारात्मकता-जागरूक एनएलपी (NLP)",
    nlpDesc: "अपनी स्थिति स्वाभाविक रूप से बताएं (उदा. 'मुझे तेज बुखार और सिरदर्द है, लेकिन खांसी या उल्टी बिल्कुल नहीं है')। एआई केवल मौजूद लक्षणों को चुनेगा और नकारे गए लक्षणों को छोड़ देगा।",
    nlpPlaceholder: "उदा. दो दिन से बुखार और गले में खराश है, लेकिन सीने में दर्द या सांस लेने में तकलीफ नहीं है...",
    extractBtn: "लक्षण निकालें",
    extracting: "विश्लेषण हो रहा है...",
    presentTitle: "✓ पहचाने गए सक्रिय लक्षण:",
    negatedTitle: "✕ नकारे गए / अनुपस्थित लक्षण:",
    
    // Safety & Risk
    emergencyAlert: "गंभीर आपातकालीन चेतावनी लक्षण पाए गए हैं",
    lowRisk: "कम जोखिम - घर पर देखभाल",
    moderateRisk: "मध्यम जोखिम - डॉक्टर परामर्श की सलाह",
    emergencyRisk: "उच्च / आपातकालीन जांच तत्काल आवश्यक",
    safetyPriorityNotice: "मरीज की सुरक्षा के लिए आपातकालीन नियम सांख्यिकीय बीमारी अनुमानों से हमेशा पहले आते हैं।",
    
    // Disclaimer
    disclaimerTitle: "महत्वपूर्ण चिकित्सा अस्वीकरण (Disclaimer)",
    disclaimerBody: "मेडीसारथी एआई एक शैक्षिक निर्णय-सहायता प्रोटोटाइप है, कोई नैदानिक उपकरण नहीं। आपातकालीन स्थिति में तुरंत नजदीकी अस्पताल या योग्य चिकित्सक से संपर्क करें।",
    
    // Actions & Tools
    downloadPdf: "डॉक्टर क्लिनिकल PDF डाउनलोड करें",
    printReport: "प्रिंट करें",
    textSize: "फ़ॉन्ट का आकार",
    normalText: "सामान्य",
    largeText: "बड़ा",
    extraLargeText: "अति बड़ा",
    evidenceSources: "प्रमाण और साक्ष्य स्रोत",
    evidenceBadge: "WHO एवं CDC सत्यापित",
    wellnessIndex: "स्वास्थ्य सूचकांक"
  }
};
