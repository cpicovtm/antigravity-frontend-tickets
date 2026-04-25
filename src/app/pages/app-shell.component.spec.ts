import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { AppShellComponent } from './app-shell.component';
import { AuthService } from '../core/auth.service';

describe('AppShellComponent', () => {
  let fixture: ComponentFixture<AppShellComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppShellComponent, RouterTestingModule],
      providers: [
        {
          provide: AuthService,
          useValue: {
            profile: () => 'CLIENTE' as const,
            logout: vi.fn(),
          },
        },
      ],
    }).compileComponents();
    fixture = TestBed.createComponent(AppShellComponent);
  });

  it('isCliente es true cuando el perfil es CLIENTE', () => {
    expect(fixture.componentInstance.isCliente()).toBe(true);
  });

  it('logout llama a auth.logout y navega a login', () => {
    const auth = TestBed.inject(AuthService) as AuthService & { logout: ReturnType<typeof vi.fn> };
    const router = TestBed.inject(Router);
    const nav = vi.spyOn(router, 'navigateByUrl').mockReturnValue(Promise.resolve(true));
    fixture.componentInstance.logout();
    expect(auth.logout).toHaveBeenCalled();
    expect(nav).toHaveBeenCalledWith('/login');
  });
});
