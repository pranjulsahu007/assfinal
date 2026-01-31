
import React from 'react';

interface HealthCardProps {
  icon: React.ReactNode;
  value: string;
  label: string;
  bgColor: string;
  onClick?: () => void;
}

export const HealthCard: React.FC<HealthCardProps> = ({ icon, value, label, bgColor, onClick }) => {
  return (
    <div 
      onClick={onClick}
      className={`${bgColor} rounded-3xl p-5 flex flex-col justify-between soft-shadow h-36 cursor-pointer active:scale-95 transition-all`}
    >
      <div className="flex justify-between items-start">
        <div className="bg-white/40 p-2 rounded-xl">
          {icon}
        </div>
        <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"/></svg>
      </div>
      <div>
        <div className="text-2xl font-bold text-slate-800">{value}</div>
        <div className="text-xs font-medium text-slate-500 mt-0.5">{label}</div>
      </div>
    </div>
  );
};
