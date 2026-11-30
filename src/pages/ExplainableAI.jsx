import React, { useState } from 'react';
import { useHealth } from '../context/HealthContext';
import { 
  BrainCircuit, 
  HelpCircle, 
  TrendingUp, 
  TrendingDown, 
  Sparkles, 
  Layers, 
  Info, 
  ShieldCheck, 
  ArrowRight,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  ReferenceLine, 
  Cell 
} from 'recharts';

export default function ExplainableAI() {
  const { predictions, currentAssessment } = useHealth();
  const [selectedDiseaseId, setSelectedDiseaseId] = useState(
    predictions[0]?.id || 'd1'
  );
  const [showFaq, setShowFaq] = useState(false);

  const selectedDisease = predictions.find(p => p.id === selectedDiseaseId) || predictions[0];
  const contributions = selectedDisease?.shapContributions || [];

  const chartData = contributions.map(item => ({
    name: item.feature,
    value: item.contribution,
    present: item.present,
    impact: item.contribution >= 0 ? 'Increases Likelihood' : 'Decreases Likelihood'
  })).sort((a, b) => b.value - a.value);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-card flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-teal block">
              Transparent Model Interpretability
            </span>
            <span className="px-2 py-0.5 rounded-full bg-teal-light text-teal text-[10px] font-bold">
              SHAP Vector Analytics
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-navy mt-1">
            Explainable AI (XAI) & Feature Importance
          </h1>
          <p className="text-xs text-slate-500 mt-1 max-w-2xl leading-relaxed">
            Unpack how predictive algorithms weigh individual symptoms. Positive contributions drive suspicion toward the condition, while negative values reduce its likelihood.
          </p>
        </div>

        {/* Condition Selector Dropdown */}
        <div className="flex items-center gap-2">
          <label className="text-xs font-semibold text-slate-600 hidden sm:block">Condition:</label>
          <select
            value={selectedDiseaseId}
            onChange={(e) => setSelectedDiseaseId(e.target.value)}
            className="text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white text-navy font-bold focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal"
          >
            {predictions.map(p => (
              <option key={p.id} value={p.id}>
                {p.name.slice(0, 36)}... ({p.confidence}%)
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main SHAP Waterfall / Contribution Bar Chart */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-card">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-100 gap-2 mb-4">
          <div>
            <h3 className="text-sm font-bold text-navy flex items-center gap-2">
              <BrainCircuit className="w-4 h-4 text-teal" />
              Simulated SHAP Values for: <span className="text-medical">{selectedDisease?.name}</span>
            </h3>
            <p className="text-xs text-slate-400">
              Positive values push the model toward this diagnosis; negative values lower the probability.
            </p>
          </div>
          <div className="flex items-center gap-3 text-xs">
            <span className="flex items-center gap-1.5 font-semibold text-teal">
              <span className="w-2.5 h-2.5 rounded-sm bg-teal" /> Positive Factor
            </span>
            <span className="flex items-center gap-1.5 font-semibold text-rose-500">
              <span className="w-2.5 h-2.5 rounded-sm bg-rose-500" /> Absent / Reductive
            </span>
          </div>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart 
              data={chartData} 
              layout="vertical" 
              margin={{ top: 10, right: 30, left: 60, bottom: 10 }}
            >
              <XAxis 
                type="number" 
                tick={{ fontSize: 11 }} 
                domain={[-0.15, 0.35]}
                tickFormatter={(val) => val > 0 ? `+${val}` : `${val}`}
              />
              <YAxis 
                type="category" 
                dataKey="name" 
                tick={{ fontSize: 11, fill: '#153B72' }} 
                width={160} 
              />
              <Tooltip 
                formatter={(val, name, props) => [
                  `${val > 0 ? '+' : ''}${val} (${props.payload.impact})`,
                  'SHAP Contribution'
                ]}
                contentStyle={{ backgroundColor: '#153B72', borderRadius: '12px', border: 'none', color: '#fff', fontSize: '12px' }}
              />
              <ReferenceLine x={0} stroke="#94a3b8" strokeDasharray="3 3" />
              <Bar dataKey="value" radius={[4, 4, 4, 4]}>
                {chartData.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={entry.value >= 0 ? '#159C9A' : '#F43F5E'} 
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <p className="text-[11px] text-slate-400 text-center mt-3">
          * Note: Visualized feature attributions represent simulated mathematical SHAP (SHapley Additive exPlanations) values designed for demonstration purposes.
        </p>
      </div>

      {/* Feature Contribution Breakdown Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Positive Drivers */}
        <div className="bg-emerald-50/50 rounded-3xl p-6 border border-emerald-100">
          <h4 className="text-sm font-bold text-emerald-950 flex items-center gap-2 mb-3">
            <TrendingUp className="w-4 h-4 text-emerald-600" />
            Key Positive Drivers (Strengthening Match)
          </h4>
          <div className="space-y-2.5">
            {chartData.filter(d => d.value > 0).map(item => (
              <div key={item.name} className="p-3 bg-white rounded-xl border border-emerald-100 flex items-center justify-between text-xs">
                <div>
                  <span className="font-bold text-navy block">{item.name}</span>
                  <span className="text-[10px] text-slate-500">Reported in your active assessment</span>
                </div>
                <span className="font-black text-emerald-600 text-xs">
                  +{item.value} impact
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Negative / Mitigating Factors */}
        <div className="bg-rose-50/50 rounded-3xl p-6 border border-rose-100">
          <h4 className="text-sm font-bold text-rose-950 flex items-center gap-2 mb-3">
            <TrendingDown className="w-4 h-4 text-rose-600" />
            Reductive / Absent Factors (Lowering Match)
          </h4>
          <div className="space-y-2.5">
            {chartData.filter(d => d.value <= 0).map(item => (
              <div key={item.name} className="p-3 bg-white rounded-xl border border-rose-100 flex items-center justify-between text-xs">
                <div>
                  <span className="font-bold text-navy block">{item.name}</span>
                  <span className="text-[10px] text-slate-500">Absent or mild severity</span>
                </div>
                <span className="font-black text-rose-600 text-xs">
                  {item.value} impact
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Expandable Explanation of SHAP & Explainable AI */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-card">
        <button
          onClick={() => setShowFaq(!showFaq)}
          className="w-full flex items-center justify-between text-left"
        >
          <div className="flex items-center gap-2">
            <Info className="w-5 h-5 text-teal" />
            <div>
              <h4 className="text-sm font-bold text-navy">
                What is Explainable AI in Modern Medicine?
              </h4>
              <p className="text-xs text-slate-400">Click to explore clinical interpretability concepts</p>
            </div>
          </div>
          {showFaq ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
        </button>

        {showFaq && (
          <div className="pt-4 mt-4 border-t border-slate-100 text-xs text-slate-600 space-y-3 leading-relaxed animate-in fade-in">
            <p>
              In traditional machine learning, models often operate as "black boxes"—generating probabilities without revealing the reasoning behind them. In clinical settings, trust and transparency are paramount.
            </p>
            <p>
              <strong>SHAP (SHapley Additive exPlanations)</strong> is a game-theoretic approach that explains the output of any machine learning model by computing the marginal contribution of each symptom feature. This ensures healthcare providers and patients alike can examine precisely why a condition was suggested.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
