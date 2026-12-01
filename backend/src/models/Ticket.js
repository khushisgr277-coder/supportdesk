import mongoose from 'mongoose';

const ticketSchema = new mongoose.Schema({
  title: { type: String, required: [true, 'Title is required.'], trim: true, maxlength: [120, 'Title cannot exceed 120 characters.'] },
  description: { type: String, required: [true, 'Description is required.'], trim: true, maxlength: [5000, 'Description cannot exceed 5000 characters.'] },
  priority: { type: String, enum: ['Low', 'Medium', 'High'], default: 'Medium' },
  status: { type: String, enum: ['Open', 'In Progress', 'Resolved'], default: 'Open' }
}, { timestamps: true, versionKey: false });

export default mongoose.models.Ticket || mongoose.model('Ticket', ticketSchema);
