# Flujo del proceso SDD + IA para Osiris

## Objetivo
Definir de forma simple como deberia operar el equipo cuando usa `Spec-Driven Development + IA` para cambios en `osiris` o `rest-osiris`.

## Donde deberia vivir
- `Wrike`: requerimiento oficial, responsables, estado y aprobaciones.
- `Repo`: reglas del agente, plantillas y contexto tecnico.
- `Merge Request o entrega`: implementacion, pruebas y evidencia.
- `Documento de proceso`: flujo comun, actores y responsabilidades.

## Donde viven los requerimientos no funcionales

### 1. Base global del proyecto
Aqui viven las reglas que deberian aplicar casi siempre:
- seguridad base,
- buenas practicas,
- restricciones de arquitectura,
- criterios de mantenibilidad,
- reglas de revision.

Lugar recomendado:
- `AGENTS.md` del proyecto,
- o un documento de estandares tecnicos compartidos.

### 2. Spec del cambio
Aqui viven los no funcionales especificos de una feature o fix:
- no degradar rendimiento,
- no romper compatibilidad,
- reutilizar una logica existente,
- respetar permisos de cierto modulo,
- agregar logs o evidencia determinada.

Lugar recomendado:
- seccion `Requerimientos no funcionales` dentro de la plantilla.

### 3. Gate de verificacion
Aqui se comprueba que los no funcionales realmente se cumplieron.

Lugar recomendado:
- `code review`,
- QA,
- definicion de terminado,
- checklist de merge.

## Actores

### 1. Negocio u operacion
- Expone la necesidad.
- Aclara el problema que quiere resolver.
- Valida si el resultado entregado tiene valor funcional.

### 2. Analista o PO
- Convierte la necesidad en una spec estructurada.
- Define alcance, no alcance y criterios de aceptacion.
- Mantiene el ticket de Wrike como fuente oficial del requerimiento.

### 3. Desarrollo
- Revisa impacto tecnico.
- Identifica modulos, capas y archivos probables.
- Evalua riesgo de regresion, dependencias y validacion esperada.

### 4. IA o Codex
- Lee la spec, `AGENTS.md` y el contexto del repo.
- Investiga, propone plan y ejecuta implementacion.
- Deja evidencia tecnica y funcional del cambio.

### 5. QA
- Valida criterios de aceptacion.
- Ejecuta pruebas funcionales y de regresion.
- Confirma que la evidencia sea suficiente para cerrar.

### 6. Lider o owner
- Decide prioridad.
- Revisa riesgo, faltantes y tradeoffs.
- Aprueba cierre o solicita nueva iteracion.

## Flujo del proceso

### 1. Detectar la necesidad
Actor principal:
- `Negocio u operacion`

Salida esperada:
- un problema claro,
- un resultado esperado,
- y una prioridad inicial.

### 2. Estructurar la spec
Actor principal:
- `Analista o PO`

Salida esperada:
- ticket en `Wrike`,
- objetivo,
- contexto actual,
- alcance,
- no alcance,
- criterios de aceptacion,
- y requerimientos no funcionales especificos del cambio.

### 3. Revisar impacto tecnico
Actor principal:
- `Desarrollo`

Salida esperada:
- capas afectadas,
- archivos probables,
- dependencias,
- riesgo de regresion,
- impactos no funcionales,
- validacion tecnica esperada.

### 4. Ejecutar con IA
Actor principal:
- `IA o Codex`

Entrada:
- spec,
- repo,
- reglas del proyecto,
- contexto tecnico.

Salida esperada:
- investigacion,
- plan,
- cambios en codigo,
- pruebas o evidencia.

### 5. Code review
Actor principal:
- `Desarrollo`

Salida esperada:
- revision de calidad,
- revision de alineacion con la spec,
- hallazgos tecnicos,
- y ajustes antes de pasar a QA.

### 6. Validar la entrega
Actores principales:
- `Desarrollo`
- `QA`

Salida esperada:
- confirmacion de criterios de aceptacion,
- revision de regresion,
- evidencia funcional,
- observaciones o faltantes.

### 7. Cerrar y retroalimentar
Actores principales:
- `Lider o owner`
- `Equipo`

Salida esperada:
- decision de cierre,
- decision de despliegue,
- aprendizajes para mejorar la siguiente iteracion,
- ajustes a la plantilla o al contexto si hicieron falta.

## Artefactos por fase
- Fase 1: necesidad inicial.
- Fase 2: spec en `Wrike`.
- Fase 3: impacto tecnico y riesgo.
- Fase 4: implementacion y evidencia.
- Fase 5: hallazgos de code review y ajustes.
- Fase 6: validacion y observaciones.
- Fase 7: cierre y aprendizajes.

## Regla practica
El flujo no deberia vivir solo en una presentacion.
La presentacion sirve para explicarlo.
El documento de proceso sirve para operarlo.
