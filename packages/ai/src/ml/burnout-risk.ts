export interface BurnoutRiskInput {
  recentSleepQuality: number[]; 
  recentHRV: number[]; 
  recentStressLevel: number[]; 
  recentWorkloadScore: number[]; 
  recentEnergyLevel: number[]; 
  recentRecoveryScore: number[]; 
  historicalBaseline: {
    avgSleepQuality: number;
    avgHRV: number;
    avgStressLevel: number;
    avgEnergyLevel: number;
    avgRecoveryScore: number;
  };
}

export interface BurnoutRiskScore {
  score: number; 
  level: 'VERY_LOW' | 'LOW' | 'MODERATE' | 'HIGH' | 'VERY_HIGH';
  confidence: number; 
  primaryFactors: string[];
  trend: 'IMPROVING' | 'STABLE' | 'WORSENING';
  weeklyProjection: number[]; 
}

function average(arr: number[]): number {
  if (arr.length === 0) return 0;
  return arr.reduce((a, b) => a + b, 0) / arr.length;
}

export function calculateBurnoutRisk(input: BurnoutRiskInput): BurnoutRiskScore {
  const avgSleep = average(input.recentSleepQuality);
  const avgHRV = average(input.recentHRV);
  const avgStress = average(input.recentStressLevel);
  const avgWorkload = average(input.recentWorkloadScore);
  const avgEnergy = average(input.recentEnergyLevel);
  const avgRecovery = average(input.recentRecoveryScore);

  let score = 0;
  const factors: string[] = [];

  // Sleep Quality (20%) - lower is worse risk
  const sleepRisk = 1 - (avgSleep / 100);
  score += sleepRisk * 0.20;
  if (sleepRisk > 0.6) factors.push('Poor sleep quality');

  // HRV Deviation (25%) - lower than baseline is worse
  const hrvRatio = input.historicalBaseline.avgHRV ? avgHRV / input.historicalBaseline.avgHRV : 1;
  const hrvRisk = Math.max(0, 1 - hrvRatio); 
  score += Math.min(hrvRisk, 1) * 0.25;
  if (hrvRatio < 0.8) factors.push('Declining HRV');

  // Stress Level (20%) - higher is worse risk
  const stressRisk = avgStress / 100;
  score += stressRisk * 0.20;
  if (stressRisk > 0.7) factors.push('High sustained stress');

  // Workload (15%) - higher is worse risk
  const workloadRisk = avgWorkload / 100;
  score += workloadRisk * 0.15;
  if (workloadRisk > 0.8) factors.push('Excessive workload');

  // Energy Deviation (10%) - lower than baseline is worse
  const energyRatio = input.historicalBaseline.avgEnergyLevel ? avgEnergy / input.historicalBaseline.avgEnergyLevel : 1;
  const energyRisk = Math.max(0, 1 - energyRatio);
  score += Math.min(energyRisk, 1) * 0.10;
  if (energyRatio < 0.7) factors.push('Dropping energy levels');

  // Recovery Score (10%) - lower is worse
  const recoveryRisk = 1 - (avgRecovery / 100);
  score += recoveryRisk * 0.10;
  if (recoveryRisk > 0.6) factors.push('Inadequate recovery');

  score = Math.max(0, Math.min(1, score));

  let level: BurnoutRiskScore['level'] = 'VERY_LOW';
  if (score > 0.8) level = 'VERY_HIGH';
  else if (score > 0.6) level = 'HIGH';
  else if (score > 0.4) level = 'MODERATE';
  else if (score > 0.2) level = 'LOW';

  const confidence = Math.min(
    input.recentSleepQuality.length,
    input.recentHRV.length,
    input.recentStressLevel.length
  ) / 14; 

  const trend = 'STABLE'; 
  const weeklyProjection = Array(7).fill(score); 

  return {
    score,
    level,
    confidence: Math.max(0, Math.min(1, confidence)),
    primaryFactors: factors,
    trend,
    weeklyProjection,
  };
}
