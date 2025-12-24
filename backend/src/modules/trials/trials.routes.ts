import { Router } from 'express';
import { z } from 'zod';

import { mockTrials } from '../../../data/mockData';
import { authenticate } from '../../middleware/auth.middleware';

const trialSchema = z.object({
  name: z.string().min(3),
  date: z.string(),
  tytNet: z.number().min(0).max(120),
  aytSayNet: z.number().min(0).max(80),
  aytSozNet: z.number().min(0).max(80),
  aytEaNet: z.number().min(0).max(80),
});

export const trialsRouter = Router();

trialsRouter.get('/', authenticate(), (_req, res) => {
  return res.json({ trials: mockTrials });
});

trialsRouter.post('/', authenticate(), (req, res) => {
  const parsed = trialSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json(parsed.error.format());
  }

  mockTrials.push({
    ...parsed.data,
    id: `trial-${mockTrials.length + 1}`,
  });

  return res.status(201).json({ message: 'Deneme kaydedildi.' });
});


