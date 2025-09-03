import mongoose from 'mongoose';
const UserSchema = new mongoose.Schema({
  uid: { type: String, required: true, unique: true },
  email: String,
  displayName: String,
  role: { type: String, enum: ['teacher', 'student'], default: 'student' },
  classId: { type: mongoose.Schema.Types.ObjectId, ref: 'Classroom' }
}, { timestamps: true });
export default mongoose.model('User', UserSchema);
