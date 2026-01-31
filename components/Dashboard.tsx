
import React from 'react';

export const Dashboard: React.FC = () => {
  return (
    <div className="animate-in fade-in duration-300 pb-8">
      {/* Header */}
      <div className="flex justify-between items-start mb-6 pt-2">
        <div>
          <h2 className="text-sm font-medium text-slate-500">Hello Pranjul,</h2>
          <h1 className="text-xl font-bold text-slate-900 mt-0.5">January 23, 2026</h1>
        </div>
        <div className="flex gap-2">
          <button className="relative w-10 h-10 bg-white rounded-full border border-slate-100 shadow-sm flex items-center justify-center text-slate-700">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>
            <span className="absolute top-2 right-2.5 w-2 h-2 bg-rose-500 rounded-full border border-white"></span>
          </button>
          <button className="w-10 h-10 bg-white rounded-full border border-slate-100 shadow-sm flex items-center justify-center text-slate-700">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
          </button>
        </div>
      </div>

      {/* Date Filters */}
      <div className="flex gap-2 mb-8 overflow-x-auto scrollbar-hide">
        <button className="bg-[#10B981] text-white px-6 py-2 rounded-full text-xs font-bold shadow-sm shadow-emerald-100">Today</button>
        <button className="bg-white text-slate-600 border border-slate-100 px-5 py-2 rounded-full text-xs font-bold hover:bg-slate-50">Last Week</button>
        <button className="bg-white text-slate-600 border border-slate-100 px-5 py-2 rounded-full text-xs font-bold hover:bg-slate-50">Last Month</button>
      </div>

      {/* Section Header */}
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-bold text-slate-900 tracking-tight">This Week's Information</h3>
        <button className="text-slate-400">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z"/></svg>
        </button>
      </div>

      {/* Get Started Card */}
      <div className="bg-[#E9F7EF] rounded-[24px] p-6 mb-6 border border-[#D1FAE5]">
        <h3 className="text-lg font-bold text-slate-900 mb-1">Get Started</h3>
        <p className="text-xs text-slate-500 font-bold">No sessions booked for this week</p>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <MetricCard 
          icon={<svg className="w-5 h-5 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/></svg>}
          label="Calories In"
          value="0"
          bg="bg-white"
        />
        <MetricCard 
          icon={<svg className="w-5 h-5 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.99 7.99 0 0120 13a7.98 7.98 0 01-2.343 5.657z"/></svg>}
          label="Active Calories"
          value="0"
          bg="bg-[#FFF9EA]"
        />
        <MetricCard 
          icon={<svg className="w-5 h-5 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>}
          label="Steps"
          value="0"
          bg="bg-white"
        />
        <MetricCard 
          icon={<svg className="w-5 h-5 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/></svg>}
          label="Sleep"
          value="0h 0m"
          bg="bg-white"
        />
      </div>

      {/* Weight Progress Card */}
      <div className="bg-white rounded-[24px] p-6 shadow-sm border border-slate-50">
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-3">
            <h3 className="text-lg font-bold text-slate-900">Weight Progress</h3>
            <span className="bg-[#E9F7EF] text-[#10B981] px-2.5 py-1 rounded-lg text-[10px] font-bold flex items-center gap-1">
               <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/></svg>
               1.3 kg
            </span>
          </div>
          <button className="text-slate-300">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>
          </button>
        </div>

        <div className="flex justify-between mb-10 px-2">
           <div className="text-center">
              <div className="text-lg font-black text-slate-900">85 kg</div>
              <div className="text-[9px] text-slate-400 font-bold uppercase tracking-widest mt-1">Starting</div>
           </div>
           <div className="text-center">
              <div className="text-lg font-black text-slate-900">86.3 kg</div>
              <div className="text-[9px] text-slate-400 font-bold uppercase tracking-widest mt-1">Current</div>
           </div>
           <div className="text-center">
              <div className="text-lg font-black text-[#10B981]">+1.3 kg</div>
              <div className="text-[9px] text-slate-400 font-bold uppercase tracking-widest mt-1">Change</div>
           </div>
        </div>

        {/* Custom Chart Graphic */}
        <div className="h-40 w-full relative mb-6">
           <svg className="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 100 100">
              {/* Grid Lines */}
              <line x1="0" y1="20" x2="100" y2="20" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="4" />
              <line x1="0" y1="80" x2="100" y2="80" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="4" />
              
              {/* Labels */}
              <text x="0" y="20" className="text-[8px] fill-slate-300 font-medium">86</text>
              <text x="0" y="80" className="text-[8px] fill-slate-300 font-medium">83</text>
              
              <text x="15" y="95" className="text-[8px] fill-slate-300 font-medium">Dec 13</text>
              <text x="60" y="95" className="text-[8px] fill-slate-300 font-medium">Dec 25</text>

              {/* Data Points & Line */}
              <defs>
                 <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#10B981" />
                    <stop offset="100%" stopColor="#10B981" />
                 </linearGradient>
              </defs>
              <path 
                d="M 20 65 L 65 50 L 100 48" 
                fill="none" 
                stroke="url(#lineGradient)" 
                strokeWidth="2" 
                strokeLinecap="round"
              />
              
              {/* Point 1 */}
              <circle cx="20" cy="65" r="3" fill="#10B981" />
              <circle cx="20" cy="65" r="6" fill="#10B981" fillOpacity="0.2" />
              <text x="20" y="58" textAnchor="middle" className="text-[8px] fill-slate-400 font-bold">85</text>

              {/* Point 2 */}
              <circle cx="65" cy="50" r="3" fill="#10B981" />
              <circle cx="65" cy="50" r="6" fill="#10B981" fillOpacity="0.2" />
              <text x="65" y="43" textAnchor="middle" className="text-[8px] fill-slate-400 font-bold">86</text>
           </svg>
        </div>

        <div className="bg-[#F8FAFC] rounded-2xl p-4 flex items-start gap-3 border border-slate-50">
           <div className="w-1 h-8 bg-[#10B981] rounded-full flex-shrink-0 mt-0.5"></div>
           <p className="text-xs text-slate-600 font-medium leading-relaxed">
              You've gained 1.3 kg over 3 recorded entries
           </p>
        </div>
      </div>
    </div>
  );
};

const MetricCard = ({ icon, label, value, bg }: any) => (
  <div className={`${bg} rounded-[24px] p-5 h-36 flex flex-col justify-between shadow-sm border border-slate-50 cursor-pointer`}>
    <div className="flex justify-between items-start">
      <div className="text-slate-700">
        {icon}
      </div>
      <svg className="w-4 h-4 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"/></svg>
    </div>
    <div>
      <div className="text-2xl font-bold text-slate-900">{value}</div>
      <div className="text-[10px] font-medium text-slate-500 mt-1">{label}</div>
    </div>
  </div>
);
