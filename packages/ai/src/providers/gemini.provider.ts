import { createGoogleGenerativeAI } from '@ai-sdk/google';
import { LanguageModel } from 'ai';

export function createGeminiProvider(modelId?: string): LanguageModel {
  const apiKey = process.env.GOOGLE_API_KEY;
  if (!apiKey) throw new Error('GOOGLE_API_KEY is not set');

  const google = createGoogleGenerativeAI({ apiKey });
  return google(modelId || 'gemini-1.5-pro');
}
