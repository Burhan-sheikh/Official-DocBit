# Deployment Guide

1. Create a Supabase project and apply migrations in `supabase/migrations`.
2. Configure Supabase Auth email/password, email verification, Google OAuth, and password reset redirect URLs.
3. Create Supabase Storage buckets for project files with private access.
4. Configure Razorpay keys and webhooks.
5. Deploy to Netlify with Next.js build command `npm run build`.
6. Set all environment variables documented in `docs/environment-variables.md`.
