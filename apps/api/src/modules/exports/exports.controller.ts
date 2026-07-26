import { Controller, Post, UseGuards, Req } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { ExportsService } from './exports.service';

@ApiTags('Exports')
@ApiBearerAuth()
@Controller('exports')
export class ExportsController {
  constructor(private readonly exportsService: ExportsService) {}

  @Post('gdpr')
  @ApiOperation({ summary: 'Request GDPR data export' })
  @ApiResponse({ status: 202, description: 'Export job queued successfully.' })
  async requestGdprExport(@Req() req: any) {
    const userId = req.user?.id || 'anonymous'; // Replace with actual user extraction
    return this.exportsService.queueGdprExport(userId);
  }
}
