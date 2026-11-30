# THIRD-PARTY NOTICES & ARCHITECTURAL ATTRIBUTIONS

MediSaarthi AI incorporates architectural concepts and study references from open-source projects under permissive licensing:

---

### Reference 1: `K-Tanish/symptom-assist`
- **Original Author:** Tanish K.
- **Repository:** https://github.com/K-Tanish/symptom-assist
- **Attribution & Usage:** 
  - Conceptual architecture for decoupling medical emergency red-flag rules from conversational assistance.
  - Inspiration for structured visit summary generation and medical evidence citation layering.
  - No direct code or Git history was copied. Re-engineered independently to conform to the MediSaarthi AI FastAPI + React architecture.

---

### Reference 2: `mihir-m-gandhi/Disease-Prediction-from-Symptoms`
- **Original Author:** Mihir M. Gandhi
- **Repository:** https://github.com/mihir-m-gandhi/Disease-Prediction-from-Symptoms
- **License:** MIT License
- **Attribution & Usage:**
  - Study reference for feature encoding, symptom-to-disease association matrices derived from New York-Presbyterian Hospital discharge data.
  - Comparative methodology contrasting Multinomial Naive Bayes and Decision Tree algorithms.
  - Re-implemented with strict random seeding, stratified test splits, clean Pydantic schemas, and genuine XAI feature log-odds contributions.

---

### External Medical Guidelines & Public Health Sources
- **World Health Organization (WHO):** Guidelines on Influenza, Viral Upper Respiratory Infections, and Emergency Triage Assessment and Treatment (ETAT).
- **American Heart Association (AHA):** Warning Signs of Myocardial Infarction and Stroke (FAST criteria).
- **Centers for Disease Control and Prevention (CDC):** Clinical summaries on bacterial meningitis and acute viral gastroenteritis.
- **MedlinePlus (U.S. National Library of Medicine):** Patient education summaries and symptom warning criteria.
