import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { Logger } from '@nestjs/common';

@Processor('export-data')
export class ExportDataProcessor extends WorkerHost {
  private readonly logger = new Logger(ExportDataProcessor.name);

  async process(job: Job<any, any, string>): Promise<any> {
    this.logger.log(`Processing job ${job.id} for data export...`);
    try {
      this.logger.debug(`Data: ${JSON.stringify(job.data)}`);
      // Logic for exporting data (CSV/PDF) and generating a downloadable link
      return { success: true, message: 'Export completed', downloadUrl: 'http://example.com/export.csv' };
    } catch (error) {
      this.logger.error(`Failed to export data for job ${job.id}:`, error);
      throw error;
    }
  }
}
