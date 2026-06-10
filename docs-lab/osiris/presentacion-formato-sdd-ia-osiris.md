# Presentacion - Formato SDD + IA para Osiris

## 1. Hoy vs nuevo enfoque
Hoy solemos guiar a la IA directamente con un prompt sobre el cambio.
Eso funciona, pero depende mucho de:

- que tanto contexto recordamos dar,
- que tan claro este el ticket,
- y que tanto criterio tenga quien hace la solicitud.

Con `SDD + IA`, primero se define una especificacion clara y luego la IA trabaja sobre esa base.

### Mejora esperada
- Menos improvisacion.
- Mas trazabilidad.
- Mejor validacion.
- Menos riesgo de regresion.

### Costo o desventaja
- Exige mas claridad al inicio.
- Si se exagera, puede volverse burocratico.

## 2. Problema actual
- Tickets ambiguos o incompletos.
- Dependencia de conocimiento tribal.
- Dificultad para saber alcance, no alcance y riesgo real del cambio.
- Validacion poco estructurada.
- Riesgo de regresiones en modulos legacy.

## 3. Artefactos del modelo
- `Wrike`: fuente oficial del requerimiento y del seguimiento.
- `Requerimiento claro`: especificacion funcional y tecnica del cambio.
- `AGENTS.md`: reglas del repo para guiar a la IA.
- `Codigo`: implementacion del cambio.
- `Evidencia`: pruebas, capturas, validacion tecnica y funcional.

## 4. Flujo del proceso y actores
Este flujo conviene definirlo en dos lugares:

- en la presentacion, para explicarlo al equipo,
- y en un documento fuente del proceso, para que no dependa de una slide.

Documento sugerido:
- `docs-lab/osiris/proceso-sdd-ia-osiris.md`
- `docs-lab/osiris/requerimientos-no-funcionales-osiris.md`

### Actores
- `Negocio u operacion`: plantea la necesidad y valida valor.
- `Analista o PO`: estructura la spec en Wrike.
- `Desarrollo`: revisa impacto tecnico, riesgo y dependencias.
- `IA o Codex`: investiga, planea, implementa y deja evidencia.
- `QA`: valida criterios, regresion y evidencia.
- `Lider o owner`: aprueba cierre y prioriza ajustes.

### Flujo
1. Se detecta la necesidad.
2. Se estructura la spec en Wrike, incluyendo no funcionales del cambio.
3. Desarrollo revisa impacto, no alcance y guardrails tecnicos.
4. La IA trabaja con la spec y el repo.
5. Desarrollo hace code review.
6. Desarrollo y QA validan.
7. El equipo cierra y registra aprendizajes.

## 5. How to feature
Si quiero crear una nueva funcionalidad, el flujo seria:

1. Defino la necesidad.
2. La bajo al formato.
3. Desarrollo revisa impacto tecnico y riesgo.
4. La IA lee requerimiento + repo + reglas.
5. La entrega se valida contra la spec.

## 6. Plantillas que usariamos

Primero se explica que plantillas existen.
Luego se muestra una slide por plantilla con sus campos requeridos.

### 6.1 Spec maestra
Se usa cuando el cambio afecta mas de un proyecto o necesita una vista end-to-end.

Debe dejar claro:
- objetivo funcional completo,
- alcance y no alcance,
- contrato funcional,
- criterios de aceptacion,
- relacion entre `osiris` y `rest-osiris`.

Archivo:
- `docs-lab/osiris/plantillas/plantilla-spec-maestra.md`

### 6.2 Feature Osiris
Se usa para una nueva funcionalidad o ajuste evolutivo dentro de un repo.

Debe dejar claro:
- sistema afectado,
- capas afectadas,
- modulos o archivos probables,
- riesgo,
- validacion y evidencia esperada.

Archivo:
- `docs-lab/osiris/plantillas/plantilla-feature-osiris.md`

### 6.3 Fix Osiris
Se usa para bugs o correcciones donde importa mucho reproducir y medir impacto.

Debe dejar claro:
- pasos para reproducir,
- resultado actual,
- resultado esperado,
- escenarios relacionados,
- validacion de no regresion.

Archivo:
- `docs-lab/osiris/plantillas/plantilla-fix-osiris.md`

## 7. Spec maestra: campos requeridos
Se usa cuando el cambio toca mas de un proyecto o cuando varios equipos deben ejecutar una misma definicion funcional.

Debe producir:
- una vista end-to-end del cambio,
- un contrato comun entre repos,
- criterios de aceptacion compartidos,
- requerimientos no funcionales compartidos,
- y una ruta de implementacion y despliegue.

- `ID o referencia`
- `Nombre corto`
- `Objetivo de negocio`
- `Contexto actual`
- `Proyectos afectados`
- `Flujo funcional objetivo`
- `Alcance`
- `No alcance`
- `Criterios de aceptacion end-to-end`
- `Reglas de negocio compartidas`
- `Requerimientos no funcionales compartidos`
- `Contrato de integracion`
- `Dependencias`
- `Orden sugerido de implementacion`
- `Validacion esperada`
- `Evidencia esperada`
- `Riesgo de regresion`
- `Consideraciones de despliegue`
- `Referencias a specs por proyecto`
- `Resultado de la iteracion`
- `Aprendizajes para IA`

