# SDD + IA para Osiris

Esta carpeta muestra como adaptar el laboratorio a un contexto real como `Osiris + rest-osiris`.

## Objetivo
Bajar el modelo `SDD + IA` a un entorno con:
- monolito PHP,
- API REST separada,
- riesgo real de regresion,
- cambios en SQL,
- y dependencias entre proyectos.

## Piezas del modelo
- `plantillas/plantilla-spec-maestra.md`: documento funcional end-to-end del cambio
- `plantillas/plantilla-feature-osiris.md`: especificacion tecnica local para una feature
- `plantillas/plantilla-fix-osiris.md`: especificacion tecnica local para un fix
- `presentacion-sdd-ia-osiris.md`: guion de presentacion para explicar el flujo
- `presentacion-formato-sdd-ia-osiris.md`: presentacion enfocada en el formato de requerimientos
- `presentacion-formato-sdd-ia-osiris.html`: version HTML lista para mostrar en navegador
- `ejemplo-requerimiento-osiris-campanias-vigencia.md`: ejemplo concreto de requerimiento claro para Osiris

## Regla recomendada
La `spec maestra` vive oficialmente en Wrike.

Cada repo mantiene su propia especificacion tecnica local:
- `osiris/docs-lab/...`
- `rest-osiris/docs-lab/...`

## Relacion entre artefactos
- `Wrike`: fuente oficial del trabajo, aprobaciones y estado
- `Spec maestra`: describe el cambio completo y el contrato funcional
- `Spec por repo`: describe el delta tecnico de cada proyecto
- `AGENTS.md`: reglas permanentes del agente en cada repo
- `PR/MR + CI`: validacion tecnica y revision humana
