
import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { Settings } from './components/Settings';
import { FoodPreferencesEdit } from './components/FoodPreferencesEdit';
import { AssessmentMenu } from './components/AssessmentMenu';
import { PersonalInformationEdit } from './components/PersonalInformationEdit';
import { FitnessAssessment } from './components/FitnessAssessment';
import { HealthAssessment } from './components/HealthAssessment';
import { AssessmentSummary } from './components/AssessmentSummary';
import { PersonalInfoData, FitnessInfoData, NutritionInfoData, HealthInfoData } from './types';

type ViewType = 'dashboard' | 'settings' | 'food-preferences' | 'assessment-menu' | 'personal-info' | 'fitness-assessment' | 'health-assessment' | 'assessment-summary';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewType>('dashboard');
  const [activeTab, setActiveTab] = useState('home');

  // --- Centralized State for Assessments ---
  const [personalInfo, setPersonalInfo] = useState<PersonalInfoData>({
    fullName: '', contactNumber: '', email: '', dob: '', gender: '', city: '', country: '', profession: '', otherProfession: '', officeHours: ''
  });

  const [fitnessData, setFitnessData] = useState<FitnessInfoData>({
    goal: '', steps: '', weightHistory: '', activityLevel: '', cardio: '', consistency: '', hasBand: '', coachFollowUp: '', trackingWillingness: '', socialLifestyle: '', commitmentLevel: 0, successVision: '', consent: false,
    sleepHours: '', sleepQuality: 0, stressLevel: 0, stressManagement: [], overeatTriggers: [],
    weight: '', height: '', stomach: '', abs: '', hips: ''
  });

  const [nutritionData, setNutritionData] = useState<NutritionInfoData>({
    dietTypes: [], restrictions: [], allergies: [], cuisine: '', breakfastPref: [], mealPref: [], snackPref: [], fruitPref: [], dailyIntake: [], nutritionalPlan: '', beverage: '', dairy: '', supplements: '', whey: '', doctorFoodRestriction: '', fruitQuantity: '', dryFruits: '',
    alcohol: '', alcoholBeverage: '', smoke: '', alcoholFreq: '', smokeFreq: ''
  });

  const [healthData, setHealthData] = useState<HealthInfoData>({
    hasIssues: false, issues: [], hasInjuries: false, injuries: [], medications: [], doctorRestriction: false
  });

  // --- Progress Calculation Helper ---
  const calculateProgress = (data: any, totalFields: number) => {
    let filled = 0;
    // Helper to count filled fields recursively or flat
    for (const key in data) {
       const val = data[key];
       if (Array.isArray(val) && val.length > 0) filled++;
       else if (typeof val === 'string' && val.trim() !== '') filled++;
       else if (typeof val === 'number' && val > 0) filled++; // Check > 0 for sliders/numbers
       else if (typeof val === 'boolean' && val === true) filled++; // Booleans like consent
    }
    // Simple percentage clamp
    return Math.min(100, Math.round((filled / totalFields) * 100));
  };

  // Specific calculator for Personal Info to handle required fields and custom profession logic
  const calculatePersonalProgress = (data: PersonalInfoData) => {
    let count = 0;
    const requiredKeys: (keyof PersonalInfoData)[] = ['fullName', 'contactNumber', 'email', 'dob', 'gender', 'city', 'country'];
    
    // Check standard fields
    requiredKeys.forEach(key => {
        if (data[key] && data[key].trim().length > 0) count++;
    });

    // Check Profession (Combined logic to avoid double counting "Other" + "Other Profession")
    if (data.profession && data.profession.trim() !== '') {
        if (data.profession === 'Other') {
            if (data.otherProfession && data.otherProfession.trim().length > 0) count++;
        } else {
            count++;
        }
    }

    // Total required fields is 8 (7 standard + 1 profession)
    return Math.min(100, Math.round((count / 8) * 100));
  };

  const progress = {
    personal: calculatePersonalProgress(personalInfo),
    fitness: calculateProgress(fitnessData, 23),
    nutrition: calculateProgress(nutritionData, 20),
    health: calculateProgress(healthData, 6),
  };

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    if (tab === 'home') setCurrentView('dashboard');
    else if (tab === 'settings') setCurrentView('settings');
    else setCurrentView('dashboard');
  };

  const handleAssessmentOption = (option: string) => {
    if (option === 'nutrition') setCurrentView('food-preferences');
    else if (option === 'personal') setCurrentView('personal-info');
    else if (option === 'fitness') setCurrentView('fitness-assessment');
    else if (option === 'health') setCurrentView('health-assessment');
  };

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'settings':
        return <Settings onEditAssessment={() => setCurrentView('assessment-menu')} />;
      case 'assessment-menu':
        return (
          <AssessmentMenu 
            onBack={() => setCurrentView('settings')} 
            onSelectOption={handleAssessmentOption}
            onViewSummary={() => setCurrentView('assessment-summary')}
            progress={progress}
          />
        );
      case 'personal-info':
        return (
          <PersonalInformationEdit 
            initialData={personalInfo}
            onBack={() => setCurrentView('assessment-menu')} 
            onSave={(data) => { setPersonalInfo(data); setCurrentView('assessment-menu'); }} 
          />
        );
      case 'fitness-assessment':
        return (
          <FitnessAssessment 
            initialData={fitnessData}
            onBack={() => setCurrentView('assessment-menu')} 
            onSave={(data) => { setFitnessData(data); setCurrentView('assessment-menu'); }} 
          />
        );
      case 'health-assessment':
        return (
          <HealthAssessment 
            initialData={healthData}
            onBack={() => setCurrentView('assessment-menu')} 
            onSave={(data) => { setHealthData(data); setCurrentView('assessment-menu'); }} 
          />
        );
      case 'food-preferences':
        return (
          <FoodPreferencesEdit 
            initialData={nutritionData}
            onBack={() => setCurrentView('assessment-menu')} 
            onSave={(data) => { setNutritionData(data); setCurrentView('assessment-menu'); }} 
          />
        );
      case 'assessment-summary':
        return (
          <AssessmentSummary 
            onBack={() => setCurrentView('assessment-menu')}
            personal={personalInfo}
            fitness={fitnessData}
            nutrition={nutritionData}
            health={healthData}
          />
        );
      default:
        return <Dashboard />;
    }
  };

  return (
    <Layout activeTab={activeTab} onTabChange={handleTabChange}>
      {renderView()}
    </Layout>
  );
};

export default App;
