// Comprehensive symptom repository mapped to 3D anatomical regions and general clinical categories

export const BODY_REGIONS = [
  {
    id: 'head',
    name: 'Head',
    category: 'Cranial',
    description: 'Upper head, cranium, and temples',
    commonSymptoms: ['Headache', 'Dizziness', 'Head pressure', 'Migraine', 'Lightheadedness', 'Scalp tenderness']
  },
  {
    id: 'face',
    name: 'Face',
    category: 'Facial',
    description: 'Eyes, sinuses, nose, and jaw area',
    commonSymptoms: ['Sinus pressure', 'Eye pain', 'Blurred vision', 'Facial numbness', 'Jaw stiffness', 'Runny nose']
  },
  {
    id: 'neck',
    name: 'Neck',
    category: 'Cervical',
    description: 'Cervical spine, throat, and lymph nodes',
    commonSymptoms: ['Sore throat', 'Neck stiffness', 'Swollen lymph nodes', 'Difficulty swallowing', 'Neck pain']
  },
  {
    id: 'shoulders',
    name: 'Shoulders',
    category: 'Upper Extremity',
    description: 'Rotator cuff, deltoid, and clavicle',
    commonSymptoms: ['Shoulder stiffness', 'Sharp shoulder pain', 'Limited range of motion', 'Shoulder numbness']
  },
  {
    id: 'chest',
    name: 'Chest',
    category: 'Thoracic',
    description: 'Heart, lungs, and rib cage',
    commonSymptoms: ['Chest discomfort', 'Cough', 'Breathing difficulty', 'Chest tightness', 'Heart palpitations', 'Wheezing']
  },
  {
    id: 'upper_arms',
    name: 'Upper Arms',
    category: 'Upper Extremity',
    description: 'Biceps and triceps region',
    commonSymptoms: ['Arm ache', 'Bicep tenderness', 'Muscle weakness', 'Radiating nerve pain']
  },
  {
    id: 'elbows',
    name: 'Elbows',
    category: 'Upper Extremity',
    description: 'Cubital joint and tendons',
    commonSymptoms: ['Elbow joint pain', 'Swelling', 'Tendon tenderness', 'Morning stiffness']
  },
  {
    id: 'forearms',
    name: 'Forearms',
    category: 'Upper Extremity',
    description: 'Radial and ulnar muscular area',
    commonSymptoms: ['Forearm cramp', 'Tingling sensation', 'Forearm strain', 'Loss of grip power']
  },
  {
    id: 'hands',
    name: 'Hands',
    category: 'Upper Extremity',
    description: 'Wrists, palms, and fingers',
    commonSymptoms: ['Hand tremors', 'Finger joint pain', 'Numbness in fingers', 'Cold hands', 'Carpal discomfort']
  },
  {
    id: 'abdomen',
    name: 'Abdomen',
    category: 'Abdominal',
    description: 'Stomach, liver, digestive tract',
    commonSymptoms: ['Abdominal pain', 'Nausea', 'Vomiting', 'Bloating', 'Stomach cramps', 'Loss of appetite', 'Acid reflux']
  },
  {
    id: 'upper_back',
    name: 'Upper Back',
    category: 'Spinal',
    description: 'Thoracic spine and shoulder blades',
    commonSymptoms: ['Upper back ache', 'Muscle spasm', 'Postural pain', 'Burning sensation']
  },
  {
    id: 'lower_back',
    name: 'Lower Back',
    category: 'Spinal',
    description: 'Lumbar spine and sacrum',
    commonSymptoms: ['Lower back pain', 'Sciatica pain', 'Stiffness after sitting', 'Sharp lower lumbar pain']
  },
  {
    id: 'pelvis',
    name: 'Pelvis',
    category: 'Pelvic',
    description: 'Pelvic girdle and urinary region',
    commonSymptoms: ['Pelvic pressure', 'Frequent urination', 'Pelvic cramping', 'Burning sensation with urination']
  },
  {
    id: 'hips',
    name: 'Hips',
    category: 'Lower Extremity',
    description: 'Hip joints and trochanteric area',
    commonSymptoms: ['Hip joint stiffness', 'Groin discomfort', 'Limping gait', 'Clicking hip joint']
  },
  {
    id: 'thighs',
    name: 'Thighs',
    category: 'Lower Extremity',
    description: 'Quadriceps and hamstrings',
    commonSymptoms: ['Thigh muscle ache', 'Hamstring strain', 'Thigh numbness', 'Heavy leg feeling']
  },
  {
    id: 'knees',
    name: 'Knees',
    category: 'Lower Extremity',
    description: 'Patella and meniscus region',
    commonSymptoms: ['Knee pain', 'Knee swelling', 'Popping sensation', 'Inability to bear weight']
  },
  {
    id: 'lower_legs',
    name: 'Lower Legs',
    category: 'Lower Extremity',
    description: 'Calves, shins, and Achilles',
    commonSymptoms: ['Calf cramps', 'Shin splints', 'Swollen ankles', 'Leg weakness', 'Restless legs']
  },
  {
    id: 'feet',
    name: 'Feet',
    category: 'Lower Extremity',
    description: 'Ankles, heels, and toes',
    commonSymptoms: ['Foot pain', 'Plantar heel pain', 'Tingling toes', 'Cold feet', 'Ankle sprain feeling']
  }
];

export const GENERAL_SYMPTOMS = [
  'Fever',
  'Cough',
  'Headache',
  'Fatigue',
  'Nausea',
  'Vomiting',
  'Chest discomfort',
  'Breathing difficulty',
  'Sore throat',
  'Body pain',
  'Dizziness',
  'Abdominal pain',
  'Joint pain',
  'Back pain',
  'Weakness',
  'Skin rash',
  'Chills',
  'Unexplained sweating',
  'Weight loss',
  'Loss of smell/taste'
];

export const SEVERITY_LEVELS = [
  { value: 'mild', label: 'Mild (Noticeable but does not affect daily activities)', color: 'text-emerald-600 bg-emerald-50 border-emerald-200' },
  { value: 'moderate', label: 'Moderate (Discomfort interferes with some tasks)', color: 'text-amber-600 bg-amber-50 border-amber-200' },
  { value: 'severe', label: 'Severe (Significant impairment, hard to function)', color: 'text-rose-600 bg-rose-50 border-rose-200' },
  { value: 'critical', label: 'Critical / Unbearable (Immediate attention advised)', color: 'text-red-700 bg-red-100 border-red-300' }
];

export const FREQUENCY_OPTIONS = [
  'Constant (All day)',
  'Frequent (Multiple times a day)',
  'Intermittent (Comes and goes)',
  'Rare / Triggered (Only during activity or specific moments)'
];

export const DURATION_OPTIONS = [
  'Less than 24 hours',
  '1 to 3 days',
  '4 to 7 days',
  '1 to 2 weeks',
  'More than 2 weeks',
  'Chronic / Months'
];
