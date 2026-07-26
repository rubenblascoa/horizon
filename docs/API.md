# API Documentation

## Overview

The Horizon backend API is built using **tRPC**, which provides end-to-end typesafe APIs. We also utilize Next.js Server Actions for simpler mutations directly from Server Components.

## tRPC Architecture

Our tRPC setup is organized in the `server/api` directory:

- `trpc.ts`: Core tRPC initialization and context creation.
- `routers/`: Domain-specific routers (e.g., `userRouter`, `postRouter`).
- `root.ts`: The main application router combining all sub-routers.

## Context

The tRPC context includes the current user's session, database instance, and any request-specific metadata.

## Error Handling

Errors should be thrown using the `TRPCError` class to ensure proper status codes and error messages are returned to the client.

## Public vs Protected Procedures

- `publicProcedure`: Endpoints accessible without authentication.
- `protectedProcedure`: Endpoints that require a valid user session. Throws `UNAUTHORIZED` if no session exists.
