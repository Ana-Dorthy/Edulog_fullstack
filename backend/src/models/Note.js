import mongoose from 'mongoose';
const NoteSchema = new mongoose.Schema({
  title: String,
  fileUrl: String,
  fileType: String,
  uploadedByUid: String,
  classId: { type: mongoose.Schema.Types.ObjectId, ref: 'Classroom' }
}, { timestamps: true });
export default mongoose.model('Note', NoteSchema);
