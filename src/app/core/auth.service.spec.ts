import { TestBed } from '@angular/core/testing';
import { HttpClient } from '@angular/common/http';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { firstValueFrom } from 'rxjs';
import { afterEach, describe, expect, it } from 'vitest';
import { AuthService } from './auth.service';
import { mockJwtWithPayload } from '../testing/jwt-mock';

describe('AuthService', () => {
  let http: HttpTestingController;

  function setup(options?: { keepStorage?: boolean }): AuthService {
    if (!options?.keepStorage) {
      localStorage.clear();
    }
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).overrideProvider(AuthService, {
      deps: [HttpClient],
      useFactory: (client: HttpClient) => new AuthService(client),
    });
    http = TestBed.inject(HttpTestingController);
    return TestBed.inject(AuthService);
  }

  afterEach(() => {
    http.verify();
    localStorage.clear();
  });

  it('register POST', async () => {
    const auth = setup();
    const p = firstValueFrom(auth.register({ name: 'A', email: 'a@b.c', password: 'secret12' }));
    const req = http.expectOne((r) => r.url.includes('/auth/register'));
    expect(req.request.method).toBe('POST');
    req.flush({ status: 'success', data: { id: '1', name: 'A', email: 'a@b.c', profileId: 'p' } });
    await p;
  });

  it('login guarda token, usuario y perfil', async () => {
    const auth = setup();
    const token = mockJwtWithPayload({ profileName: 'SOPORTE' });
    const user = { id: '1', name: 'N', email: 'e@e.e', profileId: 'p' };
    const p = firstValueFrom(auth.login({ email: 'e@e.e', password: 'secret12' }));
    http.expectOne((r) => r.url.includes('/auth/login')).flush({
      status: 'success',
      data: { token, user },
    });
    await p;
    expect(auth.getToken()).toBe(token);
    expect(auth.user()).toEqual(user);
    expect(auth.profile()).toBe('SOPORTE');
    expect(localStorage.getItem('tickets_jwt')).toBe(token);
  });

  it('logout limpia estado y localStorage', async () => {
    const auth = setup();
    const token = mockJwtWithPayload({ profileName: 'ADMIN' });
    const p = firstValueFrom(auth.login({ email: 'e@e.e', password: 'x' }));
    http.expectOne((r) => r.url.includes('/auth/login')).flush({
      status: 'success',
      data: { token, user: { id: '1', name: 'N', email: 'e@e.e', profileId: 'p' } },
    });
    await p;
    auth.logout();
    expect(auth.getToken()).toBeNull();
    expect(localStorage.getItem('tickets_jwt')).toBeNull();
  });

  it('constructor hidrata perfil desde JWT si solo hay token en localStorage', () => {
    localStorage.clear();
    const token = mockJwtWithPayload({ profileName: 'CLIENTE' });
    localStorage.setItem('tickets_jwt', token);
    const auth = setup({ keepStorage: true });
    expect(auth.profile()).toBe('CLIENTE');
  });

  it('syncProfileFromToken sin token devuelve null', () => {
    const auth = setup();
    expect(auth.syncProfileFromToken()).toBeNull();
  });

  it('syncProfileFromToken devuelve el perfil ya cargado', async () => {
    const auth = setup();
    const token = mockJwtWithPayload({ profileName: 'ADMIN' });
    const p = firstValueFrom(auth.login({ email: 'e@e.e', password: 'x' }));
    http.expectOne((r) => r.url.includes('/auth/login')).flush({
      status: 'success',
      data: { token, user: { id: '1', name: 'N', email: 'e@e.e', profileId: 'p' } },
    });
    await p;
    expect(auth.syncProfileFromToken()).toBe('ADMIN');
    expect(auth.syncProfileFromToken()).toBe('ADMIN');
  });

  it('isAdmin es true para perfil ADMIN', async () => {
    const auth = setup();
    const token = mockJwtWithPayload({ profileName: 'ADMIN' });
    const p = firstValueFrom(auth.login({ email: 'e@e.e', password: 'x' }));
    http.expectOne((r) => r.url.includes('/auth/login')).flush({
      status: 'success',
      data: { token, user: { id: '1', name: 'N', email: 'e@e.e', profileId: 'p' } },
    });
    await p;
    expect(auth.isAdmin()).toBe(true);
  });

  it('hidrata perfil desde localStorage al construir', () => {
    localStorage.clear();
    localStorage.setItem('tickets_jwt', mockJwtWithPayload({ profileName: 'ADMIN' }));
    localStorage.setItem('tickets_profile_name', 'ADMIN');
    const auth = setup({ keepStorage: true });
    expect(auth.profile()).toBe('ADMIN');
  });

  it('loadUser tolera JSON inválido en localStorage', () => {
    localStorage.setItem('tickets_user', '{invalid');
    const auth = setup();
    expect(auth.user()).toBeNull();
  });

  it('parseProfileFromToken ignora perfiles desconocidos', async () => {
    const auth = setup();
    const token = mockJwtWithPayload({ profileName: 'UNKNOWN' });
    const p = firstValueFrom(auth.login({ email: 'e@e.e', password: 'x' }));
    http.expectOne((r) => r.url.includes('/auth/login')).flush({
      status: 'success',
      data: { token, user: { id: '1', name: 'N', email: 'e@e.e', profileId: 'p' } },
    });
    await p;
    expect(auth.profile()).toBeNull();
  });
});
