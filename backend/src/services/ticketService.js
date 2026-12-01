import Ticket from '../models/Ticket.js';

const normalizeStatus = value => value === 'In-Progress' ? 'In Progress' : value;
const escapeRegex = value => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const allowedStatuses = ['Open', 'In Progress', 'In-Progress', 'Resolved'];
const allowedPriorities = ['Low', 'Medium', 'High'];

export async function createTicket(input) {
  return Ticket.create({
    title: input.title,
    description: input.description,
    priority: input.priority || 'Medium',
    status: normalizeStatus(input.status || 'Open')
  });
}

export async function listTickets({ status, priority, search = '', page = '1', limit = '10' }) {
  if (status && !allowedStatuses.includes(status)) throw Object.assign(new Error('Status must be Open, In Progress, or Resolved.'), { statusCode: 400 });
  if (priority && !allowedPriorities.includes(priority)) throw Object.assign(new Error('Priority must be Low, Medium, or High.'), { statusCode: 400 });
  const currentPage = Math.max(1, parseInt(page, 10) || 1);
  const pageSize = Math.min(100, Math.max(1, parseInt(limit, 10) || 10));
  const filter = {};
  if (status) filter.status = normalizeStatus(status);
  if (priority) filter.priority = priority;
  if (String(search).trim()) {
    const keyword = escapeRegex(String(search).trim());
    filter.$or = [
      { title: { $regex: keyword, $options: 'i' } },
      { description: { $regex: keyword, $options: 'i' } }
    ];
  }
  const [tickets, total] = await Promise.all([
    Ticket.find(filter).sort({ createdAt: -1 }).skip((currentPage - 1) * pageSize).limit(pageSize).lean(),
    Ticket.countDocuments(filter)
  ]);
  return { tickets, pagination: { page: currentPage, limit: pageSize, total, pages: Math.ceil(total / pageSize) } };
}

export async function getTicket(id) {
  return Ticket.findById(id).lean();
}

export async function updateTicketFields(id, input) {
  const update = { ...input };
  if (update.status) update.status = normalizeStatus(update.status);
  return Ticket.findByIdAndUpdate(id, update, { new: true, runValidators: true });
}

export async function replaceTicket(id, input) {
  const ticket = await Ticket.findById(id);
  if (!ticket) return null;
  ticket.title = input.title;
  ticket.description = input.description;
  ticket.priority = input.priority;
  ticket.status = normalizeStatus(input.status);
  await ticket.save();
  return ticket;
}

export async function deleteTicket(id) {
  return Ticket.findByIdAndDelete(id);
}

export async function getDashboardStats() {
  const [total, open, inProgress, resolved, recent] = await Promise.all([
    Ticket.countDocuments(),
    Ticket.countDocuments({ status: 'Open' }),
    Ticket.countDocuments({ status: 'In Progress' }),
    Ticket.countDocuments({ status: 'Resolved' }),
    Ticket.find().sort({ createdAt: -1 }).limit(5).lean()
  ]);
  return { total, open, inProgress, resolved, recent };
}
