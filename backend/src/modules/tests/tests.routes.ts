import { Router } from 'express';

import { mockTests } from '../../../data/mockData';

export const testsRouter = Router();

testsRouter.get('/:topicId', (req, res) => {
  const test = mockTests.find((item) => item.topicId === req.params.topicId);
  if (!test) {
    return res.status(404).json({ message: 'Test bulunamadı.' });
  }
  return res.json(test);
});

testsRouter.post('/:topicId/submit', (req, res) => {
  const test = mockTests.find((item) => item.topicId === req.params.topicId);
  if (!test) {
    return res.status(404).json({ message: 'Test bulunamadı.' });
  }

  const answers: number[] = Array.isArray(req.body.answers) ? req.body.answers : [];

  let correct = 0;
  test.questions.forEach((question, index) => {
    if (answers[index] === question.answerIndex) {
      correct += 1;
    }
  });

  const score = Math.round((correct / test.questions.length) * 100);

  return res.json({
    totalQuestions: test.questions.length,
    correct,
    incorrect: test.questions.length - correct,
    score,
  });
});


