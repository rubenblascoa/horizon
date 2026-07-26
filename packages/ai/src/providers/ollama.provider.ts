import { createOpenAI } from '@ai-sdk/openai';
import { LanguageModel } from 'ai';

export function createOllamaProvider(modelId?: string): LanguageModel {
  const baseURL = process.env.OLLAMA_BASE_URL || 'http://localhost:11434/v1';

  const ollama = createOpenAI({
    baseURL,
    apiKey: 'ollama', // Ollama doesn't require an API key but the SDK might
  });
  return ollama(modelId || 'llama3');
}
