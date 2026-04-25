import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NgIf } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { DataService } from '../core/data.service';
import { AuthService } from '../core/auth.service';
import { Ticket } from '../core/models';

@Component({
  selector: 'app-ticket-detail',
  standalone: true,
  imports: [NgIf],
  templateUrl: './ticket-detail.component.html',
  styleUrl: './ticket-detail.component.scss',
})
export class TicketDetailComponent implements OnInit {
  ticket: Ticket | null = null;
  loadError = '';

  constructor(
    private readonly route: ActivatedRoute,
    private readonly data: DataService,
    private readonly auth: AuthService,
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) {
      this.loadError = 'Identificador de ticket no válido.';
      return;
    }
    this.data.getTicketById(id).subscribe({
      next: (ticket) => (this.ticket = ticket),
      error: (err: unknown) => {
        const e = err as HttpErrorResponse;
        this.loadError =
          (e.error as { data?: { error?: string } } | undefined)?.data?.error ??
          e.message ??
          'No se pudo cargar el ticket.';
      },
    });
  }

  canManageStatus(): boolean {
    const role = this.auth.profile() ?? this.auth.syncProfileFromToken();
    return role === 'SOPORTE' || role === 'ADMIN';
  }

  setStatus(status: 'IN_PROGRESS' | 'REJECTED' | 'RESOLVED'): void {
    if (!this.ticket) return;
    this.data.updateTicketStatus(this.ticket.id, status).subscribe({
      next: (ticket) => (this.ticket = ticket),
      error: (err: unknown) => {
        const e = err as HttpErrorResponse;
        this.loadError =
          (e.error as { data?: { error?: string } } | undefined)?.data?.error ?? 'No se pudo actualizar el estado.';
      },
    });
  }
}