## 8. Feature Osiris: campos requeridos
Se usa para una nueva funcionalidad o ajuste evolutivo dentro de un repo.

Debe producir:
- un cambio acotado,
- capas afectadas visibles,
- riesgo de regresion identificado,
- guardrails no funcionales claros,
- y validacion/evidencia claras.

- `Sistema afectado`
- `Nombre corto`
- `Objetivo`
- `Contexto actual`
- `Cambio solicitado`
- `Capa o capas afectadas`
- `Alcance`
- `No alcance`
- `Criterios de aceptacion`
- `Reglas de negocio`
- `Requerimientos no funcionales`
- `Permisos o perfiles impactados`
- `Contrato de integracion`
- `Impacto en datos`
- `Impacto tecnico esperado`
- `Riesgo de regresion`
- `Validacion tecnica esperada`
- `Evidencia esperada`
- `Consideraciones de despliegue`
- `Definicion de terminado`
- `Resultado de la iteracion`
- `Aprendizajes para IA`

## 9. Fix Osiris: campos requeridos
Se usa para bugs, regresiones, problemas de integracion o casos borde.

Debe producir:
- una reproduccion clara,
- un resultado esperado claro,
- un analisis de impacto,
- restricciones no funcionales de la correccion,
- y evidencia del antes y despues.

- `Sistema afectado`
- `Nombre corto`
- `Problema actual`
- `Contexto`
- `Capas afectadas`
- `Datos de prueba o precondiciones`
- `Pasos para reproducir`
- `Resultado actual`
- `Resultado esperado`
- `Alcance`
- `No alcance`
- `Origen probable`
- `Requerimientos no funcionales`
- `Criterios de aceptacion`
- `Escenarios relacionados a validar`
- `Impacto en integracion`
- `Analisis de impacto esperado`
- `Riesgo de regresion`
- `Validacion tecnica esperada`
- `Evidencia esperada`
- `Consideraciones de despliegue`
- `Definicion de terminado`
- `Resultado de la iteracion`
- `Aprendizajes para IA`

## 10. Regla simple para escoger plantilla
- Si toca varios sistemas: `spec maestra`.
- Si es una nueva funcionalidad en un repo: `feature`.
- Si es una correccion: `fix`.

## 11. Ejemplo real en Osiris
Se preparo un ejemplo en:

- `docs-lab/osiris/ejemplo-requerimiento-osiris-campanias-vigencia.md`

Caso:
- modulo `Campañas`,
- cambio: agregar columna y filtro de `Vigencia actual` en el listado administrativo.

Lo que ya deja claro este ejemplo:
- existe logica previa de vigencia en el modelo,
- el problema real esta en exponer esa capacidad en la interfaz,
- el objetivo es dar visibilidad rapida al equipo comercial y operativo,
- y el cambio se queda dentro de `osiris`.

## 12. Que deja claro ese ejemplo
El ejemplo deja claro:
- objetivo del cambio,
- contexto actual del modulo,
- alcance y no alcance,
- capas y archivos probables,
- reglas de negocio para calcular vigencia,
- requerimientos no funcionales de mantenibilidad, seguridad y performance,
- criterios de aceptacion verificables,
- riesgo de regresion,
- validacion tecnica esperada,
- evidencia esperada,
- y definicion de terminado.

## 13. Como usaria la IA ese requerimiento
Con ese formato, la IA ya no recibe una instruccion vaga como:

`agrega un filtro de vigencia en campañas`

Sino una entrada mucho mas util:
- sabe el modulo,
- entiende el contexto,
- identifica archivos probables,
- conoce criterios de aceptacion,
- conoce no alcance,
- y sabe como debe validarse.

## 14. Si el cambio toca `osiris + rest-osiris`
La recomendacion es usar:
- una `spec maestra` para el cambio end-to-end,
- una spec local en `osiris`,
- una spec local en `rest-osiris`.

Asi se separa:
- el objetivo funcional completo,
- del impacto tecnico especifico en cada proyecto.

## 15. Conclusiones y plan piloto para OnVacation

### Que hacen hoy muchos equipos grandes
- no dependen solo del prompt,
- combinan especificacion, code review, CI/CD y validacion,
- usan IA para acelerar, pero mantienen ownership humano del merge,
- agregan automatizacion y guardrails encima del flujo existente.

### Que significa eso para OnVacation
- no hace falta copiar un modelo enterprise completo,
- conviene empezar pequeno,
- y personalizar el flujo al contexto actual de `Wrike + Osiris + rest-osiris + revision humana`.

### Propuesta de piloto
- Empezar con 1 o 2 cambios reales de complejidad media.
- Usar este formato antes de desarrollar.
- Medir:
  - claridad inicial,
  - cantidad de aclaraciones,
  - retrabajo,
  - tiempo hasta entrega,
  - defectos detectados,
  - regresiones.

### Idea de crecimiento
- Fase 1: plantillas, spec y evidencia.
- Fase 2: checklist de code review y no funcionales.
- Fase 3: CI mas fuerte, validaciones automaticas y review asistido por IA.

## 16. Mensaje final
La propuesta no es copiar a una gran empresa de forma literal.
La propuesta es adoptar el patron que hoy ya usan muchos equipos grandes:

- mas especificacion,
- mas guardrails,
- mas revision,
- y mejor uso de IA.

En OnVacation eso puede empezar pequeno y crecer a la medida del equipo.
