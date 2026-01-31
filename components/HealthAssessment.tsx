
import React, { useState } from 'react';
import { HealthInfoData } from '../types';

interface HealthAssessmentProps {
  initialData: HealthInfoData;
  onBack: () => void;
  onSave: (data: HealthInfoData) => void;
}

const SectionTitle = ({ title, icon, color = "text-slate-900", required = false }: { title: string, icon?: React.ReactNode, color?: string, required?: boolean }) => (
  <h3 className={`text-sm font-bold ${color} mb-4 flex items-center gap-2 mt-2`}>
    {icon}
    {title}
    {required && <span className="ml-1 text-rose-500">*</span>}
  </h3>
);

const ToggleButton = ({ label, checked, onChange, required = false }: { label: string, checked: boolean, onChange: (val: boolean) => void, required?: boolean }) => (
    <div 
        onClick={() => onChange(!checked)}
        className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-all ${checked ? 'bg-rose-50 border-rose-200' : 'bg-white border-slate-100'}`}
    >
        <div className="flex items-center gap-1">
            <span className={`text-sm font-medium ${checked ? 'text-rose-900' : 'text-slate-600'}`}>{label}</span>
            {required && <span className="text-rose-500 font-bold">*</span>}
        </div>
        <div className={`w-10 h-6 rounded-full p-1 transition-all ${checked ? 'bg-rose-500' : 'bg-slate-200'}`}>
            <div className={`w-4 h-4 bg-white rounded-full shadow-sm transition-all ${checked ? 'translate-x-4' : 'translate-x-0'}`} />
        </div>
    </div>
);

const Chip = ({ label, selected, onClick }: any) => (
    <button
        onClick={onClick}
        className={`px-3 py-2 rounded-lg text-xs font-bold border transition-all text-left ${selected ? 'bg-rose-500 text-white border-rose-500' : 'bg-white text-slate-500 border-slate-200'}`}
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
        className="px-3 py-2 rounded-lg text-xs font-bold border border-rose-200 outline-none w-24 bg-rose-50 text-rose-900 placeholder:text-rose-300"
        placeholder="Add..."
      />
    );
  }

  return (
    <button
      onClick={() => setIsEditing(true)}
      className="px-3 py-2 rounded-lg text-xs font-bold border border-dashed border-slate-300 text-slate-400 hover:text-rose-500 hover:border-rose-300 hover:bg-rose-50 transition-all flex items-center gap-1"
    >
      <span className="text-lg leading-none mb-0.5">+</span> Add
    </button>
  );
};

export const HealthAssessment: React.FC<HealthAssessmentProps> = ({ initialData, onBack, onSave }) => {
  const [formData, setFormData] = useState<HealthInfoData>(initialData);

  const update = (field: keyof HealthInfoData, value: any) => {
    setFormData(prev => ({...prev, [field]: value}));
  };

  // Configurable Lists
  const [availableMedicalIssues, setAvailableMedicalIssues] = useState([
      'Pre-diabetic', 'Diabetic', 'Pre-hypertension', 'Hypertension', 
      'Hypo-thyroid', 'PCOS/PCOD', 'Heart related issue', 'Stroke'
  ]);
  const [availableInjuries, setAvailableInjuries] = useState([
      'Cervical', 'Lower Back', 'Spine related', 'Shoulder', 
      'Ankle', 'Knee', 'Hip', 'Elbow', 'Wrist'
  ]);

  const toggleList = (list: string[], field: keyof HealthInfoData, item: string) => {
      if(list.includes(item)) update(field, list.filter(i => i !== item));
      else update(field, [...list, item]);
  };

  const addMedication = (val: string) => {
    if (val.trim()) {
        update('medications', [...formData.medications, val.trim()]);
    }
  };

  return (
    <div className="animate-in slide-in-from-right duration-300 pb-12">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6 pt-2 sticky top-0 bg-[#F8FAFC]/95 backdrop-blur-sm z-10 py-3">
        <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-slate-100 text-slate-900 transition-colors">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7"/></svg>
        </button>
        <div>
          <h1 className="text-xl font-bold text-slate-900">Health & Lifestyle</h1>
        </div>
      </div>

      <div className="space-y-6">
        
        {/* Medical History */}
        <div className="bg-white p-5 rounded-[24px] soft-shadow border border-slate-50">
            <SectionTitle title="Medical History" icon={<span className="text-xl">🩺</span>} />
            
            <div className="space-y-4">
                <ToggleButton 
                    label="Any Medical Issues?" 
                    checked={formData.hasIssues} 
                    onChange={(v) => update('hasIssues', v)} 
                />
                {formData.hasIssues && (
                    <div className="flex flex-wrap gap-2 p-3 bg-slate-50 rounded-xl">
                        {availableMedicalIssues.map(i => (
                            <Chip 
                                key={i} 
                                label={i} 
                                selected={formData.issues.includes(i)} 
                                onClick={() => toggleList(formData.issues, 'issues', i)}
                            />
                        ))}
                        <AddOptionChip onAdd={(val) => {
                            setAvailableMedicalIssues([...availableMedicalIssues, val]);
                            toggleList(formData.issues, 'issues', val);
                        }} />
                    </div>
                )}

                <ToggleButton 
                    label="Musculoskeletal Injuries?" 
                    checked={formData.hasInjuries} 
                    onChange={(v) => update('hasInjuries', v)} 
                />
                {formData.hasInjuries && (
                    <div className="flex flex-wrap gap-2 p-3 bg-slate-50 rounded-xl">
                        {availableInjuries.map(i => (
                            <Chip 
                                key={i} 
                                label={i} 
                                selected={formData.injuries.includes(i)} 
                                onClick={() => toggleList(formData.injuries, 'injuries', i)}
                            />
                        ))}
                         <AddOptionChip onAdd={(val) => {
                            setAvailableInjuries([...availableInjuries, val]);
                            toggleList(formData.injuries, 'injuries', val);
                        }} />
                    </div>
                )}

                <ToggleButton 
                    label="Doctor Advised Not To Exercise?" 
                    checked={formData.doctorRestriction} 
                    onChange={(v) => update('doctorRestriction', v)} 
                    required
                />
                
                <div className="mt-2 pt-2 border-t border-slate-50">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2 block">
                        Current Medications & Dosage
                    </label>
                    
                    {formData.medications.length > 0 && (
                        <div className="flex flex-wrap gap-2 mb-3">
                            {formData.medications.map((med, idx) => (
                                <div key={idx} className="bg-slate-100 text-slate-700 px-3 py-2 rounded-lg text-xs font-bold flex items-center gap-2">
                                    {med}
                                    <button 
                                        onClick={() => update('medications', formData.medications.filter((_, i) => i !== idx))} 
                                        className="text-slate-400 hover:text-rose-500"
                                    >
                                        ✕
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}

                    <div className="flex gap-2">
                        <input 
                            id="med-input"
                            className="flex-1 bg-slate-50 border-0 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500/20 text-slate-900 font-medium"
                            placeholder="e.g. Thyronorm 50mcg daily"
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                    addMedication(e.currentTarget.value);
                                    e.currentTarget.value = '';
                                }
                            }}
                        />
                        <button 
                            onClick={() => {
                                const input = document.getElementById('med-input') as HTMLInputElement;
                                addMedication(input.value);
                                input.value = '';
                            }}
                            className="bg-rose-50 text-rose-600 w-12 rounded-xl font-bold text-xl hover:bg-rose-100 transition-colors flex items-center justify-center"
                        >
                            +
                        </button>
                    </div>
                </div>
            </div>
        </div>
        
        {/* Blood Report Upload */}
        <div className="bg-white border-2 border-dashed border-slate-200 rounded-[24px] p-6 text-center hover:border-rose-300 hover:bg-rose-50 transition-all cursor-pointer group">
            <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:bg-rose-100 transition-colors">
                <svg className="w-6 h-6 text-slate-400 group-hover:text-rose-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
            </div>
            <h4 className="text-sm font-bold text-slate-900 group-hover:text-rose-700">Upload blood test report for insights</h4>
            <p className="text-xs text-slate-400 mt-1">Tap to Upload</p>
        </div>

        <div className="pt-4 flex flex-col gap-3">
          <button 
            onClick={() => onSave(formData)}
            className="w-full bg-rose-500 text-white font-black py-4 rounded-[20px] shadow-lg shadow-rose-200 uppercase tracking-widest text-xs active:scale-[0.98] transition-all"
          >
            Save Health Profile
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
