import { createMistral } from '@ai-sdk/mistral';
import { LanguageModel } from 'ai';

export function createMistralProvider(modelId?: string): LanguageModel {
  const apiKey = process.env.MISTRAL_API_KEY;
  if (!apiKey) throw new Error('MISTRAL_API_KEY is not set');

  const mistral = createMistral({ apiKey });
  return mistral(modelId || 'mistral-large-latest');
}
