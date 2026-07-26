import { generateObject } from 'ai';
import { z } from 'zod';
import { getAIModel } from '../providers/factory';
import { PATTERN_ANALYSIS_PROMPT } from '../prompts';
import { PatternAnalysis } from '@horizon/types';

const patternAnalysisSchema = z.object({
  patterns: z.array(z.object({
    name: z.string(),
    frequency: z.enum(['daily', 'weekly', 'monthly']),
    description: z.string(),
    metrics: z.array(z.enum(['SLEEP_QUALITY', 'HRV', 'STRESS_LEVEL', 'WORKLOAD', 'ENERGY_LEVEL', 'RECOVERY_SCORE'])),
    confidence: z.number().min(0).max(1)
  })),
  anomalies: z.array(z.object({
    date: z.string(),
    metricType: z.enum(['SLEEP_QUALITY', 'HRV', 'STRESS_LEVEL', 'WORKLOAD', 'ENERGY_LEVEL', 'RECOVERY_SCORE']),
    observed: z.number(),
    expected: z.number(),
    zScore: z.number(),
    severity: z.enum(['low', 'medium', 'high'])
  })),
  seasonality: z.object({
    dailyEffects: z.record(z.string(), z.number()),
    weeklyEffects: z.record(z.string(), z.number())
  }),
  dominantFactors: z.array(z.string())
});

export async function runPatternAnalysisChain(dataContext: any): Promise<PatternAnalysis> {
  const model = getAIModel();
  const prompt = PATTERN_ANALYSIS_PROMPT(JSON.stringify(dataContext, null, 2));
  
  const { object } = await generateObject({
    model,
    schema: patternAnalysisSchema,
    prompt
  });
  
  return {
    ...object,
    anomalies: object.anomalies.map(a => ({
      ...a,
      date: new Date(a.date)
    }))
  } as unknown as PatternAnalysis;
}
