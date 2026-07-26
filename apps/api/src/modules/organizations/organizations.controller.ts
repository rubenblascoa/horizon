import { Controller, Get, Post, Body, Patch, Param, Delete, Req, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { OrganizationsService } from './organizations.service';

@ApiTags('Organizations')
@ApiBearerAuth()
@Controller('organizations')
export class OrganizationsController {
  constructor(private readonly organizationsService: OrganizationsService) {}

  @Post()
  @ApiOperation({ summary: 'Create an organization' })
  async create(@Req() req: any, @Body() createDto: { name: string; slug: string }) {
    return this.organizationsService.create(req.user?.id, createDto);
  }

  @Get()
  @ApiOperation({ summary: 'List user organizations' })
  async findAll(@Req() req: any) {
    return this.organizationsService.findAllForUser(req.user?.id);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get organization details' })
  async findOne(@Param('id') id: string) {
    return this.organizationsService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update organization' })
  async update(@Param('id') id: string, @Body() updateDto: { name?: string; slug?: string }) {
    return this.organizationsService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete organization' })
  async remove(@Param('id') id: string) {
    return this.organizationsService.remove(id);
  }

  @Post(':id/members')
  @ApiOperation({ summary: 'Invite member to organization' })
  async inviteMember(
    @Param('id') id: string,
    @Body() inviteDto: { email: string; role: string },
  ) {
    return this.organizationsService.inviteMember(id, inviteDto.email, inviteDto.role);
  }

  @Patch(':id/members/:userId')
  @ApiOperation({ summary: 'Update member role' })
  async updateMemberRole(
    @Param('id') id: string,
    @Param('userId') userId: string,
    @Body() updateDto: { role: string },
  ) {
    return this.organizationsService.updateMemberRole(id, userId, updateDto.role);
  }

  @Delete(':id/members/:userId')
  @ApiOperation({ summary: 'Remove member from organization' })
  async removeMember(@Param('id') id: string, @Param('userId') userId: string) {
    return this.organizationsService.removeMember(id, userId);
  }

  @Get(':id/metrics')
  @ApiOperation({ summary: 'Get organization aggregate metrics' })
  async getMetrics(@Param('id') id: string) {
    return this.organizationsService.getAggregateMetrics(id);
  }
}
