# Frontend Task 1 - Setup Angular y arquitectura base

## Prompt usado

"Crea un proyecto Angular 21 desde cero con CLI: routing, SCSS, standalone, sin SSR.  
Configura `provideHttpClient` con interceptor JWT, `provideZoneChangeDetection` e import de `zone.js` en `main.ts` para deteccion de cambios estable.  
Estructura carpetas: `core/` (auth, interceptors, guards, modelos, utilidades HTTP), `pages/` (vistas por feature).  
No uses templates inline: cada componente con `templateUrl` y `styleUrl` en archivos separados."

## Resultado esperado

- Proyecto `ng new` ejecutable (`ng serve`, `ng build`).
- `app.config.ts` con router, HTTP e interceptor.
- `main.ts` con `zone.js` y arranque estable.
- Convencion de componentes standalone con HTML/SCSS externos.
