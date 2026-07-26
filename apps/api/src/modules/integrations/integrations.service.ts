import { Injectable, Logger, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq';
import { Integration, HealthSnapshot } from './interfaces/integration-processor.interface';
import { ConnectIntegrationDto } from './dto/integration.dto';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class IntegrationsService {
  private readonly logger = new Logger(IntegrationsService.name);
  
  // In-memory store for demonstration purposes. In a real app, use a database repository.
  private readonly integrations: Map<string, Integration> = new Map();

  constructor(
    @InjectQueue('integrations-sync') private readonly syncQueue: Queue
  ) {}

  async getIntegrations(userId: string): Promise<Integration[]> {
    return Array.from(this.integrations.values()).filter(i => i.userId === userId);
  }

  async getIntegrationStatus(id: string, userId: string): Promise<Integration> {
    const integration = this.integrations.get(id);
    if (!integration || integration.userId !== userId) {
      throw new NotFoundException('Integration not found');
    }
    return integration;
  }

  async connectIntegration(userId: string, dto: ConnectIntegrationDto): Promise<Integration> {
    // Check if already connected
    const existing = Array.from(this.integrations.values()).find(
      i => i.userId === userId && i.provider === dto.provider
    );
    
    if (existing) {
      throw new BadRequestException('Integration already connected');
    }

    // Process OAuth code and get tokens (mocked here)
    const newIntegration: Integration = {
      id: uuidv4(),
      userId,
      provider: dto.provider,
      accessToken: 'mock_access_token',
      refreshToken: 'mock_refresh_token',
      status: 'connected',
    };

    this.integrations.set(newIntegration.id, newIntegration);
    
    // Trigger initial sync
    await this.syncIntegration(newIntegration.id, userId);

    return newIntegration;
  }

  async disconnectIntegration(id: string, userId: string): Promise<void> {
    const integration = await this.getIntegrationStatus(id, userId);
    
    // Optional: Call provider API to revoke token here
    
    this.integrations.delete(id);
    this.logger.log(`Disconnected integration ${id} for user ${userId}`);
  }

  async syncIntegration(id: string, userId: string): Promise<void> {
    const integration = await this.getIntegrationStatus(id, userId);
    
    // Update status
    integration.status = 'syncing';
    this.integrations.set(id, integration);

    // Add to BullMQ queue for background processing
    await this.syncQueue.add('sync', {
      integrationId: id,
      userId
    }, {
      attempts: 3,
      backoff: {
        type: 'exponential',
        delay: 1000
      }
    });

    this.logger.log(`Added sync job for integration ${id} to queue`);
  }

  // Used by the worker
  async getIntegrationById(id: string): Promise<Integration | undefined> {
    return this.integrations.get(id);
  }

  // Used by the worker
  async updateIntegrationStatus(id: string, status: Integration['status'], lastSyncAt?: Date): Promise<void> {
    const integration = this.integrations.get(id);
    if (integration) {
      integration.status = status;
      if (lastSyncAt) {
        integration.lastSyncAt = lastSyncAt;
      }
      this.integrations.set(id, integration);
    }
  }
}
