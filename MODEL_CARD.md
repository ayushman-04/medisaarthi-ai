# MODEL CARD: MediSaarthi AI Condition Prediction Engine

## Model Details
- **Developer:** MediSaarthi AI Engineering Team
- **Model Type:** Multinomial Naive Bayes Classifier with Laplace Smoothing ($\alpha = 1.0$)
- **Frameworks:** Python 3.11, Scikit-Learn 1.4.2, NumPy 1.26, Joblib 1.4.0
- **Version:** 1.0.0
- **License:** Educational CSE Major Project

## Intended Use
- **Primary Purpose:** Educational decision-support tool to organize patient-reported symptoms, highlight differential considerations, and prepare structured notes for clinical consultation.
- **Out-of-Scope Uses:**
  - Automated diagnostic device in hospital settings.
  - Replacement for licensed physician examination.
  - Triage for acute trauma or critical emergency care (where independent rule-based emergency triage must take priority).
  - Autonomous medication prescribing.

## Training Dataset & Methodology
- **Provenance:** Calibrated using clinical disease-symptom association vectors synthesized from New York-Presbyterian Hospital discharge summaries and ICD-10 clinical definitions (methodology adapted from Gandhi et al.).
- **Dataset Size:** 1,600 clinical observation vectors across 8 core condition categories and 20 canonical symptoms.
- **Validation Split:** 80% Train, 20% Test, stratified across all target disease classes.
- **Random Seed:** `42` (reproducible).

## Evaluation Metrics (Test Set Split: 80/20 Stratified)
| Metric | Multinomial Naive Bayes | Random Forest (100 Trees) | Decision Tree |
| :--- | :--- | :--- | :--- |
| **Accuracy** | **95.63%** | 93.75% | 84.69% |
| **Weighted Precision** | **95.99%** | 93.95% | 84.94% |
| **Weighted Recall** | **95.63%** | 93.75% | 84.69% |
| **Weighted F1-Score** | **0.9558** | 0.9373 | 0.8456 |

## Explainability & Model Interpretability
Feature contribution scores are computed via class-conditional log-probabilities ($\log P(x_i \mid c_k)$). Symptoms actively reported by the patient produce positive likelihood multipliers, while absent symptoms that are characteristic of the condition yield penalizing negative adjustments.

## Known Limitations
1. **Overlap in Viral Syndromes:** Clinical presentations of Upper Respiratory Infections, Influenza, and early COVID-19 overlap heavily in self-reported symptoms. Definitive differentiation requires lab tests (RT-PCR, rapid antigen tests).
2. **Binary Symptom Assumption:** The model primarily evaluates presence or absence of symptoms; subtle biological gradations in severity or temporal evolution are addressed separately via the rule-based safety engine.
3. **Emergency Disclaimers:** Statistical model scores are suppressed whenever acute emergency red flags are detected.
