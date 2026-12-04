# Vercel Deployment Guide for DoonSpa

This document provides comprehensive instructions for deploying DoonSpa to Vercel.

## Prerequisites

Before deploying, ensure you have:

1. **GitHub Repository** - Code pushed to a GitHub repository
2. **Database** - Managed PostgreSQL instance (Neon, Supabase, Railway, etc.)
3. **Razorpay Account** - For payment processing
4. **OAuth Credentials** (Optional) - Google/GitHub for social login

---

## Step 1: Push Code to GitHub

```bash
# Initialize git (if not already)
git init

# Add all files (ensure .env is not committed)
git add .
git commit -m "Initial commit"

# Add remote (replace with your actual repo URL)
git remote add origin https://github.com/your-username/doonspa.git

# Push to main branch
git push -u origin main
```

**Important:** Do NOT commit your local `.env` file. Add it to `.gitignore` if not already there.

---

## Step 2: Import Project to Vercel

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click "New Project" or "Import Project"
3. Select your GitHub repository
4. Vercel will auto-detect Next.js settings

---

## Step 3: Configure Environment Variables

Navigate to your project → Settings → Environment Variables

### Required Environment Variables

| Variable | Value | Scope |
|----------|-------|-------|
| `DATABASE_URL` | `postgresql://user:password@host:port/db?schema=public` | Production & Preview |
| `NEXTAUTH_SECRET` | Random 32+ character string | Production & Preview |

Generate `NEXTAUTH_SECRET`:
```bash
openssl rand -base64 32
```

### OAuth Configuration (Optional)

| Variable | Description |
|----------|-------------|
| `AUTH_GOOGLE_ID` | Google OAuth Client ID |
| `AUTH_GOOGLE_SECRET` | Google OAuth Client Secret |
| `AUTH_GITHUB_ID` | GitHub OAuth Client ID |
| `AUTH_GITHUB_SECRET` | GitHub OAuth Client Secret |

### Razorpay Configuration

| Variable | Description |
|----------|-------------|
| `RAZORPAY_KEY_ID` | Obtain from Razorpay Dashboard |
| `RAZORPAY_KEY_SECRET` | Obtain from Razorpay Dashboard |
| `RAZORPAY_WEBHOOK_SECRET` | Obtain from Razorpay Dashboard |

### Email Configuration (Optional - for password reset)

| Variable | Description |
|----------|-------------|
| `EMAIL_SERVER` | SMTP server configuration |
| `EMAIL_FROM` | Sender email address |

---

## Step 4: Set Production NEXTAUTH_URL

In Vercel → Settings → General → Environment Variables

| Variable | Value (Production) |
|----------|-------------------|
| `NEXTAUTH_URL` | `https://your-domain.vercel.app` (or your custom domain) |

For development locally:
```env
NEXTAUTH_URL=http://localhost:3000
```

---

## Step 5: Deploy Database

### Option A: Vercel PostgreSQL (Recommended for new projects)

1. Vercel Dashboard → New Database
2. Select PostgreSQL
3. Connect to your DoonSpa project
4. Copy the connection string to `DATABASE_URL`

### Option B: External PostgreSQL (Neon, Supabase, Railway, etc.)

1. Create a database instance
2. Create the `doonspa` database
3. Run migrations:

```bash
# Install Vercel CLI
npm install -g vercel

# Run migrations against your production database
npx prisma migrate deploy
```

---

## Step 6: Run Production Migrations

Vercel doesn't run migrations automatically. Use one of these methods:

### Method 1: Vercel CLI

```bash
vercel --prod
# Then run migrations
vercel env pull --environment=production
npx prisma migrate deploy
```

### Method 2: GitHub Actions (Recommended)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Vercel

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    environment: production
    
    steps:
      - uses: actions/checkout@v4
      
      - name: Install dependencies
        uses: actions/setup-node@v4
        with:
          node-version: '20'
      - run: npm ci
        
      - name: Run Prisma migrations
        run: npx prisma migrate deploy
        env:
          DATABASE_URL: ${{ secrets.DATABASE_URL }}
          
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v25
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
          vercel-args: '--prod'
        env:
          VERCEL_ORG_ID: ${{ secrets.VERCEL_ORG_ID }}
          VERCEL_PROJECT_ID: ${{ secrets.VERCEL_PROJECT_ID }}
```

### Method 3: Manual via Vercel Dashboard

1. Go to your project
2. Click "Deployments" → "New Deployment"
3. Or use the CLI after setting secrets

---

## Step 7: Configure Razorpay Webhook

1. Go to [Razorpay Dashboard](https://dashboard.razorpay.com/)
2. Navigate to Settings → Webhooks
3. Add Webhook URL:
   ```
   https://your-domain.com/api/webhook/razorpay
   ```
4. Select events:
   - `payment.authorized`
   - `payment.captured`
   - `payment.failed`
   - `refund.processed`
5. Save and copy the webhook secret to `RAZORPAY_WEBHOOK_SECRET`

---

## Step 8: Deploy

```bash
# Using Vercel CLI
vercel --prod

# Or click "Deploy" in Vercel Dashboard
```

---

## Step 9: Test Deployment

1. Visit your production URL
2. Test booking flow (use Razorpay test credentials)
3. Verify:
   - User registration/login
   - Service booking
   - Payment flow
   - Admin dashboard access

---

## Post-Deployment Checklist

- [ ] Website loads without errors
- [ ] All static pages render correctly
- [ ] API routes respond (check `/api/auth/signin`)
- [ ] Database migrations applied
- [ ] Razorpay webhook configured and responding
- [ ] Admin login works
- [ ] Booking flow completes successfully

---

## Environment Variables Reference

### Production Values

```env
# Database (required in all environments)
DATABASE_URL="postgresql://user:pass@host:5432/doonspa?schema=public"

# Authentication (required in all environments)
NEXTAUTH_SECRET="<generated-32-char-string>"
NEXTAUTH_URL="https://your-domain.vercel.app"

# OAuth (optional - only if using social login)
AUTH_GOOGLE_ID=""
AUTH_GOOGLE_SECRET=""
AUTH_GITHUB_ID=""
AUTH_GITHUB_SECRET=""

# Razorpay (required for bookings)
RAZORPAY_KEY_ID="rzp_live_..."  # or rzp_test_ for testing
RAZORPAY_KEY_SECRET=""
RAZORPAY_WEBHOOK_SECRET=""

# Email (optional - for password reset feature)
EMAIL_SERVER=""
EMAIL_FROM=""
```

---

## Troubleshooting

### Common Issues

1. **Database Connection Failed**
   - Verify `DATABASE_URL` is correctly formatted
   - Ensure the database allows connections from Vercel IPs
   - Check firewall rules

2. **Authentication Errors**
   - Verify `NEXTAUTH_SECRET` is set (minimum 32 characters)
   - Verify `NEXTAUTH_URL` matches your production domain

3. **Razorpay Webhook Not Working**
   - Check webhook URL is accessible (no auth required)
   - Verify `RAZORPAY_WEBHOOK_SECRET` matches dashboard

4. **Build Failures**
   - Check all required environment variables are set
   - Review build logs in Vercel Dashboard

---

## Custom Domain (Setup after deployment)

1. Vercel Dashboard → Your Project → Settings → Domains
2. Click "Add Domain"
3. Enter your GoDaddy domain (e.g., `doonspa.com`)
4. Follow DNS configuration instructions
5. Vercel will provision SSL automatically