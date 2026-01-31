
import React, { useState } from 'react';
import { FitnessInfoData } from '../types';

interface FitnessAssessmentProps {
  initialData: FitnessInfoData;
  onBack: () => void;
  onSave: (data: FitnessInfoData) => void;
}

const SectionTitle = ({ title, icon, color = "text-slate-900", required = false }: { title: string, icon?: React.ReactNode, color?: string, required?: boolean }) => (
  <h3 className={`text-sm font-bold ${color} mb-3 flex items-center gap-2`}>
    {icon}
    {title}
    {required && <span className="ml-1 text-rose-500">*</span>}
  </h3>
);

// Reusable InputField for Body Metrics
const InputField = ({ label, value, onChange, placeholder, unit, info }: any) => {
  const [showInfo, setShowInfo] = useState(false);

  return (
    <div className="relative">
      <div className="flex items-center gap-1 mb-1">
        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">{label}</label>
        {info && (
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowInfo(!showInfo)}
              onMouseEnter={() => setShowInfo(true)}
              onMouseLeave={() => setShowInfo(false)}
              className="text-slate-300 hover:text-orange-500 transition-colors cursor-help"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
            </button>
            {showInfo && (
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 bg-slate-900/95 backdrop-blur text-white text-[10px] p-2.5 rounded-xl shadow-xl z-50 border border-white/10 leading-snug">
                {info}
                <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-900/95"></div>
              </div>
            )}
          </div>
        )}
      </div>
      <div className="relative">
          <input
          type="number"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full bg-slate-50 border-0 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 text-slate-900 font-bold placeholder:text-slate-300"
          />
          {unit && <span className="absolute right-4 top-3.5 text-xs font-bold text-slate-400">{unit}</span>}
      </div>
    </div>
  );
};

interface RadioCardProps {
  label: string;
  selected: boolean;
  onClick: () => void;
  className?: string;
}

