/** JWT sintético con payload JSON en Base64URL (adecuado para `decodeJwtPayload`). */
export function mockJwtWithPayload(payload: Record<string, unknown>): string {
  const encoded = btoa(unescape(encodeURIComponent(JSON.stringify(payload))))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
  return `e30.${encoded}.x`;
}
