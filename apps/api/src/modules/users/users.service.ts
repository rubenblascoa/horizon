import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { UpdateUserDto } from './dto/update-user.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';

const prisma = new PrismaClient();

@Injectable()
export class UsersService {
  async findById(id: string) {
    const user = await prisma.user.findUnique({ where: { id } });
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  async findByEmail(email: string) {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  async getProfile(userId: string) {
    const profile = await prisma.profile.findUnique({ where: { userId } });
    if (!profile) throw new NotFoundException('Profile not found');
    return profile;
  }

  async updateProfile(userId: string, updateProfileDto: UpdateProfileDto) {
    return prisma.profile.upsert({
      where: { userId },
      update: updateProfileDto,
      create: { ...updateProfileDto, userId },
    });
  }
  
  async updateUser(userId: string, updateUserDto: UpdateUserDto) {
    return prisma.user.update({
      where: { id: userId },
      data: updateUserDto,
    });
  }

  async getUserStats(userId: string) {
    // Example placeholder for stats, e.g., organization count, total api keys
    const orgCount = await prisma.member.count({ where: { userId } });
    return {
      organizationCount: orgCount,
      joinedAt: (await this.findById(userId)).createdAt,
    };
  }

  async deleteAccount(userId: string) {
    // Soft delete/GDPR process
    return prisma.user.update({
      where: { id: userId },
      data: {
        name: 'Deleted User',
        email: `deleted_${userId}@example.com`,
        deletedAt: new Date(),
      },
    });
  }
}
