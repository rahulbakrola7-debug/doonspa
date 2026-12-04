# DoonSpa - Premium Spa Booking Platform

A Next.js 16 application with App Router for spa appointment bookings.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

## Tech Stack

- **Next.js** 16.x with App Router
- **TypeScript** 5.x
- **Tailwind CSS** 4.x
- **Prisma ORM** with PostgreSQL
- **Auth.js v5** (Beta) for authentication
- **Razorpay** for payments

## Feature Overview

- Customer-facing spa booking platform
- Service selection with time slot booking
- User authentication (Credentials + Google OAuth)
- Role-based access control (CUSTOMER / ADMIN)
- Admin dashboard for management
- Razorpay payment integration with webhooks

## Prerequisites

1. Node.js 18+ installed
2. PostgreSQL database (local for dev, managed for production)
3. Razorpay account for payments
4. Google OAuth credentials (optional, for social login)

## Development Setup

```bash
# Clone and install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your configuration

# Run Prisma migrations (development)
npx prisma migrate dev --name init

# Generate Prisma Client
npx prisma generate

# Start development server
npm run dev
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com) from the creators of Next.js.

### Deployment Guide

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git add remote origin <your-repo-url>
   git push -u origin main
   ```

2. **Import to Vercel**
   - Go to [Vercel Dashboard](https://vercel.com/dashboard)
   - Click "New Project"
   - Import your GitHub repository
   - Select the project (next.config.ts will be auto-detected)

3. **Configure Environment Variables** in Vercel Dashboard → Settings → Environment Variables

   **Production Environment Variables:**

   | Variable | Description | Required |
   |----------|-------------|----------|
   | `DATABASE_URL` | PostgreSQL connection string | Yes |
   | `NEXTAUTH_SECRET` | Random secret for JWT signing | Yes |
   | `NEXTAUTH_URL` | Production URL (e.g., https://doonspa.com) | Yes |
   | `AUTH_GOOGLE_ID` | Google OAuth Client ID | If using Google login |
   | `AUTH_GOOGLE_SECRET` | Google OAuth Client Secret | If using Google login |
   | `AUTH_GITHUB_ID` | GitHub OAuth Client ID | If using GitHub login |
   | `AUTH_GITHUB_SECRET` | GitHub OAuth Client Secret | If using GitHub login |
   | `RAZORPAY_KEY_ID` | Razorpay API Key ID | Yes |
   | `RAZORPAY_KEY_SECRET` | Razorpay API Key Secret | Yes |
   | `RAZORPAY_WEBHOOK_SECRET` | Razorpay Webhook Secret | Yes |

4. **Connect PostgreSQL Database**
   - Use a managed PostgreSQL provider (Supabase, Neon, Railway, AWS RDS, etc.)
   - Update `DATABASE_URL` in Vercel environment variables

5. **Run Production Migrations**

   In Vercel, use the CLI or GitHub Actions:

   ```bash
   # Install Vercel CLI
   npm install -g vercel

   # Connect to your database and run migrations
   npx prisma migrate deploy

   # Or use Vercel's built-in PostgreSQL integration
   ```

6. **Configure Razorpay Webhook**
   - Go to Razorpay Dashboard → Settings → Webhooks
   - Add webhook URL: `https://your-domain.com/api/webhook/razorpay`
   - Select events: `payment.authorized`, `payment.captured`, `payment.failed`, `refund.processed`
   - Copy the webhook secret to `RAZORPAY_WEBHOOK_SECRET`

7. **Deploy**
   - Click "Deploy" in Vercel Dashboard
   - Vercel will build and deploy automatically

8. **Test**
   - Visit your production URL
   - Test booking flow with Razorpay test credentials
   - Verify admin login at `/admin`

## Production Considerations

- All API routes are serverless functions compatible with Vercel
- Prisma Client is configured for serverless environments via singleton pattern
- JWT sessions are used (stateless, works with Edge functions)
- Image optimization is enabled by default

## Database Migrations

For production, always use `prisma migrate deploy` instead of `prisma migrate dev`:

```bash
# Apply pending migrations
npx prisma migrate deploy

# Check migration status
npx prisma migrate status

# View generated migration files
npx prisma migrate diff --from-schema-datamodel --to-migrations
```

## API Routes

| Route | Method | Description |
|-------|--------|-------------|
| `/api/auth/[...nextauth]` | GET/POST | Auth.js handlers |
| `/api/auth/signin` | GET | Check authentication status |
| `/api/booking/slots/[serviceId]` | GET | Get available slots for service |
| `/api/booking/create` | POST | Create new booking |
| `/api/payment/verify` | POST | Verify Razorpay payment |
| `/api/webhook/razorpay` | POST | Razorpay webhook handler |

## Environment Variables

Create a `.env.local` file for development:

```env
# Database
DATABASE_URL="postgresql://postgres:password@localhost:5432/doonspa?schema=public"

# NextAuth
NEXTAUTH_SECRET="your-secret-key-here"
NEXTAUTH_URL="http://localhost:3000"

# Auth (optional - for OAuth)
AUTH_GOOGLE_ID=""
AUTH_GOOGLE_SECRET=""
AUTH_GITHUB_ID=""
AUTH_GITHUB_SECRET=""

# Razorpay
RAZORPAY_KEY_ID=""
RAZORPAY_KEY_SECRET=""
RAZORPAY_WEBHOOK_SECRET=""

# Email (future use)
EMAIL_SERVER=""
EMAIL_FROM=""
```

## License

MIT
