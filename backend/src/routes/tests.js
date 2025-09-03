import { Router } from 'express';
import Test from '../models/Test.js';
import { requireRole } from '../middleware/auth.js';

const router = Router();

// Teacher schedules a test
router.post('/', requireRole('teacher'), async (req, res) => {
  const test = await Test.create({
    title: req.body.title,
    classId: req.body.classId,
    scheduledAt: req.body.scheduledAt,
    durationMins: req.body.durationMins || 30,
    questions: req.body.questions || [],
    createdByUid: req.user.uid
  });
  res.json(test);
});

router.get('/', async (req, res) => {
  const tests = await Test.find({ classId: req.query.classId }).sort({ scheduledAt: 1 });
  res.json(tests);
});

router.get('/:id', async (req, res) => {
  const test = await Test.findById(req.params.id);
  if (!test) return res.status(404).json({ error: 'Not found' });
  res.json(test);
});

export default router;
