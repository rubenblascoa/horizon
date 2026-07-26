import { Module } from '@nestjs/common';
import { AuditService } from './audit.service';
import { PrismaModule } from '../../database/prisma.module'; // Assuming standard location

@Module({
  imports: [PrismaModule],
  providers: [AuditService],
  exports: [AuditService],
})
export class AuditModule {}
