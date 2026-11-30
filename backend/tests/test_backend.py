import pytest
from fastapi.testclient import TestClient
from app.main import app
from app.services.symptom_extractor import extract_and_normalize_symptoms
from app.services.risk_service import assess_warning_signs
from app.services.prediction_service import prediction_service

client = TestClient(app)

def test_health_endpoint():
    res = client.get("/api/health")
    assert res.status_code == 200
    data = res.json()
    assert data["status"] == "healthy"
    assert data["model_loaded"] is True

def test_symptom_extraction_negation():
    # Test negation handling: has fever, but no cough
    text = "Patient presents with high fever and headache, but explicitly denies cough and vomiting."
    res = extract_and_normalize_symptoms(text)
    
    assert "fever" in res["present_symptoms"]
    assert "headache" in res["present_symptoms"]
    assert "cough" in res["negated_symptoms"]
    assert "vomiting" in res["negated_symptoms"]
    assert "cough" not in res["present_symptoms"]

def test_symptom_extraction_empty():
    res = extract_and_normalize_symptoms("")
    assert res["present_symptoms"] == []
    assert res["negated_symptoms"] == []

def test_emergency_safety_override():
    # Chest pain should trigger emergency triage
    res = assess_warning_signs(["severe chest pain", "fever"])
    assert res["is_emergency"] is True
    assert res["risk_level"] == "Emergency"
    assert len(res["detected_warning_signs"]) > 0

def test_stroke_fast_safety_override():
    res = assess_warning_signs(["facial drooping", "slurred speech"])
    assert res["is_emergency"] is True
    assert any("Stroke" in s["sign"] for s in res["detected_warning_signs"])

def test_ml_prediction_valid():
    res = prediction_service.predict_conditions(["cough", "fever", "sore throat"])
    assert len(res["conditions"]) > 0
    top = res["conditions"][0]
    assert "name" in top
    assert "model_score" in top
    assert len(top["feature_contributions"]) > 0
    assert "Upper Respiratory" in top["name"] or "Influenza" in top["name"]

def test_ml_prediction_unsupported_symptoms():
    res = prediction_service.predict_conditions(["random_unsupported_xyz_123"])
    assert len(res["conditions"]) == 0
    assert "random_unsupported_xyz_123" in res["unsupported_symptoms"]

def test_pdf_generation_endpoint():
    payload = {
        "id": "test-1234",
        "patient_name": "Test Patient",
        "age": 35,
        "gender": "Female",
        "reported_symptoms": [{"name": "Headache", "region": "Head", "severity": "moderate", "duration": "2 days"}],
        "prediction_results": [{
            "name": "Tension-Type Headache & Cervical Strain",
            "icd_code": "G44.2",
            "model_score": 0.88,
            "matched_symptoms": ["Headache"],
            "primary_specialist": "Neurologist"
        }],
        "risk_assessment": {
            "risk_level": "Low Risk",
            "summary": "Mild headache symptoms without neurological deficit.",
            "recommended_timeframe": "Home monitoring"
        }
    }
    res = client.post("/api/reports/pdf", json=payload)
    assert res.status_code == 200
    assert res.headers["content-type"] == "application/pdf"
    assert len(res.content) > 1000 # Valid non-empty PDF bytes

def test_database_history_crud():
    save_payload = {
        "patient_name": "CRUD Test User",
        "age": 28,
        "gender": "Other",
        "reported_symptoms": [{"name": "Fatigue", "region": "General"}],
        "prediction_results": [],
        "risk_assessment": {"risk_level": "Low Risk"}
    }
    save_res = client.post("/api/history/save", json=save_payload)
    assert save_res.status_code == 200
    rec_id = save_res.json()["id"]
    
    # Retrieve
    get_res = client.get(f"/api/history/{rec_id}")
    assert get_res.status_code == 200
    assert get_res.json()["patient_name"] == "CRUD Test User"
    
    # Delete
    del_res = client.delete(f"/api/history/{rec_id}")
    assert del_res.status_code == 200
    
    # Verify 404 after delete
    get_after = client.get(f"/api/history/{rec_id}")
    assert get_after.status_code == 404
