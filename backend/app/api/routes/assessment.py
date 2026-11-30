from fastapi import APIRouter, Depends, HTTPException, Response
from sqlalchemy.orm import Session
from typing import List, Dict, Any
from app.database.database import get_db, engine, Base
from app.database.models import Assessment
from app.database.schemas import (
    SymptomExtractionRequest, SymptomExtractionResponse,
    FollowUpRequest, FollowUpResponse,
    PredictionRequest, PredictionResponse,
    RiskAssessmentRequest, RiskAssessmentResponse,
    EvidenceSearchRequest, EvidenceRecord,
    ChatRequest, ChatResponse,
    SaveAssessmentRequest, AssessmentRecordOut
)
from app.services.symptom_extractor import extract_and_normalize_symptoms
from app.services.followup_engine import select_adaptive_questions
from app.services.prediction_service import prediction_service
from app.services.risk_service import assess_warning_signs
from app.services.evidence_service import search_evidence, get_evidence_for_conditions
from app.services.report_service import generate_doctor_pdf_report

Base.metadata.create_all(bind=engine)

router = APIRouter()

@router.get("/health")
def health_check():
    return {
        "status": "healthy",
        "service": "MediSaarthi AI Backend",
        "model_loaded": prediction_service.model is not None,
        "database": "SQLite Connected"
    }

@router.post("/assessment/extract-symptoms", response_model=SymptomExtractionResponse)
def api_extract_symptoms(payload: SymptomExtractionRequest):
    result = extract_and_normalize_symptoms(payload.text)
    return result

@router.post("/assessment/follow-up", response_model=FollowUpResponse)
def api_follow_up(payload: FollowUpRequest):
    result = select_adaptive_questions(payload.symptoms, payload.answers_so_far)
    return result

@router.post("/prediction/analyze", response_model=PredictionResponse)
def api_predict_conditions(payload: PredictionRequest):
    # Safety first: check for red flags
    risk_eval = assess_warning_signs(payload.symptoms, payload.follow_up_answers)
    pred_result = prediction_service.predict_conditions(payload.symptoms, payload.follow_up_answers)
    
    # If emergency detected, annotate conditions disclaimer
    if risk_eval["is_emergency"]:
        pred_result["medical_disclaimer"] = (
            "CRITICAL ALERT: Emergency red flags were detected in your symptoms. "
            "Statistical disease predictions must be set aside for immediate emergency medical evaluation."
        )
    return pred_result

@router.post("/risk/assess", response_model=RiskAssessmentResponse)
def api_assess_risk(payload: RiskAssessmentRequest):
    return assess_warning_signs(payload.symptoms, payload.follow_up_answers)

@router.get("/knowledge/search", response_model=List[EvidenceRecord])
def api_search_knowledge(query: str = "", topic: str = None):
    return search_evidence(query=query, topic=topic)

