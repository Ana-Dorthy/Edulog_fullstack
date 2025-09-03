import { Router } from 'express';
import Note from '../models/Note.js';
import { requireRole } from '../middleware/auth.js';

const router = Router();

// Metadata only; upload file to Firebase Storage from client and send URL here
router.post('/', requireRole('teacher'), async (req, res) => {
  const note = await Note.create({
    title: req.body.title,
    fileUrl: req.body.fileUrl,
    fileType: req.body.fileType || 'pdf',
    uploadedByUid: req.user.uid,
    classId: req.body.classId
  });
  res.json(note);
});

router.get('/', async (req, res) => {
  const notes = await Note.find({ classId: req.query.classId }).sort({ createdAt: -1 });
  res.json(notes);
});

export default router;
