import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import { SyncIntegrationProcessor } from './processors/sync-integration.processor';
import { GeneratePredictionsProcessor } from './processors/generate-predictions.processor';
import { GenerateInsightsProcessor } from './processors/generate-insights.processor';
import { ComputeDailyDigestProcessor } from './processors/compute-daily-digest.processor';
import { SendNotificationProcessor } from './processors/send-notification.processor';
import { ExportDataProcessor } from './processors/export-data.processor';
import { CleanupProcessor } from './processors/cleanup.processor';

@Module({
  imports: [
    BullModule.registerQueue({
      name: 'sync-integration',
    }),
    BullModule.registerQueue({
      name: 'generate-predictions',
    }),
    BullModule.registerQueue({
      name: 'generate-insights',
    }),
    BullModule.registerQueue({
      name: 'compute-daily-digest',
    }),
    BullModule.registerQueue({
      name: 'send-notification',
    }),
    BullModule.registerQueue({
      name: 'export-data',
    }),
    BullModule.registerQueue({
      name: 'cleanup',
    }),
  ],
  providers: [
    SyncIntegrationProcessor,
    GeneratePredictionsProcessor,
    GenerateInsightsProcessor,
    ComputeDailyDigestProcessor,
    SendNotificationProcessor,
    ExportDataProcessor,
    CleanupProcessor,
  ],
})
export class JobsModule {}
