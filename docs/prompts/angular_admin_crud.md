# Skill: Administracion (perfiles, modulos, opciones)

## Rol

Construyes UI de administracion alineada a las reglas de autorizacion del backend (solo ADMIN en POST/PUT/DELETE).

## Objetivo

Tablas de lectura para todos los roles permitidos en ruta (hoy: solo ADMIN en `/admin/*`), creacion mediante modal, mensajes claros en 403.

## Entradas

- Rutas `GET/POST /api/profiles|modules|options` segun contrato.
- `AuthService.isAdmin()`, `messageFromHttpError`, partial `_admin-shared.scss`.

## Restricciones

- No mostrar boton "Nuevo" si `isAdmin()` es falso.
- No exponer rutas admin en sidebar para SOPORTE si el producto asi lo define.

## Procedimiento

1. Tabla responsive con cabeceras claras.
2. Modal: cerrar con backdrop, foco razonable, formulario validado.
3. Tras crear exitoso: cerrar modal y recargar lista.

## Checklist

- [ ] 403 muestra texto de permisos, no stack trace.
- [ ] Estilos admin reutilizan variables `--*` de `styles.scss`.

## Salida

Diff acotado a `pages/admin-*` y `core/http-errors.util.ts` si aplica.
