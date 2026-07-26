import { Injectable, Logger } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq';

@Injectable()
export class ExportsService {
  private readonly logger = new Logger(ExportsService.name);

  constructor(@InjectQueue('export-data') private exportQueue: Queue) {}

  async queueGdprExport(userId: string): Promise<{ jobId: string }> {
    this.logger.log(`Queueing GDPR export job for user: ${userId}`);
    const job = await this.exportQueue.add('export-gdpr', { userId });
    return { jobId: job.id };
  }
}
