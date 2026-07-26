import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateSnapshotDto, BatchCreateSnapshotDto } from './health.dto';

@Injectable()
export class HealthService {
  constructor(private prisma: PrismaService) {}

  async ingestSnapshot(userId: string, data: CreateSnapshotDto) {
    return this.prisma.healthSnapshot.create({
      data: {
        userId,
        ...data,
      },
    });
  }

  async batchIngest(userId: string, data: BatchCreateSnapshotDto) {
    return this.prisma.healthSnapshot.createMany({
      data: data.snapshots.map(s => ({ userId, ...s })),
    });
  }

  async getSnapshots(userId: string, skip: number, take: number) {
    return this.prisma.healthSnapshot.findMany({
      where: { userId },
      skip,
      take,
      orderBy: { timestamp: 'desc' },
    });
  }

  async getMetricHistory(userId: string, type: string) {
    const snapshots = await this.prisma.healthSnapshot.findMany({
      where: { userId },
      orderBy: { timestamp: 'asc' },
    });
    return snapshots.map(s => ({ timestamp: s.timestamp, value: s[type] }));
  }

  async getDailyDigest(userId: string, date: string) {
    const start = new Date(date);
    start.setHours(0, 0, 0, 0);
    const end = new Date(date);
    end.setHours(23, 59, 59, 999);

    return this.prisma.healthSnapshot.findMany({
      where: {
        userId,
        timestamp: { gte: start, lte: end },
      },
    });
  }

  async getDigestRange(userId: string, startDate: string, endDate: string) {
    return this.prisma.healthSnapshot.findMany({
      where: {
        userId,
        timestamp: {
          gte: new Date(startDate),
          lte: new Date(endDate),
        },
      },
      orderBy: { timestamp: 'asc' },
    });
  }

  async computeDailyDigest(userId: string, date: string) {
    const digest = await this.getDailyDigest(userId, date);
    const totalSteps = digest.reduce((acc, curr) => acc + (curr.steps || 0), 0);
    const avgHeartRate = digest.reduce((acc, curr) => acc + (curr.heartRate || 0), 0) / (digest.length || 1);
    
    return {
      userId,
      date,
      totalSteps,
      avgHeartRate,
    };
  }

  async getHealthSummary(userId: string) {
    return {
      status: 'healthy',
      lastUpdated: new Date(),
    };
  }

  async deleteUserData(userId: string) {
    await this.prisma.healthSnapshot.deleteMany({ where: { userId } });
    return { success: true, message: 'GDPR right to be forgotten executed.' };
  }
}
