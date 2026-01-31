
import React from 'react';
import { PersonalInfoData, FitnessInfoData, NutritionInfoData, HealthInfoData } from '../types';

interface AssessmentSummaryProps {
  onBack: () => void;
  personal: PersonalInfoData;
  fitness: FitnessInfoData;
  nutrition: NutritionInfoData;
  health: HealthInfoData;
}

const SummarySection = ({ title, children }: { title: string, children?: React.ReactNode }) => (
  <div className="mb-8 break-inside-avoid">
    <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider border-b border-slate-200 pb-2 mb-4">{title}</h3>
    <div className="grid grid-cols-2 gap-x-4 gap-y-3">
      {children}
    </div>
  </div>
);

const SummaryItem = ({ label, value }: { label: string, value: string | number | string[] }) => {
    if (!value || (Array.isArray(value) && value.length === 0)) return null;
    if (typeof value === 'number' && value === 0) return null;
    
    return (
        <div className="col-span-2 sm:col-span-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase block mb-0.5">{label}</span>
            <span className="text-sm font-medium text-slate-800 leading-snug block">
                {Array.isArray(value) ? value.join(', ') : value.toString()}
            </span>
        </div>
    );
};

export const AssessmentSummary: React.FC<AssessmentSummaryProps> = ({ onBack, personal, fitness, nutrition, health }) => {
  
  const handleDownload = () => {
    window.print();
  };

  return (
    <div className="animate-in slide-in-from-bottom duration-300 bg-white min-h-screen relative">
      {/* Sticky Header for Mobile App View */}
      <div className="sticky top-0 bg-white/95 backdrop-blur z-20 px-4 py-3 border-b border-slate-100 flex justify-between items-center print:hidden">
         <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-slate-50 text-slate-900">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12"/></svg>
         </button>
         <h1 className="text-sm font-bold text-slate-900">Assessment Report</h1>
         <button onClick={handleDownload} className="text-emerald-600 font-bold text-xs uppercase tracking-wider">
            Save PDF
         </button>
      </div>

      <div className="p-8 max-w-2xl mx-auto print:p-0 print:max-w-none">
         {/* Printable Header */}
         <div className="mb-10 text-center border-b-2 border-slate-900 pb-6">
            <h1 className="text-3xl font-black text-slate-900 tracking-tight mb-2">FITWISER INDEX</h1>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-[0.2em]">Comprehensive Health Assessment</p>
         </div>

         <div className="space-y-2 mb-10">
            <div className="flex justify-between items-end border-b border-dashed border-slate-200 pb-2">
                <span className="text-xs font-bold text-slate-400 uppercase">Member Name</span>
                <span className="text-lg font-bold text-slate-900">{personal.fullName || 'N/A'}</span>
            </div>
            <div className="flex justify-between items-end border-b border-dashed border-slate-200 pb-2">
                <span className="text-xs font-bold text-slate-400 uppercase">Date</span>
                <span className="text-sm font-bold text-slate-900">{new Date().toLocaleDateString()}</span>
            </div>
         </div>

         <SummarySection title="Personal Profile">
            <SummaryItem label="Contact" value={personal.contactNumber} />
            <SummaryItem label="Email" value={personal.email} />
            <SummaryItem label="DOB" value={personal.dob} />
            <SummaryItem label="Gender" value={personal.gender} />
            <SummaryItem label="Location" value={`${personal.city}, ${personal.country}`} />
            <SummaryItem label="Profession" value={personal.profession === 'Other' ? personal.otherProfession : personal.profession} />
         </SummarySection>

         <SummarySection title="Fitness Profile">
            <SummaryItem label="Primary Goal" value={fitness.goal} />
            <SummaryItem label="Body Metrics" value={`W: ${fitness.weight}kg | H: ${fitness.height}ft`} />
            <SummaryItem label="Circumferences" value={`S: ${fitness.stomach}" | A: ${fitness.abs}" | H: ${fitness.hips}"`} />
            <SummaryItem label="Activity Level" value={fitness.activityLevel} />
            <SummaryItem label="Daily Steps" value={fitness.steps} />
            <SummaryItem label="Cardio" value={fitness.cardio} />
            <SummaryItem label="Weight History (1y)" value={fitness.weightHistory} />
            <SummaryItem label="Consistency" value={fitness.consistency} />
            <SummaryItem label="Sleep" value={`${fitness.sleepHours} (${fitness.sleepQuality > 0 ? fitness.sleepQuality + '/5' : ''})`} />
            <SummaryItem label="Stress" value={`${fitness.stressLevel}/5`} />
            <SummaryItem label="Success Vision" value={fitness.successVision} />
         </SummarySection>

         <SummarySection title="Nutrition Profile">
             <SummaryItem label="Diet Type" value={nutrition.dietTypes} />
             <SummaryItem label="Allergies" value={nutrition.allergies} />
             <SummaryItem label="Cuisine" value={nutrition.cuisine} />
             <SummaryItem label="Daily Intake Pattern" value={nutrition.dailyIntake} />
             <SummaryItem label="Nutritional Plan" value={nutrition.nutritionalPlan} />
             <SummaryItem label="Fruits Daily" value={nutrition.fruitQuantity} />
             <SummaryItem label="Dry Fruits" value={nutrition.dryFruits} />
             <SummaryItem label="Supplements" value={nutrition.supplements} />
             <SummaryItem label="Water/Bev" value={nutrition.beverage} />
             <SummaryItem label="Alcohol" value={nutrition.alcohol === 'Yes' ? `${nutrition.alcoholFreq} (${nutrition.alcoholBeverage})` : 'No'} />
             <SummaryItem label="Smoking" value={nutrition.smoke === 'Yes' ? nutrition.smokeFreq : 'No'} />
         </SummarySection>

         <SummarySection title="Health & Vitals">
             <SummaryItem label="Medical Issues" value={health.issues} />
             <SummaryItem label="Injuries" value={health.injuries} />
             <SummaryItem label="Medications" value={health.medications} />
         </SummarySection>
         
         <div className="mt-12 pt-6 border-t border-slate-100 text-center">
             <p className="text-[10px] text-slate-400 font-medium">Generated by FitWiser Index AI • {new Date().getFullYear()}</p>
         </div>
      </div>
      
      {/* Print Styles Injection */}
      <style>{`
        @media print {
            body { background: white; }
            .print\\:hidden { display: none !important; }
            .print\\:max-w-none { max-width: none !important; }
            .print\\:p-0 { padding: 0 !important; }
        }
      `}</style>
    </div>
  );
};
