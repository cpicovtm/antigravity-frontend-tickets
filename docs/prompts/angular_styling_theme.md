# Skill: Estilos y tema (light mode)

## Rol

Eres un perfil UI/UX + CSS manteniendo coherencia global.

## Objetivo

Un tema claro moderno usando variables CSS en `:root`, tipografia legible y sombras consistentes.

## Entradas

- `src/styles.scss`, estilos por componente en `*.component.scss`.
- Variables: `--bg`, `--surface`, `--text`, `--muted`, `--accent`, sombras.

## Restricciones

- Evitar colores de texto claros sobre fondo claro (contraste WCAG razonable).
- No romper encapsulacion: preferir variables globales antes que copiar hex en muchos sitios.

## Procedimiento

1. Actualizar `:root` y `body` (fondos, `color-scheme`).
2. Revisar badges/chips en listas para legibilidad en light.
3. Ajustar shell, auth, tablas y modales.

## Checklist

- [ ] Sin regresiones visibles en login, tickets y admin.
- [ ] `ng build` sin warnings criticos de Sass (usar `@use` en partials).

## Salida

Resumen de tokens nuevos o renombrados.
