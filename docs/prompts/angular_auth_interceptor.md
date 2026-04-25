# Skill: Auth, JWT e interceptores

## Rol

Implementas autenticacion contra el backend `backend-tickets` sin duplicar logica de negocio.

## Objetivo

Login/registro, almacenamiento seguro de token, header `Authorization`, guards y derivacion de rol desde JWT (Base64URL).

## Entradas

- Contrato: `backend-tickets/docs/api-mocks-contract.md` (seccion Auth).
- Servicio `AuthService`, `jwt.interceptor.ts`, `auth.guard.ts`, `role.guard.ts`, `jwt.util.ts`.

## Restricciones

- No parsear JWT con `atob` directo sobre payload URL-safe sin normalizar padding y caracteres `-`/`_`.
- Mensajes de error legibles en espanol para el usuario final.

## Procedimiento

1. Mapear respuestas `{ status, data }` del backend.
2. Implementar `syncProfileFromToken` para refresco y guards.
3. Probar 401 en login y 403 en rutas restringidas.

## Checklist

- [ ] Rutas publicas (`/login`, `/register`) sin `authGuard`.
- [ ] Rutas privadas con token requerido.

## Salida

Cambios en `core/` y rutas; breve nota de riesgos (CORS, URL API).
