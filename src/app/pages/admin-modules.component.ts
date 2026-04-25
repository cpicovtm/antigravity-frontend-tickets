import { Component, OnInit, inject } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { finalize } from 'rxjs/operators';
import { DataService } from '../core/data.service';
import { ModuleItem } from '../core/models';
import { AuthService } from '../core/auth.service';
import { messageFromHttpError } from '../core/http-errors.util';

@Component({
  selector: 'app-admin-modules',
  standalone: true,
  imports: [NgFor, NgIf, ReactiveFormsModule],
  templateUrl: './admin-modules.component.html',
  styleUrl: './admin-modules.component.scss',
})
export class AdminModulesComponent implements OnInit {
  readonly auth = inject(AuthService);
  private readonly fb = inject(FormBuilder);
  private readonly data = inject(DataService);

  modules: ModuleItem[] = [];
  listError = '';
  createOpen = false;
  saving = false;
  modalError = '';

  readonly moduleForm = this.fb.nonNullable.group({
    name: ['', Validators.required],
    description: [''],
  });

  ngOnInit(): void {
    this.reload();
  }

  reload(): void {
    this.listError = '';
    this.data.getModules().subscribe({
      next: (items) => (this.modules = items),
      error: (err: unknown) => {
        this.listError = messageFromHttpError(err, 'No se pudieron cargar los módulos.');
      },
    });
  }

  openCreate(): void {
    if (!this.auth.isAdmin()) return;
    this.modalError = '';
    this.moduleForm.reset({ name: '', description: '' });
    this.createOpen = true;
  }

  closeCreate(): void {
    this.createOpen = false;
    this.modalError = '';
    this.saving = false;
  }

  onBackdropClose(ev: MouseEvent): void {
    if (ev.target === ev.currentTarget) {
      this.closeCreate();
    }
  }

  submitCreate(): void {
    if (!this.auth.isAdmin() || this.moduleForm.invalid) return;
    this.saving = true;
    this.modalError = '';
    this.data
      .createModule({ ...this.moduleForm.getRawValue(), active: true })
      .pipe(finalize(() => (this.saving = false)))
      .subscribe({
        next: () => {
          this.closeCreate();
          this.reload();
        },
        error: (err: unknown) => {
          this.modalError = messageFromHttpError(err, 'No se pudo crear el módulo.');
        },
      });
  }
}
