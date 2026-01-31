
export enum HealthStatus {
  OPTIMAL = 'OPTIMAL',
  AVERAGE = 'AVERAGE',
  AT_RISK = 'AT_RISK'
}

export interface AgeContributor {
  id: string;
  label: string;
  age: number;
  deltaLabel: string;
  trend: 'up' | 'down' | 'stable';
  insight: string;
  icon: string;
  status: HealthStatus;
  subMetrics: { label: string; value: string }[];
}

export interface UserHealthData {
  chronologicalAge: number;
  biologicalAge: number;
  healthVitalityScore: number;
  metrics: {
    steps: number;
    stepsGoal: number;
    sleep: number;
    sleepGoal: number;
    hydration: number;
    hydrationGoal: number;
    rhr: number;
    hrv: number;
    bodyFat: number;
    muscleMass: string;
    bmr: string;
    systolicBP: number;
    diastolicBP: number;
    reactionTime: number;
    memoryScore: number;
  };
  contributors: AgeContributor[];
}

// --- Assessment Interfaces ---

export interface PersonalInfoData {
  fullName: string;
  contactNumber: string;
  email: string;
  dob: string;
  gender: string;
  city: string;
  country: string;
  profession: string;
  otherProfession: string;
  officeHours: string;
}

export interface FitnessInfoData {
  goal: string;
  steps: string;
  weightHistory: string;
  activityLevel: string;
  cardio: string;
  consistency: string;
  hasBand: string;
  coachFollowUp: string;
  trackingWillingness: string;
  socialLifestyle: string;
  commitmentLevel: number;
  successVision: string;
  consent: boolean;
  sleepHours: string;
  sleepQuality: number;
  stressLevel: number;
  stressManagement: string[];
  overeatTriggers: string[];
  // Moved from Health
  weight: string;
  height: string;
  stomach: string;
  abs: string;
  hips: string;
}

export interface NutritionInfoData {
  dietTypes: string[];
  restrictions: string[];
  allergies: string[];
  cuisine: string;
  breakfastPref: string[];
  mealPref: string[];
  snackPref: string[];
  fruitPref: string[];
  dailyIntake: string[];
  nutritionalPlan: string;
  beverage: string;
  dairy: string;
  supplements: string;
  whey: string;
  doctorFoodRestriction: string;
  fruitQuantity: string;
  dryFruits: string;
  alcohol: string;
  alcoholBeverage: string;
  smoke: string;
  alcoholFreq: string;
  smokeFreq: string;
}

export interface HealthInfoData {
  hasIssues: boolean;
  issues: string[];
  hasInjuries: boolean;
  injuries: string[];
  medications: string[];
  doctorRestriction: boolean;
}
