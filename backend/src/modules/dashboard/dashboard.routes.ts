import { Router } from 'express';

import { mockDashboardSummary, mockStudyPlan } from '../../../data/mockData';
import { authenticate } from '../../middleware/auth.middleware';

export const dashboardRouter = Router();

dashboardRouter.get('/summary', authenticate(), (_req, res) => {
  return res.json(mockDashboardSummary);
});

dashboardRouter.get('/study-plan', authenticate(), (_req, res) => {
  return res.json(mockStudyPlan);
});


