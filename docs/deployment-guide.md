# Deployment Guide

1. Create a Supabase project and apply migrations in `supabase/migrations`.
2. Configure Supabase Auth email/password, email verification, Google OAuth, and password reset redirect URLs.
3. Create Supabase Storage buckets for project files with private access.
4. Configure Razorpay keys and webhooks.
5. Deploy to Netlify with Next.js build command `npm run build`.
6. Set all environment variables documented in `docs/environment-variables.md`.


## Tailwind CSS

This project is configured for Tailwind CSS v4. The PostCSS integration must use `@tailwindcss/postcss`, and global styles import Tailwind with `@import "tailwindcss";`. Do not restore the Tailwind v3 `tailwindcss` PostCSS plugin or `@tailwind` directives.
This file, `package.json`, `postcss.config.mjs`, and `src/app/globals.css` are the canonical Tailwind v4 deployment configuration for conflict resolution.
