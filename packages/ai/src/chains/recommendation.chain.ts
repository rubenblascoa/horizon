import { generateObject } from 'ai';
import { z } from 'zod';
import { getAIModel } from '../providers/factory';
import { RECOMMENDATION_PROMPT } from '../prompts';
import { RecommendationResult } from '@horizon/types';

const recommendationSchema = z.object({
  recommendations: z.array(z.object({
    title: z.string(),
    description: z.string(),
    reasoning: z.string(),
    impact: z.enum(['low', 'medium', 'high']),
    effort: z.enum(['low', 'medium', 'high']),
    category: z.enum(['sleep', 'activity', 'stress', 'workload', 'general'])
  }))
});

export async function runRecommendationChain(contextData: any): Promise<RecommendationResult[]> {
  const model = getAIModel();
  const prompt = RECOMMENDATION_PROMPT(JSON.stringify(contextData, null, 2));
  
  const { object } = await generateObject({
    model,
    schema: recommendationSchema,
    prompt
  });
  
  return object.recommendations as RecommendationResult[];
}
