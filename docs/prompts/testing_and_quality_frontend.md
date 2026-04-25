# Skill: Testing y calidad (frontend)

## Rol

Configuras o amplian pruebas unitarias en Angular alineadas a la prueba tecnica (cobertura objetivo >= 80% cuando se exija).

## Objetivo

Tests significativos para servicios (auth, mapper HTTP, mapeo de tickets) y componentes clave sin fragilidad innecesaria.

## Entradas

- Runner del proyecto (`ng test` con Vitest segun `angular.json`).
- `*.spec.ts` junto a componentes o en carpetas de test si el equipo las usa.

## Restricciones

- No mockear todo el DOM sin necesidad; priorizar servicios y logica pura.
- No desactivar reglas de lint salvo justificacion en comentario.

## Procedimiento

1. Identificar funciones puras (`normalizeTicket`, `messageFromHttpError`, decodificacion JWT).
2. Anadir specs con casos borde (403, cuerpo sin `data`, array vacio).
3. Ejecutar `ng test` y revisar reporte de cobertura.

## Checklist

- [ ] Tests pasan en CI local.
- [ ] Cobertura documentada si el entregable lo exige.

## Salida

Comando exacto para reproducir cobertura en `README.md` si cambia.
