import { LanguageModel } from 'ai';
import { createOpenAIProvider } from './openai.provider';
import { createAnthropicProvider } from './anthropic.provider';
import { createGeminiProvider } from './gemini.provider';
import { createGroqProvider } from './groq.provider';
import { createMistralProvider } from './mistral.provider';
import { createOpenRouterProvider } from './openrouter.provider';
import { createOllamaProvider } from './ollama.provider';

export function getAIModel(): LanguageModel {
  const provider = process.env.AI_PROVIDER || 'openai';
  const modelId = process.env.AI_MODEL;

  switch (provider.toLowerCase()) {
    case 'openai':
      return createOpenAIProvider(modelId);
    case 'anthropic':
      return createAnthropicProvider(modelId);
    case 'gemini':
      return createGeminiProvider(modelId);
    case 'groq':
      return createGroqProvider(modelId);
    case 'mistral':
      return createMistralProvider(modelId);
    case 'openrouter':
      return createOpenRouterProvider(modelId);
    case 'ollama':
      return createOllamaProvider(modelId);
    default:
      throw new Error(`Unsupported AI provider: ${provider}`);
  }
}
