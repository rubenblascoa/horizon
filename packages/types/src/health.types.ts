export type MetricType = 'SLEEP_QUALITY' | 'HRV' | 'STRESS_LEVEL' | 'WORKLOAD' | 'ENERGY_LEVEL' | 'RECOVERY_SCORE';

export interface MetricValue {
  id: string;
  userId: string;
  metricType: MetricType;
  value: number;
  unit: string;
  source: string;
  confidence?: number;
  recordedAt: Date;
}

export interface DailyDigest {
  id: string;
  userId: string;
  date: Date;
  metrics: MetricValue[];
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export type BurnoutRiskLevel = 'VERY_LOW' | 'LOW' | 'MODERATE' | 'HIGH' | 'VERY_HIGH';

export type EnergyTrend = 'RISING' | 'STABLE' | 'DECLINING' | 'VOLATILE';

export interface MetricStats {
  mean: number;
  median: number;
  std: number;
  min: number;
  max: number;
  trend: EnergyTrend;
}

export interface HealthSummary {
  periodDays: 7 | 14 | 30;
  startDate: Date;
  endDate: Date;
  metrics: Record<MetricType, MetricStats>;
  overallTrend: EnergyTrend;
}
