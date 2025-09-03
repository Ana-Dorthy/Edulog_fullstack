import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import mongoose from 'mongoose';
import cron from 'node-cron';
import { initFirebaseAdmin } from './config/firebase.js';
import { authMiddleware } from './middleware/auth.js';
import authRouter from './routes/auth.js';
import classRouter from './routes/classes.js';
import taskRouter from './routes/tasks.js';
import notesRouter from './routes/notes.js';
import testsRouter from './routes/tests.js';
import submissionsRouter from './routes/submissions.js';
import { scheduleWeeklyReminders } from './utils/scheduler.js';

const app = express();
app.use(cors());
app.use(helmet());
app.use(express.json({ limit: '10mb' }));
app.use(morgan('dev'));

const PORT = process.env.PORT || 4000;

// Mongo
mongoose.connect(process.env.MONGO_URI, { })
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => { console.error('Mongo error', err); process.exit(1); });

// Firebase Admin
initFirebaseAdmin();

app.get('/', (req, res) => res.json({ ok: true, name: 'EDULOG API' }));

app.use('/auth', authRouter);
// All routes below this line require Firebase auth
app.use(authMiddleware);
app.use('/classes', classRouter);
app.use('/tasks', taskRouter);
app.use('/notes', notesRouter);
app.use('/tests', testsRouter);
app.use('/submissions', submissionsRouter);

// Cron: runs every Monday 7:30 AM IST for weekly MCQ reminders
cron.schedule('0 2 * * 1', () => { // 2:00 UTC ~ 7:30 IST depending on DST
  scheduleWeeklyReminders().catch(console.error);
});

app.listen(PORT, () => console.log(`🚀 EDULOG API running on :${PORT}`));
