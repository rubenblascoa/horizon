import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { Logger } from '@nestjs/common';

@Processor('send-notification')
export class SendNotificationProcessor extends WorkerHost {
  private readonly logger = new Logger(SendNotificationProcessor.name);

  async process(job: Job<any, any, string>): Promise<any> {
    this.logger.log(`Processing job ${job.id} for sending notification...`);
    try {
      this.logger.debug(`Data: ${JSON.stringify(job.data)}`);
      // Logic for push notifications, emails, SMS, etc.
      return { success: true, message: 'Notification sent' };
    } catch (error) {
      this.logger.error(`Failed to send notification for job ${job.id}:`, error);
      throw error;
    }
  }
}
