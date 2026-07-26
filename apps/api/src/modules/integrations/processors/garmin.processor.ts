import { Injectable, Logger } from '@nestjs/common';
import { IntegrationProcessor, Integration, HealthSnapshot } from '../interfaces/integration-processor.interface';

@Injectable()
export class GarminProcessor implements IntegrationProcessor {
  private readonly logger = new Logger(GarminProcessor.name);

  async sync(integration: Integration): Promise<HealthSnapshot[]> {
    this.logger.log(`Syncing Garmin data for integration ${integration.id}`);
    
    // Simulate API call to Garmin
    return [
      {
        timestamp: new Date(),
        source: 'garmin',
        metrics: {
          heartRate: 65,
          steps: 10500,
          caloriesBurned: 2400
        }
      }
    ];
  }
}
