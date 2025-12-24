import { Router } from 'express';

import { logger } from '../../config/logger';
import { loginSchema, registerSchema } from './auth.schema';
import { login, register } from './auth.service';

export const authRouter = Router();

authRouter.post('/register', async (req, res) => {
  logger.info('Register request', { body: req.body });
  const parsed = registerSchema.safeParse(req.body);
  if (!parsed.success) {
    const errors = parsed.error.issues.map((err) => `${err.path.join('.')}: ${err.message}`).join(', ');
    logger.warn('Register validation failed', { errors: parsed.error.issues });
    return res.status(400).json({ message: `Geçersiz veri: ${errors}`, errors: parsed.error.format() });
  }

  try {
    const result = await register(parsed.data);
    return res.status(201).json(result);
  } catch (error) {
    return res.status(400).json({ message: (error as Error).message });
  }
});

authRouter.post('/login', async (req, res) => {
  logger.info('Login request', { email: req.body.email });
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) {
    const errors = parsed.error.issues.map((err) => `${err.path.join('.')}: ${err.message}`).join(', ');
    logger.warn('Login validation failed', { errors: parsed.error.issues });
    return res.status(400).json({ message: `Geçersiz veri: ${errors}`, errors: parsed.error.format() });
  }

  try {
    const result = await login(parsed.data);
    return res.json(result);
  } catch (error) {
    return res.status(400).json({ message: (error as Error).message });
  }
});


