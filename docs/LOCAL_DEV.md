# Local Development Guide

## Prerequisites

- Node.js (v20+)
- pnpm (v9+)
- PostgreSQL (Local or Docker)
- Git

## Getting Started

1. **Clone the repository**:
   ```bash
   git clone https://github.com/rubenblascoa/horizon.git
   cd horizon
   ```

2. **Install dependencies**:
   ```bash
   pnpm install
   ```

3. **Environment Setup**:
   Copy the example environment file and fill in the required values.
   ```bash
   cp .env.example .env.local
   ```

4. **Database Setup**:
   Push the schema to your local database.
   ```bash
   pnpm db:push
   ```

5. **Run the development server**:
   ```bash
   pnpm dev
   ```
   The application will be available at `http://localhost:3000`.

## Scripts

- `pnpm dev`: Start the dev server.
- `pnpm build`: Build for production.
- `pnpm lint`: Run ESLint.
- `pnpm test`: Run tests.
