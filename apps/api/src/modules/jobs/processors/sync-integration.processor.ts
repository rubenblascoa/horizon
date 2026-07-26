import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { Logger } from '@nestjs/common';

@Processor('sync-integration')
export class SyncIntegrationProcessor extends WorkerHost {
  private readonly logger = new Logger(SyncIntegrationProcessor.name);

  async process(job: Job<any, any, string>): Promise<any> {
    this.logger.log(`Processing job ${job.id} for syncing integration...`);
    // Simulated sync integration logic
    try {
      this.logger.debug(`Data: ${JSON.stringify(job.data)}`);
      // Add logic here to sync integrations (e.g. pulling from external CRM/ERP APIs)
      return { success: true, message: 'Sync completed' };
    } catch (error) {
      this.logger.error(`Failed to process sync integration job ${job.id}:`, error);
      throw error;
    }
  }
}
