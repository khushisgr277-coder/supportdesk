import mongoose from 'mongoose';

export default function validateTicketId(req, res, next) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: 'Invalid ticket ID.' });
  }
  next();
}
