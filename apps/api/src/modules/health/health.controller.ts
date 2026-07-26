import { Controller, Post, Body, Get, Param, Query, Delete, Req } from '@nestjs/common';
import { HealthService } from './health.service';
import { CreateSnapshotDto, BatchCreateSnapshotDto } from './health.dto';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';

@ApiTags('Health')
@ApiBearerAuth()
@Controller('health')
export class HealthController {
  constructor(private readonly healthService: HealthService) {}

  @Post('snapshots')
  @ApiOperation({ summary: 'Ingest a single health snapshot' })
  async ingestSnapshot(@Req() req: any, @Body() data: CreateSnapshotDto) {
    return this.healthService.ingestSnapshot(req.user?.id || 'mock-user-id', data);
  }

  @Post('snapshots/batch')
  @ApiOperation({ summary: 'Batch ingest health snapshots' })
  async batchIngest(@Req() req: any, @Body() data: BatchCreateSnapshotDto) {
    return this.healthService.batchIngest(req.user?.id || 'mock-user-id', data);
  }

  @Get('snapshots')
  @ApiOperation({ summary: 'Get paginated health snapshots' })
  async getSnapshots(@Req() req: any, @Query('skip') skip: string, @Query('take') take: string) {
    return this.healthService.getSnapshots(req.user?.id || 'mock-user-id', Number(skip) || 0, Number(take) || 10);
  }

  @Get('metrics/:type/history')
  @ApiOperation({ summary: 'Get metric history' })
  async getMetricHistory(@Req() req: any, @Param('type') type: string) {
    return this.healthService.getMetricHistory(req.user?.id || 'mock-user-id', type);
  }

  @Get('digest/range')
  @ApiOperation({ summary: 'Get digest for a range' })
  async getDigestRange(@Req() req: any, @Query('startDate') startDate: string, @Query('endDate') endDate: string) {
    return this.healthService.getDigestRange(req.user?.id || 'mock-user-id', startDate, endDate);
  }

  @Get('digest/:date')
  @ApiOperation({ summary: 'Get daily digest' })
  async getDailyDigest(@Req() req: any, @Param('date') date: string) {
    return this.healthService.getDailyDigest(req.user?.id || 'mock-user-id', date);
  }

  @Get('summary')
  @ApiOperation({ summary: 'Get overall health summary' })
  async getHealthSummary(@Req() req: any) {
    return this.healthService.getHealthSummary(req.user?.id || 'mock-user-id');
  }

  @Delete('gdpr')
  @ApiOperation({ summary: 'Delete user data (GDPR)' })
  async deleteUserData(@Req() req: any) {
    return this.healthService.deleteUserData(req.user?.id || 'mock-user-id');
  }
}
