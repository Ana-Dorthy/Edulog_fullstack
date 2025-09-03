import Classroom from '../models/Classroom.js';
import { sendToTopic } from './notify.js';

export async function scheduleWeeklyReminders() {
  const classes = await Classroom.find({});
  for (const cls of classes) {
    const topic = `${process.env.NOTIFY_TOPIC_PREFIX || 'class_'}${cls._id}`;
    await sendToTopic(topic, {
      title: 'Weekly MCQ Reminder',
      body: `Your weekly MCQ test is scheduled soon for ${cls.name}.`,
      data: { type: 'weekly_mcq_reminder', classId: String(cls._id) }
    });
  }
}
