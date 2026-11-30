# MEDISAARTHI AI: LIMITATIONS & RESPONSIBLE AI DISCLOSURES

**Project:** MediSaarthi AI (Final-Year CSE Major Project)  
**Academic Title:** AI-Based Disease Prediction & Intelligent Healthcare Assistant

---

## 1. Non-Diagnostic Educational Prototype
MediSaarthi AI is engineered as an educational decision-support prototype. It is explicitly **NOT**:
- A medical diagnostic tool certified by any regulatory health agency (e.g., FDA, CDSCO).
- A replacement for a consultation with a qualified, licensed healthcare practitioner.
- An emergency medical dispatch service.
- An automated prescription or therapeutic recommendation engine.

---

## 2. Model & Statistical Boundaries
1. **Model Scores Are Not Real Probabilities:** The percentages displayed in condition candidate lists represent statistical alignment between the user's input symptom vector and the training knowledge graph. They do not represent real-world epidemiological disease likelihoods for an individual patient.
2. **Feature Coverage Boundaries:** The machine learning model is trained on a curated set of 20 canonical clinical symptoms and 8 primary medical conditions. Unsupported or esoteric symptoms entered by a patient cannot be evaluated by the classifier and are flagged as unsupported.
3. **Class Imbalance & Co-morbidities:** Real-world patients frequently exhibit multi-morbidity (multiple simultaneous conditions). The classifier assumes single primary condition clusters per evaluation.

---

## 3. Safety & Emergency Red Flags
- The rule-based triage module detects critical emergency indicators (crushing chest pain, FAST stroke symptoms, acute respiratory failure, syncope, thunderclap headaches).
- **Critical Disclaimer:** The absence of detected warning signs **does NOT guarantee safety**. Serious, atypical, or evolving conditions may present with seemingly benign symptoms.

---

## 4. Privacy & Data Handling
- Patient assessments are stored locally in an embedded SQLite database (`medisaarthi.db`) and in browser local storage.
- No personal identifying information is transmitted to third-party advertising networks or commercial platforms.
- Users have full autonomy to delete assessment histories directly from the platform interface.
