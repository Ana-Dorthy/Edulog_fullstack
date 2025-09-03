import mongoose from 'mongoose';
const MCQSchema = new mongoose.Schema({
  question: String,
  options: [String],
  correctIndex: Number
}, { _id: false });

const TestSchema = new mongoose.Schema({
  title: String,
  classId: { type: mongoose.Schema.Types.ObjectId, ref: 'Classroom' },
  scheduledAt: Date,
  durationMins: Number,
  questions: [MCQSchema],
  createdByUid: String
}, { timestamps: true });
export default mongoose.model('Test', TestSchema);
