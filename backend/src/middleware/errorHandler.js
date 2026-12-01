export function notFoundHandler(req, res) {
  res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` });
}

export function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error);
  if (error.statusCode) return res.status(error.statusCode).json({ message: error.message });
  if (error.name === 'ValidationError') {
    return res.status(400).json({ message: Object.values(error.errors).map(item => item.message).join(' ') });
  }
  if (error.name === 'CastError') return res.status(400).json({ message: 'Invalid ticket ID.' });
  if (error.code === 11000) return res.status(409).json({ message: 'A ticket with these details already exists.' });
  console.error(error);
  res.status(500).json({ message: 'Internal server error.' });
}
