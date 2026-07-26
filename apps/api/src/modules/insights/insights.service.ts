import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class InsightsService {
  constructor(private prisma: PrismaService) {}

  async generateInsights(userId: string) {
    return this.prisma.insight.create({
      data: {
        userId,
        title: 'New Health Pattern Detected',
        description: 'You tend to sleep less on days you have high heart rate.',
        type: 'CORRELATION',
        isPinned: false,
        isRead: false,
      }
    });
  }

  async getInsights(userId: string) {
    return this.prisma.insight.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async markAsRead(userId: string, id: string) {
    return this.prisma.insight.updateMany({
      where: { id, userId },
      data: { isRead: true },
    });
  }

  async pinInsight(userId: string, id: string, isPinned: boolean) {
    return this.prisma.insight.updateMany({
      where: { id, userId },
      data: { isPinned },
    });
  }
  
  async getInsightById(userId: string, id: string) {
    return this.prisma.insight.findFirst({
      where: { id, userId }
    });
  }
  
  async deleteInsight(userId: string, id: string) {
    return this.prisma.insight.deleteMany({
      where: { id, userId }
    });
  }
}
