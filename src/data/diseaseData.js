// Simulated Disease Database with Illustrative Probabilities and XAI Contributions

export const SAMPLE_DISEASES = [
  {
    id: 'd1',
    name: 'Upper Respiratory Tract Infection (Common Cold / Viral Rhinitis)',
    category: 'Respiratory',
    baseRisk: 'Low',
    description: 'A contagious viral infection affecting your upper respiratory tract, including your nose, throat, sinuses, and larynx.',
    commonSymptoms: ['Cough', 'Sore throat', 'Runny nose', 'Headache', 'Fever', 'Fatigue'],
    icdCode: 'J06.9',
    urgency: 'Low Risk',
    primarySpecialist: 'General Physician',
    lifestyleAdvice: [
      'Adequate hydration with warm fluids (herbal teas, warm water)',
      'Rest and sleep to boost immune recovery',
      'Steam inhalation or saline nasal sprays for sinus congestion',
      'Over-the-counter antipyretics if advised by a pharmacist'
    ],
    redFlags: [
      'High fever persisting beyond 3 days',
      'Shortness of breath or persistent chest pain',
      'Inability to tolerate liquids'
    ]
  },
  {
    id: 'd2',
    name: 'Bronchitis / Acute Lower Airway Inflammation',
    category: 'Pulmonology',
    baseRisk: 'Moderate',
    description: 'Inflammation of the lining of your bronchial tubes, which carry air to and from your lungs, often leading to persistent coughing.',
    commonSymptoms: ['Cough', 'Chest discomfort', 'Fatigue', 'Breathing difficulty', 'Fever', 'Wheezing'],
    icdCode: 'J20.9',
    urgency: 'Moderate Risk',
    primarySpecialist: 'Pulmonologist',
    lifestyleAdvice: [
      'Avoid exposure to tobacco smoke, dust, and irritants',
      'Use a room humidifier to loosen respiratory mucus',
      'Rest and avoid strenuous cardio until airway inflammation settles'
    ],
    redFlags: [
      'Coughing up blood or rust-colored phlegm',
      'Severe respiratory distress or oxygen saturation drops',
      'Confusion or extreme lethargy'
    ]
  },
  {
    id: 'd3',
    name: 'Tension-Type Headache & Cervical Strain',
    category: 'Neurology',
    baseRisk: 'Low',
    description: 'A dull, aching head pain characterized by a tight band-like sensation around the forehead or neck, commonly triggered by stress or poor posture.',
    commonSymptoms: ['Headache', 'Neck stiffness', 'Eye pain', 'Fatigue', 'Dizziness'],
    icdCode: 'G44.2',
    urgency: 'Low Risk',
    primarySpecialist: 'Neurologist / General Practitioner',
    lifestyleAdvice: [
      'Ergonomic workstation adjustments to relieve neck tension',
      'Gentle neck and shoulder stretching exercises',
      'Consistent hydration and reduced screen time',
      'Stress reduction techniques such as diaphragmatic breathing'
    ],
    redFlags: [
      'Sudden "thunderclap" severe headache unlike any previous episode',
      'Headache with stiff neck, high fever, and photophobia',
      'Neurological deficits (slurred speech, facial droop, limb weakness)'
    ]
  },
  {
    id: 'd4',
    name: 'Acute Gastroenteritis / Digestive Inflammation',
    category: 'Gastroenterology',
    baseRisk: 'Moderate',
    description: 'An irritation and inflammation of the digestive tract commonly caused by viral or bacterial contaminants, characterized by nausea, vomiting, or stomach cramps.',
    commonSymptoms: ['Nausea', 'Vomiting', 'Abdominal pain', 'Fever', 'Weakness', 'Loss of appetite'],
    icdCode: 'A09',
    urgency: 'Moderate Risk',
    primarySpecialist: 'Gastroenterologist',
    lifestyleAdvice: [
      'Oral Rehydration Salts (ORS) or electrolyte replacement solutions',
      'Bland diet (BRAT: bananas, rice, applesauce, toast) once vomiting subsides',
      'Avoid dairy, caffeine, and spicy foods during recovery'
    ],
    redFlags: [
      'Signs of severe dehydration (dry mouth, sunken eyes, no urination for 8+ hours)',
      'Blood in vomit or black, tarry stools',
      'Inability to keep liquids down for more than 24 hours'
    ]
  },
  {
    id: 'd5',
    name: 'Hypertensive Urgency / Cardiovascular Strain Warning',
    category: 'Cardiology',
    baseRisk: 'High',
    description: 'Significant elevated blood pressure accompanied by symptoms such as chest tightness, pounding headache, or dizziness requiring prompt medical evaluation.',
    commonSymptoms: ['Chest discomfort', 'Headache', 'Dizziness', 'Heart palpitations', 'Breathing difficulty'],
    icdCode: 'I10',
    urgency: 'High Risk',
    primarySpecialist: 'Cardiologist',
    lifestyleAdvice: [
      'Immediate medical consultation and clinical blood pressure measurement',
      'Cease all strenuous exertion and sit calmly in an upright posture',
      'Do not abruptly change or cease prescribed anti-hypertensive drugs without medical supervision'
    ],
    redFlags: [
      'Crushing retrosternal chest pain radiating to left arm, neck, or jaw',
      'Severe sudden shortness of breath',
      'Loss of consciousness or acute visual disturbance'
    ]
  },
  {
    id: 'd6',
    name: 'Lumbar Musculoskeletal Strain & Sciatic Irritation',
    category: 'Orthopedics',
    baseRisk: 'Low',
    description: 'Stretching or tearing of lumbar muscle fibers or ligaments, frequently aggravated by heavy lifting or prolonged sitting, occasionally pressing on nerve roots.',
    commonSymptoms: ['Lower back pain', 'Leg pain', 'Weakness', 'Muscle spasm', 'Stiffness after sitting'],
    icdCode: 'M54.5',
    urgency: 'Low Risk',
    primarySpecialist: 'Orthopedist / Physiotherapist',
    lifestyleAdvice: [
      'Alternate cold compress (first 48 hours) and warm therapy',
      'Maintain gentle mobility; avoid prolonged bed rest',
      'Core-strengthening exercises once acute soreness improves'
    ],
    redFlags: [
      'Loss of bowel or bladder control (cauda equina warning)',
      'Progressive motor numbness down both legs',
      'Unexplained fever accompanying severe spinal pain'
    ]
  }
];

