import { Injectable, Logger } from '@nestjs/common';
import { IntegrationProcessor, Integration, HealthSnapshot } from '../interfaces/integration-processor.interface';

@Injectable()
export class StravaProcessor implements IntegrationProcessor {
  private readonly logger = new Logger(StravaProcessor.name);

  async sync(integration: Integration): Promise<HealthSnapshot[]> {
    this.logger.log(`Syncing Strava data for integration ${integration.id}`);
    
    return [
      {
        timestamp: new Date(),
        source: 'strava',
        metrics: {
          distance: 10500, // meters
          movingTime: 3600, // seconds
          averageSpeed: 2.91
        }
      }
    ];
  }
}
