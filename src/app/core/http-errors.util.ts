import { HttpErrorResponse } from '@angular/common/http';

/** Mensaje legible para errores de API; 403 → permisos. */
export function messageFromHttpError(err: unknown, fallback: string): string {
  const e = err as HttpErrorResponse;
  if (e.status === 403) {
    return 'No tienes permisos para realizar esta acción.';
  }
  const body = e.error as { data?: { error?: string } } | undefined;
  if (body?.data?.error && typeof body.data.error === 'string') {
    return body.data.error;
  }
  if (e.status === 0) {
    return 'No se pudo conectar con el servidor.';
  }
  return e.message || fallback;
}
