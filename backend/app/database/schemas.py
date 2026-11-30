from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any
from datetime import datetime

class SymptomItem(BaseModel):
    name: str
    region: Optional[str] = "General"
    severity: Optional[str] = "moderate"
    duration: Optional[str] = "1 to 3 days"
    frequency: Optional[str] = "Intermittent"
    trend: Optional[str] = "Unchanged"

class SymptomExtractionRequest(BaseModel):
    text: str
    existing_symptoms: Optional[List[SymptomItem]] = []

class ExtractedSymptomResult(BaseModel):
    symptom: str
    status: str # "present", "negated", "uncertain"
    confidence: float
    mapped_feature: Optional[str] = None

class SymptomExtractionResponse(BaseModel):
    raw_text: str
    extracted_symptoms: List[ExtractedSymptomResult]
    present_symptoms: List[str]
    negated_symptoms: List[str]
    unsupported_terms: List[str]

class FollowUpRequest(BaseModel):
    symptoms: List[str]
    answers_so_far: Optional[Dict[str, str]] = {}

class QuestionOption(BaseModel):
    id: str
    label: str

class FollowUpQuestion(BaseModel):
    id: str
    question: str
    category: str
    options: List[str]
    target_symptom: Optional[str] = None
    why_it_matters: str

class FollowUpResponse(BaseModel):
    questions: List[FollowUpQuestion]
    total_relevant: int

class PredictionRequest(BaseModel):
    symptoms: List[str]
    follow_up_answers: Optional[Dict[str, str]] = {}
    patient_age: Optional[int] = 30
    patient_gender: Optional[str] = "All"

class ConditionPrediction(BaseModel):
    model_config = {"protected_namespaces": ()}
    id: str
    name: str
    category: str
    model_score: float # 0.0 - 1.0 (labeled clearly as model score, not guaranteed medical probability)
    matched_symptoms: List[str]
    unmatched_symptoms: List[str]
    icd_code: Optional[str] = None
    urgency: str
    primary_specialist: str
    lifestyle_advice: List[str]
    red_flags: List[str]
    feature_contributions: List[Dict[str, Any]]
    limitations: str

class PredictionResponse(BaseModel):
    model_config = {"protected_namespaces": ()}
    model_name: str
    dataset_source: str
    evaluation_summary: Dict[str, Any]
    conditions: List[ConditionPrediction]
    unsupported_symptoms: List[str]
    medical_disclaimer: str

class RiskAssessmentRequest(BaseModel):
    symptoms: List[str]
    follow_up_answers: Optional[Dict[str, str]] = {}

class WarningSignItem(BaseModel):
    sign: str
    severity: str # "Emergency", "Urgent", "Caution"
    medical_rationale: str
    care_guidance: str
    citation_source: str

class RiskAssessmentResponse(BaseModel):
    risk_level: str # "Emergency", "High Risk", "Moderate Risk", "Low Risk"
    is_emergency: bool
    summary: str
    detected_warning_signs: List[WarningSignItem]
    immediate_actions: List[str]
    recommended_timeframe: str
    triage_disclaimer: str

class EvidenceSearchRequest(BaseModel):
    query: str
    topic: Optional[str] = None

class EvidenceRecord(BaseModel):
    topic: str
    title: str
    summary: str
    source_org: str
    source_url: str
    retrieval_date: str
    supporting_excerpt: str
    limitations: str

class ChatMessage(BaseModel):
    sender: str # "user" or "bot"
    text: str

class ChatRequest(BaseModel):
    message: str
    history: Optional[List[ChatMessage]] = []
    current_symptoms: Optional[List[str]] = []
    language: Optional[str] = "en"

class ChatResponse(BaseModel):
    reply: str
    citations: List[EvidenceRecord] = []
    warning_flag: bool = False
    disclaimer: str

class SaveAssessmentRequest(BaseModel):
    patient_name: Optional[str] = "Alex Johnson"
    age: Optional[int] = 32
    gender: Optional[str] = "Male"
    height: Optional[str] = "178"
    weight: Optional[str] = "74"
    blood_group: Optional[str] = "O+"
    medical_conditions: Optional[str] = ""
    current_medications: Optional[str] = ""
    allergies: Optional[str] = ""
    additional_notes: Optional[str] = ""
    reported_symptoms: List[Dict[str, Any]] = []
    extracted_symptoms: List[Dict[str, Any]] = []
    follow_up_answers: Dict[str, Any] = {}
    prediction_results: List[Dict[str, Any]] = []
    risk_assessment: Dict[str, Any] = {}
    evidence_citations: List[Dict[str, Any]] = []

class AssessmentRecordOut(BaseModel):
    id: str
    created_at: datetime
    patient_name: str
    age: Optional[int]
    gender: Optional[str]
    reported_symptoms: List[Any]
    prediction_results: List[Any]
    risk_assessment: Dict[str, Any]
    status: str
