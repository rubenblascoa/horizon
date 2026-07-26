import { createOpenAI } from '@ai-sdk/openai';
import { LanguageModel } from 'ai';

export function createOpenRouterProvider(modelId?: string): LanguageModel {
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) throw new Error('OPENROUTER_API_KEY is not set');

  const openrouter = createOpenAI({
    baseURL: 'https://openrouter.ai/api/v1',
    apiKey,
  });
  return openrouter(modelId || 'anthropic/claude-3-opus');
}
