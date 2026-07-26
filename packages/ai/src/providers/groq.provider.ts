import { createGroq } from '@ai-sdk/groq';
import { LanguageModel } from 'ai';

export function createGroqProvider(modelId?: string): LanguageModel {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) throw new Error('GROQ_API_KEY is not set');

  const groq = createGroq({ apiKey });
  return groq(modelId || 'llama3-70b-8192');
}
