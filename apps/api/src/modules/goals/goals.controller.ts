import { Controller, Get, Post, Put, Delete, Param, Body, Req } from '@nestjs/common';
import { GoalsService } from './goals.service';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';

@ApiTags('Goals')
@ApiBearerAuth()
@Controller('goals')
export class GoalsController {
  constructor(private readonly goalsService: GoalsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new goal' })
  async createGoal(@Req() req: any, @Body() data: any) {
    return this.goalsService.createGoal(req.user?.id || 'mock-user-id', data);
  }

  @Get()
  @ApiOperation({ summary: 'Get all goals' })
  async getGoals(@Req() req: any) {
    return this.goalsService.getGoals(req.user?.id || 'mock-user-id');
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a specific goal' })
  async getGoalById(@Req() req: any, @Param('id') id: string) {
    return this.goalsService.getGoalById(req.user?.id || 'mock-user-id', id);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update a goal' })
  async updateGoal(@Req() req: any, @Param('id') id: string, @Body() data: any) {
    return this.goalsService.updateGoal(req.user?.id || 'mock-user-id', id, data);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a goal' })
  async deleteGoal(@Req() req: any, @Param('id') id: string) {
    return this.goalsService.deleteGoal(req.user?.id || 'mock-user-id', id);
  }

  @Post(':id/progress')
  @ApiOperation({ summary: 'Record progress for a goal' })
  async recordProgress(@Req() req: any, @Param('id') id: string, @Body('value') value: number, @Body('note') note: string) {
    return this.goalsService.recordProgress(req.user?.id || 'mock-user-id', id, value, note);
  }

  @Get(':id/progress')
  @ApiOperation({ summary: 'Get progress history for charting' })
  async getGoalProgress(@Req() req: any, @Param('id') id: string) {
    return this.goalsService.getGoalProgress(req.user?.id || 'mock-user-id', id);
  }
}
