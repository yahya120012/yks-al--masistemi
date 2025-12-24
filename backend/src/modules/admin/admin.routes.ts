import { Router } from 'express';

import {
  mockDashboardSummary,
  mockSubjects,
  mockTrials,
  mockUsers,
} from '../../../data/mockData';
import { authenticate } from '../../middleware/auth.middleware';

export const adminRouter = Router();

adminRouter.use(authenticate(['admin']));

adminRouter.get('/metrics', (_req, res) => {
  const totalUsers = mockUsers.length;
  const activeUsers = Math.round(totalUsers * 0.72);
  const newUsers = Math.round(totalUsers * 0.12);
  const avgStudyMinutes =
    mockDashboardSummary.totalStudyMinutes / Math.max(mockDashboardSummary.streakDays, 1);

  const totalQuestions = mockSubjects.reduce(
    (acc, subject) => acc + subject.topics.length * 15,
    0,
  );

  const denemeOrtalama = mockTrials.reduce((acc, trial) => acc + trial.tytNet, 0) / mockTrials.length;

  return res.json({
    users: {
      total: totalUsers,
      active: activeUsers,
      newThisWeek: newUsers,
    },
    study: {
      avgMinutesPerDay: Math.round(avgStudyMinutes),
      streakDays: mockDashboardSummary.streakDays,
    },
    tests: {
      totalQuestions,
      avgTrialNet: Math.round(denemeOrtalama),
      trialCount: mockTrials.length,
    },
  });
});

adminRouter.get('/users', (_req, res) => {
  const sanitized = mockUsers.map((user) => ({
    id: user.id,
    email: user.email,
    fullName: user.fullName,
    role: user.role,
    goal: user.goal,
  }));
  return res.json({ users: sanitized });
});


