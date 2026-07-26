import { Controller, Get, Post, Body, Param, Delete, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { ApiKeysService } from './api-keys.service';

@ApiTags('API Keys')
@ApiBearerAuth()
@Controller('organizations/:orgId/api-keys')
export class ApiKeysController {
  constructor(private readonly apiKeysService: ApiKeysService) {}

  @Post()
  @ApiOperation({ summary: 'Create API Key' })
  async create(
    @Param('orgId') orgId: string,
    @Body() createDto: { name: string },
  ) {
    return this.apiKeysService.createApiKey(orgId, createDto.name);
  }

  @Get()
  @ApiOperation({ summary: 'List API Keys' })
  async list(@Param('orgId') orgId: string) {
    return this.apiKeysService.listApiKeys(orgId);
  }

  @Delete(':keyId')
  @ApiOperation({ summary: 'Revoke API Key' })
  async revoke(
    @Param('orgId') orgId: string,
    @Param('keyId') keyId: string,
  ) {
    // In a real scenario, you'd also check if the key belongs to the org
    return this.apiKeysService.revokeApiKey(keyId);
  }
}
