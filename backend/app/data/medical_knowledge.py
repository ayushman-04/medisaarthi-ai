import json
import os

# Comprehensive symptom dictionary mapping canonical clinical feature names to synonyms, lay terms, and spelling variations
CANONICAL_SYMPTOMS = {
    "fever": ["fever", "high temperature", "pyrexia", "feeling feverish", "hot body", "chills", "mild fever"],
    "cough": ["cough", "coughing", "dry cough", "wet cough", "hacking cough", "productive cough"],
    "headache": ["headache", "head pain", "throbbing head", "migraine", "pain in head", "cephalea"],
    "fatigue": ["fatigue", "tiredness", "exhaustion", "lethargy", "weakness", "lack of energy", "feeling drained"],
    "chest discomfort": ["chest discomfort", "chest pain", "tightness in chest", "chest pressure", "heavy chest", "angina"],
    "shortness of breath": ["shortness of breath", "breathing difficulty", "dyspnea", "breathlessness", "hard to breathe", "winded"],
    "sore throat": ["sore throat", "throat pain", "scratchy throat", "pain swallowing", "pharyngitis"],
    "runny nose": ["runny nose", "rhinorrhea", "nasal discharge", "sneezing", "congested nose", "blocked nose", "nasal congestion"],
    "nausea": ["nausea", "feeling sick", "queasy", "upset stomach", "urge to vomit"],
    "vomiting": ["vomiting", "throwing up", "emesis", "puking"],
    "abdominal pain": ["abdominal pain", "stomach ache", "belly pain", "cramps in stomach", "stomach pain", "tummy ache"],
    "dizziness": ["dizziness", "lightheadedness", "vertigo", "feeling faint", "unsteady"],
    "diarrhea": ["diarrhea", "loose stools", "watery stools", "frequent motions"],
    "joint pain": ["joint pain", "arthralgia", "aching joints", "stiff joints"],
    "muscle aches": ["muscle aches", "myalgia", "body ache", "sore muscles"],
    "loss of appetite": ["loss of appetite", "not hungry", "anorexia", "poor appetite"],
    "heart palpitations": ["heart palpitations", "racing heart", "rapid heartbeat", "fluttering heart", "palpitations"],
    "loss of taste or smell": ["loss of taste or smell", "anosmia", "ageusia", "cannot smell", "cannot taste"],
    "wheezing": ["wheezing", "whistling sound in chest", "noisy breathing"],
    "neck stiffness": ["neck stiffness", "stiff neck", "neck pain", "cannot bend neck"]
}

# Red-flag clinical warning signs demanding immediate care
RED_FLAG_SIGNS = [
    {
        "pattern": ["severe chest pain", "crushing chest pain", "chest pressure radiating to arm", "chest pressure radiating to jaw"],
        "sign": "Suspected Acute Coronary Syndrome / Severe Cardiac Event",
        "severity": "Emergency",
        "medical_rationale": "Crushing chest discomfort or pressure radiating to the left arm, jaw, or back may indicate myocardial ischemia or infarction.",
        "care_guidance": "Call local emergency services immediately (911 / 102 / 108 / 112). Do not drive yourself to the hospital.",
        "citation_source": "American Heart Association (AHA) & WHO Guidelines on Acute Cardiovascular Symptoms"
    },
    {
        "pattern": ["severe shortness of breath", "gasping for air", "blue lips", "inability to speak full sentences", "cyanosis"],
        "sign": "Acute Respiratory Distress / Severe Hypoxemia",
        "severity": "Emergency",
        "medical_rationale": "Severe breathing difficulty where the individual cannot complete sentences or displays bluish lips indicates critical respiratory compromise.",
        "care_guidance": "Seek immediate emergency resuscitation care or call emergency medical dispatch.",
        "citation_source": "WHO Emergency Triage Assessment and Treatment (ETAT) & British Thoracic Society"
    },
    {
        "pattern": ["sudden weakness", "facial drooping", "slurred speech", "one-sided arm weakness", "sudden paralysis"],
        "sign": "Acute Stroke / Cerebrovascular Event (FAST Signs)",
        "severity": "Emergency",
        "medical_rationale": "Sudden onset of unilateral facial droop, arm weakness, or speech impairment corresponds to classic ischemic or hemorrhagic stroke warning signs.",
        "care_guidance": "Immediate emergency evaluation required. Note the exact time symptoms started for time-sensitive thrombolytic intervention.",
        "citation_source": "American Stroke Association & WHO Global Stroke Care Guidelines"
    },
    {
        "pattern": ["loss of consciousness", "syncope", "passed out", "unresponsive", "sudden collapse"],
        "sign": "Transient or Sustained Loss of Consciousness",
        "severity": "Emergency",
        "medical_rationale": "Syncope or unresponsiveness can result from cardiac arrhythmias, neurological events, severe dehydration, or catastrophic internal bleeding.",
        "care_guidance": "Position safely, maintain open airway, and call emergency services without delay.",
        "citation_source": "European Society of Cardiology (ESC) Guidelines on Syncope"
    },
    {
        "pattern": ["thunderclap headache", "worst headache of my life", "sudden explosive headache"],
        "sign": "Possible Subarachnoid Hemorrhage",
        "severity": "Emergency",
        "medical_rationale": "A maximal-intensity headache peaking in seconds ('thunderclap') carries high risk for intracranial aneurysm rupture.",
        "care_guidance": "Requires urgent neuro-imaging (CT scan) at an emergency department immediately.",
        "citation_source": "American Headache Society & National Institute for Health and Care Excellence (NICE)"
    },
    {
        "pattern": ["stiff neck with high fever", "neck stiffness and photophobia and fever"],
        "sign": "Suspected Acute Meningitis",
        "severity": "Emergency",
        "medical_rationale": "Nuchal rigidity combined with high fever and light sensitivity (photophobia) suggests bacterial or viral central nervous system infection.",
        "care_guidance": "Immediate hospitalization and lumbar puncture assessment needed.",
        "citation_source": "CDC & WHO Guidelines on Bacterial Meningitis"
    }
]

