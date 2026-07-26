import { createOpenAI } from '@ai-sdk/openai';
import { LanguageModel } from 'ai';

export function createOpenAIProvider(modelId?: string): LanguageModel {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) throw new Error('OPENAI_API_KEY is not set');

  const openai = createOpenAI({ apiKey });
  return openai(modelId || 'gpt-4-turbo');
}
