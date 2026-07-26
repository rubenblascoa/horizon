import { createAnthropic } from '@ai-sdk/anthropic';
import { LanguageModel } from 'ai';

export function createAnthropicProvider(modelId?: string): LanguageModel {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) throw new Error('ANTHROPIC_API_KEY is not set');

  const anthropic = createAnthropic({ apiKey });
  return anthropic(modelId || 'claude-3-opus-20240229');
}
