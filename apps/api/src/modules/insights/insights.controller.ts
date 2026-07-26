import { Controller, Get, Post, Patch, Delete, Param, Body, Req } from '@nestjs/common';
import { InsightsService } from './insights.service';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';

@ApiTags('Insights')
@ApiBearerAuth()
@Controller('insights')
export class InsightsController {
  constructor(private readonly insightsService: InsightsService) {}

  @Post('generate')
  @ApiOperation({ summary: 'Generate new insights' })
  async generateInsights(@Req() req: any) {
    return this.insightsService.generateInsights(req.user?.id || 'mock-user-id');
  }

  @Get()
  @ApiOperation({ summary: 'Get all insights' })
  async getInsights(@Req() req: any) {
    return this.insightsService.getInsights(req.user?.id || 'mock-user-id');
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get insight by ID' })
  async getInsightById(@Req() req: any, @Param('id') id: string) {
    return this.insightsService.getInsightById(req.user?.id || 'mock-user-id', id);
  }

  @Patch(':id/read')
  @ApiOperation({ summary: 'Mark insight as read' })
  async markAsRead(@Req() req: any, @Param('id') id: string) {
    return this.insightsService.markAsRead(req.user?.id || 'mock-user-id', id);
  }

  @Patch(':id/pin')
  @ApiOperation({ summary: 'Pin or unpin insight' })
  async pinInsight(@Req() req: any, @Param('id') id: string, @Body('isPinned') isPinned: boolean) {
    return this.insightsService.pinInsight(req.user?.id || 'mock-user-id', id, isPinned);
  }
  
  @Delete(':id')
  @ApiOperation({ summary: 'Delete insight' })
  async deleteInsight(@Req() req: any, @Param('id') id: string) {
    return this.insightsService.deleteInsight(req.user?.id || 'mock-user-id', id);
  }
}
