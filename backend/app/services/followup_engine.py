from typing import List, Dict, Any
from app.data.medical_knowledge import CANONICAL_SYMPTOMS

QUESTION_REPOSITORY = [
    {
        "id": "q_onset",
        "question": "When did you first notice these symptoms starting?",
        "category": "Temporal Characteristics",
        "options": ["Less than 24 hours ago", "1 to 3 days ago", "4 to 7 days ago", "More than a week ago", "Not sure"],
        "target_symptom": None, # General
        "why_it_matters": "Distinguishes hyperacute presentations from subacute or persistent illnesses."
    },
    {
        "id": "q_progression",
        "question": "How have the symptoms changed since they began?",
        "category": "Symptom Trend",
        "options": ["Rapidly worsening", "Gradually worsening", "Staying about the same", "Gradually improving", "Not sure"],
        "target_symptom": None,
        "why_it_matters": "Identifies deteriorating clinical trajectories that demand expedited care."
    },
    {
        "id": "q_fever_temp",
        "question": "If you experienced fever, have you measured your body temperature?",
        "category": "Vital Signs",
        "options": ["Yes, above 38.5°C (101.3°F)", "Yes, between 37.5°C - 38.4°C (99.5°F - 101.1°F)", "No, but skin felt hot/chilled", "No fever present", "Prefer not to answer"],
        "target_symptom": "fever",
        "why_it_matters": "High pyrexia (>38.5°C) points towards systemic inflammatory or pyogenic infections."
    },
    {
        "id": "q_cough_type",
        "question": "What is the character of your cough?",
        "category": "Respiratory Nature",
        "options": ["Dry and hacking", "Productive with clear/white phlegm", "Productive with yellow/green phlegm", "Coughing with trace blood (hemoptysis)", "No cough"],
        "target_symptom": "cough",
        "why_it_matters": "Purulent or blood-tinged sputum suggests bacterial lower airway involvement."
    },
    {
        "id": "q_chest_quality",
        "question": "How would you describe the sensation in your chest?",
        "category": "Cardiovascular Assessment",
        "options": ["Sharp pain when breathing in (pleuritic)", "Dull tightness or heavy pressure", "Burning behind the breastbone", "Brief momentary twinge", "Not applicable"],
        "target_symptom": "chest discomfort",
        "why_it_matters": "Dull heavy pressure increases clinical concern for cardiac ischemia."
    },
    {
        "id": "q_headache_radiation",
        "question": "Where is the head discomfort primarily located?",
        "category": "Neurological Assessment",
        "options": ["Tight band across forehead and temples", "One side of the head with throbbing sensation", "Back of head extending into neck", "Behind the eyes", "All over / Diffuse"],
        "target_symptom": "headache",
        "why_it_matters": "Unilateral throbbing is classic for migraine; occipital neck stiffness requires nuchal testing."
    },
    {
        "id": "q_fluid_intake",
        "question": "Have you been able to drink liquids and stay hydrated?",
        "category": "Systemic Hydration",
        "options": ["Yes, drinking normally", "Somewhat reduced due to nausea/loss of appetite", "Unable to keep fluids down for over 12 hours", "Not sure"],
        "target_symptom": "nausea",
        "why_it_matters": "Dehydration is a primary complication of persistent gastrointestinal illness."
    }
]

def select_adaptive_questions(symptoms: List[str], answers_so_far: Dict[str, str] = None) -> Dict[str, Any]:
    answers_so_far = answers_so_far or {}
    clean_syms = [s.lower().strip() for s in symptoms]
    
    selected = []
    
    # Always include baseline onset and progression if not yet answered
    for q in QUESTION_REPOSITORY:
        if q["id"] in answers_so_far:
            continue
            
        if q["target_symptom"] is None:
            selected.append(q)
        elif any(q["target_symptom"] in s or s in q["target_symptom"] for s in clean_syms):
            selected.append(q)
            
    # Cap total questions to avoid patient cognitive fatigue
    capped_questions = selected[:5]
    
    return {
        "questions": capped_questions,
        "total_relevant": len(capped_questions)
    }
