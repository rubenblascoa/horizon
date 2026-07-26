import { Controller, Get, Post, Delete, Body, Param, Req, UseGuards, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { IntegrationsService } from './integrations.service';
import { ConnectIntegrationDto, IntegrationResponseDto } from './dto/integration.dto';

// Mock AuthGuard for demonstration
import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
@Injectable()
class MockAuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    // Inject a mock user ID for testing without real auth
    request.user = { id: 'user-123' }; 
    return true;
  }
}

@ApiTags('Integrations')
@ApiBearerAuth()
@UseGuards(MockAuthGuard)
@Controller('integrations')
export class IntegrationsController {
  constructor(private readonly integrationsService: IntegrationsService) {}

  @Get()
  @ApiOperation({ summary: 'Get all connected integrations for the current user' })
  @ApiResponse({ status: 200, type: [IntegrationResponseDto] })
  async getIntegrations(@Req() req: any) {
    return this.integrationsService.getIntegrations(req.user.id);
  }

  @Post('connect')
  @ApiOperation({ summary: 'Connect a new health/fitness integration' })
  @ApiResponse({ status: 201, type: IntegrationResponseDto })
  async connectIntegration(@Req() req: any, @Body() dto: ConnectIntegrationDto) {
    return this.integrationsService.connectIntegration(req.user.id, dto);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get status of a specific integration' })
  @ApiResponse({ status: 200, type: IntegrationResponseDto })
  async getIntegrationStatus(@Req() req: any, @Param('id') id: string) {
    return this.integrationsService.getIntegrationStatus(id, req.user.id);
  }

  @Post(':id/sync')
  @HttpCode(HttpStatus.ACCEPTED)
  @ApiOperation({ summary: 'Trigger a manual sync for an integration' })
  @ApiResponse({ status: 202, description: 'Sync started' })
  async syncIntegration(@Req() req: any, @Param('id') id: string) {
    await this.integrationsService.syncIntegration(id, req.user.id);
    return { message: 'Sync queued successfully' };
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Disconnect an integration' })
  @ApiResponse({ status: 204, description: 'Integration disconnected' })
  async disconnectIntegration(@Req() req: any, @Param('id') id: string) {
    await this.integrationsService.disconnectIntegration(id, req.user.id);
  }
}
