import { Injectable, computed, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, tap } from 'rxjs/operators';
import { Observable } from 'rxjs';
import { ApiEnvelope, AuthUser, LoginResponse, UserProfile } from './models';
import { decodeJwtPayload } from './jwt.util';

const API_URL = 'http://localhost:3000/api';
const TOKEN_KEY = 'tickets_jwt';
const USER_KEY = 'tickets_user';
const PROFILE_KEY = 'tickets_profile_name';

const KNOWN_PROFILES: UserProfile[] = ['ADMIN', 'SOPORTE', 'CLIENTE'];

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly tokenState = signal<string | null>(localStorage.getItem(TOKEN_KEY));
  private readonly userState = signal<AuthUser | null>(this.loadUser());
  private readonly profileState = signal<UserProfile | null>(this.loadProfile());

  readonly token = computed(() => this.tokenState());
  readonly user = computed(() => this.userState());
  readonly profile = computed(() => this.profileState());
  readonly isAuthenticated = computed(() => !!this.tokenState());

  constructor(private readonly http: HttpClient) {
    this.hydrateProfileFromTokenIfNeeded();
  }

  register(payload: { name: string; email: string; password: string; profileId?: string }): Observable<void> {
    return this.http.post<ApiEnvelope<AuthUser>>(`${API_URL}/auth/register`, payload).pipe(map(() => undefined));
  }

  login(payload: { email: string; password: string }): Observable<void> {
    return this.http.post<ApiEnvelope<LoginResponse>>(`${API_URL}/auth/login`, payload).pipe(
      tap((response) => {
        const token = response.data.token;
        const user = response.data.user;
        const profile = this.parseProfileFromToken(token);

        this.tokenState.set(token);
        this.userState.set(user);
        this.profileState.set(profile);

        localStorage.setItem(TOKEN_KEY, token);
        localStorage.setItem(USER_KEY, JSON.stringify(user));
        if (profile) {
          localStorage.setItem(PROFILE_KEY, profile);
        } else {
          localStorage.removeItem(PROFILE_KEY);
        }
      }),
      map(() => undefined),
    );
  }

  logout(): void {
    this.tokenState.set(null);
    this.userState.set(null);
    this.profileState.set(null);
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    localStorage.removeItem(PROFILE_KEY);
  }

  getToken(): string | null {
    return this.tokenState();
  }

  /** Si el perfil en memoria es null pero hay JWT, intenta leerlo y persistirlo (Base64URL). */
  syncProfileFromToken(): UserProfile | null {
    const token = this.tokenState();
    if (!token) {
      return null;
    }
    const current = this.profileState();
    if (current) {
      return current;
    }
    const parsed = this.parseProfileFromToken(token);
    if (parsed) {
      this.profileState.set(parsed);
      localStorage.setItem(PROFILE_KEY, parsed);
    }
    return parsed;
  }

  isAdmin(): boolean {
    return (this.profile() ?? this.syncProfileFromToken()) === 'ADMIN';
  }

  private hydrateProfileFromTokenIfNeeded(): void {
    const token = localStorage.getItem(TOKEN_KEY);
    if (!token) {
      return;
    }
    if (this.profileState()) {
      return;
    }
    const fromLs = localStorage.getItem(PROFILE_KEY);
    if (fromLs && KNOWN_PROFILES.includes(fromLs as UserProfile)) {
      this.profileState.set(fromLs as UserProfile);
      return;
    }
    const parsed = this.parseProfileFromToken(token);
    if (parsed) {
      this.profileState.set(parsed);
      localStorage.setItem(PROFILE_KEY, parsed);
    }
  }

  private parseProfileFromToken(token: string): UserProfile | null {
    const payload = decodeJwtPayload(token);
    if (!payload) {
      return null;
    }
    const raw = payload['profileName'] ?? payload['profile_name'];
    if (typeof raw !== 'string') {
      return null;
    }
    const upper = raw.trim().toUpperCase();
    return KNOWN_PROFILES.includes(upper as UserProfile) ? (upper as UserProfile) : null;
  }

  private loadUser(): AuthUser | null {
    const raw = localStorage.getItem(USER_KEY);
    if (!raw) {
      return null;
    }
    try {
      return JSON.parse(raw) as AuthUser;
    } catch {
      return null;
    }
  }

  private loadProfile(): UserProfile | null {
    const profile = localStorage.getItem(PROFILE_KEY);
    if (profile && KNOWN_PROFILES.includes(profile as UserProfile)) {
      return profile as UserProfile;
    }
    return null;
  }
}
