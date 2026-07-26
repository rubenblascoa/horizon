import { generateText } from 'ai';
import { getAIModel } from '../providers/factory';
import { PREDICTION_EXPLANATION_PROMPT } from '../prompts';
import { BurnoutRiskScore } from '../ml/burnout-risk';

export async function runPredictionExplanationChain(score: BurnoutRiskScore, patterns: any): Promise<string> {
  const model = getAIModel();
  const prompt = PREDICTION_EXPLANATION_PROMPT(score.score, JSON.stringify(patterns));
  
  const { text } = await generateText({
    model,
    prompt
  });
  
  return text;
}
