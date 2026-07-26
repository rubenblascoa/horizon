import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Logger } from '@nestjs/common';
import { Job } from 'bullmq';
import { IntegrationsService } from './integrations.service';
import { GarminProcessor } from './processors/garmin.processor';
import { FitbitProcessor } from './processors/fitbit.processor';
import { WhoopProcessor } from './processors/whoop.processor';
import { OuraProcessor } from './processors/oura.processor';
import { StravaProcessor } from './processors/strava.processor';
import { PolarProcessor } from './processors/polar.processor';
import { IntegrationProcessor } from './interfaces/integration-processor.interface';

@Processor('integrations-sync')
export class IntegrationsConsumer extends WorkerHost {
  private readonly logger = new Logger(IntegrationsConsumer.name);
  private processors: Record<string, IntegrationProcessor>;

  constructor(
    private readonly integrationsService: IntegrationsService,
    private readonly garminProcessor: GarminProcessor,
    private readonly fitbitProcessor: FitbitProcessor,
    private readonly whoopProcessor: WhoopProcessor,
    private readonly ouraProcessor: OuraProcessor,
    private readonly stravaProcessor: StravaProcessor,
    private readonly polarProcessor: PolarProcessor,
  ) {
    super();
    this.processors = {
      garmin: this.garminProcessor,
      fitbit: this.fitbitProcessor,
      whoop: this.whoopProcessor,
      oura: this.ouraProcessor,
      strava: this.stravaProcessor,
      polar: this.polarProcessor,
    };
  }

  async process(job: Job<{ integrationId: string; userId: string }, any, string>): Promise<any> {
    const { integrationId, userId } = job.data;
    this.logger.log(`Processing sync job for integration ${integrationId}`);

    const integration = await this.integrationsService.getIntegrationById(integrationId);
    
    if (!integration) {
      this.logger.warn(`Integration ${integrationId} not found. Skipping.`);
      return;
    }

    const processor = this.processors[integration.provider];
    
    if (!processor) {
      this.logger.error(`No processor found for provider ${integration.provider}`);
      await this.integrationsService.updateIntegrationStatus(integrationId, 'error');
      throw new Error(`Unsupported provider ${integration.provider}`);
    }

    try {
      const data = await processor.sync(integration);
      this.logger.log(`Successfully synced ${data.length} snapshots for integration ${integrationId}`);
      
      // Here you would typically save the data to a database
      
      await this.integrationsService.updateIntegrationStatus(integrationId, 'connected', new Date());
      return data;
    } catch (error) {
      this.logger.error(`Failed to sync integration ${integrationId}: ${error.message}`, error.stack);
      await this.integrationsService.updateIntegrationStatus(integrationId, 'error');
      throw error;
    }
  }
}
