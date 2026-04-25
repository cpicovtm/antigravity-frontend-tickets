import { Component, inject } from '@angular/core';
import { NgIf } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { finalize } from 'rxjs/operators';
import { DataService } from '../core/data.service';

@Component({
  selector: 'app-ticket-create',
  standalone: true,
  imports: [ReactiveFormsModule, NgIf],
  templateUrl: './ticket-create.component.html',
  styleUrl: './ticket-create.component.scss',
})
export class TicketCreateComponent {
  private readonly fb = inject(FormBuilder);
  private readonly data = inject(DataService);
  private readonly router = inject(Router);

  loading = false;
  error = '';
  readonly form = this.fb.nonNullable.group({
    title: ['', Validators.required],
    description: ['', [Validators.required, Validators.minLength(10)]],
    priority: ['MEDIUM' as 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT', Validators.required],
  });

  submit(): void {
    if (this.form.invalid) return;
    this.loading = true;
    this.error = '';
    this.data
      .createTicket(this.form.getRawValue())
      .pipe(finalize(() => (this.loading = false)))
      .subscribe({
        next: (ticket) => void this.router.navigate(['/tickets', ticket.id]),
        error: () => {
          this.error = 'No se pudo crear el ticket.';
        },
      });
  }
}
