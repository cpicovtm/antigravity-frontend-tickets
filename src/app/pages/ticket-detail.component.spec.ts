import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ActivatedRoute } from '@angular/router';
import { afterEach, describe, expect, it } from 'vitest';
import { TicketDetailComponent } from './ticket-detail.component';
import { AuthService } from '../core/auth.service';
import { UserProfile } from '../core/models';

const ticketRow = {
  id: 't1',
  title: 'T',
  description: 'D',
  status: 'OPEN' as const,
  priority: 'LOW' as const,
  userId: 'u',
  assignedTo: null as string | null,
  createdAt: 'c',
  updatedAt: 'u',
};

describe('TicketDetailComponent', () => {
  let http: HttpTestingController;

  function setup(id: string | null, profile: UserProfile): ComponentFixture<TicketDetailComponent> {
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      imports: [TicketDetailComponent],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        {
          provide: ActivatedRoute,
          useValue: { snapshot: { paramMap: { get: (k: string) => (k === 'id' ? id : null) } } },
        },
        {
          provide: AuthService,
          useValue: {
            profile: () => profile,
            syncProfileFromToken: () => null,
          },
        },
      ],
    });
    http = TestBed.inject(HttpTestingController);
    return TestBed.createComponent(TicketDetailComponent);
  }

  afterEach(() => {
    http.verify();
  });

  it('muestra error si no hay id', () => {
    const fixture = setup(null, 'SOPORTE');
    fixture.detectChanges();
    expect(fixture.componentInstance.loadError).toBe('Identificador de ticket no válido.');
  });

  it('carga ticket y permite gestionar estado para SOPORTE', () => {
    const fixture = setup('t1', 'SOPORTE');
    fixture.detectChanges();
    http.expectOne((r) => r.url.includes('/tickets/t1')).flush({ status: 'success', data: ticketRow });
    expect(fixture.componentInstance.ticket?.id).toBe('t1');
    expect(fixture.componentInstance.canManageStatus()).toBe(true);

    fixture.componentInstance.setStatus('RESOLVED');
    const patch = http.expectOne((r) => r.url.includes('/status'));
    expect(patch.request.method).toBe('PATCH');
    patch.flush({ status: 'success', data: { ...ticketRow, status: 'RESOLVED' } });
    expect(fixture.componentInstance.ticket?.status).toBe('RESOLVED');
  });

  it('canManageStatus es false para CLIENTE', () => {
    const fixture = setup('t1', 'CLIENTE');
    fixture.detectChanges();
    http.expectOne((r) => r.url.includes('/tickets/t1')).flush({ status: 'success', data: ticketRow });
    expect(fixture.componentInstance.canManageStatus()).toBe(false);
  });

  it('setStatus no hace petición si no hay ticket', () => {
    const fixture = setup(null, 'ADMIN');
    fixture.detectChanges();
    fixture.componentInstance.setStatus('RESOLVED');
  });
});
