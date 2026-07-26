# Architecture Overview

Horizon is a modern enterprise web application built on the following stack:

## Core Technologies

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + shadcn/ui
- **Database**: PostgreSQL (via Prisma ORM or Drizzle)
- **Authentication**: Clerk / NextAuth
- **State Management**: Zustand / React Query
- **API**: tRPC

## Directory Structure

```text
horizon/
├── apps/                 # Monorepo setup (if applicable) or main application
│   └── web/
│       ├── app/          # Next.js App Router pages and layouts
│       ├── components/   # React components (UI and domain-specific)
│       ├── lib/          # Utility functions and shared logic
│       ├── server/       # tRPC routers and API handlers
│       └── public/       # Static assets
├── packages/             # Shared packages (UI, config, db)
├── docs/                 # Technical documentation
└── ...
```

## System Components

1. **Frontend**: React Server Components and Client Components communicating with the backend via tRPC/Server Actions.
2. **Backend**: Next.js API routes serving tRPC endpoints.
3. **Database**: Managed relational database storing user, tenant, and application data.
4. **AI Layer**: Integration with LLMs (OpenAI, Anthropic) via Vercel AI SDK.
