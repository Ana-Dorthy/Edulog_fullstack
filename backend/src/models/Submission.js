import mongoose from 'mongoose';
const SubmissionSchema = new mongoose.Schema({
  testId: { type: mongoose.Schema.Types.ObjectId, ref: 'Test' },
  studentUid: String,
  answers: [Number], // index of chosen options
  score: Number,
  submittedAt: Date
}, { timestamps: true });
export default mongoose.model('Submission', SubmissionSchema);
