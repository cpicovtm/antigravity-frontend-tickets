import { Component, OnInit } from '@angular/core';
import { DatePipe, NgClass, NgFor, NgIf } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { RouterLink } from '@angular/router';
import { finalize } from 'rxjs/operators';
import { DataService } from '../core/data.service';
import { Ticket } from '../core/models';

@Component({
  selector: 'app-tickets-list',
  standalone: true,
  imports: [RouterLink, NgClass, DatePipe, NgFor, NgIf],
  templateUrl: './tickets-list.component.html',
  styleUrl: './tickets-list.component.scss',
})
export class TicketsListComponent implements OnInit {
  tickets: Ticket[] = [];
  loading = true;
  loadError = '';

  constructor(private readonly data: DataService) {}

  ngOnInit(): void {
    this.loading = true;
    this.loadError = '';
    this.data
      .getTickets()
      .pipe(finalize(() => (this.loading = false)))
      .subscribe({
        next: (tickets) => (this.tickets = tickets),
        error: (err: unknown) => {
          const e = err as HttpErrorResponse;
          const apiMsg = (e.error as { data?: { error?: string } } | undefined)?.data?.error;
          this.loadError =
            apiMsg ??
            (e.status === 0
              ? 'No se pudo conectar con el API. Revisa que el backend esté en marcha y CORS.'
              : e.message || 'No se pudieron cargar los tickets.');
        },
      });
  }

  trackById(_index: number, t: Ticket): string {
    return t.id;
  }

  labelStatus(s: string): string {
    const map: Record<string, string> = {
      OPEN: 'Abierto',
      IN_PROGRESS: 'En curso',
      RESOLVED: 'Resuelto',
      REJECTED: 'Rechazado',
    };
    return map[s] ?? s;
  }
}
