import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { TicketCreateComponent } from './ticket-create.component';

describe('TicketCreateComponent', () => {
  let fixture: ComponentFixture<TicketCreateComponent>;
  let http: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TicketCreateComponent, RouterTestingModule],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();
    fixture = TestBed.createComponent(TicketCreateComponent);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    http.verify();
  });

  it('no envía si el formulario es inválido', () => {
    fixture.detectChanges();
    fixture.componentInstance.form.setValue({ title: '', description: 'corta', priority: 'MEDIUM' });
    fixture.componentInstance.submit();
  });

  it('éxito navega al detalle del ticket', () => {
    const router = TestBed.inject(Router);
    const spy = vi.spyOn(router, 'navigate').mockReturnValue(Promise.resolve(true));
    fixture.detectChanges();
    fixture.componentInstance.form.setValue({
      title: 'Título',
      description: 'Descripción larga suficiente',
      priority: 'HIGH',
    });
    fixture.componentInstance.submit();
    const req = http.expectOne((r) => r.url.includes('/tickets') && r.method === 'POST');
    req.flush({
      status: 'success',
      data: {
        id: 'new-1',
        title: 'Título',
        description: 'Descripción larga suficiente',
        status: 'OPEN',
        priority: 'HIGH',
        userId: 'u',
        assignedTo: null,
        createdAt: 'c',
        updatedAt: 'u',
      },
    });
    expect(spy).toHaveBeenCalledWith(['/tickets', 'new-1']);
  });

  it('error asigna mensaje genérico', () => {
    fixture.detectChanges();
    fixture.componentInstance.form.setValue({
      title: 'Título',
      description: 'Descripción larga suficiente',
      priority: 'LOW',
    });
    fixture.componentInstance.submit();
    http.expectOne((r) => r.url.includes('/tickets')).flush(null, { status: 500, statusText: 'Err' });
    expect(fixture.componentInstance.error).toBe('No se pudo crear el ticket.');
  });
});
