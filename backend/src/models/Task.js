import mongoose from 'mongoose';
const TaskSchema = new mongoose.Schema({
  title: String,
  description: String,
  dueDate: Date,
  createdByUid: String,
  assigneeUid: String, // for personal tasks (student) or student targeted tasks
  classId: { type: mongoose.Schema.Types.ObjectId, ref: 'Classroom' },
  status: { type: String, enum: ['pending','in_progress','done'], default: 'pending' }
}, { timestamps: true });
export default mongoose.model('Task', TaskSchema);
