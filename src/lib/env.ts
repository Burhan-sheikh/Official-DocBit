import { z } from 'zod';
export const envSchema = z.object({ NEXT_PUBLIC_SUPABASE_URL: z.string().url().optional(), NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().min(1).optional(), SUPABASE_SERVICE_ROLE_KEY: z.string().min(1).optional(), RAZORPAY_KEY_ID: z.string().min(1).optional(), RAZORPAY_KEY_SECRET: z.string().min(1).optional(), RAZORPAY_WEBHOOK_SECRET: z.string().min(1).optional() });
export const env = envSchema.parse(process.env);
