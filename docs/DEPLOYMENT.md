# Deployment Guide

## Platform

Horizon is optimized for deployment on **Vercel**, taking full advantage of Next.js features like Serverless Functions, Edge Network, and Image Optimization.

## CI/CD Pipeline

We use GitHub Actions for our Continuous Integration and Continuous Deployment processes.

### Workflows

1. **Test & Lint**: Runs on every PR to `main`. Executes ESLint, Prettier, and Unit Tests.
2. **Preview Deployments**: Vercel automatically creates preview deployments for every PR.
3. **Production Deployment**: Merging to `main` triggers a production build and deployment on Vercel.

## Environment Variables

Ensure all required environment variables are configured in the Vercel project settings:
- Database connection strings (Production DB)
- Authentication secrets (Clerk/NextAuth)
- API Keys (Stripe, OpenAI, Resend)

## Database Migrations

Database migrations should be applied during the build phase or managed carefully via CI/CD before deploying the new application code to ensure schema compatibility.
