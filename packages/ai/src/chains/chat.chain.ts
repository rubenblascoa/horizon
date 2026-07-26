import { streamText } from 'ai';
import { getAIModel } from '../providers/factory';
import { CHAT_SYSTEM_PROMPT } from '../prompts';
import { ChatContext } from '@horizon/types';

export async function runChatChain(messages: any[], context: ChatContext) {
  const model = getAIModel();
  const systemPrompt = CHAT_SYSTEM_PROMPT(JSON.stringify(context, null, 2));
  
  const result = await streamText({
    model,
    system: systemPrompt,
    messages
  });
  
  return result.toDataStreamResponse();
}