// Helper to simulate prediction calculation based on selected symptoms
export function computeSimulatedPredictions(selectedSymptoms = [], selectedRegions = []) {
  if (!selectedSymptoms.length) {
    return [];
  }

  const normalized = selectedSymptoms.map(s => (typeof s === 'string' ? s : s.name).toLowerCase());

  const scored = SAMPLE_DISEASES.map(disease => {
    let matchCount = 0;
    const diseaseSymptoms = disease.commonSymptoms.map(s => s.toLowerCase());
    
    diseaseSymptoms.forEach(ds => {
      if (normalized.some(ns => ns.includes(ds) || ds.includes(ns))) {
        matchCount++;
      }
    });

    // Calculate match probability
    const totalSymptoms = Math.max(disease.commonSymptoms.length, 1);
    let rawScore = (matchCount / totalSymptoms) * 85;
    
    // Add bonus if multiple key symptoms match
    if (matchCount >= 3) rawScore += 10;
    if (matchCount === 0) rawScore = 8 + Math.floor(Math.random() * 8);

    const confidence = Math.min(Math.round(rawScore + 5), 94);

    // Compute SHAP-style feature contributions for explainable AI
    const shapContributions = disease.commonSymptoms.map(sym => {
      const isPresent = normalized.some(ns => ns.includes(sym.toLowerCase()) || sym.toLowerCase().includes(ns));
      return {
        feature: sym,
        present: isPresent,
        contribution: isPresent 
          ? +(Math.random() * 0.28 + 0.14).toFixed(3) 
          : -(Math.random() * 0.09 + 0.02).toFixed(3),
        importance: isPresent ? 'High Positive Impact' : 'Negative / Absent Impact',
        category: 'Clinical Symptom'
      };
    });

    // Add baseline patient factor features
    shapContributions.push(
      { feature: 'Age Demographic Factor', present: true, contribution: +0.065, importance: 'Moderate Positive', category: 'Demographics' },
      { feature: 'Seasonal Baseline Prevalence', present: true, contribution: +0.042, importance: 'Minor Positive', category: 'Epidemiology' }
    );

    return {
      ...disease,
      confidence,
      matchCount,
      matchedSymptoms: disease.commonSymptoms.filter(sym => 
        normalized.some(ns => ns.includes(sym.toLowerCase()) || sym.toLowerCase().includes(ns))
      ),
      shapContributions
    };
  });

  // Sort descending by confidence
  return scored.sort((a, b) => b.confidence - a.confidence);
}

// Compute comprehensive risk level based on symptoms & predictions
export function computeRiskAssessment(selectedSymptoms = [], predictions = []) {
  const severeSymptoms = ['chest discomfort', 'breathing difficulty', 'loss of consciousness', 'severe chest pain', 'slurred speech'];
  const moderateSymptoms = ['fever', 'vomiting', 'dizziness', 'abdominal pain', 'heart palpitations'];

  const normalized = selectedSymptoms.map(s => (typeof s === 'string' ? s : s.name).toLowerCase());

  const hasEmergency = normalized.some(s => severeSymptoms.some(ss => s.includes(ss)));
  const hasModerate = normalized.some(s => moderateSymptoms.some(ms => s.includes(ms)));

  if (hasEmergency) {
    return {
      level: 'High / Emergency',
      score: 88,
      color: '#991B1B',
      textColor: 'text-red-700',
      bgColor: 'bg-red-50',
      borderColor: 'border-red-300',
      badge: 'Immediate Medical Attention Recommended',
      summary: 'Critical or potentially cardiovascular/respiratory symptoms detected. Simulated risk indicates need for urgent evaluation.',
      urgencyAction: 'Please visit your nearest emergency room or consult a medical professional immediately. Do not delay.',
      recommendedTimeline: 'Within 1-2 hours or immediately if worsening'
    };
  }

  if (hasModerate || normalized.length >= 4) {
    return {
      level: 'Moderate Risk',
      score: 58,
      color: '#F59E0B',
      textColor: 'text-amber-700',
      bgColor: 'bg-amber-50',
      borderColor: 'border-amber-300',
      badge: 'Clinical Consultation Advised',
      summary: 'Multiple symptoms or persistent discomfort detected. Requires medical evaluation to rule out progression.',
      urgencyAction: 'Schedule a visit with a qualified healthcare provider within 24 to 48 hours.',
      recommendedTimeline: 'Within 24-48 hours'
    };
  }

  return {
    level: 'Low Risk',
    score: 24,
    color: '#10B981',
    textColor: 'text-emerald-700',
    bgColor: 'bg-emerald-50',
    borderColor: 'border-emerald-300',
    badge: 'Mild / Monitor at Home',
    summary: 'Symptoms are mild and consistent with self-limiting conditions. Continue monitoring and maintain hydration.',
    urgencyAction: 'Rest, hydrate, and monitor symptoms. Seek medical advice if symptoms persist past 3-5 days.',
    recommendedTimeline: 'Monitor 3-5 days; consult if not improved'
  };
}
