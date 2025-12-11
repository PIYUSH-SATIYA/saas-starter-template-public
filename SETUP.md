# 🚀 Quick Setup Guide

Get your SaaS up and running in 5 minutes!

## 🔧 Prerequisites

-   Node.js 18+ installed
-   PostgreSQL database (local or hosted like Neon, Supabase)
-   Clerk account (free tier available)

## ⚡ Step-by-Step Setup

### 1. **Clone & Install**

```bash
git clone <your-repo-url>
cd saas-starter-template
npm install
```

### 2. **Environment Variables**

Create `.env.local` file:

```bash
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/your_db"

# Clerk Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up

# Webhook Secret (optional)
CLERK_WEBHOOK_SECRET=whsec_...
```

### 3. **Database Setup**

```bash
# Generate Prisma client
npx prisma generate

# Run migrations
npx prisma migrate dev --name init
```

### 4. **Start Development**

```bash
npm run dev
```

Visit: http://localhost:3000

## 🎯 Next Steps

### **Customize Your SaaS**

1. **Replace Demo Features**

    - Update `prisma/schema.prisma` with your data models
    - Replace todo API routes with your business logic
    - Update dashboard with your core features

2. **Brand Your App**

    - Update logos and colors in `app/globals.css`
    - Modify landing page copy in `app/page.tsx`
    - Update metadata in `app/layout.tsx`

3. **Add Payment Processing**
    - Integrate Stripe or your preferred payment processor
    - Update subscription webhooks
    - Configure billing plans

### **Deploy to Production**

1. **Vercel (Recommended)**

    - Connect GitHub repository
    - Add environment variables
    - Deploy with one click

2. **Other Platforms**
    - Railway, Render, or Netlify
    - Ensure PostgreSQL connection
    - Configure environment variables

## 🆘 Need Help?

-   Check the main [README.md](./README.md) for detailed documentation
-   Review [FEATURES.md](./FEATURES.md) for complete feature list
-   Open an issue for bugs or questions

## 🎉 You're Ready!

Your SaaS starter template is now running. Time to build something amazing! 🚀