# Clinical Knowledge Base of Conditions with Grounded Medical Profiles & ICD-10
CONDITIONS_DATABASE = [
    {
        "id": "c1",
        "name": "Upper Respiratory Tract Infection (Common Cold / Viral Rhinitis)",
        "category": "Respiratory",
        "icd_code": "J06.9",
        "urgency": "Low Risk",
        "primary_specialist": "General Physician",
        "symptoms": ["cough", "sore throat", "runny nose", "headache", "fever", "fatigue"],
        "lifestyle_advice": [
            "Maintain generous fluid intake (warm soups, herbal teas, water).",
            "Get sufficient sleep and physical rest to support innate immunity.",
            "Utilize saline nasal irrigation or steam inhalation for congested passages."
        ],
        "red_flags": [
            "Fever exceeding 38.5°C persisting longer than 3 days.",
            "Development of chest pain or difficulty taking full breaths."
        ],
        "limitations": "Self-limiting viral syndrome. Cannot be differentiated from Influenza or early COVID-19 without laboratory RT-PCR or rapid antigen testing."
    },
    {
        "id": "c2",
        "name": "Acute Bronchitis",
        "category": "Pulmonology",
        "icd_code": "J20.9",
        "urgency": "Moderate Risk",
        "primary_specialist": "Pulmonologist / General Physician",
        "symptoms": ["cough", "chest discomfort", "fatigue", "fever", "shortness of breath", "wheezing"],
        "lifestyle_advice": [
            "Avoid exposure to tobacco smoke, aerosol irritants, and polluted air.",
            "Use a cool-mist humidifier in living and sleeping spaces.",
            "Avoid suppressants if cough is clearing active secretions unless advised."
        ],
        "red_flags": [
            "Hemoptysis (coughing up blood or blood-tinged sputum).",
            "Severe breathless episodes or pulse oximetry saturation dropping below 94%."
        ],
        "limitations": "Clinical diagnosis based on cough presentation. Requires chest radiography if focal crackles or consolidation are noted to rule out pneumonia."
    },
    {
        "id": "c3",
        "name": "Tension-Type Headache & Cervical Strain",
        "category": "Neurology",
        "icd_code": "G44.2",
        "urgency": "Low Risk",
        "primary_specialist": "Neurologist / Primary Care Physician",
        "symptoms": ["headache", "fatigue", "dizziness", "neck stiffness"],
        "lifestyle_advice": [
            "Optimize desk ergonomics, screen height, and take frequent 20-20-20 visual pauses.",
            "Engage in gentle cervical muscle stretches and hydration.",
            "Practice progressive relaxation or diaphragmatic breathing to minimize pericranial tenderness."
        ],
        "red_flags": [
            "New onset focal weakness, speech difficulties, or visual field defects.",
            "Sudden maximal onset within seconds."
        ],
        "limitations": "Secondary causes of cephalalgia must be excluded if headache pattern changes or does not respond to standard conservative management."
    },
    {
        "id": "c4",
        "name": "Acute Viral Gastroenteritis",
        "category": "Gastroenterology",
        "icd_code": "A09",
        "urgency": "Moderate Risk",
        "primary_specialist": "Gastroenterologist / General Physician",
        "symptoms": ["nausea", "vomiting", "abdominal pain", "diarrhea", "fatigue", "fever", "loss of appetite"],
        "lifestyle_advice": [
            "Sip Oral Rehydration Salts (ORS) in frequent small volumes.",
            "Gradually transition to bland starches (banana, rice, toast) as vomiting eases.",
            "Avoid unpasteurized milk, spicy foods, alcohol, and caffeine."
        ],
        "red_flags": [
            "Inability to tolerate liquids for 24+ consecutive hours.",
            "Hematemesis (vomiting blood) or melena (black tarry stools).",
            "Signs of pronounced dehydration (anuria >8 hrs, severe postural dizziness)."
        ],
        "limitations": "Viral etiology cannot be distinguished from bacterial dysentery or foodborne toxin syndromes without stool culture and clinical examination."
    },
    {
        "id": "c5",
        "name": "Influenza-Like Illness (Flu)",
        "category": "Infectious Disease",
        "icd_code": "J11.1",
        "urgency": "Moderate Risk",
        "primary_specialist": "Internal Medicine / General Physician",
        "symptoms": ["fever", "cough", "fatigue", "headache", "muscle aches", "joint pain", "sore throat", "loss of appetite"],
        "lifestyle_advice": [
            "Complete physical bed rest during acute febrile phase.",
            "Frequent hydration and antipyretics under physician guidance.",
            "Isolate in a well-ventilated room to prevent transmission to vulnerable contacts."
        ],
        "red_flags": [
            "Marked respiratory rate elevation or chest pain.",
            "Confusion, extreme dizziness, or recurrent fever after initial resolution."
        ],
        "limitations": "Symptom profile overlaps significantly with SARS-CoV-2, RSV, and dengue. Molecular or serological testing is necessary for definitive diagnosis."
    },
    {
        "id": "c6",
        "name": "Migraine without Aura",
        "category": "Neurology",
        "icd_code": "G43.0",
        "urgency": "Moderate Risk",
        "primary_specialist": "Neurologist",
        "symptoms": ["headache", "nausea", "dizziness", "fatigue", "loss of appetite"],
        "lifestyle_advice": [
            "Rest in a quiet, dark room during acute onset.",
            "Track and avoid personal triggers (missed meals, irregular sleep, bright lights).",
            "Maintain consistent daily sleep and hydration patterns."
        ],
        "red_flags": [
            "Abrupt onset peaking instantly.",
            "Fever, stiff neck, or prolonged confusion."
        ],
        "limitations": "Diagnosed clinically based on ICHD-3 criteria; requires ruling out intracranial space-occupying lesions in atypical presentations."
    },
    {
        "id": "c7",
        "name": "Gastritis / Functional Dyspepsia",
        "category": "Gastroenterology",
        "icd_code": "K29.7",
        "urgency": "Low Risk",
        "primary_specialist": "Gastroenterologist",
        "symptoms": ["abdominal pain", "nausea", "loss of appetite", "fatigue"],
        "lifestyle_advice": [
            "Consume smaller, more frequent meals rather than large heavy meals.",
            "Refrain from NSAIDs (ibuprofen, aspirin) without gastroprotective coverage.",
            "Avoid lying down within 2 hours of dining."
        ],
        "red_flags": [
            "Unexplained rapid weight loss.",
            "Persistent dysphagia (difficulty swallowing) or persistent vomiting."
        ],
        "limitations": "Endoscopic confirmation may be required to differentiate erosive gastritis from peptic ulcer disease or Helicobacter pylori infection."
    },
    {
        "id": "c8",
        "name": "Hypertensive Crisis Warning / Cardiovascular Strain",
        "category": "Cardiology",
        "icd_code": "I10",
        "urgency": "Emergency",
        "primary_specialist": "Cardiologist / Emergency Physician",
        "symptoms": ["chest discomfort", "shortness of breath", "headache", "dizziness", "heart palpitations"],
        "lifestyle_advice": [
            "Check blood pressure with a calibrated cuff immediately.",
            "Sit upright in a calm environment and avoid physical exertion.",
            "Do not consume stimulants or excessive caffeine."
        ],
        "red_flags": [
            "Systolic BP > 180 mmHg or diastolic > 120 mmHg with symptomatic organ involvement.",
            "Blurry vision, severe crushing chest pain, or dyspnea."
        ],
        "limitations": "Self-reported symptoms cannot measure hemodynamic numbers. Urgent sphygmomanometer measurement and physician evaluation are mandatory."
    }
]

