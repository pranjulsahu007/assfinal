
import React, { useState } from 'react';
import { NutritionInfoData } from '../types';

interface FoodPreferencesEditProps {
  initialData: NutritionInfoData;
  onBack: () => void;
  onSave: (data: NutritionInfoData) => void;
}

const SectionTitle = ({ title, icon, color = "text-slate-900", required = false }: { title: string, icon?: React.ReactNode, color?: string, required?: boolean }) => (
  <h3 className={`text-sm font-bold ${color} mb-3 flex items-center gap-2 mt-4`}>
    {icon}
    {title}
    {required && <span className="ml-1 text-rose-500">*</span>}
  </h3>
);

interface SelectionChipProps {
  label: string;
  selected: boolean;
  onClick: () => void;
  colorClass?: string;
}

// Modern "Chip" component for selections
const SelectionChip: React.FC<SelectionChipProps> = ({ label, selected, onClick, colorClass = "indigo" }) => {
  const baseClasses = "px-4 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 border flex items-center justify-center text-center select-none active:scale-95 flex-1";
  
  const colors: Record<string, string> = {
    indigo: selected ? 'bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-200' : 'bg-white text-slate-600 border-slate-100 hover:border-indigo-200 hover:bg-slate-50',
    emerald: selected ? 'bg-emerald-600 text-white border-emerald-600 shadow-md shadow-emerald-200' : 'bg-white text-slate-600 border-slate-100 hover:border-emerald-200 hover:bg-slate-50',
    orange: selected ? 'bg-orange-500 text-white border-orange-500 shadow-md shadow-orange-200' : 'bg-white text-slate-600 border-slate-100 hover:border-orange-200 hover:bg-slate-50',
    rose: selected ? 'bg-rose-500 text-white border-rose-500 shadow-md shadow-rose-200' : 'bg-white text-slate-600 border-slate-100 hover:border-rose-200 hover:bg-slate-50',
    sky: selected ? 'bg-sky-500 text-white border-sky-500 shadow-md shadow-sky-200' : 'bg-white text-slate-600 border-slate-100 hover:border-sky-200 hover:bg-slate-50',
  };

  return (
    <button onClick={onClick} className={`${baseClasses} ${colors[colorClass || 'indigo'] || colors.indigo}`}>
      {label}
    </button>
  );
};

const AddOptionChip = ({ onAdd, colorClass = "indigo" }: { onAdd: (val: string) => void, colorClass?: string }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [value, setValue] = useState('');

  const colors: Record<string, string> = {
    indigo: 'border-indigo-200 bg-indigo-50 text-indigo-900 placeholder:text-indigo-300 hover:text-indigo-600 hover:border-indigo-300',
    emerald: 'border-emerald-200 bg-emerald-50 text-emerald-900 placeholder:text-emerald-300 hover:text-emerald-600 hover:border-emerald-300',
    orange: 'border-orange-200 bg-orange-50 text-orange-900 placeholder:text-orange-300 hover:text-orange-600 hover:border-orange-300',
    rose: 'border-rose-200 bg-rose-50 text-rose-900 placeholder:text-rose-300 hover:text-rose-600 hover:border-rose-300',
    sky: 'border-sky-200 bg-sky-50 text-sky-900 placeholder:text-sky-300 hover:text-sky-600 hover:border-sky-300',
  };

  const style = colors[colorClass] || colors.indigo;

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
        className={`px-3 py-2.5 rounded-xl text-xs font-bold border outline-none w-full min-w-[80px] text-center ${style}`}
        placeholder="Add..."
      />
    );
  }

  return (
    <button
      onClick={() => setIsEditing(true)}
      className={`px-3 py-2.5 rounded-xl text-xs font-bold border border-dashed border-slate-300 text-slate-400 transition-all flex items-center justify-center gap-1 flex-1 ${style}`}
    >
      <span className="text-lg leading-none mb-0.5">+</span> Add
    </button>
  );
};


