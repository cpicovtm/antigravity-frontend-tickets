# Frontend Task 4 - Administracion, UI tabular, modales y tema claro

## Prompt usado

"Seccion administracion solo para ADMIN en rutas y navegacion; SOPORTE no ve enlaces a perfiles/modulos/opciones.  
Pantallas con tabla de datos y boton superior 'Nuevo' que abre modal con formulario reactivo.  
Al crear, si el backend responde 403, mostrar mensaje explicito de permisos (`messageFromHttpError`).  
Estilos en light mode moderno: variables CSS globales, tipografia Plus Jakarta Sans, sombras suaves, tablas y modales accesibles (`role='dialog'`, backdrop).  
Estilos compartidos admin en partial SCSS (`@use` sin deprecacion Sass)."

## Resultado esperado

- Rutas `/admin/*` protegidas solo para ADMIN en el router.
- Tablas + modales sin formularios fijos en la pagina principal.
- Tema claro coherente en shell, auth, tickets y admin.
- Documentacion de prompts reproducible para otros agentes.
