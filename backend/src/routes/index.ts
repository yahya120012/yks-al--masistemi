import { Router } from 'express';

import { adminRouter } from '../modules/admin/admin.routes';
import { authRouter } from '../modules/auth/auth.routes';
import { dashboardRouter } from '../modules/dashboard/dashboard.routes';
import { subjectsRouter } from '../modules/subjects/subjects.routes';
import { testsRouter } from '../modules/tests/tests.routes';
import { trialsRouter } from '../modules/trials/trials.routes';

const router = Router();

router.use('/auth', authRouter);
router.use('/dashboard', dashboardRouter);
router.use('/subjects', subjectsRouter);
router.use('/tests', testsRouter);
router.use('/trials', trialsRouter);
router.use('/admin', adminRouter);

export { router as apiRouter };


