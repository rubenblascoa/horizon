import { Controller, Get, Patch, Delete, Body, Req, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { UsersService } from './users.service';
import { UpdateUserDto } from './dto/update-user.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';

@ApiTags('Users')
@ApiBearerAuth()
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('me')
  @ApiOperation({ summary: 'Get current user' })
  async getMe(@Req() req: any) {
    const userId = req.user?.id; // Assuming auth middleware sets req.user
    return this.usersService.findById(userId);
  }

  @Patch('me')
  @ApiOperation({ summary: 'Update current user' })
  async updateMe(@Req() req: any, @Body() updateUserDto: UpdateUserDto) {
    return this.usersService.updateUser(req.user?.id, updateUserDto);
  }

  @Get('me/profile')
  @ApiOperation({ summary: 'Get user profile' })
  async getProfile(@Req() req: any) {
    return this.usersService.getProfile(req.user?.id);
  }

  @Patch('me/profile')
  @ApiOperation({ summary: 'Update user profile' })
  async updateProfile(@Req() req: any, @Body() updateProfileDto: UpdateProfileDto) {
    return this.usersService.updateProfile(req.user?.id, updateProfileDto);
  }

  @Get('me/stats')
  @ApiOperation({ summary: 'Get user stats' })
  async getStats(@Req() req: any) {
    return this.usersService.getUserStats(req.user?.id);
  }

  @Delete('me')
  @ApiOperation({ summary: 'Delete user account' })
  async deleteAccount(@Req() req: any) {
    return this.usersService.deleteAccount(req.user?.id);
  }
}
