# MediSaarthi AI: AI-Based Disease Prediction & Intelligent Healthcare Assistant

[![Python 3.11](https://img.shields.io/badge/Python-3.11-blue.svg)](https://www.python.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.110.1-009688.svg)](https://fastapi.tiangolo.com/)
[![React 18](https://img.shields.io/badge/React-18.3.1-61DAFB.svg)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-7.3-646CFF.svg)](https://vitejs.dev/)
[![Scikit-Learn](https://img.shields.io/badge/scikit--learn-1.4.2-F7931E.svg)](https://scikit-learn.org/)
[![Tests](https://img.shields.io/badge/Tests-9%20Passed-brightgreen.svg)]()

> *"From symptoms to structured health understanding — not just another AI-generated answer."*

MediSaarthi AI is an intelligent, accessible, evidence-grounded, and explainable healthcare assessment platform designed as a final-year Computer Science and Engineering major project. It helps individuals organize reported symptoms, explore statistical condition differential candidates, detect life-threatening emergency warning signs, and generate a standardized, doctor-ready clinical summary report.

---

## 🚀 Key Features

1. **Smart Symptom Checker with Negation-Aware NLP:**
   - Searchable clinical symptom library and 3D Anatomical Body Map (Three.js).
   - Natural language symptom extraction that strictly separates present symptoms from explicitly negated ones (e.g., *"I have fever, but no cough"*).
2. **Adaptive Follow-Up Engine:**
   - Dynamically selects relevant clinical questions based on patient-reported symptom clusters.
3. **Reproducible ML Prediction Engine:**
   - Evaluated across Multinomial Naive Bayes (F1: 0.9558), Random Forest (F1: 0.9373), and Decision Tree algorithms.
   - Output explicitly presented as statistical model scores with full dataset provenance.
4. **Independent Emergency Warning Triage:**
   - Rule-based red-flag detector (chest pain, FAST stroke signs, acute respiratory failure) that strictly overrides ML predictions for immediate patient safety.
5. **Transparent Explainable AI (XAI):**
   - True model-derived feature contributions (positive likelihood drivers vs. absent symptom penalties) without fabricated numbers.
6. **Curated Medical Evidence Knowledge Layer:**
   - Traceable citations from the World Health Organization (WHO), CDC, and MedlinePlus.
7. **Doctor-Ready PDF Clinical Report:**
   - Server-generated structured PDF via ReportLab titled *"AI-Assisted Symptom Assessment Summary"*.
8. **Persistent Health History:**
   - Full SQLite database audit trail with ability to review, resume, or delete records.

---

## 🛠️ Technology Stack

- **Frontend:** React 18, Vite, Tailwind CSS, React Router v6, Three.js, Lucide Icons, Recharts
- **Backend:** Python 3.11, FastAPI, Pydantic v2, SQLAlchemy, Uvicorn
- **Machine Learning:** Scikit-Learn 1.4.2, Pandas, NumPy, Joblib
- **Reporting:** ReportLab
- **Database:** SQLite
- **Testing:** Pytest, FastAPI TestClient

---

## 📦 Getting Started

### Prerequisites
- Node.js (v18+)
- Python (3.10+)

### 1. Backend Setup & Startup
```powershell
# Navigate to backend directory
cd D:\Projects\AIHealthProject\backend

# Activate virtual environment
.\venv\Scripts\activate

# Install dependencies (if not already installed)
pip install -r requirements.txt

# Train / verify ML models
python -m app.ml.train

# Start FastAPI server
uvicorn app.main:app --reload --port 8000
```
Backend API will be accessible at `http://localhost:8000` (Interactive Swagger docs: `http://localhost:8000/docs`).

### 2. Frontend Setup & Startup
```powershell
# Navigate to project root
cd D:\Projects\AIHealthProject

# Install npm dependencies
npm install

# Start Vite development server
npm run dev
```
Frontend will be running at `http://localhost:5173`.

---

## 🧪 Running Automated Tests
```powershell
cd D:\Projects\AIHealthProject\backend
.\venv\Scripts\python -m pytest -v tests/test_backend.py
```
All 9 automated unit and integration tests will execute and report status.

---

## 📑 Project Documentation Links
- [System Architecture](ARCHITECTURE.md)
- [Model Card & Evaluation Metrics](MODEL_CARD.md)
- [Comprehensive Test Report](TEST_REPORT.md)
- [Third-Party Notices & Attribution](THIRD_PARTY_NOTICES.md)
- [Medical Disclaimers & Limitations](LIMITATIONS.md)

---

## ⚖️ Academic & Medical Disclaimer
MediSaarthi AI is an educational decision-support prototype. It does **not** provide clinical diagnosis, medical treatment, or emergency dispatch. Users experiencing severe or acute symptoms must contact local emergency services immediately.
