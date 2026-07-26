import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

@Injectable()
export class OrganizationsService {
  async create(userId: string, data: { name: string; slug: string }) {
    return prisma.organization.create({
      data: {
        name: data.name,
        slug: data.slug,
        members: {
          create: {
            userId,
            role: 'owner',
          },
        },
      },
    });
  }

  async findAllForUser(userId: string) {
    return prisma.organization.findMany({
      where: { members: { some: { userId } } },
    });
  }

  async findOne(id: string) {
    const org = await prisma.organization.findUnique({ where: { id } });
    if (!org) throw new NotFoundException('Organization not found');
    return org;
  }

  async update(id: string, data: { name?: string; slug?: string }) {
    return prisma.organization.update({
      where: { id },
      data,
    });
  }

  async remove(id: string) {
    return prisma.organization.delete({ where: { id } });
  }

  async inviteMember(orgId: string, email: string, role: string) {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) throw new NotFoundException('User not found');
    
    return prisma.member.create({
      data: {
        organizationId: orgId,
        userId: user.id,
        role,
      },
    });
  }

  async removeMember(orgId: string, userId: string) {
    return prisma.member.delete({
      where: { organizationId_userId: { organizationId: orgId, userId } },
    });
  }

  async updateMemberRole(orgId: string, userId: string, role: string) {
    return prisma.member.update({
      where: { organizationId_userId: { organizationId: orgId, userId } },
      data: { role },
    });
  }

  async getAggregateMetrics(orgId: string) {
    // Examples of min-5 aggregates for an organization
    const memberCount = await prisma.member.count({ where: { organizationId: orgId } });
    const apiKeysCount = await prisma.apiKey.count({ where: { organizationId: orgId } });
    const totalProjects = await prisma.project.count({ where: { organizationId: orgId } });
    const activeProjects = await prisma.project.count({ where: { organizationId: orgId, status: 'ACTIVE' } });
    const totalRevenue = 15000; // Placeholder for revenue metric
    
    return {
      memberCount,
      apiKeysCount,
      totalProjects,
      activeProjects,
      totalRevenue,
    };
  }
}
