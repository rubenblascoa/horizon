import { generateText } from 'ai';
import { getAIModel } from '../providers/factory';
import { TREND_SUMMARY_PROMPT } from '../prompts';

export async function runTrendSummaryChain(contextData: any): Promise<string> {
  const model = getAIModel();
  const prompt = TREND_SUMMARY_PROMPT(JSON.stringify(contextData, null, 2));
  
  const { text } = await generateText({
    model,
    prompt
  });
  
  return text;
}
