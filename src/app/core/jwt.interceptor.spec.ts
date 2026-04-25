import { TestBed } from '@angular/core/testing';
import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { firstValueFrom } from 'rxjs';
import { afterEach, describe, expect, it } from 'vitest';
import { jwtInterceptor } from './jwt.interceptor';
import { AuthService } from './auth.service';

describe('jwtInterceptor', () => {
  afterEach(() => {
    TestBed.inject(HttpTestingController).verify();
    TestBed.resetTestingModule();
  });

  it('no añade Authorization si no hay token', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([jwtInterceptor])),
        provideHttpClientTesting(),
        { provide: AuthService, useValue: { getToken: () => null as string | null } },
      ],
    });
    const client = TestBed.inject(HttpClient);
    const p = firstValueFrom(client.get('/x'));
    const req = TestBed.inject(HttpTestingController).expectOne('/x');
    expect(req.request.headers.get('Authorization')).toBeNull();
    req.flush({});
    await p;
  });

  it('añade Bearer si hay token', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([jwtInterceptor])),
        provideHttpClientTesting(),
        { provide: AuthService, useValue: { getToken: () => 'abc.def.ghi' } },
      ],
    });
    const client = TestBed.inject(HttpClient);
    const p = firstValueFrom(client.get('/y'));
    const req = TestBed.inject(HttpTestingController).expectOne('/y');
    expect(req.request.headers.get('Authorization')).toBe('Bearer abc.def.ghi');
    req.flush({});
    await p;
  });
});
