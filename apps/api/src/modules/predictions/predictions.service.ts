import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class PredictionsService {
  constructor(private prisma: PrismaService) {}

  async generatePrediction(userId: string) {
    const prediction = await this.prisma.prediction.create({
      data: {
        userId,
        riskScore: Math.random() * 100,
        factors: ['High stress', 'Low sleep'],
        recommendations: ['Sleep more', 'Meditate'],
        isRead: false,
      }
    });
    return prediction;
  }

  async getPredictions(userId: string) {
    return this.prisma.prediction.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async getLatestPrediction(userId: string) {
    return this.prisma.prediction.findFirst({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async markAsRead(userId: string, id: string) {
    return this.prisma.prediction.updateMany({
      where: { id, userId },
      data: { isRead: true },
    });
  }
}
