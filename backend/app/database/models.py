from sqlalchemy import Column, Integer, String, Text, DateTime, ForeignKey, Float, Boolean, JSON
from sqlalchemy.orm import relationship
from datetime import datetime
import uuid
from app.database.database import Base

class Assessment(Base):
    __tablename__ = "assessments"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    created_at = Column(DateTime, default=datetime.utcnow)
    
    # Demographics
    patient_name = Column(String, nullable=True, default="Anonymous")
    age = Column(Integer, nullable=True)
    gender = Column(String, nullable=True)
    height = Column(String, nullable=True)
    weight = Column(String, nullable=True)
    blood_group = Column(String, nullable=True)
    
    # Medical Background
    medical_conditions = Column(Text, nullable=True)
    current_medications = Column(Text, nullable=True)
    allergies = Column(Text, nullable=True)
    additional_notes = Column(Text, nullable=True)
    
    # Raw JSON payloads
    reported_symptoms = Column(JSON, default=list) # List of dicts {name, region, severity, duration}
    extracted_symptoms = Column(JSON, default=list) # NLP extracted tokens
    follow_up_answers = Column(JSON, default=dict)
    
    # Computed results
    prediction_results = Column(JSON, default=list) # Top conditions with scores & explanations
    risk_assessment = Column(JSON, default=dict)     # Level, urgency, red flags identified
    evidence_citations = Column(JSON, default=list)  # Retrieved WHO/MedlinePlus citations
    
    status = Column(String, default="completed")