const RadioCard: React.FC<RadioCardProps> = ({ label, selected, onClick, className = '' }) => (
  <div
    onClick={onClick}
    className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center gap-3 ${selected ? 'bg-orange-50 border-orange-500' : 'bg-white border-slate-100 hover:border-orange-200'} ${className}`}
  >
    <div className={`w-5 h-5 rounded-full border flex items-center justify-center flex-shrink-0 ${selected ? 'border-orange-500' : 'border-slate-300'}`}>
      {selected && <div className="w-2.5 h-2.5 bg-orange-500 rounded-full" />}
    </div>
    <span className={`text-sm font-bold ${selected ? 'text-orange-900' : 'text-slate-600'}`}>{label}</span>
  </div>
);

const Chip = ({ label, selected, onClick }: any) => (
    <button
        onClick={onClick}
        className={`px-3 py-2 rounded-lg text-xs font-bold border transition-all text-left ${selected ? 'bg-orange-500 text-white border-orange-500' : 'bg-white text-slate-500 border-slate-200'}`}
    >
        {label}
    </button>
);

const AddOptionChip = ({ onAdd }: { onAdd: (val: string) => void }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [value, setValue] = useState('');

  const handleAdd = () => {
    if (value.trim()) {
      onAdd(value.trim());
      setValue('');
    }
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <input
        autoFocus
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onBlur={handleAdd}
        onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
        className="px-3 py-2 rounded-lg text-xs font-bold border border-orange-200 outline-none w-24 bg-orange-50 text-orange-900 placeholder:text-orange-300"
        placeholder="Add..."
      />
    );
  }

  return (
    <button
      onClick={() => setIsEditing(true)}
      className="px-3 py-2 rounded-lg text-xs font-bold border border-dashed border-slate-300 text-slate-400 hover:text-orange-500 hover:border-orange-300 hover:bg-orange-50 transition-all flex items-center gap-1"
    >
      <span className="text-lg leading-none mb-0.5">+</span> Add
    </button>
  );
};

const AddOptionCard = ({ onAdd }: { onAdd: (val: string) => void }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [value, setValue] = useState('');

  const handleAdd = () => {
    if (value.trim()) {
      onAdd(value.trim());
      setValue('');
    }
    setIsEditing(false);
  };

  if (isEditing) {
     return (
        <div className="p-4 rounded-2xl border border-orange-200 bg-orange-50 flex items-center gap-3">
             <div className="w-5 h-5 rounded-full border border-orange-300 flex-shrink-0" />
             <input
                autoFocus
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onBlur={handleAdd}
                onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
                className="w-full bg-transparent outline-none text-sm font-bold text-orange-900 placeholder:text-orange-300"
                placeholder="Type your goal..."
            />
        </div>
     );
  }

  return (
    <div
      onClick={() => setIsEditing(true)}
      className="p-4 rounded-2xl border border-dashed border-slate-300 bg-slate-50 hover:bg-white hover:border-orange-300 transition-all cursor-pointer flex items-center justify-center gap-2 group"
    >
      <span className="text-xl font-bold text-slate-400 group-hover:text-orange-500 leading-none mb-0.5">+</span>
      <span className="text-sm font-bold text-slate-400 group-hover:text-orange-500">Add Goal</span>
    </div>
  );
};

export const FitnessAssessment: React.FC<FitnessAssessmentProps> = ({ initialData, onBack, onSave }) => {
  const [formData, setFormData] = useState<FitnessInfoData>(initialData);
  const [availableGoals, setAvailableGoals] = useState(['Weight Loss', 'Weight Gain', 'General Fitness', 'Hypertrophy (Muscle Gain)']);

  // Local state for lists
  const [availableStressMgmt, setAvailableStressMgmt] = useState(['Relaxation', 'Eating', 'Avoiding Tasks', 'Exercise', 'Meditation']);
  const [availableOvereatTriggers, setAvailableOvereatTriggers] = useState(['Stress', 'Environment', 'Happiness', 'All of Above', 'Any Other']);

  const update = (field: keyof FitnessInfoData, value: any) => {
    setFormData(prev => ({...prev, [field]: value}));
  };

  const toggleList = (list: string[], field: keyof FitnessInfoData, item: string) => {
    if(list.includes(item)) update(field, list.filter(i => i !== item));
    else update(field, [...list, item]);
  };

  const activityOptions = [
    'Sedentary: little or no exercise',
    'Exercise 1-3 times/week',
    'Exercise 4-5 times/week',
    'Daily exercise or intense exercise 3-4 times/week',
    'Intense exercise 6-7 times/week',
    'Very intense exercise daily, or physical job'
  ];

  return (
    <div className="animate-in slide-in-from-right duration-300 pb-12">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6 pt-2 sticky top-0 bg-[#F8FAFC]/95 backdrop-blur-sm z-10 py-3">
        <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-slate-100 text-slate-900 transition-colors">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7"/></svg>
        </button>
        <div>
          <h1 className="text-xl font-bold text-slate-900">Fitness Profile</h1>
        </div>
      </div>

      <div className="space-y-8">
        
        {/* Goals */}
        <div className="bg-white p-5 rounded-[24px] soft-shadow border border-slate-50">
          <SectionTitle title="Primary Goal" icon={<span className="text-xl">🎯</span>} required />
          <div className="grid grid-cols-1 gap-2">
            {availableGoals.map(opt => (
              <RadioCard key={opt} label={opt} selected={formData.goal === opt} onClick={() => update('goal', opt)} />
            ))}
            <AddOptionCard onAdd={(val) => {
                setAvailableGoals([...availableGoals, val]);
                update('goal', val);
            }} />
          </div>
        </div>

        {/* Body Metrics (Moved from Health) */}
        <div className="bg-white p-5 rounded-[24px] soft-shadow border border-slate-50">
          <SectionTitle title="Body Metrics" icon={<span className="text-xl">📏</span>} required />
          <div className="grid grid-cols-2 gap-4 mb-4">
            <InputField label="Weight" unit="kg" value={formData.weight} onChange={(v: string) => update('weight', v)} />
            <InputField label="Height" unit="ft" value={formData.height} onChange={(v: string) => update('height', v)} />
          </div>
          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2 block mt-4">Circumferences (Inches)</label>
          <div className="grid grid-cols-3 gap-3">
            <InputField 
                label="Stomach" 
                value={formData.stomach} 
                onChange={(v: string) => update('stomach', v)} 
                info="Just below chest/the smallest circumferences of the torso"
            />
            <InputField 
                label="Abdominal" 
                value={formData.abs} 
                onChange={(v: string) => update('abs', v)} 
                info="Around the Navel/belly button"
            />
            <InputField 
                label="Hips" 
                value={formData.hips} 
                onChange={(v: string) => update('hips', v)} 
                info="The most protruding area with feet together"
            />
          </div>
        </div>

        {/* Activity Level */}
        <div className="bg-white p-5 rounded-[24px] soft-shadow border border-slate-50">
          <SectionTitle title="Current Activity" icon={<span className="text-xl">⚡</span>} required />
          
          <div className="space-y-6">
            <div>
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block">Daily Steps</label>
              <div className="grid grid-cols-2 gap-2">
                {['< 3,000', '3,000 - 6,000', '6,000 - 10,000', '> 10,000'].map(opt => (
                  <RadioCard key={opt} label={opt} selected={formData.steps === opt} onClick={() => update('steps', opt)} />
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block">Weekly Exercise</label>
              <div className="grid grid-cols-1 gap-2">
                {activityOptions.map(opt => (
                  <RadioCard key={opt} label={opt} selected={formData.activityLevel === opt} onClick={() => update('activityLevel', opt)} />
                ))}
              </div>
            </div>
             
             <div>
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block">Cardio (Mins/Week)</label>
              <div className="grid grid-cols-2 gap-2">
                {['Almost Nil', '< 100 mins', '100-200 mins', '200+ mins', 'No Idea'].map((opt, i, arr) => (
                  <RadioCard 
                    key={opt} 
                    label={opt} 
                    selected={formData.cardio === opt} 
                    onClick={() => update('cardio', opt)} 
                    className={i === arr.length - 1 && arr.length % 2 !== 0 ? 'col-span-2' : ''}
                  />
                ))}
              </div>
            </div>
            
            <div>
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block">Lifestyle of people around you</label>
              <div className="flex gap-2">
                {['Active', 'Sedentary'].map(opt => (
                    <button 
                        key={opt}
                        onClick={() => update('socialLifestyle', opt)}
                        className={`flex-1 py-3 rounded-xl border font-bold text-xs transition-all ${formData.socialLifestyle === opt ? 'bg-orange-50 border-orange-500 text-orange-900' : 'bg-white border-slate-100 text-slate-500'}`}
                    >
                        {opt}
                    </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Sleep & Stress */}
        <div className="bg-white p-5 rounded-[24px] soft-shadow border border-slate-50">
            <SectionTitle title="Sleep & Stress" icon={<span className="text-xl">🧠</span>} />
            
            <div className="mb-6">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block">Sleep Duration (Weekly)</label>
                <div className="grid grid-cols-3 gap-2">
                    {['< 40h', '50h', '> 60h'].map(opt => (
                         <button 
                            key={opt}
                            onClick={() => update('sleepHours', opt)}
                            className={`py-2 rounded-lg text-xs font-bold border ${formData.sleepHours === opt ? 'bg-orange-50 border-orange-500 text-orange-900' : 'bg-white border-slate-100 text-slate-500'}`}
                         >
                            {opt}
                         </button>
                    ))}
                </div>
            </div>

            <div className="mb-6">
                 <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block flex justify-between">
                    <span>Sleep Quality (1-5)</span>
                    <span className="text-orange-500">{formData.sleepQuality > 0 ? `${formData.sleepQuality}/5` : 'Not Selected'}</span>
                 </label>
                 <input 
                    type="range" min="0" max="5" 
                    value={formData.sleepQuality} 
                    onChange={(e) => update('sleepQuality', parseInt(e.target.value))}
                    className={`w-full h-2 rounded-lg appearance-none cursor-pointer ${formData.sleepQuality === 0 ? 'bg-slate-200' : 'bg-slate-100 accent-orange-500'}`}
                 />
                 <div className="flex justify-between text-[10px] text-slate-400 mt-1 font-bold">
                    <span>Poor</span><span>Excellent</span>
                 </div>
                 {formData.sleepQuality === 0 && <p className="text-[10px] text-orange-500 font-medium text-center mt-1">Move slider to select</p>}
            </div>

            <div className="mb-6">
                 <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block flex justify-between">
                    <span>Stress Level (1-5)</span>
                    <span className="text-orange-500">{formData.stressLevel > 0 ? `${formData.stressLevel}/5` : 'Not Selected'}</span>
                 </label>
                 <input 
                    type="range" min="0" max="5" 
                    value={formData.stressLevel} 
                    onChange={(e) => update('stressLevel', parseInt(e.target.value))}
                    className={`w-full h-2 rounded-lg appearance-none cursor-pointer ${formData.stressLevel === 0 ? 'bg-slate-200' : 'bg-slate-100 accent-orange-500'}`}
                 />
                 <div className="flex justify-between text-[10px] text-slate-400 mt-1 font-bold">
                    <span>Low</span><span>High</span>
                 </div>
                 {formData.stressLevel === 0 && <p className="text-[10px] text-orange-500 font-medium text-center mt-1">Move slider to select</p>}
            </div>

            <div className="mb-6">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block">Stress Management</label>
                <div className="flex flex-wrap gap-2">
                     {availableStressMgmt.map(i => (
                         <Chip 
                            key={i} label={i} 
                            selected={formData.stressManagement.includes(i)} 
                            onClick={() => toggleList(formData.stressManagement, 'stressManagement', i)}
                        />
                     ))}
                     <AddOptionChip onAdd={(val) => {
                            setAvailableStressMgmt([...availableStressMgmt, val]);
                            toggleList(formData.stressManagement, 'stressManagement', val);
                     }} />
                </div>
            </div>
            
            <div>
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block">Triggers to Overeat</label>
                <div className="flex flex-wrap gap-2">
                     {availableOvereatTriggers.map(i => (
                         <Chip 
                            key={i} label={i} 
                            selected={formData.overeatTriggers.includes(i)} 
                            onClick={() => toggleList(formData.overeatTriggers, 'overeatTriggers', i)}
                        />
                     ))}
                     <AddOptionChip onAdd={(val) => {
                            setAvailableOvereatTriggers([...availableOvereatTriggers, val]);
                            toggleList(formData.overeatTriggers, 'overeatTriggers', val);
                     }} />
                </div>
            </div>
        </div>

        {/* History & Consistency */}
        <div className="bg-white p-5 rounded-[24px] soft-shadow border border-slate-50">
          <SectionTitle title="History & Habits" icon={<span className="text-xl">📅</span>} />
          
          <div className="space-y-6">
            <div>
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block">Weight History (Last 1 Year)</label>
              <div className="grid grid-cols-1 gap-2">
                {['Gained 1-5 kg', 'Gained 5-10 kg', 'Gained >10 kg', 'Lost 1-5 kg', 'Lost 5kg+', 'No Change'].map(opt => (
                  <RadioCard key={opt} label={opt} selected={formData.weightHistory === opt} onClick={() => update('weightHistory', opt)} />
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block">Consistency</label>
              <div className="grid grid-cols-2 gap-2">
                {['Very Regular', 'On and Off', 'Very Little', 'No Exercise'].map(opt => (
                  <RadioCard key={opt} label={opt} selected={formData.consistency === opt} onClick={() => update('consistency', opt)} />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Mindset & Vision */}
        <div className="bg-white p-5 rounded-[24px] soft-shadow border border-slate-50">
            <SectionTitle title="Mindset & Vision" icon={<span className="text-xl">🧠</span>} />
            
            <div className="mb-6">
                 <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block flex justify-between">
                    <span>Commitment to Change (1-5)</span>
                    <span className="text-orange-500">{formData.commitmentLevel > 0 ? `${formData.commitmentLevel}/5` : 'Not Selected'}</span>
                 </label>
                 <input 
                    type="range" min="0" max="5" 
                    value={formData.commitmentLevel} 
                    onChange={(e) => update('commitmentLevel', parseInt(e.target.value))}
                    className={`w-full h-2 rounded-lg appearance-none cursor-pointer ${formData.commitmentLevel === 0 ? 'bg-slate-200' : 'bg-slate-100 accent-orange-500'}`}
                 />
                 <div className="flex justify-between text-[10px] text-slate-400 mt-1 font-bold">
                    <span>Low</span><span>High</span>
                 </div>
                 {formData.commitmentLevel === 0 && <p className="text-[10px] text-orange-500 font-medium text-center mt-1">Move slider to select</p>}
            </div>

            <div className="mb-6">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block">What would success look like in 3-12 months?</label>
                <textarea 
                    rows={3}
                    className="w-full bg-slate-50 border-0 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 text-slate-900 font-medium placeholder:text-slate-400"
                    placeholder="E.g. Losing 5kg, running 5k..."
                    value={formData.successVision}
                    onChange={(e) => update('successVision', e.target.value)}
                />
            </div>
        </div>

        {/* Preferences */}
        <div className="bg-white p-5 rounded-[24px] soft-shadow border border-slate-50">
           <SectionTitle title="Coaching & Tracking" icon={<span className="text-xl">⌚</span>} />
           <div className="space-y-4">
              <div className="p-3 border border-slate-100 rounded-xl">
                 <span className="text-sm font-medium text-slate-700 block mb-3">Use Fitness Band/Watch?</span>
                 <div className="flex flex-wrap gap-2">
                    {['Yes', 'No', 'No Idea, Kindly explain'].map(opt => (
                        <button 
                            key={opt}
                            onClick={() => update('hasBand', opt)} 
                            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${formData.hasBand === opt ? 'bg-orange-500 text-white' : 'bg-slate-100 text-slate-500'}`}
                        >
                            {opt}
                        </button>
                    ))}
                 </div>
              </div>

              <div className="flex items-center justify-between p-3 border border-slate-100 rounded-xl">
                 <span className="text-sm font-medium text-slate-700">Willing to track food/steps?</span>
                 <div className="flex gap-2">
                    <button onClick={() => update('trackingWillingness', 'Yes')} className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${formData.trackingWillingness === 'Yes' ? 'bg-orange-500 text-white' : 'bg-slate-100 text-slate-500'}`}>Yes</button>
                    <button onClick={() => update('trackingWillingness', 'No')} className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${formData.trackingWillingness === 'No' ? 'bg-orange-500 text-white' : 'bg-slate-100 text-slate-500'}`}>No</button>
                 </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block">Preferred Coach Follow-up</label>
                <div className="grid grid-cols-3 gap-2">
                    {['Weekly', '2-3x/week', 'Other'].map(opt => (
                        <button 
                            key={opt} 
                            onClick={() => update('coachFollowUp', opt)}
                            className={`py-3 rounded-xl text-xs font-bold border ${formData.coachFollowUp === opt ? 'bg-orange-50 border-orange-500 text-orange-900' : 'bg-white border-slate-100 text-slate-600'}`}
                        >
                            {opt}
                        </button>
                    ))}
                </div>
              </div>
           </div>
        </div>

        {/* Legal & Upload */}
        <div className="space-y-4">
            <div 
                className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-start gap-3 ${formData.consent ? 'bg-orange-50 border-orange-200' : 'bg-white border-slate-200'}`}
                onClick={() => update('consent', !formData.consent)}
            >
                <div className={`mt-0.5 w-5 h-5 rounded border flex-shrink-0 flex items-center justify-center ${formData.consent ? 'bg-orange-500 border-orange-500' : 'border-slate-300'}`}>
                    {formData.consent && <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>}
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">
                    I understand that fitness activities carry inherent risks. I voluntarily participate and assume full responsibility. I also consent to the use of my transformation photos for inspirational purposes. (Digital Signature)
                </p>
            </div>
            
            {/* New Upload Section */}
            <div>
               <div className="mb-3">
                   <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Upload - Present Photos</label>
                   <p className="text-[10px] text-slate-400 font-medium mt-1">To evaluate progress over time</p>
               </div>
               <div className="grid grid-cols-2 gap-3">
                  <div className="bg-white border-2 border-dashed border-slate-200 rounded-[24px] p-4 flex flex-col items-center justify-center text-center hover:border-orange-300 hover:bg-orange-50 transition-all cursor-pointer h-36 group relative overflow-hidden">
                      <div className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center mb-2 group-hover:bg-orange-100 transition-colors z-10">
                          <svg className="w-5 h-5 text-slate-400 group-hover:text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                      </div>
                      <span className="text-xs font-bold text-slate-700 group-hover:text-orange-700 z-10">Front View</span>
                      <p className="text-[9px] text-slate-400 mt-0.5 z-10">Head to toe</p>
                  </div>

                  <div className="bg-white border-2 border-dashed border-slate-200 rounded-[24px] p-4 flex flex-col items-center justify-center text-center hover:border-orange-300 hover:bg-orange-50 transition-all cursor-pointer h-36 group relative overflow-hidden">
                      <div className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center mb-2 group-hover:bg-orange-100 transition-colors z-10">
                          <svg className="w-5 h-5 text-slate-400 group-hover:text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                      </div>
                      <span className="text-xs font-bold text-slate-700 group-hover:text-orange-700 z-10">Side View</span>
                      <p className="text-[9px] text-slate-400 mt-0.5 z-10">Profile shot</p>
                  </div>
               </div>
            </div>
        </div>

        <div className="pt-4 flex flex-col gap-3">
          <button 
            onClick={() => onSave(formData)}
            disabled={!formData.consent}
            className={`w-full text-white font-black py-4 rounded-[20px] shadow-lg uppercase tracking-widest text-xs active:scale-[0.98] transition-all ${formData.consent ? 'bg-orange-500 shadow-orange-200' : 'bg-slate-300 shadow-none cursor-not-allowed'}`}
          >
            Save Fitness Profile
          </button>
          <button 
            onClick={onBack}
            className="w-full bg-white text-slate-400 font-bold py-4 rounded-[20px] border border-slate-100 uppercase tracking-widest text-xs hover:text-slate-600"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};
