
import React, { useState } from 'react';
import { UserHealthData, HealthStatus } from '../types';

interface AgeDetailsProps {
  data: UserHealthData;
  onUpdate: (metrics: any) => void;
  onClose: () => void;
}

export const AgeDetails: React.FC<AgeDetailsProps> = ({ data, onUpdate, onClose }) => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'input' | 'insights'>('dashboard');

  return (
    <div className="fixed inset-0 z-[100] bg-[#F8FAFC] flex flex-col animate-in slide-in-from-bottom duration-300">
      {/* Scrollable Content Area */}
      <div className="flex-1 overflow-y-auto pb-24 scrollbar-hide">
        {/* Top Header */}
        <div className="px-6 pt-12 flex justify-between items-center mb-6">
          <div className="flex items-center gap-3">
            <button onClick={onClose} className="p-2 -ml-2 rounded-full hover:bg-slate-100 text-slate-900 transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7"/></svg>
            </button>
            <div>
              <h1 className="text-xl font-bold text-slate-900">FitWiser Analyzer</h1>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Health Intelligence</p>
            </div>
          </div>
          <div className="bg-indigo-50 p-2.5 rounded-2xl">
            <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
          </div>
        </div>

        {activeTab === 'dashboard' && <DashboardView data={data} />}
        {/* Fix: Pass setActiveTab to InputView */}
        {activeTab === 'input' && <InputView data={data} onUpdate={onUpdate} setActiveTab={setActiveTab} />}
        {activeTab === 'insights' && <InsightsView data={data} />}
      </div>

      {/* Internal Bottom Tab Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-xl border-t border-slate-100 px-8 py-5 flex justify-between items-center z-[110] shadow-[0_-10px_30px_rgba(0,0,0,0.04)]">
        <TabItem 
          active={activeTab === 'dashboard'} 
          icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"/></svg>} 
          label="Dashboard" 
          onClick={() => setActiveTab('dashboard')} 
        />
        <TabItem 
          active={activeTab === 'input'} 
          icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/></svg>} 
          label="Input" 
          onClick={() => setActiveTab('input')} 
        />
        <TabItem 
          active={activeTab === 'insights'} 
          icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 022 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/></svg>} 
          label="Insights" 
          onClick={() => setActiveTab('insights')} 
        />
      </div>
    </div>
  );
};

const TabItem = ({ active, icon, label, onClick }: any) => (
  <button onClick={onClick} className={`flex flex-col items-center gap-1.5 transition-all flex-1 ${active ? 'text-indigo-600' : 'text-slate-400'}`}>
    <div className={`p-2 rounded-xl transition-all ${active ? 'bg-indigo-50' : 'bg-transparent'}`}>
      {icon}
    </div>
    <span className="text-[10px] font-bold tracking-tight uppercase">{label}</span>
  </button>
);

const DashboardView = ({ data }: { data: UserHealthData }) => {
  return (
    <div className="px-6 space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
      {/* Vitality Score Card */}
      <div className="bg-indigo-600 rounded-[32px] p-7 text-white soft-shadow relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-10 -mt-10 blur-2xl"></div>
        <div className="flex justify-between items-center mb-8 relative z-10">
          <h3 className="text-lg font-bold">Health Vitality Score</h3>
          <div className="bg-white/20 px-3 py-1 rounded-full text-[11px] font-bold flex items-center gap-1">
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 10l7-7m0 0l7 7m-7-7v18"/></svg>
            +3.2%
          </div>
        </div>
        <div className="flex flex-col items-center py-4 relative z-10">
          <div className="relative w-48 h-48 flex items-center justify-center">
            <svg className="absolute w-full h-full -rotate-90">
              <circle cx="96" cy="96" r="82" fill="transparent" stroke="rgba(255,255,255,0.15)" strokeWidth="12" />
              <circle cx="96" cy="96" r="82" fill="transparent" stroke="white" strokeWidth="12" strokeDasharray="515" strokeDashoffset={515 - (515 * data.healthVitalityScore) / 100} strokeLinecap="round" />
            </svg>
            <div className="text-center">
              <div className="text-7xl font-black tracking-tight">{data.healthVitalityScore}</div>
              <div className="text-sm font-bold opacity-60 mt-1">/100</div>
            </div>
          </div>
          <p className="mt-8 text-center text-sm font-medium opacity-90 leading-relaxed px-4">
            Good baseline! Your biological age of <span className="font-bold">{data.biologicalAge}</span> shows positive metabolic health.
          </p>
        </div>
      </div>

      {/* Contributor Cards */}
      {data.contributors.map((c) => (
        <div key={c.id} className="bg-white rounded-[28px] p-5 soft-shadow border border-slate-100">
          <div className="flex justify-between items-start mb-4">
            <div className="flex items-center gap-4">
              <div className={`p-4 rounded-2xl text-2xl ${c.id === 'heart' ? 'bg-rose-50' : c.id === 'mental' ? 'bg-indigo-50' : 'bg-emerald-50'}`}>{c.icon}</div>
              <div>
                <h3 className="font-black text-slate-400 text-[10px] uppercase tracking-[0.1em] mb-0.5">{c.label}</h3>
                <div className="text-2xl font-black text-slate-900 leading-none">{Math.round(c.age)} years</div>
              </div>
            </div>
            <div className="px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-100 text-[10px] font-black uppercase tracking-wider">
              {c.deltaLabel}
            </div>
          </div>
          <div className="flex gap-4 border-t border-slate-50 pt-4">
            {c.subMetrics.map((sm, i) => (
              <div key={i} className="flex-1">
                <div className="text-[9px] font-black text-slate-300 uppercase tracking-widest mb-0.5">{sm.label}</div>
                <div className="text-xs font-bold text-slate-700">{sm.value}</div>
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* 30-Day Progress Chart */}
      <div className="bg-white rounded-[28px] p-7 soft-shadow border border-slate-100 mb-8">
        <div className="flex justify-between items-center mb-8">
          <h3 className="font-bold text-slate-900">30-Day Progress</h3>
          <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Vitality</span>
        </div>
        <div className="h-28 w-full flex items-end gap-2 px-1">
          {[40, 48, 45, 55, 60, 58, 65, 70, 68, 75, 78, 73].map((h, i) => (
            <div key={i} className={`flex-1 rounded-full transition-all ${i === 11 ? 'bg-indigo-600' : 'bg-indigo-100'}`} style={{ height: `${h}%` }}></div>
          ))}
        </div>
        <div className="flex justify-between mt-5 text-[9px] font-black text-slate-300 uppercase tracking-widest px-1">
          <span>Day 1</span>
          <span>Day 15</span>
          <span>Day 30</span>
        </div>
      </div>
    </div>
  );
};

// Fix: Destructure setActiveTab from props to make it available in InputView's scope
const InputView = ({ data, onUpdate, setActiveTab }: { data: UserHealthData, onUpdate: any, setActiveTab: any }) => {
  const [form, setForm] = useState({
    chronologicalAge: data.chronologicalAge,
    rhr: data.metrics.rhr,
    bodyFat: data.metrics.bodyFat,
    systolicBP: data.metrics.systolicBP,
    diastolicBP: data.metrics.diastolicBP,
    reactionTime: data.metrics.reactionTime,
    memoryScore: data.metrics.memoryScore,
    hrv: data.metrics.hrv
  });

  const InputField = ({ label, field, unit, icon }: any) => (
    <div className="bg-white rounded-2xl p-4 border border-slate-100 soft-shadow group hover:border-indigo-200 transition-colors">
      <div className="text-[10px] font-black text-slate-400 uppercase mb-3 flex items-center gap-2 tracking-widest">
        <span className="text-base opacity-70">{icon}</span> {label}
      </div>
      <div className="flex items-center justify-between">
        <input 
          type="number" 
          value={form[field as keyof typeof form]} 
          onChange={(e) => setForm({...form, [field]: parseFloat(e.target.value) || 0})}
          className="text-xl font-black text-slate-900 bg-transparent outline-none w-full" 
        />
        <span className="text-[11px] font-black text-slate-300 uppercase">{unit}</span>
      </div>
    </div>
  );

  return (
    <div className="px-6 space-y-6 animate-in fade-in slide-in-from-right-4 duration-300 pb-12">
      <div className="mb-8">
        <h2 className="text-2xl font-black text-slate-900 leading-tight mb-2">Update Your Metrics</h2>
        <p className="text-sm text-slate-500 font-medium leading-relaxed">Accurate data entry leads to more precise longevity insights.</p>
      </div>

      <InputField label="Chronological Age" field="chronologicalAge" unit="years" icon="🎂" />
      
      <div className="grid grid-cols-2 gap-4">
        <InputField label="Resting HR" field="rhr" unit="bpm" icon="❤️" />
        <InputField label="Body Fat" field="bodyFat" unit="%" icon="🧬" />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <InputField label="Systolic BP" field="systolicBP" unit="mmHg" icon="💧" />
        <InputField label="Diastolic BP" field="diastolicBP" unit="mmHg" icon="💧" />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <InputField label="Reaction" field="reactionTime" unit="ms" icon="⏱️" />
        <InputField label="Memory" field="memoryScore" unit="%" icon="🧠" />
      </div>

      <div className="pt-4">
        <h3 className="text-[10px] font-black text-slate-300 uppercase tracking-[0.2em] mb-5">Quick Selection</h3>
        <div className="grid grid-cols-3 gap-3">
          {[
            { icon: '🌙', label: '8h Sleep', val: 'Optimal' },
            { icon: '🏋️', label: 'Workout', val: '45 mins' },
            { icon: '🧘', label: 'Meditation', val: '20 mins' }
          ].map((q, i) => (
            <div key={i} className="bg-white border border-slate-100 rounded-2xl p-4 flex flex-col items-center text-center soft-shadow cursor-pointer hover:border-indigo-300 active:scale-95 transition-all">
               <span className="text-xl mb-2">{q.icon}</span>
               <div className="text-[9px] font-black text-slate-900 uppercase mb-0.5">{q.label}</div>
               <div className="text-[8px] font-bold text-slate-400 uppercase">{q.val}</div>
            </div>
          ))}
        </div>
      </div>

      <button 
        onClick={() => { onUpdate(form); setActiveTab('dashboard'); }}
        className="w-full bg-indigo-600 text-white font-black py-5 rounded-[24px] shadow-xl shadow-indigo-100 mt-6 uppercase tracking-widest text-sm hover:bg-indigo-700 active:scale-[0.98] transition-all"
      >
        Update & Analyze
      </button>
    </div>
  );
};

const InsightsView = ({ data }: { data: UserHealthData }) => (
  <div className="px-6 space-y-6 animate-in fade-in slide-in-from-right-4 duration-300 pb-12">
    <div className="mb-8">
      <h2 className="text-2xl font-black text-slate-900 leading-tight mb-2">Health Insights</h2>
      <p className="text-sm text-slate-500 font-medium leading-relaxed">Personalized longevity recommendations based on your unique data.</p>
    </div>

    {/* Insight Cards */}
    {data.contributors.map((c) => (
      <div key={c.id} className="bg-white rounded-[28px] p-6 soft-shadow border border-slate-100 flex gap-5">
        <div className={`p-4 rounded-2xl h-fit ${c.id === 'heart' ? 'bg-rose-50' : c.id === 'mental' ? 'bg-indigo-50' : 'bg-emerald-50'}`}>
          <span className="text-2xl">{c.icon}</span>
        </div>
        <div className="flex-1">
          <h3 className="font-black text-slate-900 text-sm mb-1.5">{c.id === 'heart' ? 'Improve Heart Health' : c.id === 'mental' ? 'Enhance Cognitive Function' : 'Boost Metabolism'}</h3>
          <p className="text-xs text-slate-500 leading-relaxed font-medium">{c.insight}</p>
        </div>
      </div>
    ))}

    {/* Daily Longevity Goals */}
    <div className="pt-8">
      <h3 className="font-black text-slate-900 text-sm uppercase tracking-wider mb-6">Daily Longevity Goals</h3>
      
      {[
        { label: 'Hydration', current: data.metrics.hydration, total: data.metrics.hydrationGoal, unit: 'L', color: 'bg-sky-500' },
        { label: 'Daily Steps', current: data.metrics.steps, total: data.metrics.stepsGoal, unit: '', color: 'bg-emerald-500' },
        { label: 'Deep Sleep', current: '7.2h', total: '8.0h', unit: '', color: 'bg-indigo-500', percent: 90 }
      ].map((g, i) => (
        <div key={i} className="mb-7 last:mb-0">
          <div className="flex justify-between items-end mb-2.5">
            <span className="text-xs font-bold text-slate-700">{g.label}</span>
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">
              <span className="text-slate-900">{g.current}{g.unit}</span> / {g.total}{g.unit}
            </span>
          </div>
          <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden">
            <div 
              className={`h-full ${g.color} rounded-full transition-all duration-1000`} 
              style={{ width: `${g.percent || (typeof g.current === 'number' && typeof g.total === 'number' ? (g.current / g.total) * 100 : 80)}%` }}
            ></div>
          </div>
        </div>
      ))}
    </div>

    <div className="pt-6">
      <button className="w-full bg-[#22C55E] text-white font-black py-5 rounded-[24px] shadow-lg shadow-emerald-100 uppercase tracking-widest text-xs">
        Start Reversal Session
      </button>
      <p className="mt-6 text-[9px] text-center text-slate-300 font-bold uppercase tracking-[0.15em] leading-loose px-8">
        This assessment is based on lifestyle biomarkers and is not a clinical diagnostic. Consult a physician before significant lifestyle changes.
      </p>
    </div>
  </div>
);
