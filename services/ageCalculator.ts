
import { UserHealthData, HealthStatus, AgeContributor } from '../types';

export const calculateBioAge = (
  chronoAge: number, 
  m: any
): UserHealthData => {
  // Use nullish coalescing to allow 0 values
  const memoryScore = m.memoryScore ?? 0;
  const reactionTime = m.reactionTime ?? 0;
  const rhr = m.rhr ?? 0;
  const hrv = m.hrv ?? 0;
  const bodyFat = m.bodyFat ?? 0;
  const steps = m.steps ?? 0;

  // Logic handles 0s gracefully (albeit producing "mock" results)
  const mentalAgeValue = Math.max(18, chronoAge - (memoryScore > 80 ? 3 : 0) + (reactionTime > 250 ? 2 : 0));
  const heartAgeValue = chronoAge + (rhr > 70 ? 2 : 0) - (hrv > 50 ? 1 : 0);
  const metabolicAgeValue = chronoAge - (steps > 8000 ? 1 : 0) + (bodyFat > 25 ? 3 : 0);

  const contributors: AgeContributor[] = [
    {
      id: 'mental',
      label: 'Mental Age',
      age: Math.round(mentalAgeValue * 10) / 10,
      deltaLabel: `${Math.abs(Math.round(chronoAge - mentalAgeValue))}y ${mentalAgeValue < chronoAge ? 'younger' : 'older'}`,
      trend: mentalAgeValue < chronoAge ? 'down' : 'up',
      icon: '🧠',
      status: mentalAgeValue < chronoAge ? HealthStatus.OPTIMAL : HealthStatus.AVERAGE,
      insight: 'Practice memory games 10 mins daily and ensure 7-8 hours of quality sleep.',
      subMetrics: [
        { label: 'Reaction', value: `${reactionTime}ms` },
        { label: 'Memory', value: `${memoryScore}%` },
        { label: 'Focus', value: '0/10' }
      ]
    },
    {
      id: 'heart',
      label: 'Heart Age',
      age: Math.round(heartAgeValue * 10) / 10,
      deltaLabel: `${Math.abs(Math.round(chronoAge - heartAgeValue))}y ${heartAgeValue < chronoAge ? 'younger' : 'older'}`,
      trend: heartAgeValue < chronoAge ? 'down' : 'up',
      icon: '❤️',
      status: heartAgeValue < chronoAge ? HealthStatus.OPTIMAL : HealthStatus.AVERAGE,
      insight: 'Your resting HR is excellent! Consider adding 15 mins of cardio 3x weekly.',
      subMetrics: [
        { label: 'HR', value: `${rhr}bpm` },
        { label: 'BP', value: `${m.systolicBP || 0}/${m.diastolicBP || 0}` },
        { label: 'HRV', value: `${hrv}ms` }
      ]
    },
    {
      id: 'metabolic',
      label: 'Metabolic Age',
      age: Math.round(metabolicAgeValue * 10) / 10,
      deltaLabel: `${Math.abs(Math.round(chronoAge - metabolicAgeValue))}y ${metabolicAgeValue < chronoAge ? 'younger' : 'older'}`,
      trend: metabolicAgeValue < chronoAge ? 'down' : 'up',
      icon: '⚡',
      status: metabolicAgeValue < chronoAge ? HealthStatus.OPTIMAL : HealthStatus.AVERAGE,
      insight: 'Increase protein intake by 20g daily and add resistance training 2x weekly.',
      subMetrics: [
        { label: 'Body Fat', value: `${bodyFat}%` },
        { label: 'Muscle', value: '0kg' },
        { label: 'BMR', value: '0kcal' }
      ]
    }
  ];

  const avgBioAge = contributors.reduce((acc, c) => acc + c.age, 0) / contributors.length;
  // Calculate a mock vitality score based on delta
  const vitalityScore = Math.round(Math.max(0, 100 - (avgBioAge - chronoAge) * 5));

  return {
    chronologicalAge: chronoAge,
    biologicalAge: Math.round(avgBioAge * 10) / 10,
    healthVitalityScore: vitalityScore,
    metrics: {
      steps: steps,
      stepsGoal: 10000,
      sleep: m.sleep ?? 0,
      sleepGoal: 8.0,
      hydration: m.hydration ?? 0,
      hydrationGoal: 2.5,
      rhr: rhr,
      hrv: hrv,
      bodyFat: bodyFat,
      muscleMass: '0kg',
      bmr: '0kcal',
      systolicBP: m.systolicBP ?? 0,
      diastolicBP: m.diastolicBP ?? 0,
      reactionTime: reactionTime,
      memoryScore: memoryScore,
    },
    contributors
  };
};
