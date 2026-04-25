# Frontend Tickets - Angular 21

Frontend para la plataforma de tickets con:

- Login y registro
- Interceptor JWT para peticiones HTTP
- Dashboard responsivo con sidebar
- Vistas de administración de perfiles, módulos y opciones
- Listado de tickets con visualización por estado/prioridad
- Flujo CLIENTE para crear tickets
- Flujo SOPORTE/ADMIN para cambiar estado del ticket

## API backend esperada

Base URL configurable por `.env`:

- `NG_APP_API_URL` (fallback: `http://localhost:3000/api`)

Endpoints usados:

- `POST /auth/login`
- `POST /auth/register`
- `GET /tickets`
- `GET /tickets/:id`
- `POST /tickets`
- `PATCH /tickets/:id/status`
- `GET/POST /profiles`
- `GET/POST /modules`
- `GET/POST /options`

Rutas de administración en el frontend: `/admin/perfiles`, `/admin/modulos`, `/admin/opciones` (solo perfil **ADMIN**).

## Requisitos

- Node `>= 20.19.0`
- npm `>= 10`

## Ejecutar en desarrollo

Crear variables de entorno (si no existe):

```bash
cp .env.example .env
```

```bash
npx -y -p node@20.19.0 -p @angular/cli@latest ng serve
```

App: `http://localhost:4200`

## Build

```bash
npx -y -p node@20.19.0 -p @angular/cli@latest ng build
```

## Tests y cobertura

Requisito de Node para el CLI de Angular 21: `>= 20.19.0`.

```bash
# Tests en una pasada (Vitest)
npm test -- --watch=false

# Cobertura (V8); informes en ./coverage/ (HTML, lcov, texto)
npm run test:coverage
```

Los umbrales mínimos globales (80 %) están definidos en `angular.json` (objetivo `test` → `coverageThresholds`). Las plantillas `.html` y estilos `.scss` se excluyen del cómputo de cobertura para medir sobre todo la lógica TypeScript.

## Documentación de prompts (IA / agentes)

- Registro cronológico de tareas: `docs/frontend_1_prompt.md` … `docs/frontend_4_prompt.md`
- Plantillas reutilizables para agentes: `docs/prompts/README.md` y archivos en `docs/prompts/`
- Contrato API de referencia (repo backend): `../backend-tickets/docs/api-mocks-contract.md`
