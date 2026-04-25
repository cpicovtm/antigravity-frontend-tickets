import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { AdminProfilesComponent } from './admin-profiles.component';
import { AuthService } from '../core/auth.service';

describe('AdminProfilesComponent', () => {
  let fixture: ComponentFixture<AdminProfilesComponent>;
  let http: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminProfilesComponent],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        {
          provide: AuthService,
          useValue: {
            isAdmin: () => true,
            profile: () => 'ADMIN',
          },
        },
      ],
    }).compileComponents();
    fixture = TestBed.createComponent(AdminProfilesComponent);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    http.verify();
  });

  it('carga perfiles al iniciar', () => {
    fixture.detectChanges();
    http.expectOne((r) => r.url.includes('/profiles')).flush({ status: 'success', data: [{ id: '1', name: 'P' }] });
    expect(fixture.componentInstance.profiles.length).toBe(1);
  });

  it('openCreate abre el modal para admin', () => {
    fixture.detectChanges();
    http.expectOne((r) => r.url.includes('/profiles')).flush({ status: 'success', data: [] });
    fixture.componentInstance.openCreate();
    expect(fixture.componentInstance.createOpen).toBe(true);
  });

  it('onBackdropClose cierra si el target es el backdrop', () => {
    fixture.detectChanges();
    http.expectOne((r) => r.url.includes('/profiles')).flush({ status: 'success', data: [] });
    fixture.componentInstance.openCreate();
    const el = document.createElement('div');
    fixture.componentInstance.onBackdropClose({ target: el, currentTarget: el } as unknown as MouseEvent);
    expect(fixture.componentInstance.createOpen).toBe(false);
  });

  it('submitCreate POST y recarga', () => {
    fixture.detectChanges();
    http.expectOne((r) => r.url.includes('/profiles')).flush({ status: 'success', data: [] });
    fixture.componentInstance.openCreate();
    fixture.componentInstance.profileForm.setValue({ name: 'Nuevo', description: 'D' });
    fixture.componentInstance.submitCreate();
    const post = http.expectOne((r) => r.url.includes('/profiles') && r.method === 'POST');
    post.flush({ status: 'success', data: { id: '2', name: 'Nuevo' } });
    http.expectOne((r) => r.url.includes('/profiles')).flush({ status: 'success', data: [{ id: '2', name: 'Nuevo' }] });
    expect(fixture.componentInstance.createOpen).toBe(false);
  });
});
