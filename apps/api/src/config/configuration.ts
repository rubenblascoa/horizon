import { registerAs } from '@nestjs/config';

export default () => ({
  port: parseInt(process.env.PORT || '3001', 10),
  database: {
    url: process.env.DATABASE_URL,
  },
  redis: {
    host: process.env.REDIS_HOST || 'localhost',
    port: parseInt(process.env.REDIS_PORT || '6379', 10),
  },
  auth: {
    secret: process.env.AUTH_SECRET,
  },
  ai: {
    apiKey: process.env.AI_API_KEY,
  },
  storage: {
    bucketName: process.env.STORAGE_BUCKET_NAME,
  },
  email: {
    apiKey: process.env.EMAIL_API_KEY,
  },
  security: {
    rateLimit: {
      ttl: parseInt(process.env.RATE_LIMIT_TTL || '60', 10),
      limit: parseInt(process.env.RATE_LIMIT_MAX || '100', 10),
    },
  },
  features: {
    newDashboard: process.env.FEATURE_NEW_DASHBOARD === 'true',
  },
});
