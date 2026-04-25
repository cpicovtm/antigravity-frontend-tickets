import { describe, expect, it } from 'vitest';
import { normalizeTicket } from './ticket.mapper';

describe('normalizeTicket', () => {
  it('normaliza camelCase', () => {
    const t = normalizeTicket({
      id: '1',
      title: 'T',
      description: 'D',
      status: 'open',
      priority: 'high',
      userId: 'u',
      assignedTo: null,
      createdAt: 'c',
      updatedAt: 'u2',
    });
    expect(t).toMatchObject({
      id: '1',
      title: 'T',
      status: 'OPEN',
      priority: 'HIGH',
      userId: 'u',
      assignedTo: null,
    });
  });

  it('normaliza snake_case', () => {
    const t = normalizeTicket({
      id: '2',
      title: 'T',
      description: 'D',
      status: 'IN_PROGRESS',
      priority: 'LOW',
      user_id: 'uid',
      assigned_to: 'a',
      created_at: 'c',
      updated_at: 'u',
    });
    expect(t.userId).toBe('uid');
    expect(t.assignedTo).toBe('a');
  });

  it('status y priority desconocidos usan valores por defecto', () => {
    const t = normalizeTicket({
      id: '3',
      title: '',
      description: '',
      status: '???',
      priority: '???',
      userId: '',
      createdAt: '',
      updatedAt: '',
    });
    expect(t.status).toBe('OPEN');
    expect(t.priority).toBe('MEDIUM');
  });

  it('assigned vacío → null', () => {
    const t = normalizeTicket({
      id: '4',
      title: 'x',
      description: 'y',
      status: 'OPEN',
      priority: 'LOW',
      userId: 'u',
      assignedTo: '',
      createdAt: 'c',
      updatedAt: 'u',
    });
    expect(t.assignedTo).toBeNull();
  });
});