# Curated Medical Evidence Citations (WHO, MedlinePlus, CDC, NIH)
MEDICAL_EVIDENCE_RECORDS = [
    {
        "topic": "Upper Respiratory Tract Infections",
        "title": "Common Cold and Upper Respiratory Viral Infections",
        "summary": "Viral upper respiratory tract infections are characterized by rhinorrhea, nasal congestion, sore throat, cough, and low-grade pyrexia. Most episodes are self-limiting within 7 to 10 days.",
        "source_org": "World Health Organization (WHO)",
        "source_url": "https://www.who.int/news-room/fact-sheets/detail/influenza-(seasonal)",
        "retrieval_date": "2026-11-20",
        "supporting_excerpt": "Influenza and common viral respiratory infections spread easily, with rapid transmission in crowded areas. Adequate rest, oral rehydration, and supportive treatment are standard care for mild cases.",
        "limitations": "Guidance applies to uncomplicated presentations; immune-compromised individuals or elderly patients require closer monitoring."
    },
    {
        "topic": "Chest Pain and Cardiovascular Symptoms",
        "title": "Warning Signs of a Heart Attack & Acute Coronary Syndrome",
        "summary": "Chest discomfort, pressure, fullness or squeezing in the center of the chest lasting more than a few minutes or resolving and returning warrants emergency medical attention.",
        "source_org": "American Heart Association / MedlinePlus",
        "source_url": "https://medlineplus.gov/heartattack.html",
        "retrieval_date": "2026-11-20",
        "supporting_excerpt": "Discomfort may radiate to one or both arms, the back, neck, jaw or stomach. Shortness of breath with or without chest discomfort is an emergency indicator.",
        "limitations": "Atypical presentations (especially in women, diabetics, and elderly) may present without dramatic chest pressure, manifesting mainly as fatigue, nausea, or dizziness."
    },
    {
        "topic": "Headache and Neurological Evaluation",
        "title": "Headache Disorders and Danger Signs (SNOOP Criteria)",
        "summary": "While tension-type headache and migraine account for over 90% of headaches, red-flag symptoms ('SNOOP': Systemic signs, Neurological deficits, Onset sudden, Older age, Pattern change) demand prompt clinical investigation.",
        "source_org": "National Institute of Neurological Disorders and Stroke (NINDS / NIH)",
        "source_url": "https://www.ninds.nih.gov/health-information/disorders/headache",
        "retrieval_date": "2026-11-20",
        "supporting_excerpt": "Sudden severe 'thunderclap' headaches or headaches accompanied by fever, stiff neck, mental confusion, or weakness require urgent evaluation to exclude life-threatening causes.",
        "limitations": "Diagnostic criteria are clinical; neuro-imaging is indicated when red-flag features are present."
    },
    {
        "topic": "Gastrointestinal Illness & Dehydration",
        "title": "Gastroenteritis: Symptoms, Causes, and Rehydration",
        "summary": "Acute gastroenteritis is an inflammation of the lining of the intestines caused by a virus, bacteria, or parasites. The primary clinical risk is hypovolemia and electrolyte depletion.",
        "source_org": "Centers for Disease Control and Prevention (CDC) / MedlinePlus",
        "source_url": "https://medlineplus.gov/gastroenteritis.html",
        "retrieval_date": "2026-11-20",
        "supporting_excerpt": "The most crucial management step in acute gastroenteritis is maintaining fluid and electrolyte balance via oral rehydration solutions (ORS).",
        "limitations": "Bacterial dysentery, inflammatory bowel flare-ups, and systemic surgical causes (such as appendicitis) can mimic viral gastroenteritis."
    }
]
