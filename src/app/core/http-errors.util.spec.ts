import { describe, expect, it } from 'vitest';
import { HttpErrorResponse } from '@angular/common/http';
import { messageFromHttpError } from './http-errors.util';

type ErrLike = Pick<HttpErrorResponse, 'status' | 'message' | 'error'>;

describe('messageFromHttpError', () => {
  it('403 → mensaje de permisos', () => {
    const err = new HttpErrorResponse({ status: 403, statusText: 'Forbidden' });
    expect(messageFromHttpError(err, 'fallback')).toBe('No tienes permisos para realizar esta acción.');
  });

  it('usa data.error del cuerpo cuando existe', () => {
    const err = new HttpErrorResponse({
      status: 400,
      error: { data: { error: 'Correo duplicado' } },
    });
    expect(messageFromHttpError(err, 'fallback')).toBe('Correo duplicado');
  });

  it('status 0 → conexión', () => {
    const err = new HttpErrorResponse({ status: 0, error: null });
    expect(messageFromHttpError(err, 'fallback')).toBe('No se pudo conectar con el servidor.');
  });

  it('usa message o fallback', () => {
    const withMsg = { status: 502, message: 'Puerta mala', error: {} } as ErrLike as HttpErrorResponse;
    expect(messageFromHttpError(withMsg, 'fallback')).toBe('Puerta mala');
    const noMsg = { status: 502, message: '', error: {} } as ErrLike as HttpErrorResponse;
    expect(messageFromHttpError(noMsg, 'solo fallback')).toBe('solo fallback');
  });
});
