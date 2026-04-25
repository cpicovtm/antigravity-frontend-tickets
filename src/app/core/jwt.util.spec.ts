import { describe, expect, it } from 'vitest';
import { decodeJwtPayload } from './jwt.util';
import { mockJwtWithPayload } from '../testing/jwt-mock';

describe('decodeJwtPayload', () => {
  it('decodifica un JWT válido', () => {
    const token = mockJwtWithPayload({ sub: 'u1', profileName: 'ADMIN' });
    expect(decodeJwtPayload(token)).toEqual({ sub: 'u1', profileName: 'ADMIN' });
  });

  it('acepta profile_name en snake_case', () => {
    const token = mockJwtWithPayload({ profile_name: 'SOPORTE' });
    expect(decodeJwtPayload(token)?.['profile_name']).toBe('SOPORTE');
  });

  it('devuelve null si falta el payload', () => {
    expect(decodeJwtPayload('not-a-jwt')).toBeNull();
  });

  it('devuelve null con JSON inválido en el payload', () => {
    const part = btoa('{').replace(/\+/g, '-').replace(/\//g, '_');
    expect(decodeJwtPayload(`h.${part}.s`)).toBeNull();
  });
});
