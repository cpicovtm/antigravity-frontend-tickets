import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { TicketsListComponent } from './tickets-list.component';

describe('TicketsListComponent', () => {
  let fixture: ComponentFixture<TicketsListComponent>;
  let http: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TicketsListComponent],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();
    fixture = TestBed.createComponent(TicketsListComponent);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    http.verify();
  });

  it('muestra error de carga si falla el API', () => {
    fixture.detectChanges();
    http.expectOne((r) => r.url.includes('/tickets')).flush(null, { status: 0, statusText: 'Error' });
    expect(fixture.componentInstance.loadError.length).toBeGreaterThan(0);
    expect(fixture.componentInstance.loading).toBe(false);
  });

  it('carga tickets al iniciar', () => {
    fixture.detectChanges();
    const req = http.expectOne((r) => r.url.includes('/tickets'));
    req.flush([
      {
        id: '1',
        title: 'T',
        description: 'D',
        status: 'OPEN',
        priority: 'LOW',
        userId: 'u',
        assignedTo: null,
        createdAt: 'c',
        updatedAt: 'u',
      },
    ]);
    expect(fixture.componentInstance.tickets.length).toBe(1);
    expect(fixture.componentInstance.loading).toBe(false);
  });

  it('labelStatus traduce estados conocidos', () => {
    expect(fixture.componentInstance.labelStatus('OPEN')).toBe('Abierto');
    expect(fixture.componentInstance.labelStatus('UNKNOWN')).toBe('UNKNOWN');
  });

  it('trackById devuelve id', () => {
    expect(
      fixture.componentInstance.trackById(0, {
        id: 'x',
        title: '',
        description: '',
        status: 'OPEN',
        priority: 'LOW',
        userId: '',
        assignedTo: null,
        createdAt: '',
        updatedAt: '',
      }),
    ).toBe('x');
  });
});
