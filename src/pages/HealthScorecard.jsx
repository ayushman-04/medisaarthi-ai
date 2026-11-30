import React, { useState } from 'react';
import { useHealth } from '../context/HealthContext';
import { 
  BarChart3, 
  Heart, 
  Moon, 
  Droplet, 
  Flame, 
  Sparkles, 
  CheckCircle2, 
  Calendar, 
  ArrowUpRight,
  TrendingUp,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

const WEEKLY_METRICS = [
  { day: 'Mon', wellness: 84, steps: 8200, sleep: 7.2, water: 2.4 },
  { day: 'Tue', wellness: 82, steps: 7800, sleep: 6.8, water: 2.1 },
  { day: 'Wed', wellness: 86, steps: 9400, sleep: 8.0, water: 2.6 },
  { day: 'Thu', wellness: 80, steps: 6900, sleep: 6.5, water: 2.0 },
  { day: 'Fri', wellness: 85, steps: 8700, sleep: 7.5, water: 2.5 },
  { day: 'Sat', wellness: 89, steps: 10400, sleep: 8.4, water: 2.9 },
  { day: 'Sun', wellness: 87, steps: 9100, sleep: 8.1, water: 2.7 },
];

export default function HealthScorecard() {
  const { healthScore, userProfile } = useHealth();
  const [timeframe, setTimeframe] = useState('weekly');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-card flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-teal block">
              Patient Wellness Index
            </span>
            <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
              Illustrative Metric
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-navy mt-1">
            Personal Health Scorecard
          </h1>
          <p className="text-xs text-slate-500 mt-1 max-w-2xl leading-relaxed">
            Consolidated wellness telemetry balancing sleep hygiene, daily hydration, physical steps, and symptom stabilization.
          </p>
        </div>

        <div className="flex bg-slate-100 p-1 rounded-2xl border border-slate-200">
          <button
            onClick={() => setTimeframe('weekly')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              timeframe === 'weekly' ? 'bg-white text-navy shadow-sm' : 'text-slate-500'
            }`}
          >
            Weekly
          </button>
          <button
            onClick={() => setTimeframe('monthly')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              timeframe === 'monthly' ? 'bg-white text-navy shadow-sm' : 'text-slate-500'
            }`}
          >
            Monthly
          </button>
        </div>
      </div>

      {/* Main Scorecard Radial & Pillar Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Big Score Circular Card */}
        <div className="lg:col-span-5 bg-gradient-to-br from-navy via-navy-light to-medical rounded-3xl p-8 text-white shadow-xl flex flex-col items-center justify-center text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-teal/15 blur-2xl rounded-full pointer-events-none" />

          <span className="text-xs uppercase font-bold tracking-wider text-teal-light mb-2 relative z-10">
            Overall Wellness Score
          </span>

          {/* Radial Circle */}
          <div className="relative w-44 h-44 my-4 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="88"
                cy="88"
                r="72"
                stroke="currentColor"
                strokeWidth="12"
                className="text-white/10"
                fill="transparent"
              />
              <circle
                cx="88"
                cy="88"
                r="72"
                stroke="currentColor"
                strokeWidth="12"
                strokeDasharray={452}
                strokeDashoffset={452 - (452 * healthScore) / 100}
                strokeLinecap="round"
                className="text-teal transition-all duration-1000"
                fill="transparent"
              />
            </svg>
            <div className="absolute flex flex-col items-center justify-center">
              <span className="text-5xl font-black tracking-tight">{healthScore}</span>
              <span className="text-xs text-slate-300 font-semibold">/ 100</span>
            </div>
          </div>

          <p className="text-xs text-slate-200 max-w-xs leading-relaxed relative z-10">
            Patient health index is in a favorable range. Maintain steady hydration and monitor minor symptoms.
          </p>
        </div>

        {/* Right: 4 Pillar Indicator Cards */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Card 1: Sleep */}
          <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-card flex flex-col justify-between">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                <Moon className="w-5 h-5" />
              </div>
              <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                Optimal
              </span>
            </div>
            <div>
              <span className="text-xs text-slate-400 font-semibold block">Sleep Duration</span>
              <span className="text-2xl font-black text-navy mt-0.5 block">7.8 hrs</span>
              <p className="text-[11px] text-slate-500 mt-1">Target: 7-9 hours per night</p>
            </div>
            <div className="w-full bg-slate-100 h-1.5 rounded-full mt-3 overflow-hidden">
              <div className="bg-indigo-500 h-full rounded-full" style={{ width: '85%' }} />
            </div>
          </div>

          {/* Card 2: Hydration */}
          <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-card flex flex-col justify-between">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center">
                <Droplet className="w-5 h-5" />
              </div>
              <span className="text-xs font-bold text-teal bg-teal-light px-2 py-0.5 rounded-full">
                88% Goal
              </span>
            </div>
            <div>
              <span className="text-xs text-slate-400 font-semibold block">Water Hydration</span>
              <span className="text-2xl font-black text-navy mt-0.5 block">2.4 L</span>
              <p className="text-[11px] text-slate-500 mt-1">Target: 2.7 Liters daily</p>
            </div>
            <div className="w-full bg-slate-100 h-1.5 rounded-full mt-3 overflow-hidden">
              <div className="bg-sky-500 h-full rounded-full" style={{ width: '88%' }} />
            </div>
          </div>

          {/* Card 3: Physical Activity */}
          <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-card flex flex-col justify-between">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
                <Flame className="w-5 h-5" />
              </div>
              <span className="text-xs font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full">
                Active
              </span>
            </div>
            <div>
              <span className="text-xs text-slate-400 font-semibold block">Daily Movement</span>
              <span className="text-2xl font-black text-navy mt-0.5 block">8,450 steps</span>
              <p className="text-[11px] text-slate-500 mt-1">420 Active calories burned</p>
            </div>
            <div className="w-full bg-slate-100 h-1.5 rounded-full mt-3 overflow-hidden">
              <div className="bg-amber-500 h-full rounded-full" style={{ width: '84%' }} />
            </div>
          </div>

          {/* Card 4: Symptom Stability */}
          <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-card flex flex-col justify-between">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-2xl bg-teal-light text-teal flex items-center justify-center">
                <Heart className="w-5 h-5" />
              </div>
              <span className="text-xs font-bold text-teal bg-teal-light px-2 py-0.5 rounded-full">
                Monitored
              </span>
            </div>
            <div>
              <span className="text-xs text-slate-400 font-semibold block">Symptom Stability</span>
              <span className="text-2xl font-black text-navy mt-0.5 block">Mild / Steady</span>
              <p className="text-[11px] text-slate-500 mt-1">No emergency escalations</p>
            </div>
            <div className="w-full bg-slate-100 h-1.5 rounded-full mt-3 overflow-hidden">
              <div className="bg-teal h-full rounded-full" style={{ width: '80%' }} />
            </div>
          </div>
        </div>
      </div>

      {/* Weekly Trend Chart */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-card">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
          <div>
            <h3 className="text-sm font-bold text-navy flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-teal" />
              Weekly Aggregate Wellness Trajectory
            </h3>
            <p className="text-xs text-slate-400">Holistic multi-parameter tracking (Illustrative demonstration)</p>
          </div>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={WEEKLY_METRICS} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#159C9A" stopOpacity={0.35}/>
                  <stop offset="95%" stopColor="#159C9A" stopOpacity={0.0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#64748b' }} />
              <YAxis domain={[70, 95]} tick={{ fontSize: 11, fill: '#64748b' }} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#153B72', borderRadius: '12px', border: 'none', color: '#fff', fontSize: '12px' }}
              />
              <Area 
                type="monotone" 
                dataKey="wellness" 
                name="Wellness Index" 
                stroke="#159C9A" 
                strokeWidth={2.5} 
                fillOpacity={1} 
                fill="url(#chartGrad)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
