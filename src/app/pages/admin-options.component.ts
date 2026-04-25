import { Component, OnInit, inject } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { forkJoin } from 'rxjs';
import { finalize } from 'rxjs/operators';
import { DataService } from '../core/data.service';
import { ModuleItem, OptionItem } from '../core/models';
import { AuthService } from '../core/auth.service';
import { messageFromHttpError } from '../core/http-errors.util';

@Component({
  selector: 'app-admin-options',
  standalone: true,
  imports: [NgFor, NgIf, ReactiveFormsModule],
  templateUrl: './admin-options.component.html',
  styleUrl: './admin-options.component.scss',
})
export class AdminOptionsComponent implements OnInit {
  readonly auth = inject(AuthService);
  private readonly fb = inject(FormBuilder);
  private readonly data = inject(DataService);

  modules: ModuleItem[] = [];
  options: OptionItem[] = [];
  listError = '';
  createOpen = false;
  saving = false;
  modalError = '';

  readonly optionForm = this.fb.nonNullable.group({
    moduleId: ['', Validators.required],
    name: ['', Validators.required],
    path: [''],
  });

  ngOnInit(): void {
    this.reload();
  }

  reload(): void {
    this.listError = '';
    forkJoin({
      modules: this.data.getModules(),
      options: this.data.getOptions(),
    }).subscribe({
      next: ({ modules, options }) => {
        this.modules = modules;
        this.options = options;
      },
      error: (err: unknown) => {
        this.listError = messageFromHttpError(err, 'No se pudieron cargar módulos u opciones.');
      },
    });
  }

  moduleLabel(moduleId: string): string {
    return this.modules.find((m) => m.id === moduleId)?.name ?? moduleId;
  }

  openCreate(): void {
    if (!this.auth.isAdmin()) return;
    this.modalError = '';
    this.optionForm.reset({ moduleId: '', name: '', path: '' });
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
    if (!this.auth.isAdmin() || this.optionForm.invalid) return;
    this.saving = true;
    this.modalError = '';
    this.data
      .createOption(this.optionForm.getRawValue())
      .pipe(finalize(() => (this.saving = false)))
      .subscribe({
        next: () => {
          this.closeCreate();
          this.reload();
        },
        error: (err: unknown) => {
          this.modalError = messageFromHttpError(err, 'No se pudo crear la opción.');
        },
      });
  }
}
