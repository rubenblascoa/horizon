# External Integrations

## Authentication: Clerk

We use Clerk for robust, secure, and drop-in user authentication.
- **Webhooks**: We listen to Clerk webhooks to sync user data to our local database.
- **Middleware**: Clerk middleware is used to protect routes and API endpoints.

## Payments: Stripe

Stripe handles all subscription billing and one-time payments.
- **Stripe Checkout**: Used for the payment flow.
- **Customer Portal**: Allows users to manage their subscriptions.
- **Webhooks**: Sync subscription status with our database.

## Email: Resend

Transactional emails (receipts, welcome emails, notifications) are sent using Resend.
- React Email is used to build typesafe, beautiful email templates.

## Analytics: PostHog

Product analytics and event tracking are powered by PostHog.
- Tracks user engagement and feature usage.
- Feature flags for gradual rollouts.
