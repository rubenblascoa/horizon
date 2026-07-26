import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class ChatService {
  constructor(private prisma: PrismaService) {}

  async createSession(userId: string, title: string) {
    return this.prisma.chatSession.create({
      data: {
        userId,
        title,
      }
    });
  }

  async getSessions(userId: string) {
    return this.prisma.chatSession.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async getMessages(userId: string, sessionId: string) {
    const session = await this.prisma.chatSession.findFirst({
      where: { id: sessionId, userId }
    });
    if (!session) throw new Error("Not found");
    
    return this.prisma.chatMessage.findMany({
      where: { sessionId },
      orderBy: { createdAt: 'asc' }
    });
  }

  async *streamChat(userId: string, sessionId: string, message: string) {
    await this.prisma.chatMessage.create({
      data: {
        sessionId,
        role: 'user',
        content: message
      }
    });

    const responseTokens = ['I', ' am', ' your', ' health', ' AI', ' assistant.'];
    let fullResponse = '';
    
    for (const token of responseTokens) {
      await new Promise(r => setTimeout(r, 100)); 
      fullResponse += token;
      yield token;
    }

    await this.prisma.chatMessage.create({
      data: {
        sessionId,
        role: 'assistant',
        content: fullResponse
      }
    });
  }

  async deleteSession(userId: string, sessionId: string) {
    return this.prisma.chatSession.deleteMany({
      where: { id: sessionId, userId }
    });
  }
}
