import { TestBed } from '@angular/core/testing';
import { provideRouter, UrlTree } from '@angular/router';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { describe, expect, it } from 'vitest';
import { roleGuard } from './role.guard';
import { AuthService } from './auth.service';

describe('roleGuard', () => {
  const route = {} as ActivatedRouteSnapshot;
  const state = {} as RouterStateSnapshot;

  it('permite si el perfil está en la lista', () => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        {
          provide: AuthService,
          useValue: {
            profile: () => 'ADMIN' as const,
            syncProfileFromToken: () => null,
          },
        },
      ],
    });
    const guard = roleGuard(['ADMIN']);
    const out = TestBed.runInInjectionContext(() => guard(route, state));
    expect(out).toBe(true);
  });

  it('usa syncProfileFromToken si profile es null', () => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        {
          provide: AuthService,
          useValue: {
            profile: () => null,
            syncProfileFromToken: () => 'SOPORTE' as const,
          },
        },
      ],
    });
    const guard = roleGuard(['SOPORTE']);
    const out = TestBed.runInInjectionContext(() => guard(route, state));
    expect(out).toBe(true);
  });

  it('redirige a /tickets si el perfil no autorizado', () => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        {
          provide: AuthService,
          useValue: {
            profile: () => 'CLIENTE' as const,
            syncProfileFromToken: () => null,
          },
        },
      ],
    });
    const guard = roleGuard(['ADMIN']);
    const out = TestBed.runInInjectionContext(() => guard(route, state));
    expect(out instanceof UrlTree).toBe(true);
  });
});
