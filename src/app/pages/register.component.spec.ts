import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClient } from '@angular/common/http';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { RegisterComponent } from './register.component';
import { AuthService } from '../core/auth.service';

describe('RegisterComponent', () => {
  let fixture: ComponentFixture<RegisterComponent>;
  let http: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegisterComponent, RouterTestingModule],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    })
      .overrideProvider(AuthService, {
        deps: [HttpClient],
        useFactory: (c: HttpClient) => new AuthService(c),
      })
      .compileComponents();
    fixture = TestBed.createComponent(RegisterComponent);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    http.verify();
  });

  it('no registra si el formulario es inválido', () => {
    fixture.detectChanges();
    fixture.componentInstance.form.setValue({ name: '', email: '', password: '' });
    fixture.componentInstance.submit();
  });

  it('éxito navega a /login', () => {
    const router = TestBed.inject(Router);
    const spy = vi.spyOn(router, 'navigateByUrl').mockReturnValue(Promise.resolve(true));
    fixture.detectChanges();
    fixture.componentInstance.form.setValue({ name: 'Usuario', email: 'a@b.c', password: '123456' });
    fixture.componentInstance.submit();
    const req = http.expectOne((r) => r.url.includes('/auth/register'));
    expect(req.request.method).toBe('POST');
    req.flush({ status: 'success', data: { id: '1', name: 'Usuario', email: 'a@b.c', profileId: 'p' } });
    expect(spy).toHaveBeenCalledWith('/login');
  });

  it('error muestra mensaje del API o genérico', () => {
    fixture.detectChanges();
    fixture.componentInstance.form.setValue({ name: 'Usuario', email: 'a@b.c', password: '123456' });
    fixture.componentInstance.submit();
    const req = http.expectOne((r) => r.url.includes('/auth/register'));
    req.flush({ data: { error: 'Correo ya usado' } }, { status: 400, statusText: 'Bad Request' });
    expect(fixture.componentInstance.error).toBe('Correo ya usado');
  });
});
