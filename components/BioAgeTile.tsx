
import React from 'react';

interface BioAgeTileProps {
  bioAge: number;
  chronoAge: number;
  onClick: () => void;
}

export const BioAgeTile: React.FC<BioAgeTileProps> = ({ bioAge, chronoAge, onClick }) => {
  const delta = Math.round((bioAge - chronoAge) * 10) / 10;
  const isYounger = delta < 0;
  const isNeutral = Math.abs(delta) <= 1;
  
  const statusColor = isYounger 
    ? 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20' 
    : isNeutral 
      ? 'bg-amber-500/10 text-amber-600 border-amber-500/20' 
      : 'bg-rose-500/10 text-rose-600 border-rose-500/20';

  const dotColor = isYounger ? 'bg-emerald-500' : isNeutral ? 'bg-amber-500' : 'bg-rose-500';

  return (
    <div 
      onClick={onClick}
      className="bg-white rounded-[32px] p-6 mb-6 soft-shadow border border-slate-50 relative overflow-hidden cursor-pointer active:scale-[0.98] transition-all"
    >
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${dotColor} animate-pulse`}></div>
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Biological Age</span>
        </div>
        <span className="text-[10px] text-slate-400 font-medium">LATEST DATA TODAY</span>
      </div>

      <div className="flex items-end gap-3">
        <h2 className="text-5xl font-bold tracking-tight text-slate-900 leading-none">{bioAge}</h2>
        <div className={`mb-1 px-3 py-1 rounded-full text-[11px] font-bold border ${statusColor}`}>
          {isYounger ? '–' : '+'} {Math.abs(delta)} years {isYounger ? 'younger' : 'older'}
        </div>
      </div>

      <p className="mt-4 text-sm text-slate-500 leading-relaxed font-medium">
        {isYounger 
          ? "You're aging slower than your years. Excellent vitality biomarkers." 
          : "Slight acceleration detected. Let's focus on sleep and RHR recovery."}
      </p>

      {/* Subtle Progress Track Mockup */}
      <div className="mt-4 h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
        <div 
          className={`h-full ${dotColor} opacity-70`} 
          style={{ width: `${Math.min(100, (chronoAge / bioAge) * 100)}%` }}
        ></div>
      </div>
    </div>
  );
};
