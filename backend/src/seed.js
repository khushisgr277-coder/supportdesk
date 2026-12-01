import 'dotenv/config';
import mongoose from 'mongoose';
const schema = new mongoose.Schema({ title: String, description: String, priority: String, status: String }, { timestamps: true });
const Ticket = mongoose.model('Ticket', schema);
await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/supportdesk');
await Ticket.deleteMany({});
await Ticket.insertMany([
  { title: 'Unable to reset password', description: 'The reset link expires before I can use it.', priority: 'High', status: 'Open' },
  { title: 'Invoice download issue', description: 'PDF invoice returns a blank page.', priority: 'Medium', status: 'In Progress' },
  { title: 'Update account email', description: 'Please help change the email on my account.', priority: 'Low', status: 'Resolved' }
]);
console.log('Inserted 3 sample tickets.');
await mongoose.disconnect();
