import { Injectable, Logger } from '@nestjs/common';
import { IntegrationProcessor, Integration, HealthSnapshot } from '../interfaces/integration-processor.interface';

@Injectable()
export class PolarProcessor implements IntegrationProcessor {
  private readonly logger = new Logger(PolarProcessor.name);

  async sync(integration: Integration): Promise<HealthSnapshot[]> {
    this.logger.log(`Syncing Polar data for integration ${integration.id}`);
    
    return [
      {
        timestamp: new Date(),
        source: 'polar',
        metrics: {
          heartRate: 62,
          trainingLoad: 120,
          caloriesBurned: 1500
        }
      }
    ];
  }
}
