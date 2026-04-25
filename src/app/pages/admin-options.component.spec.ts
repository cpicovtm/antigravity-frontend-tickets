import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { AdminOptionsComponent } from './admin-options.component';
import { AuthService } from '../core/auth.service';

describe('AdminOptionsComponent', () => {
  let fixture: ComponentFixture<AdminOptionsComponent>;
  let http: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminOptionsComponent],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        {
          provide: AuthService,
          useValue: { isAdmin: () => true, profile: () => 'ADMIN' },
        },
      ],
    }).compileComponents();
    fixture = TestBed.createComponent(AdminOptionsComponent);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    http.verify();
  });

  it('reload carga módulos y opciones', () => {
    fixture.detectChanges();
    const reqs = http.match(() => true);
    expect(reqs.length).toBe(2);
    for (const req of reqs) {
      if (req.request.url.includes('/modules')) {
        req.flush({ status: 'success', data: [{ id: 'mod', name: 'Mod' }] });
      } else {
        req.flush({ status: 'success', data: [{ id: 'opt', moduleId: 'mod', name: 'O' }] });
      }
    }
    expect(fixture.componentInstance.options.length).toBe(1);
    expect(fixture.componentInstance.moduleLabel('mod')).toBe('Mod');
  });

  it('submitCreate envía POST y recarga', () => {
    fixture.detectChanges();
    for (const req of http.match(() => true)) {
      req.flush({ status: 'success', data: [] });
    }
    fixture.componentInstance.openCreate();
    fixture.componentInstance.optionForm.setValue({ moduleId: 'm', name: 'Op', path: '/p' });
    fixture.componentInstance.submitCreate();
    const post = http.expectOne((r) => r.method === 'POST' && r.url.includes('/options'));
    post.flush({ status: 'success', data: { id: 'o1', moduleId: 'm', name: 'Op' } });
    for (const req of http.match(() => true)) {
      if (req.request.url.includes('/modules')) {
        req.flush({ status: 'success', data: [{ id: 'm', name: 'M' }] });
      } else {
        req.flush({ status: 'success', data: [{ id: 'o1', moduleId: 'm', name: 'Op' }] });
      }
    }
  });
});
