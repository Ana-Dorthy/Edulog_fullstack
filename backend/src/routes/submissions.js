import { Router } from 'express';
import Submission from '../models/Submission.js';
import Test from '../models/Test.js';
import { requireRole } from '../middleware/auth.js';

const router = Router();

// Student submits answers
router.post('/', requireRole('student'), async (req, res) => {
  const { testId, answers } = req.body;
  const test = await Test.findById(testId);
  if (!test) return res.status(404).json({ error: 'Test not found' });
  // Score
  let score = 0;
  test.questions.forEach((q, i) => { if (answers[i] === q.correctIndex) score++; });
  const submission = await Submission.create({
    testId, studentUid: req.user.uid, answers, score, submittedAt: new Date()
  });
  res.json(submission);
});

// Teacher views submissions for a test
router.get('/by-test/:testId', requireRole('teacher'), async (req, res) => {
  const subs = await Submission.find({ testId: req.params.testId }).sort({ createdAt: -1 });
  res.json(subs);
});

// Student views own results
router.get('/mine', requireRole('student'), async (req, res) => {
  const subs = await Submission.find({ studentUid: req.user.uid }).sort({ createdAt: -1 });
  res.json(subs);
});

export default router;
