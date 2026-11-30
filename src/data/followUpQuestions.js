// Dynamic follow-up questionnaire rules based on selected symptoms

export const BASE_FOLLOW_UP_QUESTIONS = [
  {
    id: 'onset',
    question: 'When did your primary symptoms first begin?',
    type: 'single_choice',
    options: ['Less than 24 hours ago', '1 to 3 days ago', '4 to 7 days ago', 'More than a week ago'],
    relevance: 'all'
  },
  {
    id: 'pain_intensity',
    question: 'How would you rate the current intensity of your discomfort or pain?',
    type: 'scale',
    options: ['1-3 (Mild, noticeable)', '4-6 (Moderate, interfering)', '7-8 (Severe, difficult to manage)', '9-10 (Critical / Extreme)'],
    relevance: 'all'
  },
  {
    id: 'pattern',
    question: 'What is the pattern of the symptoms over time?',
    type: 'single_choice',
    options: ['Continuous and steady', 'Comes and goes in waves (intermittent)', 'Gradually getting worse', 'Gradually improving'],
    relevance: 'all'
  },
  {
    id: 'previous_episode',
    question: 'Have you ever had a similar episode or condition in the past?',
    type: 'yes_no',
    options: ['Yes, previously diagnosed', 'No, this is my first time', 'Unsure'],
    relevance: 'all'
  }
];

export const SYMPTOM_SPECIFIC_QUESTIONS = {
  'headache': [
    {
      id: 'headache_type',
      question: 'Where is the headache centered?',
      type: 'single_choice',
      options: ['Frontal / Forehead', 'One side only (unilateral)', 'Back of head and neck', 'All over tight band']
    },
    {
      id: 'headache_aura',
      question: 'Are you experiencing sensitivity to light, sound, or visual flashes?',
      type: 'yes_no',
      options: ['Yes', 'No']
    }
  ],
  'cough': [
    {
      id: 'cough_type',
      question: 'Is the cough dry or productive (producing mucus/phlegm)?',
      type: 'single_choice',
      options: ['Dry, hacking cough', 'Productive with clear/white mucus', 'Productive with yellowish/green mucus', 'Blood-tinged']
    },
    {
      id: 'cough_night',
      question: 'Does the coughing worsen when lying down at night?',
      type: 'yes_no',
      options: ['Yes', 'No']
    }
  ],
  'chest discomfort': [
    {
      id: 'chest_nature',
      question: 'How does the chest sensation feel?',
      type: 'single_choice',
      options: ['Sharp, stabbing with breathing', 'Pressure, squeezing, or heaviness', 'Burning / acid reflux sensation', 'Dull ache']
    },
    {
      id: 'chest_radiation',
      question: 'Does discomfort radiate to your jaw, neck, back, or left arm?',
      type: 'yes_no',
      options: ['Yes (Critical red flag)', 'No']
    }
  ],
  'fever': [
    {
      id: 'fever_temp',
      question: 'What was your highest recorded body temperature if measured?',
      type: 'single_choice',
      options: ['Mild (99°F - 100.4°F)', 'Moderate (100.5°F - 102°F)', 'High (Above 102°F)', 'Not measured with thermometer']
    },
    {
      id: 'fever_chills',
      question: 'Are you experiencing shivering chills or night sweats?',
      type: 'yes_no',
      options: ['Yes, severe shivering', 'Mild chills', 'No chills']
    }
  ],
  'abdominal pain': [
    {
      id: 'abdominal_quadrant',
      question: 'Which area of the abdomen is most sensitive?',
      type: 'single_choice',
      options: ['Upper center (epigastric)', 'Right lower abdomen', 'Lower pelvic area', 'Generalized / all over']
    },
    {
      id: 'abdominal_eating',
      question: 'Does eating food make the pain better or worse?',
      type: 'single_choice',
      options: ['Worse after eating', 'Better after eating', 'No change with meals']
    }
  ]
};

export function getQuestionsForSymptoms(selectedSymptoms = []) {
  const questions = [...BASE_FOLLOW_UP_QUESTIONS];
  const normalized = selectedSymptoms.map(s => (typeof s === 'string' ? s : s.name).toLowerCase());

  Object.keys(SYMPTOM_SPECIFIC_QUESTIONS).forEach(key => {
    if (normalized.some(s => s.includes(key))) {
      questions.push(...SYMPTOM_SPECIFIC_QUESTIONS[key]);
    }
  });

  return questions;
}
