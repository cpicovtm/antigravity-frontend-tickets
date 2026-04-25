# Frontend Task 3 - Tickets: lista, detalle y flujos por perfil

## Prompt usado

"Consume `GET /api/tickets` y `GET /api/tickets/:id` normalizando respuesta (camelCase / snake_case) con un mapper dedicado.  
Lista en tarjetas con estado y prioridad visibles; manejo de carga y errores HTTP.  
CLIENTE: formulario reactivo para `POST /api/tickets` con validaciones.  
SOPORTE/ADMIN: en detalle, botones para `PATCH /api/tickets/:id/status` con estados permitidos por negocio.  
Mensajes de error claros (incluido 403) usando utilidad centralizada."

## Resultado esperado

- Listado y detalle alineados al contrato API.
- Flujo cliente vs soporte respetado en UI y rutas.
- Errores de red y API visibles al usuario.
