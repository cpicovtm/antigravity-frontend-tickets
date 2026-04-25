import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { AdminModulesComponent } from './admin-modules.component';
import { AuthService } from '../core/auth.service';

describe('AdminModulesComponent', () => {
  let fixture: ComponentFixture<AdminModulesComponent>;
  let http: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminModulesComponent],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        {
          provide: AuthService,
          useValue: { isAdmin: () => true, profile: () => 'ADMIN' },
        },
      ],
    }).compileComponents();
    fixture = TestBed.createComponent(AdminModulesComponent);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    http.verify();
  });

  it('carga módulos y crea uno', () => {
    fixture.detectChanges();
    http.expectOne((r) => r.url.includes('/modules')).flush({ status: 'success', data: [] });
    fixture.componentInstance.openCreate();
    fixture.componentInstance.moduleForm.setValue({ name: 'M1', description: '' });
    fixture.componentInstance.submitCreate();
    const post = http.expectOne((r) => r.method === 'POST');
    post.flush({ status: 'success', data: { id: 'm1', name: 'M1', active: true } });
    http.expectOne((r) => r.method === 'GET').flush({ status: 'success', data: [{ id: 'm1', name: 'M1' }] });
    expect(fixture.componentInstance.modules.length).toBe(1);
  });
});
