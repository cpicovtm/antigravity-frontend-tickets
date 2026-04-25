# Skill: Feature Tickets (lista, detalle, crear)

## Rol

Implementas la vista principal de tickets y los flujos por perfil CLIENTE / SOPORTE / ADMIN.

## Objetivo

Consumir endpoints de tickets con modelo estable en UI y mapper defensivo ante variaciones de JSON.

## Entradas

- `GET/POST /api/tickets`, `PATCH /api/tickets/:id/status`.
- `DataService`, `ticket.mapper.ts`, componentes en `pages/`.

## Restricciones

- No asumir que `data` siempre es array: normalizar con funcion dedicada.
- Distinguir visualmente estado y prioridad sin perder accesibilidad (contraste en light mode).

## Procedimiento

1. Lista: estados de carga, error y vacio.
2. Detalle: acciones de estado solo para roles que el backend permite.
3. Crear: validaciones reactivas alineadas a DTO del backend.

## Checklist

- [ ] CLIENTE no ve acciones de soporte en detalle.
- [ ] `ng build` sin errores de plantilla.

## Salida

Archivos HTML/SCSS/TS actualizados; captura mental de flujo por rol.
