import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClient } from '@angular/common/http';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { LoginComponent } from './login.component';
import { AuthService } from '../core/auth.service';
import { mockJwtWithPayload } from '../testing/jwt-mock';

describe('LoginComponent', () => {
  let fixture: ComponentFixture<LoginComponent>;
  let http: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoginComponent, RouterTestingModule],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    })
      .overrideProvider(AuthService, {
        deps: [HttpClient],
        useFactory: (c: HttpClient) => new AuthService(c),
      })
      .compileComponents();
    fixture = TestBed.createComponent(LoginComponent);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    http.verify();
  });

  it('no envía login si el formulario es inválido', () => {
    fixture.detectChanges();
    fixture.componentInstance.form.setValue({ email: '', password: '' });
    fixture.componentInstance.submit();
  });

  it('éxito llama a navigateByUrl(/tickets)', () => {
    const router = TestBed.inject(Router);
    const spy = vi.spyOn(router, 'navigateByUrl').mockReturnValue(Promise.resolve(true));
    fixture.detectChanges();
    fixture.componentInstance.form.setValue({ email: 'a@b.c', password: '123456' });
    fixture.componentInstance.submit();
    const req = http.expectOne((r) => r.url.includes('/auth/login'));
    req.flush({
      status: 'success',
      data: {
        token: mockJwtWithPayload({ profileName: 'ADMIN' }),
        user: { id: '1', name: 'N', email: 'a@b.c', profileId: 'p' },
      },
    });
    expect(spy).toHaveBeenCalledWith('/tickets');
  });

  it('error HTTP muestra mensaje del API', () => {
    fixture.detectChanges();
    fixture.componentInstance.form.setValue({ email: 'a@b.c', password: '123456' });
    fixture.componentInstance.submit();
    const req = http.expectOne((r) => r.url.includes('/auth/login'));
    req.flush(
      { data: { error: 'Credenciales inválidas' } },
      { status: 401, statusText: 'Unauthorized' },
    );
    expect(fixture.componentInstance.error).toBe('Credenciales inválidas');
  });
});