@router.post("/chat", response_model=ChatResponse)
def api_chat(payload: ChatRequest):
    # Intelligent evidence-grounded chat assistant
    clean_msg = payload.message.lower().strip()
    
    # Check for emergency signs in user message
    risk = assess_warning_signs([clean_msg])
    if risk["is_emergency"]:
        return {
            "reply": (
                "⚠️ EMERGENCY ALERT: You described symptoms that may indicate an acute life-threatening medical situation "
                "(such as cardiac ischemia, stroke, or severe respiratory distress). Please call local emergency services "
                "(911 / 102 / 108 / 112) or go to the nearest emergency room immediately."
            ),
            "citations": search_evidence("chest pain"),
            "warning_flag": True,
            "disclaimer": "Emergency warning rule triggered. Seek qualified medical personnel immediately."
        }
        
    # Search curated medical evidence
    citations = search_evidence(payload.message)
    
    reply = ""
    if "headache" in clean_msg:
        reply = (
            "Headaches can arise from tension, cervical muscle fatigue, migraines, or viral illnesses. "
            "According to the National Institute of Neurological Disorders (NINDS), it is important to observe whether "
            "the pain is gradual or abrupt. However, if accompanied by sudden thunderclap intensity, stiff neck, or fever, "
            "seek urgent medical care."
        )
    elif "prepare" in clean_msg or "doctor" in clean_msg:
        reply = (
            "To prepare effectively for your doctor consultation: 1) Write down exact onset and duration of each symptom, "
            "2) Note what makes the pain better or worse, 3) Bring a list of all current medications, and "
            "4) You can download your structured MediSaarthi AI assessment summary PDF from the Health Reports tab."
        )
    elif "explain" in clean_msg or "shap" in clean_msg or "ai" in clean_msg:
        reply = (
            "MediSaarthi AI uses transparent feature contribution modeling. Rather than acting as a black-box, "
            "the system highlights which reported symptoms drove the statistical condition scores up, and which missing "
            "clinical features reduced likelihood."
        )
    else:
        reply = (
            f"Based on evidence from {citations[0]['source_org'] if citations else 'health authorities'}, "
            "monitoring symptom progression, maintaining hydration, and tracking any fever are essential first steps. "
            "Feel free to ask about specific symptoms or generate a doctor summary report."
        )
        
    return {
        "reply": reply,
        "citations": citations[:2],
        "warning_flag": False,
        "disclaimer": "Informational health assistant. Not clinical diagnosis or treatment."
    }

@router.post("/history/save", response_model=Dict[str, Any])
def api_save_assessment(payload: SaveAssessmentRequest, db: Session = Depends(get_db)):
    record = Assessment(
        patient_name=payload.patient_name,
        age=payload.age,
        gender=payload.gender,
        height=payload.height,
        weight=payload.weight,
        blood_group=payload.blood_group,
        medical_conditions=payload.medical_conditions,
        current_medications=payload.current_medications,
        allergies=payload.allergies,
        additional_notes=payload.additional_notes,
        reported_symptoms=payload.reported_symptoms,
        extracted_symptoms=payload.extracted_symptoms,
        follow_up_answers=payload.follow_up_answers,
        prediction_results=payload.prediction_results,
        risk_assessment=payload.risk_assessment,
        evidence_citations=payload.evidence_citations
    )
    db.add(record)
    db.commit()
    db.refresh(record)
    return {"status": "saved", "id": record.id, "created_at": record.created_at}

@router.get("/history", response_model=List[AssessmentRecordOut])
def api_get_history(db: Session = Depends(get_db)):
    records = db.query(Assessment).order_by(Assessment.created_at.desc()).all()
    out = []
    for r in records:
        out.append(AssessmentRecordOut(
            id=r.id,
            created_at=r.created_at,
            patient_name=r.patient_name or "Anonymous",
            age=r.age,
            gender=r.gender,
            reported_symptoms=r.reported_symptoms or [],
            prediction_results=r.prediction_results or [],
            risk_assessment=r.risk_assessment or {},
            status=r.status or "completed"
        ))
    return out

@router.get("/history/{assessment_id}")
def api_get_assessment(assessment_id: str, db: Session = Depends(get_db)):
    rec = db.query(Assessment).filter(Assessment.id == assessment_id).first()
    if not rec:
        raise HTTPException(status_code=404, detail="Assessment not found")
    return rec

@router.delete("/history/{assessment_id}")
def api_delete_assessment(assessment_id: str, db: Session = Depends(get_db)):
    rec = db.query(Assessment).filter(Assessment.id == assessment_id).first()
    if not rec:
        raise HTTPException(status_code=404, detail="Assessment not found")
    db.delete(rec)
    db.commit()
    return {"status": "deleted", "id": assessment_id}

@router.post("/reports/pdf")
def api_generate_report_pdf(payload: Dict[str, Any]):
    pdf_bytes = generate_doctor_pdf_report(payload)
    return Response(
        content=pdf_bytes,
        media_type="application/pdf",
        headers={"Content-Disposition": "attachment; filename=MediSaarthi_Clinical_Summary.pdf"}
    )
