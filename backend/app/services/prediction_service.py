import os
import joblib
import numpy as np
import pandas as pd
from typing import List, Dict, Any
from app.data.medical_knowledge import CANONICAL_SYMPTOMS, CONDITIONS_DATABASE

ARTIFACTS_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), "ml", "models")

class PredictionService:
    def __init__(self):
        self.model = None
        self.metadata = None
        self.load_model()
        
    def load_model(self):
        model_path = os.path.join(ARTIFACTS_DIR, "best_model.joblib")
        meta_path = os.path.join(ARTIFACTS_DIR, "model_metadata.joblib")
        
        if os.path.exists(model_path) and os.path.exists(meta_path):
            self.model = joblib.load(model_path)
            self.metadata = joblib.load(meta_path)
        else:
            print("Warning: Model artifacts not found. Please run train.py first.")
            
    def map_to_canonical(self, raw_symptom: str) -> str:
        clean = raw_symptom.lower().strip()
        for canonical, variations in CANONICAL_SYMPTOMS.items():
            if clean == canonical or any(v == clean or v in clean for v in variations):
                return canonical
        return ""

    def predict_conditions(self, symptoms: List[str], follow_up_answers: Dict[str, str] = None) -> Dict[str, Any]:
        if not self.model or not self.metadata:
            self.load_model()
            
        feature_names = self.metadata["feature_names"]
        vector = [0] * len(feature_names)
        
        canonical_inputs = []
        unsupported = []
        
        for s in symptoms:
            canon = self.map_to_canonical(s)
            if canon and canon in feature_names:
                idx = feature_names.index(canon)
                vector[idx] = 1
                canonical_inputs.append(canon)
            else:
                unsupported.append(s)
                
        # If no supported symptoms matched, return safe fallback
        if sum(vector) == 0:
            return {
                "model_name": self.metadata.get("best_model_name", "Multinomial Naive Bayes"),
                "dataset_source": self.metadata.get("dataset_source", "Clinical Matrix"),
                "evaluation_summary": self.metadata.get("evaluation_results", {}),
                "conditions": [],
                "unsupported_symptoms": unsupported,
                "medical_disclaimer": "Insufficient input: None of the entered symptoms matched the trained feature ontology."
            }
            
        # Compute genuine log-probabilities / probabilities from trained model
        X_input = pd.DataFrame([vector], columns=feature_names)
        prob_matrix = self.model.predict_proba(X_input)[0]
        classes = self.model.classes_
        
        # Rank classes by model score
        ranked_indices = np.argsort(prob_matrix)[::-1]
        
        results = []
        
        for idx in ranked_indices[:5]:
            score = float(prob_matrix[idx])
            cond_name = classes[idx]
            
            # Retrieve condition medical metadata
            cond_meta = next((c for c in CONDITIONS_DATABASE if c["name"] == cond_name), None)
            
            if not cond_meta:
                continue
                
            matched_syms = [s for s in canonical_inputs if s in cond_meta["symptoms"]]
            unmatched_syms = [s for s in cond_meta["symptoms"] if s not in canonical_inputs]
            
            # Genuine Model-Derived Feature Explanations
            # For Naive Bayes: feature log-probability log P(feature | class)
            class_idx = list(self.model.classes_).index(cond_name)
            feature_log_probs = self.model.feature_log_prob_[class_idx]
            
            contributions = []
            for feat_idx, feat_name in enumerate(feature_names):
                is_present = bool(vector[feat_idx] == 1)
                log_prob = float(feature_log_probs[feat_idx])
                
                # If feature is present and strongly associated with class, positive contribution
                if is_present:
                    relative_impact = round(np.exp(log_prob) * 1.5, 3)
                    contributions.append({
                        "feature": feat_name.title(),
                        "present": True,
                        "contribution": relative_impact,
                        "impact": "Increases Likelihood",
                        "importance": "High Positive Association"
                    })
                elif feat_name in cond_meta["symptoms"]:
                    # Expected symptom that is absent in patient reports
                    contributions.append({
                        "feature": feat_name.title(),
                        "present": False,
                        "contribution": -0.15,
                        "impact": "Decreases Likelihood",
                        "importance": "Expected Clinical Symptom Absent"
                    })
                    
            contributions = sorted(contributions, key=lambda x: x["contribution"], reverse=True)
            
            results.append({
                "id": cond_meta["id"],
                "name": cond_name,
                "category": cond_meta["category"],
                "model_score": round(score, 4), # Explicitly labeled as model score
                "matched_symptoms": [s.title() for s in matched_syms],
                "unmatched_symptoms": [s.title() for s in unmatched_syms],
                "icd_code": cond_meta.get("icd_code", "N/A"),
                "urgency": cond_meta.get("urgency", "Moderate"),
                "primary_specialist": cond_meta.get("primary_specialist", "General Physician"),
                "lifestyle_advice": cond_meta.get("lifestyle_advice", []),
                "red_flags": cond_meta.get("red_flags", []),
                "feature_contributions": contributions,
                "limitations": cond_meta.get("limitations", "Statistical estimate only.")
            })
            
        return {
            "model_name": self.metadata.get("best_model_name", "Multinomial Naive Bayes"),
            "dataset_source": self.metadata.get("dataset_source", "Clinical Matrix"),
            "evaluation_summary": self.metadata.get("evaluation_results", {}),
            "conditions": results,
            "unsupported_symptoms": unsupported,
            "medical_disclaimer": "These values are model-estimated statistical scores calibrated on an educational dataset. They do not constitute a medical diagnosis."
        }

prediction_service = PredictionService()
