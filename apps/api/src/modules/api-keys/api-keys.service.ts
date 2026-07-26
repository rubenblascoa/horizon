import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import * as crypto from 'crypto';

const prisma = new PrismaClient();

@Injectable()
export class ApiKeysService {
  async createApiKey(organizationId: string, name: string) {
    const rawKey = `hzn_${crypto.randomBytes(32).toString('hex')}`;
    const hashedKey = crypto.createHash('sha256').update(rawKey).digest('hex');
    const prefix = rawKey.substring(0, 12);

    const apiKey = await prisma.apiKey.create({
      data: {
        name,
        keyHash: hashedKey,
        prefix,
        organizationId,
      },
    });

    return {
      id: apiKey.id,
      name: apiKey.name,
      prefix: apiKey.prefix,
      key: rawKey, // Only returned once
      createdAt: apiKey.createdAt,
    };
  }

  async listApiKeys(organizationId: string) {
    const apiKeys = await prisma.apiKey.findMany({
      where: { organizationId, revokedAt: null },
      select: {
        id: true,
        name: true,
        prefix: true,
        createdAt: true,
        lastUsedAt: true,
      },
    });
    return apiKeys;
  }

  async revokeApiKey(id: string) {
    return prisma.apiKey.update({
      where: { id },
      data: { revokedAt: new Date() },
    });
  }

  async validateApiKey(key: string) {
    const hashedKey = crypto.createHash('sha256').update(key).digest('hex');
    const apiKey = await prisma.apiKey.findFirst({
      where: { keyHash: hashedKey, revokedAt: null },
      include: { organization: true },
    });

    if (!apiKey) {
      return null;
    }

    // Update last used at async
    prisma.apiKey.update({
      where: { id: apiKey.id },
      data: { lastUsedAt: new Date() },
    }).catch(() => {});

    return apiKey;
  }
}
