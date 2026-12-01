import * as tickets from '../services/ticketService.js';

export async function create(req, res) {
  const { title, description } = req.body;
  if (!String(title || '').trim() || !String(description || '').trim()) {
    return res.status(400).json({ message: 'Title and description are required.' });
  }
  const ticket = await tickets.createTicket(req.body);
  res.status(201).json(ticket);
}

export async function list(req, res) {
  res.json(await tickets.listTickets(req.query));
}

export async function get(req, res) {
  const ticket = await tickets.getTicket(req.params.id);
  if (!ticket) return res.status(404).json({ message: 'Ticket not found.' });
  res.json(ticket);
}

export async function patch(req, res) {
  const allowed = ['status', 'priority'];
  const keys = Object.keys(req.body);
  if (!keys.length || keys.some(key => !allowed.includes(key))) {
    return res.status(400).json({ message: 'PATCH accepts status and/or priority.' });
  }
  const ticket = await tickets.updateTicketFields(req.params.id, req.body);
  if (!ticket) return res.status(404).json({ message: 'Ticket not found.' });
  res.json(ticket);
}

export async function replace(req, res) {
  const { title, description, priority, status } = req.body;
  if (!String(title || '').trim() || !String(description || '').trim() || !priority || !status) {
    return res.status(400).json({ message: 'Title, description, priority, and status are required.' });
  }
  const ticket = await tickets.replaceTicket(req.params.id, req.body);
  if (!ticket) return res.status(404).json({ message: 'Ticket not found.' });
  res.json(ticket);
}

export async function remove(req, res) {
  const ticket = await tickets.deleteTicket(req.params.id);
  if (!ticket) return res.status(404).json({ message: 'Ticket not found.' });
  res.status(204).end();
}

export async function stats(req, res) {
  res.json(await tickets.getDashboardStats());
}
