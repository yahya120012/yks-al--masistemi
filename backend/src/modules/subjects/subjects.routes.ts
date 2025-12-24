import { Router } from 'express';

import { mockSubjects, mockTests } from '../../../data/mockData';

export const subjectsRouter = Router();

subjectsRouter.get('/', (_req, res) => {
  return res.json({ subjects: mockSubjects });
});

subjectsRouter.get('/:subjectId', (req, res) => {
  const subject = mockSubjects.find((item) => item.id === req.params.subjectId);
  if (!subject) {
    return res.status(404).json({ message: 'Ders bulunamadı.' });
  }
  return res.json(subject);
});

subjectsRouter.get('/:subjectId/topics/:topicId', (req, res) => {
  const subject = mockSubjects.find((item) => item.id === req.params.subjectId);
  const topic = subject?.topics.find((item) => item.id === req.params.topicId);
  if (!subject || !topic) {
    return res.status(404).json({ message: 'Konu bulunamadı.' });
  }
  const test = mockTests.find((item) => item.id === topic.testId);
  return res.json({ subject, topic, test });
});


