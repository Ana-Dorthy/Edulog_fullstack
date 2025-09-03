import mongoose from 'mongoose';
const ClassroomSchema = new mongoose.Schema({
  name: { type: String, required: true },
  teacherUid: { type: String, required: true },
  students: [{ uid: String }]
}, { timestamps: true });
export default mongoose.model('Classroom', ClassroomSchema);
