import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class GoalsService {
  constructor(private prisma: PrismaService) {}

  async createGoal(userId: string, data: any) {
    return this.prisma.goal.create({
      data: {
        userId,
        ...data,
      }
    });
  }

  async getGoals(userId: string) {
    return this.prisma.goal.findMany({
      where: { userId },
    });
  }

  async getGoalById(userId: string, id: string) {
    return this.prisma.goal.findFirst({
      where: { id, userId },
      include: { progressRecords: true }
    });
  }

  async updateGoal(userId: string, id: string, data: any) {
    return this.prisma.goal.updateMany({
      where: { id, userId },
      data,
    });
  }

  async deleteGoal(userId: string, id: string) {
    return this.prisma.goal.deleteMany({
      where: { id, userId }
    });
  }

  async recordProgress(userId: string, id: string, value: number, note?: string) {
    const goal = await this.prisma.goal.findFirst({ where: { id, userId } });
    if (!goal) throw new Error("Goal not found");

    return this.prisma.goalProgress.create({
      data: {
        goalId: id,
        value,
        note,
      }
    });
  }

  async getGoalProgress(userId: string, id: string) {
    const goal = await this.prisma.goal.findFirst({ where: { id, userId } });
    if (!goal) throw new Error("Goal not found");

    return this.prisma.goalProgress.findMany({
      where: { goalId: id },
      orderBy: { createdAt: 'asc' }
    });
  }
}
