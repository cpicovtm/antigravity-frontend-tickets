# Prompt Skills - Frontend Tickets

Directorio de plantillas y criterios para asistentes de IA que trabajen sobre este frontend **Angular 21**.

## Estructura recomendada de cada skill

1. Rol de la IA (por ejemplo: implementador Angular, revisor UX).
2. Objetivo concreto (una responsabilidad por prompt).
3. Entradas (rutas API, tipos, archivos existentes).
4. Restricciones (no tocar backend, no inline template si el proyecto exige archivos separados).
5. Procedimiento paso a paso.
6. Checklist de calidad (build, rutas, accesibilidad basica).
7. Formato de salida (archivos a crear/modificar).

## Skills disponibles

| Archivo | Uso |
|---------|-----|
| `frontend_setup.md` | Inicializar o alinear proyecto Angular con este repo. |
| `angular_auth_interceptor.md` | Login, registro, JWT, guards y perfil desde token. |
| `angular_tickets_feature.md` | Lista, detalle, crear ticket y estados. |
| `angular_admin_crud.md` | Tablas admin, modales, permisos ADMIN vs API 403. |
| `angular_styling_theme.md` | Variables globales, light mode, componentes. |
| `testing_and_quality_frontend.md` | Pruebas unitarias y cobertura (objetivo alineado a la prueba tecnica). |

## Convenciones de calidad para IA

- No inventar endpoints: basarse en `../api-mocks-contract.md` del backend o en el codigo real de `backend-tickets`.
- No modificar el repositorio `backend-tickets` desde tareas de frontend salvo indicacion explicita.
- Preferir **un prompt = un problema** (evitar "haz toda la app").
- Tras cambios: `ng build` y, si aplica, `ng test`.
- Documentar en `docs/frontend_<n>_prompt.md` el texto del prompt y el resultado esperado cuando se use un flujo nuevo.

## Relacion con `docs/frontend_*_prompt.md`

Los archivos `frontend_1_prompt.md` … `frontend_4_prompt.md` son el **registro cronologico** de prompts ya aplicados en esta entrega (metodologia tipo prueba Antigravity). Los archivos de `prompts/` son **plantillas reutilizables** para iteraciones futuras.
