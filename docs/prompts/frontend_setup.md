# Skill: Setup Angular (este repositorio)

## Rol

Eres un desarrollador Angular senior configurando el proyecto `frontend-tickets`.

## Objetivo

Dejar el proyecto listo para desarrollo y CI: CLI 21, standalone, SCSS, HTTP, zona de Angular, sin templates inline en componentes de negocio.

## Entradas

- `package.json`, `angular.json`, `src/main.ts`, `src/app/app.config.ts`.

## Restricciones

- No eliminar `zone.js` ni `provideZoneChangeDetection` sin justificar (evita UI que no repinta tras HTTP).
- API base configurable por `.env`: `NG_APP_API_URL` (fallback `http://localhost:3000/api`).

## Procedimiento

1. Verificar version de Node compatible con Angular 21.
2. Verificar `.env` / `.env.example` y valor `NG_APP_API_URL`.
3. Confirmar `bootstrapApplication` y `provideRouter`, `provideHttpClient(withInterceptors([...]))`.
4. Mantener componentes con `templateUrl` / `styleUrl` para vistas de producto.

## Checklist

- [ ] `ng build` exitoso.
- [ ] `ng serve` levanta sin errores en consola del navegador.

## Salida

Lista de archivos tocados y comandos usados.
