import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import { IntegrationsController } from './integrations.controller';
import { IntegrationsService } from './integrations.service';
import { IntegrationsConsumer } from './integrations.consumer';

// Processors
import { GarminProcessor } from './processors/garmin.processor';
import { FitbitProcessor } from './processors/fitbit.processor';
import { WhoopProcessor } from './processors/whoop.processor';
import { OuraProcessor } from './processors/oura.processor';
import { StravaProcessor } from './processors/strava.processor';
import { PolarProcessor } from './processors/polar.processor';

@Module({
  imports: [
    // Register the BullMQ queue
    BullModule.registerQueue({
      name: 'integrations-sync',
      // In a real app, Redis connection is usually configured at the root module, 
      // but can be overridden here if needed.
    }),
  ],
  controllers: [IntegrationsController],
  providers: [
    IntegrationsService,
    IntegrationsConsumer,
    GarminProcessor,
    FitbitProcessor,
    WhoopProcessor,
    OuraProcessor,
    StravaProcessor,
    PolarProcessor,
  ],
  exports: [IntegrationsService],
})
export class IntegrationsModule {}
