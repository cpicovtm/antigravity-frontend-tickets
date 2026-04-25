import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { ApiEnvelope, ModuleItem, OptionItem, Profile, Ticket, TicketPriority, TicketStatus } from './models';
import { normalizeTicket } from './ticket.mapper';

const API_URL = (import.meta.env['NG_APP_API_URL'] as string | undefined) ?? 'http://localhost:3000/api';

function asArray<T>(value: unknown): T[] {
  return Array.isArray(value) ? (value as T[]) : [];
}

/** Soporta cuerpo `{ status, data: [...] }`, lista directa o `data` serializado como string. */
function extractListRows(body: unknown): unknown[] {
  if (Array.isArray(body)) {
    return body;
  }
  if (body && typeof body === 'object' && 'data' in body) {
    const raw = (body as { data: unknown }).data;
    if (Array.isArray(raw)) {
      return raw;
    }
    if (typeof raw === 'string') {
      try {
        const parsed: unknown = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
      } catch {
        return [];
      }
    }
  }
  return [];
}

@Injectable({ providedIn: 'root' })
export class DataService {
  constructor(private readonly http: HttpClient) {}

  getTickets(): Observable<Ticket[]> {
    return this.http.get<unknown>(`${API_URL}/tickets`).pipe(
      map((body) =>
        extractListRows(body)
          .map((row) => normalizeTicket(row))
          .filter((t) => !!t.id),
      ),
    );
  }

  getTicketById(id: string): Observable<Ticket> {
    return this.http
      .get<ApiEnvelope<unknown>>(`${API_URL}/tickets/${id}`)
      .pipe(map((response) => normalizeTicket(response?.data)));
  }

  createTicket(payload: { title: string; description: string; priority: TicketPriority }): Observable<Ticket> {
    return this.http
      .post<ApiEnvelope<unknown>>(`${API_URL}/tickets`, payload)
      .pipe(map((response) => normalizeTicket(response?.data)));
  }

  updateTicketStatus(id: string, status: Extract<TicketStatus, 'IN_PROGRESS' | 'REJECTED' | 'RESOLVED'>): Observable<Ticket> {
    return this.http
      .patch<ApiEnvelope<unknown>>(`${API_URL}/tickets/${id}/status`, { status })
      .pipe(map((response) => normalizeTicket(response?.data)));
  }

  getProfiles(): Observable<Profile[]> {
    return this.http.get<ApiEnvelope<Profile[]>>(`${API_URL}/profiles`).pipe(map((response) => asArray(response?.data)));
  }

  createProfile(payload: { name: string; description?: string }): Observable<Profile> {
    return this.http
      .post<ApiEnvelope<Profile>>(`${API_URL}/profiles`, payload)
      .pipe(map((response) => response.data));
  }

  getModules(): Observable<ModuleItem[]> {
    return this.http.get<ApiEnvelope<ModuleItem[]>>(`${API_URL}/modules`).pipe(map((response) => asArray(response?.data)));
  }

  createModule(payload: { name: string; description?: string; active?: boolean }): Observable<ModuleItem> {
    return this.http
      .post<ApiEnvelope<ModuleItem>>(`${API_URL}/modules`, payload)
      .pipe(map((response) => response.data));
  }

  getOptions(): Observable<OptionItem[]> {
    return this.http.get<ApiEnvelope<OptionItem[]>>(`${API_URL}/options`).pipe(map((response) => asArray(response?.data)));
  }

  createOption(payload: { moduleId: string; name: string; path?: string; icon?: string }): Observable<OptionItem> {
    return this.http
      .post<ApiEnvelope<OptionItem>>(`${API_URL}/options`, payload)
      .pipe(map((response) => response.data));
  }
}
