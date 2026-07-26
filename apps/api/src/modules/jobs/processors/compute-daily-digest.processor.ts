import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { Logger } from '@nestjs/common';

@Processor('compute-daily-digest')
export class ComputeDailyDigestProcessor extends WorkerHost {
  private readonly logger = new Logger(ComputeDailyDigestProcessor.name);

  async process(job: Job<any, any, string>): Promise<any> {
    this.logger.log(`Processing job ${job.id} for computing daily digest...`);
    try {
      this.logger.debug(`Data: ${JSON.stringify(job.data)}`);
      // Logic to compute and bundle a daily digest email or notification for users
      return { success: true, message: 'Daily digest computed' };
    } catch (error) {
      this.logger.error(`Failed to compute daily digest for job ${job.id}:`, error);
      throw error;
    }
  }
}
