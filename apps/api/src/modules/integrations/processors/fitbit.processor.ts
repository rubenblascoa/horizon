import { Injectable, Logger } from '@nestjs/common';
import { IntegrationProcessor, Integration, HealthSnapshot } from '../interfaces/integration-processor.interface';

@Injectable()
export class FitbitProcessor implements IntegrationProcessor {
  private readonly logger = new Logger(FitbitProcessor.name);

  async sync(integration: Integration): Promise<HealthSnapshot[]> {
    this.logger.log(`Syncing Fitbit data for integration ${integration.id}`);
    
    return [
      {
        timestamp: new Date(),
        source: 'fitbit',
        metrics: {
          heartRate: 70,
          steps: 8000,
          sleepDuration: 420 // 7 hours in minutes
        }
      }
    ];
  }
}
