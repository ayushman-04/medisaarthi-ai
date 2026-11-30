const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api';

export async function checkBackendHealth() {
  try {
    const res = await fetch(`${API_BASE_URL}/health`);
    if (!res.ok) throw new Error('Health check failed');
    return await res.json();
  } catch (err) {
    console.warn('Backend unavailable, operating with local fallback:', err);
    return null;
  }
}

export async function extractSymptomsNLP(text) {
  try {
    const res = await fetch(`${API_BASE_URL}/assessment/extract-symptoms`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text })
    });
    if (!res.ok) throw new Error('NLP extraction failed');
    return await res.json();
  } catch (err) {
    console.error('NLP API error:', err);
    return null;
  }
}

export async function getAdaptiveFollowUpQuestions(symptoms, answersSoFar = {}) {
  try {
    const symptomNames = symptoms.map(s => (typeof s === 'string' ? s : s.name));
    const res = await fetch(`${API_BASE_URL}/assessment/follow-up`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ symptoms: symptomNames, answers_so_far: answersSoFar })
    });
    if (!res.ok) throw new Error('Follow-up questions API failed');
    return await res.json();
  } catch (err) {
    console.error('Follow-up API error:', err);
    return null;
  }
}

export async function predictDiseaseConditions(symptoms, followUpAnswers = {}) {
  try {
    const symptomNames = symptoms.map(s => (typeof s === 'string' ? s : s.name));
    const res = await fetch(`${API_BASE_URL}/prediction/analyze`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ symptoms: symptomNames, follow_up_answers: followUpAnswers })
    });
    if (!res.ok) throw new Error('Prediction API failed');
    return await res.json();
  } catch (err) {
    console.error('Prediction API error:', err);
    return null;
  }
}

export async function assessWarningRisk(symptoms, followUpAnswers = {}) {
  try {
    const symptomNames = symptoms.map(s => (typeof s === 'string' ? s : s.name));
    const res = await fetch(`${API_BASE_URL}/risk/assess`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ symptoms: symptomNames, follow_up_answers: followUpAnswers })
    });
    if (!res.ok) throw new Error('Risk assessment API failed');
    return await res.json();
  } catch (err) {
    console.error('Risk assessment API error:', err);
    return null;
  }
}

export async function searchMedicalEvidence(query = '', topic = null) {
  try {
    const params = new URLSearchParams();
    if (query) params.append('query', query);
    if (topic) params.append('topic', topic);
    const res = await fetch(`${API_BASE_URL}/knowledge/search?${params.toString()}`);
    if (!res.ok) throw new Error('Evidence search failed');
    return await res.json();
  } catch (err) {
    console.error('Evidence search error:', err);
    return [];
  }
}

export async function sendChatMessage(message, history = [], currentSymptoms = [], language = 'en') {
  try {
    const symptomNames = currentSymptoms.map(s => (typeof s === 'string' ? s : s.name));
    const res = await fetch(`${API_BASE_URL}/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message,
        history,
        current_symptoms: symptomNames,
        language
      })
    });
    if (!res.ok) throw new Error('Chat API failed');
    return await res.json();
  } catch (err) {
    console.error('Chat API error:', err);
    return null;
  }
}

export async function saveAssessmentToDB(assessmentData) {
  try {
    const res = await fetch(`${API_BASE_URL}/history/save`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(assessmentData)
    });
    if (!res.ok) throw new Error('Save assessment failed');
    return await res.json();
  } catch (err) {
    console.error('Save history error:', err);
    return null;
  }
}

export async function getAssessmentsFromDB() {
  try {
    const res = await fetch(`${API_BASE_URL}/history`);
    if (!res.ok) throw new Error('Fetch history failed');
    return await res.json();
  } catch (err) {
    console.error('Get history error:', err);
    return null;
  }
}

export async function deleteAssessmentFromDB(id) {
  try {
    const res = await fetch(`${API_BASE_URL}/history/${id}`, {
      method: 'DELETE'
    });
    if (!res.ok) throw new Error('Delete assessment failed');
    return await res.json();
  } catch (err) {
    console.error('Delete history error:', err);
    return null;
  }
}

export async function downloadDoctorReportPDF(assessmentData) {
  try {
    const res = await fetch(`${API_BASE_URL}/reports/pdf`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(assessmentData)
    });
    if (!res.ok) throw new Error('PDF download failed');
    const blob = await res.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `MediSaarthi_Clinical_Summary_${Date.now()}.pdf`;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
    return true;
  } catch (err) {
    console.error('PDF download error:', err);
    return false;
  }
}
