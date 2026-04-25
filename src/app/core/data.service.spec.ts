import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { firstValueFrom } from 'rxjs';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { DataService } from './data.service';

const API = 'http://localhost:3000/api';

describe('DataService', () => {
  let service: DataService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), DataService],
    });
    service = TestBed.inject(DataService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    http.verify();
  });

  it('getTickets mapea lista en raíz', async () => {
    const p = firstValueFrom(service.getTickets());
    http.expectOne(`${API}/tickets`).flush([
      {
        id: 't1',
        title: 'A',
        description: 'B',
        status: 'OPEN',
        priority: 'LOW',
        userId: 'u',
        assignedTo: null,
        createdAt: 'c',
        updatedAt: 'u',
      },
    ]);
    const rows = await p;
    expect(rows.length).toBe(1);
    expect(rows[0].id).toBe('t1');
  });

  it('getTickets lee data como array', async () => {
    const p = firstValueFrom(service.getTickets());
    http
      .expectOne(`${API}/tickets`)
      .flush({ data: [{ id: '1', title: 'X', description: '', status: 'OPEN', priority: 'MEDIUM', userId: '', assignedTo: null, createdAt: '', updatedAt: '' }] });
    const rows = await p;
    expect(rows[0].title).toBe('X');
  });

  it('getTickets parsea data string JSON', async () => {
    const row = { id: '2', title: 'Y', description: '', status: 'OPEN', priority: 'MEDIUM', userId: '', assignedTo: null, createdAt: '', updatedAt: '' };
    const p = firstValueFrom(service.getTickets());
    http.expectOne(`${API}/tickets`).flush({ data: JSON.stringify([row]) });
    const rows = await p;
    expect(rows[0].id).toBe('2');
  });

  it('getTickets ignora data string inválida', async () => {
    const p = firstValueFrom(service.getTickets());
    http.expectOne(`${API}/tickets`).flush({ data: 'not-json' });
    expect(await p).toEqual([]);
  });

  it('getTickets filtra filas sin id', async () => {
    const p = firstValueFrom(service.getTickets());
    http.expectOne(`${API}/tickets`).flush([{ title: 'no id' }]);
    expect(await p).toEqual([]);
  });

  it('getTicketById', async () => {
    const p = firstValueFrom(service.getTicketById('x'));
    http.expectOne(`${API}/tickets/x`).flush({
      status: 'success',
      data: { id: 'x', title: 'T', description: 'D', status: 'RESOLVED', priority: 'URGENT', userId: 'u', assignedTo: null, createdAt: 'c', updatedAt: 'u' },
    });
    const t = await p;
    expect(t.id).toBe('x');
  });

  it('createTicket y updateTicketStatus', async () => {
    const ticket = { id: '1', title: '', description: '', status: 'OPEN' as const, priority: 'LOW' as const, userId: '', assignedTo: null, createdAt: '', updatedAt: '' };
    const p1 = firstValueFrom(service.createTicket({ title: 'a', description: 'b', priority: 'HIGH' }));
    http.expectOne(`${API}/tickets`).flush({ status: 'success', data: { ...ticket, priority: 'HIGH' } });
    const t = await p1;
    expect(t.priority).toBe('HIGH');
    const p2 = firstValueFrom(service.updateTicketStatus('1', 'RESOLVED'));
    http.expectOne(`${API}/tickets/1/status`).flush({ status: 'success', data: { ...ticket, status: 'RESOLVED' } });
    const t2 = await p2;
    expect(t2.status).toBe('RESOLVED');
  });

  it('getProfiles y createProfile', async () => {
    const p1 = firstValueFrom(service.getProfiles());
    http.expectOne(`${API}/profiles`).flush({ status: 'success', data: [{ id: 'a', name: 'A' }] });
    const profiles = await p1;
    expect(profiles.length).toBe(1);
    const p2 = firstValueFrom(service.createProfile({ name: 'N' }));
    http.expectOne(`${API}/profiles`).flush({ status: 'success', data: { id: 'p1', name: 'N' } });
    const created = await p2;
    expect(created.id).toBe('p1');
  });

  it('getModules y createModule', async () => {
    const p1 = firstValueFrom(service.getModules());
    http.expectOne(`${API}/modules`).flush({ status: 'success', data: [] });
    await p1;
    const p2 = firstValueFrom(service.createModule({ name: 'M' }));
    http.expectOne(`${API}/modules`).flush({ status: 'success', data: { id: 'm1', name: 'M' } });
    const m = await p2;
    expect(m.name).toBe('M');
  });

  it('getOptions y createOption', async () => {
    const p1 = firstValueFrom(service.getOptions());
    http.expectOne(`${API}/options`).flush({ status: 'success', data: [] });
    await p1;
    const p2 = firstValueFrom(service.createOption({ moduleId: 'm', name: 'O' }));
    http.expectOne(`${API}/options`).flush({ status: 'success', data: { id: 'o1', moduleId: 'm', name: 'O' } });
    const o = await p2;
    expect(o.moduleId).toBe('m');
  });
});
