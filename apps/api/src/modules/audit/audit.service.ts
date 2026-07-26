import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service'; // Assuming standard location

export interface AuditLogDto {
  action: string;
  resource: string;
  resourceId: string;
  userId: string;
  metadata?: Record<string, any>;
}

@Injectable()
export class AuditService {
  private readonly logger = new Logger(AuditService.name);

  constructor(private prisma: PrismaService) {}

  async log(data: AuditLogDto): Promise<void> {
    try {
      await this.prisma.auditLog.create({
        data: {
          action: data.action,
          resource: data.resource,
          resourceId: data.resourceId,
          userId: data.userId,
          metadata: data.metadata || {},
        },
      });
      this.logger.log(`Audit log created: ${data.action} on ${data.resource}/${data.resourceId} by ${data.userId}`);
    } catch (error) {
      this.logger.error(`Failed to create audit log: ${error.message}`, error.stack);
    }
  }
}
