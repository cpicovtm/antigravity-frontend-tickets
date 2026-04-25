/** Decodifica el payload de un JWT (Base64URL → JSON). */
export function decodeJwtPayload(token: string): Record<string, unknown> | null {
  try {
    const part = token.split('.')[1];
    if (!part) {
      return null;
    }
    const base64 = part.replace(/-/g, '+').replace(/_/g, '/');
    const pad = (4 - (base64.length % 4)) % 4;
    const json = atob(base64 + '='.repeat(pad));
    return JSON.parse(json) as Record<string, unknown>;
  } catch {
    return null;
  }
}
