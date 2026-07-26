import { Injectable, Logger } from '@nestjs/common';
import { IntegrationProcessor, Integration, HealthSnapshot } from '../interfaces/integration-processor.interface';

@Injectable()
export class WhoopProcessor implements IntegrationProcessor {
  private readonly logger = new Logger(WhoopProcessor.name);

  async sync(integration: Integration): Promise<HealthSnapshot[]> {
    this.logger.log(`Syncing Whoop data for integration ${integration.id}`);
    
    return [
      {
        timestamp: new Date(),
        source: 'whoop',
        metrics: {
          recoveryScore: 85,
          strain: 14.5,
          sleepDuration: 450
        }
      }
    ];
  }
}
