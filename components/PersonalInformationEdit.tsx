
import React, { useState, useEffect } from 'react';
import { PersonalInfoData } from '../types';

interface PersonalInformationEditProps {
  initialData: PersonalInfoData;
  onBack: () => void;
  onSave: (data: PersonalInfoData) => void;
}

const SectionTitle = ({ title, required = false }: { title: string, required?: boolean }) => (
  <h3 className="text-sm font-bold text-slate-900 mb-2 flex items-center">
    {title}
    {required && <span className="ml-1 text-rose-500">*</span>}
  </h3>
);

const InputField = ({ label, required, value, onChange, type = 'text', placeholder }: any) => (
  <div className="mb-5">
    <SectionTitle title={label} required={required} />
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500 transition-all placeholder:text-slate-400 font-medium text-slate-900"
    />
  </div>
);

const RadioOption = ({ label, selected, onClick }: any) => (
  <div
    onClick={onClick}
    className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${selected ? 'bg-indigo-50 border-indigo-500' : 'bg-white border-slate-100 hover:border-indigo-200'}`}
  >
    <div className={`w-5 h-5 rounded-full flex items-center justify-center border ${selected ? 'border-indigo-500' : 'border-slate-300'}`}>
      {selected && <div className="w-2.5 h-2.5 bg-indigo-500 rounded-full" />}
    </div>
    <span className={`text-sm font-medium ${selected ? 'text-indigo-900' : 'text-slate-700'}`}>{label}</span>
  </div>
);

export const PersonalInformationEdit: React.FC<PersonalInformationEditProps> = ({ initialData, onBack, onSave }) => {
  const [formData, setFormData] = useState<PersonalInfoData>(initialData);

  const handleChange = (field: keyof PersonalInfoData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const professions = ['Student', 'Home Maker', 'Service', 'Business', 'Other'];

  return (
    <div className="animate-in slide-in-from-right duration-300 pb-8">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6 pt-2">
        <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-slate-100 text-slate-900">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7"/></svg>
        </button>
        <div>
          <h1 className="text-xl font-bold text-slate-900">Personal Information</h1>
        </div>
      </div>

      <div className="bg-indigo-50 p-4 rounded-2xl mb-8 flex gap-3 border border-indigo-100">
        <div className="mt-0.5 text-indigo-500">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
        </div>
        <div>
          <h4 className="text-sm font-bold text-indigo-900">Confidential Data</h4>
          <p className="text-xs text-indigo-700 mt-1 leading-relaxed">This information helps us calibrate your biological age and is kept strictly confidential.</p>
        </div>
      </div>

      <div className="space-y-1">
        <InputField label="Full Name" required value={formData.fullName} onChange={(v: string) => handleChange('fullName', v)} placeholder="e.g. John Doe" />
        <InputField label="Contact Number" required value={formData.contactNumber} onChange={(v: string) => handleChange('contactNumber', v)} placeholder="+91 98765 43210" type="tel" />
        <InputField label="Email Address" required value={formData.email} onChange={(v: string) => handleChange('email', v)} placeholder="e.g. john@example.com" type="email" />
        <InputField label="Date of Birth" required value={formData.dob} onChange={(v: string) => handleChange('dob', v)} type="date" />

        <div className="mb-6">
          <SectionTitle title="Gender" required />
          <div className="grid grid-cols-3 gap-2">
             {['Female', 'Male', 'Prefer not to say'].map(opt => (
                <RadioOption 
                    key={opt}
                    label={opt} 
                    selected={formData.gender === opt} 
                    onClick={() => handleChange('gender', opt)}
                />
             ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
            <InputField label="City" required value={formData.city} onChange={(v: string) => handleChange('city', v)} placeholder="e.g. Mumbai" />
            <InputField label="Country" required value={formData.country} onChange={(v: string) => handleChange('country', v)} placeholder="e.g. India" />
        </div>

        <div className="mb-6">
          <SectionTitle title="Profession" required />
          <div className="grid grid-cols-2 gap-2 mb-3">
             {professions.map(opt => (
                <RadioOption 
                    key={opt}
                    label={opt} 
                    selected={formData.profession === opt} 
                    onClick={() => handleChange('profession', opt)}
                />
             ))}
          </div>
          {formData.profession === 'Other' && (
             <input
                type="text"
                value={formData.otherProfession}
                onChange={(e) => handleChange('otherProfession', e.target.value)}
                placeholder="Please specify your profession"
                className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500 transition-all font-medium"
            />
          )}
        </div>

        <InputField 
            label="Office Hours (If working)" 
            value={formData.officeHours} 
            onChange={(v: string) => handleChange('officeHours', v)} 
            placeholder="e.g. 9 AM - 6 PM" 
        />
      </div>

      <div className="pt-4 flex flex-col gap-3">
          <button 
            onClick={() => onSave(formData)}
            className="w-full bg-indigo-600 text-white font-black py-4 rounded-xl shadow-lg shadow-indigo-100 uppercase tracking-widest text-xs active:scale-[0.98] transition-all"
          >
            Save Information
          </button>
          <button 
            onClick={onBack}
            className="w-full bg-transparent text-slate-400 font-bold py-3 uppercase tracking-widest text-xs hover:text-slate-600"
          >
            Cancel
          </button>
        </div>
    </div>
  );
};
