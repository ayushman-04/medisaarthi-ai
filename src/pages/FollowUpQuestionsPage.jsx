import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useHealth } from '../context/HealthContext';
import { getQuestionsForSymptoms } from '../data/followUpQuestions';
import { getAdaptiveFollowUpQuestions } from '../services/api';
import { 
  HelpCircle, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft, 
  Save, 
  RefreshCw,
  MessageSquare
} from 'lucide-react';

export default function FollowUpQuestionsPage() {
  const navigate = useNavigate();
  const { currentAssessment, setFollowUpAnswer, t } = useHealth();

  const [questions, setQuestions] = useState(() => getQuestionsForSymptoms(currentAssessment.selectedSymptoms));
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    let isMounted = true;
    const fetchAdaptive = async () => {
      try {
        const res = await getAdaptiveFollowUpQuestions(currentAssessment.selectedSymptoms, currentAssessment.followUpAnswers);
        if (isMounted && res && res.questions && res.questions.length > 0) {
          const mapped = res.questions.map(q => ({
            id: q.id,
            question: q.question,
            category: q.category,
            targetSymptom: q.target_symptom || 'General',
            options: q.options,
            rationale: q.why_it_matters
          }));
          setQuestions(mapped);
        }
      } catch (err) {
        console.warn('Using local fallback questions:', err);
      }
    };
    fetchAdaptive();
    return () => { isMounted = false; };
  }, [currentAssessment.selectedSymptoms]);

  const activeQuestion = questions[currentIndex] || questions[0];
  const selectedAnswer = currentAssessment.followUpAnswers[activeQuestion?.id];

  const handleSelect = (option) => {
    if (!activeQuestion) return;
    setFollowUpAnswer(activeQuestion.id, option);
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  const answeredCount = Object.keys(currentAssessment.followUpAnswers).length;
  const progressPercent = Math.round((answeredCount / questions.length) * 100);

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-card">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-teal block">
              MediSaarthi Clinical Engine
            </span>
            <h1 className="text-xl sm:text-2xl font-extrabold text-navy mt-0.5">
              {t?.followUp || 'AI Follow-Up Questionnaire'}
            </h1>
          </div>
          <span className="text-xs font-bold px-3 py-1.5 bg-medical-light text-navy rounded-xl border border-medical/20">
            {t?.step || 'Question'} {currentIndex + 1} {t?.of || 'of'} {questions.length}
          </span>
        </div>

        {/* Progress Bar */}
        <div className="mt-4">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 mb-1.5">
            <span>Completion Progress</span>
            <span className="text-teal font-bold">{progressPercent}% Completed</span>
          </div>
          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
            <div 
              className="bg-gradient-to-r from-medical to-teal h-full rounded-full transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Active Question Card */}
      {activeQuestion && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-card space-y-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-teal-light text-teal flex items-center justify-center font-bold text-xs">
              Q{currentIndex + 1}
            </div>
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
              Clinical Investigation
            </span>
          </div>

          <h3 className="text-lg sm:text-xl font-bold text-navy leading-snug">
            {activeQuestion.question}
          </h3>

          {/* Options */}
          <div className="space-y-3">
            {activeQuestion.options.map((opt) => {
              const isSelected = selectedAnswer === opt;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => handleSelect(opt)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center justify-between ${
                    isSelected
                      ? 'bg-blue-50/70 border-teal text-navy font-bold ring-2 ring-teal/30 shadow-xs'
                      : 'bg-slate-50 hover:bg-slate-100/70 border-slate-200 text-slate-700 font-medium'
                  }`}
                >
                  <span className="text-xs sm:text-sm">{opt}</span>
                  <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-all ${
                    isSelected ? 'bg-teal border-teal text-white' : 'border-slate-300 bg-white'
                  }`}>
                    {isSelected && <CheckCircle2 className="w-4 h-4" />}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between pt-6 border-t border-slate-100">
            <button
              onClick={handlePrev}
              disabled={currentIndex === 0}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 border transition-all ${
                currentIndex === 0
                  ? 'opacity-40 cursor-not-allowed border-slate-200 text-slate-400'
                  : 'border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>

            {currentIndex < questions.length - 1 ? (
              <button
                onClick={handleNext}
                className="px-6 py-2.5 rounded-xl bg-teal hover:bg-teal-hover text-white text-xs font-bold flex items-center gap-2 shadow-sm transition-all"
              >
                <span>Next Question</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={() => navigate('/disease-predictions')}
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-navy via-medical to-teal text-white text-xs font-bold flex items-center gap-2 shadow-md transition-all hover:scale-105"
              >
                <Sparkles className="w-4 h-4" />
                <span>Complete Questionnaire</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* Answer Summary Card */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-card">
        <h4 className="text-xs font-bold text-navy mb-3 uppercase tracking-wider flex items-center gap-1.5">
          <MessageSquare className="w-4 h-4 text-medical" />
          Recorded Answers ({answeredCount}/{questions.length})
        </h4>
        <div className="divide-y divide-slate-100 max-h-56 overflow-y-auto">
          {questions.map((q) => {
            const ans = currentAssessment.followUpAnswers[q.id];
            return (
              <div key={q.id} className="py-2.5 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <span className="text-slate-600 font-medium">{q.question}</span>
                <span className={`font-semibold shrink-0 ${ans ? 'text-teal' : 'text-slate-400 italic'}`}>
                  {ans || 'Pending response'}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
