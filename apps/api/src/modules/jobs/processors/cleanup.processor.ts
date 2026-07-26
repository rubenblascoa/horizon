import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { Logger } from '@nestjs/common';

@Processor('cleanup')
export class CleanupProcessor extends WorkerHost {
  private readonly logger = new Logger(CleanupProcessor.name);

  async process(job: Job<any, any, string>): Promise<any> {
    this.logger.log(`Processing job ${job.id} for cleanup...`);
    try {
      this.logger.debug(`Data: ${JSON.stringify(job.data)}`);
      // Background cleanup jobs, eg pruning soft-deleted data, stale cache, old logs
      return { success: true, message: 'Cleanup completed' };
    } catch (error) {
      this.logger.error(`Failed to cleanup for job ${job.id}:`, error);
      throw error;
    }
  }
}
