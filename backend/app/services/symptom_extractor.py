import re
from typing import List, Dict, Tuple
from app.data.medical_knowledge import CANONICAL_SYMPTOMS

NEGATION_PATTERNS = [
    r"\bno\s+([a-zA-Z\s]+)",
    r"\bnot\s+([a-zA-Z\s]+)",
    r"\bdenies\s+([a-zA-Z\s]+)",
    r"\bwithout\s+([a-zA-Z\s]+)",
    r"\bfree of\s+([a-zA-Z\s]+)",
    r"\bnever had\s+([a-zA-Z\s]+)",
    r"\bhaven't had\s+([a-zA-Z\s]+)",
    r"\bhasn't had\s+([a-zA-Z\s]+)"
]

def extract_and_normalize_symptoms(text: str) -> Dict[str, any]:
    """
    Robust rule-based Natural Language Processing extractor that extracts clinical symptoms
    while strictly differentiating present vs explicitly negated symptoms.
    
    Example:
    'I have fever and severe headache, but no cough or vomiting.'
    -> Present: ['fever', 'headache']
    -> Negated: ['cough', 'vomiting']
    """
    if not text or not text.strip():
        return {
            "raw_text": "",
            "extracted_symptoms": [],
            "present_symptoms": [],
            "negated_symptoms": [],
            "unsupported_terms": []
        }
        
    lower_text = text.lower().strip()
    
    # Identify negated clauses first
    # Split sentences and clauses by commas, semicolons, 'but', 'however', 'except'
    clauses = re.split(r"[,;]|\bbut\b|\bhowever\b|\bexcept\b", lower_text)
    
    present_found = set()
    negated_found = set()
    
    for clause in clauses:
        clause = clause.strip()
        is_negated_clause = any(re.search(rf"\b{neg}\b", clause) for neg in ["no", "not", "without", "denies", "none", "neither", "nor"])
        
        for canonical, variations in CANONICAL_SYMPTOMS.items():
            for v in variations:
                # Check for word boundary match
                pattern = rf"\b{re.escape(v)}\b"
                if re.search(pattern, clause):
                    # Check if specifically negated within this clause
                    neg_match = False
                    for np in NEGATION_PATTERNS:
                        m = re.search(np, clause)
                        if m and v in m.group(1):
                            neg_match = True
                            break
                            
                    if is_negated_clause or neg_match:
                        negated_found.add(canonical)
                    else:
                        present_found.add(canonical)
                        
    # Ensure mutually exclusive: if marked negated, remove from present
    present_clean = [s for s in sorted(list(present_found)) if s not in negated_found]
    negated_clean = sorted(list(negated_found))
    
    detailed_results = []
    for s in present_clean:
        detailed_results.append({
            "symptom": s.title(),
            "status": "present",
            "confidence": 0.95,
            "mapped_feature": s
        })
    for s in negated_clean:
        detailed_results.append({
            "symptom": s.title(),
            "status": "negated",
            "confidence": 0.95,
            "mapped_feature": s
        })
        
    return {
        "raw_text": text,
        "extracted_symptoms": detailed_results,
        "present_symptoms": present_clean,
        "negated_symptoms": negated_clean,
        "unsupported_terms": []
    }
