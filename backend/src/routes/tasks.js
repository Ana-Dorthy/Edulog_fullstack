import { Router } from 'express';
import Task from '../models/Task.js';
import { requireRole } from '../middleware/auth.js';

const router = Router();

// Create task (teacher to class or student; student to self)
router.post('/', async (req, res) => {
  const payload = {
    title: req.body.title,
    description: req.body.description,
    dueDate: req.body.dueDate,
    createdByUid: req.user.uid,
    assigneeUid: req.body.assigneeUid || (req.user.role==='student' ? req.user.uid : null),
    classId: req.body.classId || null
  };
  const task = await Task.create(payload);
  res.json(task);
});

// List tasks: students see their class + personal; teachers see class tasks they created
router.get('/', async (req, res) => {
  let q = {};
  if (req.user.role === 'student') {
    q = { $or: [ { assigneeUid: req.user.uid }, { classId: req.query.classId || null } ] };
  } else {
    if (req.query.classId) q.classId = req.query.classId;
    q.createdByUid = req.user.uid;
  }
  const tasks = await Task.find(q).sort({ createdAt: -1 });
  res.json(tasks);
});

router.patch('/:id', async (req, res) => {
  const task = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(task);
});

router.delete('/:id', async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ ok: true });
});

export default router;