export const FoodPreferencesEdit: React.FC<FoodPreferencesEditProps> = ({ initialData, onBack, onSave }) => {
  const [formData, setFormData] = useState<NutritionInfoData>(initialData);

  const update = (field: keyof NutritionInfoData, value: any) => {
    setFormData(prev => ({...prev, [field]: value}));
  };

  const toggleSelection = (list: string[], field: keyof NutritionInfoData, item: string) => {
    if (list.includes(item)) {
      update(field, list.filter(i => i !== item));
    } else {
      update(field, [...list, item]);
    }
  };

  // Configurable Options
  const [availableDietTypes, setAvailableDietTypes] = useState(['Vegetarian', 'Eggetarian', 'Non-Vegetarian', 'Vegan']);
  const [availableAllergies, setAvailableAllergies] = useState(['Jain', 'Halal', 'Gluten-Free', 'Lactose-Free', 'Nut-Free']);
  
  const [availableBreakfast, setAvailableBreakfast] = useState([
    "Bread", "Roti / Chapati", "Paratha", "Poha", "Upma", "Idli", "Dosa", 
    "Uttapam", "Rice", "Khichdi", "Poori", "Chole", "Cheela", "Thepla", 
    "Dhokla", "Pongal", "Sabudana Khichdi", "Oats", "Cornflakes / Muesli", 
    "Sandwich", "Wrap / Roll", "Fruits", "Sprouts", "Pancake", "Vada"
  ]);

  const [availableMeals, setAvailableMeals] = useState([
    "Rice", "Roti / Chapati", "Paratha", "Khichdi", "Lentils (Dal)", 
    "Vegetable (Sabzi)", "Salad", "Soup", "Paneer", "Tofu / Soya", 
    "Non-Veg (Chicken / Fish)", "Egg-based meal", "Legumes / Beans", 
    "Pulao / Veg Rice", "Biryani", "Sandwich / Wrap", "Street-food style meal"
  ]);

  const [availableSnacks, setAvailableSnacks] = useState([
    "Fruits", "Roasted Chana", "Peanuts", "Mixed Nuts", "Seeds", 
    "Fox Nuts (Makhana)", "Sprouts", "Popcorn", "Corn (boiled / roasted)", 
    "Murmura (Puffed rice)", "Sandwich", "Biscuits"
  ]);

  const [availableFruits, setAvailableFruits] = useState([
    "Banana", "Apple", "Papaya", "Mango", "Orange", "Sweet Lime", 
    "Grapes", "Pomegranate", "Watermelon", "Muskmelon", "Guava", 
    "Pineapple", "Chikoo", "Pear", "Kiwi"
  ]);

  const [availableBeverages, setAvailableBeverages] = useState(['Whiskey/Scotch', 'Beer', 'Vodka', 'Breezer', 'Rum', 'Wine']);


  const dailyIntakeOptions = [
      "Morning tea/fruit/coffee etc", "Breakfast", "Snacks/tea/coffee/fruits", 
      "Lunch", "Evening snacks/tea/coffee/fruit", "Dinner", "Late Night Snacks", "No Idea, Kindly explain"
  ];

  const nutritionalPlanOptions = [
      "Limited and same Options", "Limited Options changing weekly", 
      "Daily variation & same option", "Daily variation Changing weekly", "No Idea, Kindly explain"
  ];

  return (
    <div className="animate-in slide-in-from-right duration-300 pb-12">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6 pt-2 sticky top-0 bg-[#F8FAFC]/95 backdrop-blur-sm z-10 py-3">
        <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-slate-100 text-slate-900 transition-colors">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7"/></svg>
        </button>
        <div>
          <h1 className="text-xl font-bold text-slate-900">Nutrition Profile</h1>
        </div>
      </div>

      <div className="space-y-6">
        
        {/* 1. Core Profile (Diet Type) */}
        <div className="bg-white p-5 rounded-[24px] soft-shadow border border-slate-50">
          <SectionTitle 
            title="Dietary Lifestyle" 
            icon={<span className="text-xl">🥗</span>}
            required 
          />
          <div className="grid grid-cols-2 gap-2 mb-4">
            {availableDietTypes.map(opt => (
              <SelectionChip 
                key={opt} 
                label={opt} 
                selected={formData.dietTypes.includes(opt)} 
                onClick={() => toggleSelection(formData.dietTypes, 'dietTypes', opt)}
                colorClass="emerald"
              />
            ))}
             <AddOptionChip colorClass="emerald" onAdd={(val) => {
                 setAvailableDietTypes([...availableDietTypes, val]);
                 toggleSelection(formData.dietTypes, 'dietTypes', val);
             }} />
          </div>
          
          <div className="mt-4 pt-4 border-t border-slate-50">
             <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Restrictions & Allergies</h4>
             <div className="flex flex-wrap gap-2">
                {availableAllergies.map(opt => (
                  <button
                    key={opt}
                    onClick={() => toggleSelection(formData.allergies, 'allergies', opt)}
                    className={`px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wide border transition-all ${formData.allergies.includes(opt) ? 'bg-rose-50 text-rose-600 border-rose-200' : 'bg-slate-50 text-slate-400 border-transparent hover:bg-slate-100'}`}
                  >
                    {formData.allergies.includes(opt) ? '✕ ' : '+ '}{opt}
                  </button>
                ))}
                <AddOptionChip colorClass="rose" onAdd={(val) => {
                    setAvailableAllergies([...availableAllergies, val]);
                    toggleSelection(formData.allergies, 'allergies', val);
                }} />
             </div>
             
             <div className="mt-4">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2 block">Doctor Advised Food Restriction</label>
                <input 
                    className="w-full bg-slate-50 border-0 rounded-xl px-4 py-3 text-sm focus:outline-none placeholder:text-slate-300"
                    placeholder="E.g. No Sugar, No Salt..."
                    value={formData.doctorFoodRestriction}
                    onChange={(e) => update('doctorFoodRestriction', e.target.value)}
                />
             </div>
          </div>
        </div>

        {/* 2. Daily Intake & Plan Preference (NEW) */}
        <div className="bg-white p-5 rounded-[24px] soft-shadow border border-slate-50">
            <SectionTitle title="Daily Pattern & Plan" icon={<span className="text-xl">📋</span>} required />
            
            <div className="mb-6">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 block">Preferred meals/snacks everyday</label>
                <div className="space-y-2">
                    {dailyIntakeOptions.map(opt => (
                        <div 
                            key={opt} 
                            onClick={() => toggleSelection(formData.dailyIntake, 'dailyIntake', opt)}
                            className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${formData.dailyIntake.includes(opt) ? 'bg-indigo-50 border-indigo-200' : 'bg-white border-slate-100'}`}
                        >
                             <div className={`w-5 h-5 rounded flex items-center justify-center border ${formData.dailyIntake.includes(opt) ? 'bg-indigo-500 border-indigo-500' : 'border-slate-300'}`}>
                                 {formData.dailyIntake.includes(opt) && <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>}
                             </div>
                             <span className={`text-xs font-bold ${formData.dailyIntake.includes(opt) ? 'text-indigo-900' : 'text-slate-600'}`}>{opt}</span>
                        </div>
                    ))}
                </div>
            </div>

            <div>
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 block">Nutritional Plan Preference</label>
                <div className="space-y-2">
                    {nutritionalPlanOptions.map(opt => (
                        <div 
                            key={opt} 
                            onClick={() => update('nutritionalPlan', opt)}
                            className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${formData.nutritionalPlan === opt ? 'bg-emerald-50 border-emerald-200' : 'bg-white border-slate-100'}`}
                        >
                             <div className={`w-5 h-5 rounded-full flex items-center justify-center border ${formData.nutritionalPlan === opt ? 'border-emerald-500' : 'border-slate-300'}`}>
                                 {formData.nutritionalPlan === opt && <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />}
                             </div>
                             <span className={`text-xs font-bold ${formData.nutritionalPlan === opt ? 'text-emerald-900' : 'text-slate-600'}`}>{opt}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>

        {/* 3. Preferred Cuisine (Moved here) */}
        <div className="bg-white p-5 rounded-[24px] soft-shadow border border-slate-50">
            <SectionTitle title="Preferred Cuisine" icon={<span className="text-xl">🌏</span>} />
            <div className="flex flex-wrap gap-2">
            {['North Indian', 'South Indian', 'Punjabi', 'Gujarati', 'Maharashtrian', 'Bengali', 'Mixed'].map(opt => (
                <button 
                key={opt}
                onClick={() => update('cuisine', opt)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${formData.cuisine === opt ? 'bg-slate-800 text-white border-slate-800' : 'bg-white text-slate-500 border-slate-100 hover:bg-slate-50'}`}
                >
                {opt}
                </button>
            ))}
            </div>
        </div>

        {/* 4. Menu Preferences */}
        <div className="bg-orange-50/50 p-5 rounded-[24px] border border-orange-100">
           <SectionTitle title="Breakfast" icon={<span className="text-xl">🍳</span>} color="text-orange-900" />
            <div className="grid grid-cols-2 gap-2 mb-6">
               {availableBreakfast.map(item => (
                 <SelectionChip key={item} label={item} selected={formData.breakfastPref.includes(item)} onClick={() => toggleSelection(formData.breakfastPref, 'breakfastPref', item)} colorClass="orange" />
               ))}
               <AddOptionChip colorClass="orange" onAdd={(val) => {
                   setAvailableBreakfast([...availableBreakfast, val]);
                   toggleSelection(formData.breakfastPref, 'breakfastPref', val);
               }} />
            </div>

            <SectionTitle title="Lunch / Dinner" icon={<span className="text-xl">🍛</span>} color="text-orange-900" />
            <div className="grid grid-cols-2 gap-2">
               {availableMeals.map(item => (
                 <SelectionChip key={item} label={item} selected={formData.mealPref.includes(item)} onClick={() => toggleSelection(formData.mealPref, 'mealPref', item)} colorClass="orange" />
               ))}
               <AddOptionChip colorClass="orange" onAdd={(val) => {
                   setAvailableMeals([...availableMeals, val]);
                   toggleSelection(formData.mealPref, 'mealPref', val);
               }} />
            </div>
        </div>

        {/* 5. Snacks & Fruits */}
        <div className="bg-emerald-50/50 p-5 rounded-[24px] border border-emerald-100">
           <SectionTitle title="Snacks" icon={<span className="text-xl">🥜</span>} color="text-emerald-900" />
            <div className="grid grid-cols-2 gap-2 mb-6">
               {availableSnacks.map(item => (
                 <SelectionChip key={item} label={item} selected={formData.snackPref.includes(item)} onClick={() => toggleSelection(formData.snackPref, 'snackPref', item)} colorClass="emerald" />
               ))}
                <AddOptionChip colorClass="emerald" onAdd={(val) => {
                   setAvailableSnacks([...availableSnacks, val]);
                   toggleSelection(formData.snackPref, 'snackPref', val);
               }} />
            </div>

            <div className="mb-6 pt-4 border-t border-emerald-200/50">
                <label className="text-xs font-bold text-emerald-900 uppercase tracking-wider mb-3 block">Do you eat dry fruits daily?</label>
                <div className="flex gap-2 mb-6">
                    {['Yes', 'No', 'Sometimes'].map(opt => (
                        <SelectionChip 
                            key={opt} 
                            label={opt} 
                            selected={formData.dryFruits === opt} 
                            onClick={() => update('dryFruits', opt)} 
                            colorClass="emerald" 
                        />
                    ))}
                </div>

                <label className="text-xs font-bold text-emerald-900 uppercase tracking-wider mb-3 block">How much fruit do you eat daily?</label>
                <div className="flex gap-2">
                    {['almost none', '1-2', '2-4 fruits'].map(opt => (
                        <SelectionChip 
                            key={opt} 
                            label={opt} 
                            selected={formData.fruitQuantity === opt} 
                            onClick={() => update('fruitQuantity', opt)} 
                            colorClass="emerald" 
                        />
                    ))}
                </div>
            </div>

            <SectionTitle title="Fruits" icon={<span className="text-xl">🍎</span>} color="text-emerald-900" />
            <div className="grid grid-cols-3 gap-2">
               {availableFruits.map(item => (
                 <SelectionChip key={item} label={item} selected={formData.fruitPref.includes(item)} onClick={() => toggleSelection(formData.fruitPref, 'fruitPref', item)} colorClass="emerald" />
               ))}
                <AddOptionChip colorClass="emerald" onAdd={(val) => {
                   setAvailableFruits([...availableFruits, val]);
                   toggleSelection(formData.fruitPref, 'fruitPref', val);
               }} />
            </div>
        </div>

        {/* 6. Habits & Extras */}
        <div className="bg-white p-5 rounded-[24px] soft-shadow border border-slate-50">
             <SectionTitle title="Daily Habits" icon={<span className="text-xl">🥛</span>} />
             
             <div className="space-y-5">
                <div>
                   <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block">Preferred Drink</label>
                   <div className="flex gap-2">
                      {['Tea', 'Coffee', 'Both', 'None'].map(opt => (
                         <SelectionChip key={opt} label={opt} selected={formData.beverage === opt} onClick={() => update('beverage', opt)} colorClass="sky" />
                      ))}
                   </div>
                </div>

                <div>
                   <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block">Consume Dairy?</label>
                   <div className="flex gap-2">
                      {['Yes', 'No', 'Sometimes'].map(opt => (
                         <SelectionChip key={opt} label={opt} selected={formData.dairy === opt} onClick={() => update('dairy', opt)} colorClass="sky" />
                      ))}
                   </div>
                </div>

                <div>
                   <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block">Whey Protein</label>
                   <div className="flex flex-col gap-2">
                      {['I use whey', 'Open to using', 'Dont want to use'].map(opt => (
                         <button 
                            key={opt}
                            onClick={() => update('whey', opt)}
                            className={`p-3 rounded-xl border text-left text-xs font-bold transition-all ${formData.whey === opt ? 'bg-sky-50 border-sky-500 text-sky-900' : 'bg-white border-slate-100 text-slate-600'}`}
                         >
                            {opt}
                         </button>
                      ))}
                   </div>
                </div>

                <div>
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block">Current Supplements</label>
                    <textarea 
                        rows={2}
                        value={formData.supplements}
                        onChange={(e) => update('supplements', e.target.value)}
                        placeholder="Multivitamins, Omega-3, etc."
                        className="w-full bg-slate-50 border-0 rounded-xl px-4 py-3 text-sm focus:outline-none font-medium placeholder:text-slate-400"
                    />
                </div>
             </div>
        </div>

        {/* 7. Lifestyle Habits */}
        <div className="bg-white p-5 rounded-[24px] soft-shadow border border-slate-50">
             <SectionTitle title="Lifestyle Habits" icon={<span className="text-xl">🍷</span>} />
             
             <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-slate-700">Drink Alcohol?</span>
                    <div className="flex bg-slate-50 rounded-lg p-1">
                        {['Yes', 'No'].map(opt => (
                            <button 
                                key={opt}
                                onClick={() => update('alcohol', opt)}
                                className={`px-4 py-1.5 rounded-md text-xs font-bold transition-all ${formData.alcohol === opt ? 'bg-white shadow-sm text-rose-600' : 'text-slate-400'}`}
                            >
                                {opt}
                            </button>
                        ))}
                    </div>
                </div>
                {formData.alcohol === 'Yes' && (
                    <div className="space-y-3 bg-slate-50 p-3 rounded-xl">
                        <div>
                             <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2 block">Weekly Alcohol Consumption</label>
                             <div className="grid grid-cols-2 gap-2">
                                {['30-60ML', '60-180ML', '180-360ML', 'More than 360 ML'].map(opt => (
                                    <SelectionChip key={opt} label={opt} selected={formData.alcoholFreq === opt} onClick={() => update('alcoholFreq', opt)} colorClass="rose" />
                                ))}
                             </div>
                        </div>
                        <div>
                             <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2 block">Preferred Beverage</label>
                             <div className="flex flex-wrap gap-2">
                                {availableBeverages.map(opt => (
                                    <SelectionChip key={opt} label={opt} selected={formData.alcoholBeverage === opt} onClick={() => update('alcoholBeverage', opt)} colorClass="rose" />
                                ))}
                                <AddOptionChip onAdd={(val) => {
                                    setAvailableBeverages([...availableBeverages, val]);
                                    update('alcoholBeverage', val);
                                }} colorClass="rose" />
                             </div>
                        </div>
                     </div>
                )}

                <div className="h-px bg-slate-50 my-2" />

                <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-slate-700">Do You Smoke?</span>
                    <div className="flex bg-slate-50 rounded-lg p-1">
                        {['Yes', 'No'].map(opt => (
                            <button 
                                key={opt}
                                onClick={() => update('smoke', opt)}
                                className={`px-4 py-1.5 rounded-md text-xs font-bold transition-all ${formData.smoke === opt ? 'bg-white shadow-sm text-rose-600' : 'text-slate-400'}`}
                            >
                                {opt}
                            </button>
                        ))}
                    </div>
                </div>
                 {formData.smoke === 'Yes' && (
                     <div className="mt-3 bg-slate-50 p-3 rounded-xl">
                         <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2 block">Daily Consumption</label>
                         <div className="grid grid-cols-1 gap-2">
                            {['1-4 Cigarettes', '4-10 Cigarettes', '10-20 Cigarettes', '20 Plus Cigarettes'].map(opt => (
                                <SelectionChip key={opt} label={opt} selected={formData.smokeFreq === opt} onClick={() => update('smokeFreq', opt)} colorClass="rose" />
                            ))}
                            <AddOptionChip onAdd={(val) => update('smokeFreq', val)} colorClass="rose" />
                         </div>
                    </div>
                )}
             </div>
        </div>

        {/* 8. Notes (Moved Here) */}
        <div className="bg-white p-5 rounded-[24px] soft-shadow border border-slate-50">
            <div>
              <SectionTitle title="Anything else?" icon={<span className="text-xl">📝</span>} />
              <textarea 
                rows={3}
                placeholder="I dislike bitter gourd, I'm allergic to..."
                className="w-full bg-slate-50 border-0 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-slate-700 font-medium placeholder:text-slate-400"
              />
            </div>
        </div>

        <div className="pt-4 pb-8 flex flex-col gap-3">
          <button 
            onClick={() => onSave(formData)}
            className="w-full bg-[#22C55E] text-white font-black py-4 rounded-[20px] shadow-lg shadow-emerald-200 uppercase tracking-widest text-xs active:scale-[0.98] transition-all flex items-center justify-center gap-2"
          >
            <span>Save Preferences</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/></svg>
          </button>
          <button 
            onClick={onBack}
            className="w-full bg-white text-slate-400 font-bold py-4 rounded-[20px] border border-slate-100 uppercase tracking-widest text-xs hover:text-slate-600 hover:bg-slate-50 active:scale-[0.98] transition-all"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};
