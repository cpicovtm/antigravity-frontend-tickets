import { Component, OnInit, inject } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { finalize } from 'rxjs/operators';
import { DataService } from '../core/data.service';
import { Profile } from '../core/models';
import { AuthService } from '../core/auth.service';
import { messageFromHttpError } from '../core/http-errors.util';

@Component({
  selector: 'app-admin-profiles',
  standalone: true,
  imports: [NgFor, NgIf, ReactiveFormsModule],
  templateUrl: './admin-profiles.component.html',
  styleUrl: './admin-profiles.component.scss',
})
export class AdminProfilesComponent implements OnInit {
  readonly auth = inject(AuthService);
  private readonly fb = inject(FormBuilder);
  private readonly data = inject(DataService);

  profiles: Profile[] = [];
  listError = '';
  createOpen = false;
  saving = false;
  modalError = '';

  readonly profileForm = this.fb.nonNullable.group({
    name: ['', Validators.required],
    description: [''],
  });

  ngOnInit(): void {
    this.reload();
  }

  reload(): void {
    this.listError = '';
    this.data.getProfiles().subscribe({
      next: (items) => (this.profiles = items),
      error: (err: unknown) => {
        this.listError = messageFromHttpError(err, 'No se pudieron cargar los perfiles.');
      },
    });
  }

  openCreate(): void {
    if (!this.auth.isAdmin()) return;
    this.modalError = '';
    this.profileForm.reset({ name: '', description: '' });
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
    if (!this.auth.isAdmin() || this.profileForm.invalid) return;
    this.saving = true;
    this.modalError = '';
    this.data
      .createProfile(this.profileForm.getRawValue())
      .pipe(finalize(() => (this.saving = false)))
      .subscribe({
        next: () => {
          this.closeCreate();
          this.reload();
        },
        error: (err: unknown) => {
          this.modalError = messageFromHttpError(err, 'No se pudo crear el perfil.');
        },
      });
  }
}
