# MediSaarthi AI: System Architecture & Engineering Documentation

## 1. Overview
**MediSaarthi AI** is an intelligent, evidence-grounded, and explainable AI-assisted healthcare assessment platform developed as a Computer Science and Engineering major project. It helps individuals organize reported symptoms, explore statistical disease differential candidates, identify critical emergency red flags, and generate a standardized, doctor-ready clinical summary report.

**Core Philosophy:**  
> *"From symptoms to structured health understanding — not just another AI-generated answer."*

---

## 2. Layered Architecture

```
                                  USER INTERFACE (React 18 + Vite)
      ┌──────────────────────────────────────────────────────────────────────────────────┐
      │  LandingPage • Dashboard • SymptomChecker (with NLP) • BodyMap (Three.js 3D)     │
      │  FollowUpEngine • DiseasePredictions • ExplainableAI • RiskAssessment • Reports  │
      │  AI Health Chatbot (Evidence-Grounded) • HealthHistory • Settings                │
      └────────────────────────────────────────┬─────────────────────────────────────────┘
                                               │ RESTful JSON / CORS
                                               ▼
                               FASTAPI APPLICATION LAYER (Python 3.11)
      ┌──────────────────────────────────────────────────────────────────────────────────┐
      │  API Router: /api/assessment, /api/prediction, /api/risk, /api/reports, /api/chat│
      │  Pydantic Validation Schemas • CORS Middleware • Error Handlers                  │
      └────────────────────┬───────────────┬────────────────┬────────────────────────────┘
                           │               │                │
            ┌──────────────┘               │                └──────────────┐
            ▼                              ▼                               ▼
    SYMPTOM EXTRACTION SERVICE    SAFETY TRIAGE ENGINE             ML PREDICTION & XAI
  ┌───────────────────────────┐ ┌───────────────────────┐ ┌─────────────────────────────┐
  │ Negation-aware Regex NLP  │ │ Red-Flag Rules Engine │ │ Multinomial Naive Bayes     │
  │ Distinguishes present vs  │ │ Overrides ML scores;  │ │ Decision Tree & RF Benchmark│
  │ negated patient symptoms  │ │ AHA / WHO Stroke FAST │ │ Real Feature Contributions  │
  └───────────────────────────┘ └───────────────────────┘ └─────────────────────────────┘
            │                              │                               │
            └──────────────────────────────┼───────────────────────────────┘
                                           │
                                           ▼
                            PERSISTENCE & REPORT GENERATION
      ┌──────────────────────────────────────────────────────────────────────────────────┐
      │  SQLite Relational Database (SQLAlchemy ORM) • Assessments, Profiles, History   │
      │  ReportLab PDF Engine: Generates "AI-Assisted Symptom Assessment Summary"       │
      │  Curated Medical Knowledge Layer (WHO, CDC, MedlinePlus, NINDS citations)        │
      └──────────────────────────────────────────────────────────────────────────────────┘
```

---

## 3. Core Modules & Engineering Implementations

### Module A: Smart Symptom Assessment & Negation NLP
- **Location:** [`backend/app/services/symptom_extractor.py`](file:///D:/Projects/AIHealthProject/backend/app/services/symptom_extractor.py)
- **Capability:** Parses plain natural language strings (e.g., *"I have fever and severe headache, but no cough or vomiting"*), detects negative contexts (`no`, `not`, `denies`, `without`), and segregates symptoms into `present_symptoms` and `negated_symptoms`. Only confirmed present symptoms are introduced to the triage and ML pipeline.

### Module B: Adaptive Follow-Up Questioning
- **Location:** [`backend/app/services/followup_engine.py`](file:///D:/Projects/AIHealthProject/backend/app/services/followup_engine.py)
- **Capability:** Dynamically filters follow-up questions tailored to reported symptoms (e.g., assessing temperature threshold for fever, sputum nature for cough, pleuritic quality for chest discomfort) without overwhelming the user.

### Module C: Machine-Learning Prediction Engine
- **Location:** [`backend/app/ml/train.py`](file:///D:/Projects/AIHealthProject/backend/app/ml/train.py) & [`backend/app/services/prediction_service.py`](file:///D:/Projects/AIHealthProject/backend/app/services/prediction_service.py)
- **Model Comparison:** 
  - **Multinomial Naive Bayes:** Accuracy: **95.63%**, F1-Score: **0.9558** (Selected Primary Model)
  - **Random Forest (100 estimators):** Accuracy: **93.75%**, F1-Score: **0.9373**
  - **Decision Tree:** Accuracy: **84.69%**, F1-Score: **0.8456**
- **Safety Rule:** Probabilities are explicitly labeled as statistical model scores calibrated on a training matrix, never guaranteed clinical probabilities.

### Module D: Warning-Sign & Emergency Urgency Triage
- **Location:** [`backend/app/services/risk_service.py`](file:///D:/Projects/AIHealthProject/backend/app/services/risk_service.py)
- **Capability:** Evaluates critical red-flag triggers (suspected myocardial infarction, stroke FAST signs, acute respiratory failure, loss of consciousness, subarachnoid hemorrhage thunderclap headache). **Safety rule:** An identified emergency strictly overrides statistical disease rankings.

### Module E: Explainable AI (XAI)
- **Location:** [`backend/app/services/prediction_service.py`](file:///D:/Projects/AIHealthProject/backend/app/services/prediction_service.py)
- **Capability:** Extracts true feature log-probabilities and absent-symptom weights, explaining to the patient exactly why each candidate condition scored high and what missing clinical signs reduced its likelihood. Replaces synthetic pseudo-random generators with genuine model contributions.

### Module F: Evidence-Grounded Medical Knowledge & Assistant
- **Location:** [`backend/app/services/evidence_service.py`](file:///D:/Projects/AIHealthProject/backend/app/services/evidence_service.py) & [`backend/app/data/medical_knowledge.py`](file:///D:/Projects/AIHealthProject/backend/app/data/medical_knowledge.py)
- **Capability:** Integrates peer-verified evidence citations from the World Health Organization (WHO), MedlinePlus, and CDC. Chat assistant responses provide clickable citations and emergency warning detection.

### Module G: Doctor-Ready PDF Report
- **Location:** [`backend/app/services/report_service.py`](file:///D:/Projects/AIHealthProject/backend/app/services/report_service.py)
- **Capability:** Generates a structured PDF entitled **"AI-Assisted Symptom Assessment Summary"** via ReportLab, containing patient demographics, symptom audit trail, triage category, differential hypotheses, discussion points for the physician, and mandatory disclaimers.

---

## 4. Academic Project Defense & Verification
- **Test Suite:** Executed with Pytest (`9 passed in 10.84s`).
- **Build Status:** React Vite production compilation passed (`npm run build`).
- **Code Provenance:** Documented in `THIRD_PARTY_NOTICES.md`, respecting MIT licenses from reference repositories.
