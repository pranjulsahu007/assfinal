
import React from 'react';

interface AssessmentMenuProps {
  onBack: () => void;
  onSelectOption: (option: string) => void;
  onViewSummary: () => void;
  progress: {
    personal: number;
    fitness: number;
    nutrition: number;
    health: number;
  };
}

export const AssessmentMenu: React.FC<AssessmentMenuProps> = ({ onBack, onSelectOption, onViewSummary, progress }) => {
  const options = [
    {
      id: 'personal',
      label: 'Personal Information',
      desc: 'Update age, gender, and basic profile details',
      icon: <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>,
      color: 'bg-indigo-50',
      border: 'border-indigo-100',
      percent: progress.personal
    },
    {
      id: 'fitness',
      label: 'Fitness Status',
      desc: 'Log activity levels and workout history',
      icon: <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>,
      color: 'bg-orange-50',
      border: 'border-orange-100',
      percent: progress.fitness
    },
    {
      id: 'nutrition',
      label: 'Nutrition Assessment',
      desc: 'Dietary preferences, allergies, and habits',
      icon: <svg className="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/></svg>,
      color: 'bg-emerald-50',
      border: 'border-emerald-100',
      percent: progress.nutrition
    },
    {
      id: 'health',
      label: 'Health Update',
      desc: 'Recent medical changes or injuries',
      icon: <svg className="w-6 h-6 text-rose-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>,
      color: 'bg-rose-50',
      border: 'border-rose-100',
      percent: progress.health
    }
  ];

  const totalProgress = Math.round((progress.personal + progress.fitness + progress.nutrition + progress.health) / 4);

  return (
    <div className="animate-in slide-in-from-right duration-300 pb-20">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6 pt-2">
        <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-slate-100 text-slate-900 transition-colors">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7"/></svg>
        </button>
        <div className="flex-1">
          <h1 className="text-xl font-bold text-slate-900">Assessment Hub</h1>
          <p className="text-xs text-slate-500 font-medium">{totalProgress}% Completed</p>
        </div>
      </div>

      <div className="space-y-4">
        {options.map((opt) => (
          <div 
            key={opt.id}
            onClick={() => onSelectOption(opt.id)}
            className={`bg-white p-5 rounded-[24px] border ${opt.border} soft-shadow relative overflow-hidden cursor-pointer active:scale-[0.98] transition-all hover:shadow-md`}
          >
            <div className="flex items-center gap-4 relative z-10">
                <div className={`w-14 h-14 rounded-2xl ${opt.color} flex items-center justify-center flex-shrink-0`}>
                {opt.icon}
                </div>
                <div className="flex-1">
                <div className="flex justify-between items-center mb-1">
                    <h3 className="text-sm font-bold text-slate-900">{opt.label}</h3>
                    <span className={`text-[10px] font-bold ${opt.percent === 100 ? 'text-emerald-500' : 'text-slate-400'}`}>{opt.percent}%</span>
                </div>
                <p className="text-xs text-slate-500 font-medium leading-relaxed line-clamp-1">{opt.desc}</p>
                <div className="h-1.5 w-full bg-slate-100 rounded-full mt-3 overflow-hidden">
                    <div className={`h-full rounded-full transition-all duration-1000 ${opt.percent === 100 ? 'bg-emerald-500' : 'bg-slate-900'}`} style={{ width: `${opt.percent}%` }} />
                </div>
                </div>
            </div>
          </div>
        ))}
      </div>

      {totalProgress > 0 && (
         <div className="mt-8">
            <button 
                onClick={onViewSummary}
                className="w-full bg-slate-900 text-white font-bold py-4 rounded-[20px] shadow-lg shadow-slate-200 uppercase tracking-widest text-xs active:scale-[0.98] transition-all flex items-center justify-center gap-2"
            >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
                View Summary & PDF
            </button>
         </div>
      )}

      <div className="mt-8 bg-blue-50 p-5 rounded-[24px] border border-blue-100">
         <div className="flex items-start gap-3">
            <svg className="w-5 h-5 text-blue-600 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
            <div>
               <h4 className="text-sm font-bold text-blue-900 mb-1">Why keep this updated?</h4>
               <p className="text-xs text-blue-700 leading-relaxed">
                  Regular updates ensure your AI coach adapts to your changing lifestyle.
               </p>
            </div>
         </div>
      </div>
    </div>
  );
};
