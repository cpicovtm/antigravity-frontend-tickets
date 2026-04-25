# Frontend Task 2 - Autenticacion, JWT y navegacion por rol

## Prompt usado

"Implementa login y registro consumiendo `POST /api/auth/login` y `POST /api/auth/register`.  
Persiste token y usuario; decodifica el JWT en Base64URL para obtener `profileName` y sincronizarlo al refrescar (`syncProfileFromToken`).  
Interceptor HTTP que adjunte `Authorization: Bearer <token>`.  
Guards: `authGuard` para rutas privadas y `roleGuard(roles)` para rutas por perfil.  
Layout shell con sidebar responsivo: enlaces segun rol (CLIENTE: nuevo ticket; ADMIN: administracion)."

## Resultado esperado

- Vistas login/registro funcionales con manejo de errores (`finalize` en peticiones).
- Token en peticiones protegidas.
- Perfil coherente con backend y guards aplicados en rutas hijas.
