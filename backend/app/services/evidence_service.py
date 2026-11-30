from typing import List, Dict, Any
from app.data.medical_knowledge import MEDICAL_EVIDENCE_RECORDS

def search_evidence(query: str = "", topic: str = None) -> List[Dict[str, Any]]:
    clean_q = query.lower().strip()
    results = []
    
    for rec in MEDICAL_EVIDENCE_RECORDS:
        if topic and topic.lower() in rec["topic"].lower():
            results.append(rec)
            continue
            
        if not clean_q:
            results.append(rec)
            continue
            
        searchable_text = f"{rec['topic']} {rec['title']} {rec['summary']} {rec['supporting_excerpt']}".lower()
        if any(token in searchable_text for token in clean_q.split()):
            results.append(rec)
            
    return results

def get_evidence_for_conditions(conditions: List[str]) -> List[Dict[str, Any]]:
    matched = []
    for cond in conditions:
        cond_lower = cond.lower()
        for rec in MEDICAL_EVIDENCE_RECORDS:
            if rec["topic"].lower() in cond_lower or any(word in rec["summary"].lower() for word in cond_lower.split() if len(word) > 4):
                if rec not in matched:
                    matched.append(rec)
    if not matched:
        matched = MEDICAL_EVIDENCE_RECORDS[:2]
    return matched
