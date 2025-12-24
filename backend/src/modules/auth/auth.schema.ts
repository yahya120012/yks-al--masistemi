import { z } from 'zod';

export const registerSchema = z.object({
  fullName: z.string().min(3),
  email: z.string().email(),
  password: z.string().min(6),
  goal: z.object({
    track: z.enum(['TYT', 'AYT', 'TYT+AYT']),
    targetScore: z.number().min(200).max(565),
    dailyStudyMinutes: z.number().min(60).max(720),
  }),
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});


