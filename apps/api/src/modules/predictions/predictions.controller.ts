import { Controller, Get, Post, Patch, Param, Req } from '@nestjs/common';
import { PredictionsService } from './predictions.service';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';

@ApiTags('Predictions')
@ApiBearerAuth()
@Controller('predictions')
export class PredictionsController {
  constructor(private readonly predictionsService: PredictionsService) {}

  @Get()
  @ApiOperation({ summary: 'Get all predictions' })
  async getPredictions(@Req() req: any) {
    return this.predictionsService.getPredictions(req.user?.id || 'mock-user-id');
  }

  @Post('generate')
  @ApiOperation({ summary: 'Generate a new prediction' })
  async generatePrediction(@Req() req: any) {
    return this.predictionsService.generatePrediction(req.user?.id || 'mock-user-id');
  }

  @Get('latest')
  @ApiOperation({ summary: 'Get the latest prediction' })
  async getLatestPrediction(@Req() req: any) {
    return this.predictionsService.getLatestPrediction(req.user?.id || 'mock-user-id');
  }

  @Patch(':id/read')
  @ApiOperation({ summary: 'Mark prediction as read' })
  async markAsRead(@Req() req: any, @Param('id') id: string) {
    return this.predictionsService.markAsRead(req.user?.id || 'mock-user-id', id);
  }
}
