import { Router } from 'express';
import Classroom from '../models/Classroom.js';
import { requireRole } from '../middleware/auth.js';
import { getAdmin } from '../config/firebase.js';

const router = Router();

// Create class (teacher)
router.post('/', requireRole('teacher'), async (req, res) => {
  const cls = await Classroom.create({ name: req.body.name, teacherUid: req.user.uid, students: [] });
  res.json(cls);
});

// Join class (student)
router.post('/:id/join', requireRole('student'), async (req, res) => {
  const cls = await Classroom.findById(req.params.id);
  if (!cls) return res.status(404).json({ error: 'Not found' });
  if (!cls.students.find(s => s.uid === req.user.uid)) cls.students.push({ uid: req.user.uid });
  await cls.save();

  // Subscribe student token to topic can be done on client; here we just return the topic name
  res.json({ ok: true, topic: `${process.env.NOTIFY_TOPIC_PREFIX || 'class_'}${cls._id}` });
});

// List my classes (teacher or student)
router.get('/mine', async (req, res) => {
  if (req.user.role === 'teacher') {
    const classes = await Classroom.find({ teacherUid: req.user.uid });
    return res.json(classes);
  } else {
    const classes = await Classroom.find({ 'students.uid': req.user.uid });
    return res.json(classes);
  }
});

// Roster & progress (teacher)
router.get('/:id/roster', requireRole('teacher'), async (req, res) => {
  const cls = await Classroom.findById(req.params.id);
  if (!cls) return res.status(404).json({ error: 'Not found' });
  res.json(cls.students);
});

export default router;
