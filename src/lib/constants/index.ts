import { z } from 'zod';

const envSchema = z.object({
  NEXT_PUBLIC_API_URL: z.string().url(),
  NEXT_PUBLIC_CDN_URL: z.string().url(),
  NEXT_PUBLIC_BASE_URL: z.string().url(),
  NEXT_PUBLIC_ENV: z.enum(['development', 'production']),
});

export const env = envSchema.parse({
  NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
  NEXT_PUBLIC_CDN_URL: process.env.NEXT_PUBLIC_CDN_URL,
  NEXT_PUBLIC_BASE_URL: process.env.NEXT_PUBLIC_BASE_URL,
  NEXT_PUBLIC_ENV: process.env.NEXT_PUBLIC_ENV,
});

export const config = {
  api: {
    baseURL: env.NEXT_PUBLIC_API_URL,
    timeout: 10000,
  },
  cdn: { baseURL: env.NEXT_PUBLIC_CDN_URL },
  baseURL: env.NEXT_PUBLIC_BASE_URL,
  isDevelopment: process.env.NODE_ENV === 'development',
  isProduction: process.env.NODE_ENV === 'production',
} as const;
