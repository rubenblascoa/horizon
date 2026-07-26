import { MetricType } from './health.types';

export type AIProvider = 'openai' | 'anthropic' | 'gemini' | 'openrouter' | 'groq' | 'mistral' | 'ollama';

export interface AIMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export interface Pattern {
  name: string;
  frequency: 'daily' | 'weekly' | 'monthly';
  description: string;
  metrics: MetricType[];
  confidence: number;
}

export interface Anomaly {
  date: Date;
  metricType: MetricType;
  observed: number;
  expected: number;
  zScore: number;
  severity: 'low' | 'medium' | 'high';
}

export interface SeasonalityInfo {
  dailyEffects: Record<string, number>;
  weeklyEffects: Record<string, number>;
}

export interface PatternAnalysis {
  patterns: Pattern[];
  anomalies: Anomaly[];
  seasonality: SeasonalityInfo;
  dominantFactors: string[];
}

export interface PredictionResult {
  score: number;
  confidence: number;
  primaryFactors: string[];
  explanation: string;
  lowerBound: number;
  upperBound: number;
}

export interface RecommendationResult {
  title: string;
  description: string;
  reasoning: string;
  impact: 'low' | 'medium' | 'high';
  effort: 'low' | 'medium' | 'high';
  category: 'sleep' | 'activity' | 'stress' | 'workload' | 'general';
}

export interface ChatContext {
  userId: string;
  recentMetrics: Record<MetricType, number>;
  activeAnomalies: Anomaly[];
  currentRiskLevel: string;
  userPreferences: Record<string, any>;
}
