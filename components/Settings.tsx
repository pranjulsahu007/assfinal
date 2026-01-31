
import React from 'react';

interface SettingsProps {
  onEditAssessment: () => void;
}

export const Settings: React.FC<SettingsProps> = ({ onEditAssessment }) => {
  return (
    <div className="animate-in fade-in duration-300">
      <div className="flex items-center mb-6 pt-4">
        <button className="mr-3">
           <svg className="w-6 h-6 text-slate-900" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"/></svg>
        </button>
        <h1 className="text-xl font-bold text-slate-900">Settings</h1>
      </div>

      {/* Profile Card */}
      <div className="bg-white rounded-[32px] p-6 soft-shadow border border-slate-50 mb-6 flex flex-col items-center text-center">
        <div className="relative mb-3">
          <div className="w-24 h-24 rounded-full p-1 border-2 border-emerald-500 overflow-hidden">
             <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Pranjul" className="w-full h-full rounded-full object-cover" alt="profile" />
          </div>
          <div className="absolute bottom-0 right-0 bg-emerald-500 p-1.5 rounded-full border-2 border-white">
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
          </div>
        </div>
        <h2 className="text-lg font-bold text-slate-900">Pranjul Sahu</h2>
        <p className="text-sm text-slate-500 mb-4">hustlerair300@gmail.com</p>
        <button className="bg-emerald-50 text-emerald-600 px-6 py-2 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-emerald-100 transition-colors">
          Edit Profile
        </button>
      </div>

      <h3 className="text-base font-bold text-slate-900 mb-3">Fitness Assessment</h3>
      
      {/* Assessment Card */}
      <div className="bg-white rounded-[24px] overflow-hidden soft-shadow border border-slate-50 mb-6">
        <div className="bg-emerald-50 px-5 py-3 flex items-center gap-2 border-b border-emerald-100">
           <div className="w-4 h-4 bg-emerald-500 rounded-full flex items-center justify-center">
             <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"/></svg>
           </div>
           <span className="text-xs font-bold text-emerald-700">Assessment completed on 24/1/2026</span>
        </div>
        <div 
          onClick={onEditAssessment}
          className="p-5 flex items-center gap-4 cursor-pointer hover:bg-slate-50 transition-colors"
        >
          <div className="w-12 h-12 rounded-full bg-emerald-50 flex items-center justify-center flex-shrink-0">
            <svg className="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
          </div>
          <div className="flex-1">
             <h4 className="text-sm font-bold text-slate-900">Edit Assessment</h4>
             <p className="text-xs text-slate-500 mt-0.5 leading-snug">Update your fitness and nutrition assessment</p>
          </div>
          <svg className="w-5 h-5 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"/></svg>
        </div>
      </div>

      <h3 className="text-base font-bold text-slate-900 mb-3">My Subscription</h3>
      <div className="bg-white rounded-[24px] p-5 soft-shadow border border-slate-50 flex items-start gap-4">
        <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center mt-1">
          <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>
        </div>
        <div>
           <h4 className="text-sm font-bold text-slate-900">Personal Coaching Plan - 1 Month</h4>
           <p className="text-xs font-bold text-amber-500 mt-1">Expires in 4 days</p>
        </div>
      </div>
    </div>
  );
};
