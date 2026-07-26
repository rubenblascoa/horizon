import { Injectable, Logger } from '@nestjs/common';
import { IntegrationProcessor, Integration, HealthSnapshot } from '../interfaces/integration-processor.interface';

@Injectable()
export class OuraProcessor implements IntegrationProcessor {
  private readonly logger = new Logger(OuraProcessor.name);

  async sync(integration: Integration): Promise<HealthSnapshot[]> {
    this.logger.log(`Syncing Oura data for integration ${integration.id}`);
    
    return [
      {
        timestamp: new Date(),
        source: 'oura',
        metrics: {
          readinessScore: 92,
          sleepScore: 88,
          temperatureDeviation: 0.1
        }
      }
    ];
  }
}
