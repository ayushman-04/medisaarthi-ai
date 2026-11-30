from typing import List, Dict, Any
from app.data.medical_knowledge import RED_FLAG_SIGNS, CANONICAL_SYMPTOMS

def assess_warning_signs(symptoms: List[str], follow_up_answers: Dict[str, str] = None) -> Dict[str, Any]:
    """
    Logically independent safety triage engine evaluating explicit red-flag warning signs.
    Safety messages always take priority over statistical ML probabilities.
    """
    follow_up_answers = follow_up_answers or {}
    
    # Normalize input strings
    normalized_inputs = [s.lower().strip() for s in symptoms]
    for ans_val in follow_up_answers.values():
        if isinstance(ans_val, str):
            normalized_inputs.append(ans_val.lower().strip())
            
    detected_signs = []
    
    for rule in RED_FLAG_SIGNS:
        matched = False
        for pat in rule["pattern"]:
            for item in normalized_inputs:
                if pat in item or item in pat:
                    matched = True
                    break
            if matched:
                break
                
        if matched:
            detected_signs.append({
                "sign": rule["sign"],
                "severity": rule["severity"],
                "medical_rationale": rule["medical_rationale"],
                "care_guidance": rule["care_guidance"],
                "citation_source": rule["citation_source"]
            })
            
    has_emergency = any(s["severity"] == "Emergency" for s in detected_signs)
    
    if has_emergency:
        return {
            "risk_level": "Emergency",
            "is_emergency": True,
            "summary": "CRITICAL EMERGENCY WARNING SIGNS DETECTED: Immediate professional medical evaluation required.",
            "detected_warning_signs": detected_signs,
            "immediate_actions": [
                "Call emergency medical dispatch (911 / 102 / 108 / 112) or go immediately to the nearest Emergency Department.",
                "Do not drive yourself if experiencing chest pain, dizziness, or weakness.",
                "Keep calm, sit or lie down in a safe position with an open airway.",
                "Inform companions or family members of your current state."
            ],
            "recommended_timeframe": "IMMEDIATE (Within minutes to 1 hour)",
            "triage_disclaimer": "This is an automated rule-based educational warning flag, not a substitute for certified emergency medical personnel."
        }
        
    # Check for moderate multi-symptom urgency
    if len(symptoms) >= 4 or any(s in ["fever", "vomiting", "dizziness"] for s in normalized_inputs):
        return {
            "risk_level": "Moderate Risk",
            "is_emergency": False,
            "summary": "Multiple persistent symptoms or systemic indicators present. Clinical examination is recommended to prevent progression.",
            "detected_warning_signs": detected_signs,
            "immediate_actions": [
                "Schedule a clinical consultation with a general physician within 24 to 48 hours.",
                "Maintain hydration and track temperature or symptom progression.",
                "Seek urgent care immediately if red-flag signs (chest tightness, severe breathing trouble, confusion) develop."
            ],
            "recommended_timeframe": "Within 24 to 48 hours",
            "triage_disclaimer": "Rule-based triage assessment for informational purposes only."
        }
        
    return {
        "risk_level": "Low Risk",
        "is_emergency": False,
        "summary": "Reported symptoms are mild and show no configured critical red-flag triggers.",
        "detected_warning_signs": [],
        "immediate_actions": [
            "Monitor symptoms closely over the next 48 to 72 hours.",
            "Maintain oral hydration, nutritious meals, and restorative rest.",
            "Consult a healthcare professional if symptoms worsen or fail to improve after 3 to 5 days."
        ],
        "recommended_timeframe": "Home monitoring (3-5 days)",
        "triage_disclaimer": "The absence of detected warning signs does NOT guarantee safety or replace medical advice."
    }
