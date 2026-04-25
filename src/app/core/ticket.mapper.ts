import { Ticket, TicketPriority, TicketStatus } from './models';

function pickString(r: Record<string, unknown>, camel: string, snake: string): string {
  const v = r[camel] ?? r[snake];
  return v == null || v === '' ? '' : String(v);
}

function pickNullableString(r: Record<string, unknown>, camel: string, snake: string): string | null {
  const v = r[camel] ?? r[snake];
  if (v == null || v === '') {
    return null;
  }
  return String(v);
}

const STATUSES: TicketStatus[] = ['OPEN', 'IN_PROGRESS', 'RESOLVED', 'REJECTED'];
const PRIORITIES: TicketPriority[] = ['LOW', 'MEDIUM', 'HIGH', 'URGENT'];

function asStatus(v: string): TicketStatus {
  const u = v.trim().toUpperCase();
  return (STATUSES.includes(u as TicketStatus) ? u : 'OPEN') as TicketStatus;
}

function asPriority(v: string): TicketPriority {
  const u = v.trim().toUpperCase();
  return (PRIORITIES.includes(u as TicketPriority) ? u : 'MEDIUM') as TicketPriority;
}

/** Normaliza tickets del API (camelCase de Prisma o snake_case del contrato mock). */
export function normalizeTicket(raw: unknown): Ticket {
  const r = raw as Record<string, unknown>;
  return {
    id: pickString(r, 'id', 'id'),
    title: pickString(r, 'title', 'title'),
    description: pickString(r, 'description', 'description'),
    status: asStatus(pickString(r, 'status', 'status')),
    priority: asPriority(pickString(r, 'priority', 'priority')),
    userId: pickString(r, 'userId', 'user_id'),
    assignedTo: pickNullableString(r, 'assignedTo', 'assigned_to'),
    createdAt: pickString(r, 'createdAt', 'created_at'),
    updatedAt: pickString(r, 'updatedAt', 'updated_at'),
  };
}
