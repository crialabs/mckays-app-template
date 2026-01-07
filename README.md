# Mckay's App Template

This is a full-stack app template that I use to build my own apps.

To learn how to use this template with the best AI tools & workflows, check out my workshops on [Takeoff](https://JoinTakeoff.com/)!

## Tech Stack

- Frontend: [Next.js](https://nextjs.org/docs), [Tailwind](https://tailwindcss.com/docs/guides/nextjs), [Shadcn](https://ui.shadcn.com/docs/installation), [Framer Motion](https://www.framer.com/motion/introduction/)
- Backend: [PostgreSQL](https://www.postgresql.org/about/), [Supabase](https://supabase.com/), [Drizzle](https://orm.drizzle.team/docs/get-started-postgresql), [Server Actions](https://nextjs.org/docs/app/building-your-application/data-fetching/server-actions-and-mutations)
- Auth: [Better Auth](https://www.better-auth.com/)
- Payments: [Stripe](https://stripe.com/)

## Prerequisites

You will need accounts for the following services.

They all have free plans that you can use to get started.

- Create a [GitHub](https://github.com/) account
- Create a [Supabase](https://supabase.com/) account
- Create a [Stripe](https://stripe.com/) account
- Create a [Vercel](https://vercel.com/) account

You will likely not need paid plans unless you are building a business.

## Environment Variables

```bash
# DB
DATABASE_URL=
# Access Supabase Studio here: http://127.0.0.1:54323/project/default

# Better Auth
BETTER_AUTH_SECRET= # Generate with: openssl rand -base64 32
BETTER_AUTH_URL=http://localhost:3000 # Change to your production URL in production

# Stripe
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
NEXT_PUBLIC_STRIPE_PAYMENT_LINK_YEARLY=
NEXT_PUBLIC_STRIPE_PAYMENT_LINK_MONTHLY=
```

## Setup

1. Clone the repository
2. Copy `.env.example` to `.env.local` and fill in the environment variables from above
   - Generate your `BETTER_AUTH_SECRET` with: `openssl rand -base64 32`
3. Run `npm install` to install dependencies
4. Start your local Supabase instance with `npm run db:local`
5. Push the database schema with `npx drizzle-kit push`
6. Run `npm run dev` to run the app locally

## Authentication Setup

This template uses [Better Auth](https://www.better-auth.com/) for authentication. Better Auth is a modern, open-source authentication library that provides:

- Email & password authentication
- Session management
- Secure password hashing
- TypeScript support
- Easy integration with Drizzle ORM

### Better Auth Features Used

- **Email/Password Authentication**: Users can sign up and log in with email and password
- **Session Management**: Secure session handling with HTTP-only cookies
- **Database Integration**: Uses Drizzle ORM adapter for PostgreSQL storage
- **Server Actions**: Authentication logic is handled via Next.js server actions

### Customizing Authentication

To customize authentication behavior, edit:
- `lib/auth.ts` - Server-side auth configuration
- `lib/auth-client.ts` - Client-side auth hooks and utilities
- `app/api/auth/[...all]/route.ts` - Auth API routes
