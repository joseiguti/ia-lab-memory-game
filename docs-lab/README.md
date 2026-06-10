# Documentacion del laboratorio

Esta carpeta organiza la documentacion operativa del laboratorio de IA.

## Objetivo
Mantener en el repositorio una version clara y reutilizable de como describimos:
- la baseline actual del producto,
- nuevas features,
- fixes,
- y la evidencia de cada iteracion.

## Estructura
- `baseline-00-version-inicial.md`: estado base sobre el que comenzara el laboratorio
- `plantillas/`: esquemas base para crear nuevas historias
- `requerimientos/`: historias reales del laboratorio del juego
- `osiris/`: adaptacion del modelo para un entorno monolitico PHP + REST

## Convencion sugerida
- `baseline-00-...md`
- `feature-01-...md`
- `feature-02-...md`
- `fix-01-...md`

## Como usar esta carpeta
1. Mantener actualizada la baseline cuando cambie el estado base del producto
2. Elegir la plantilla adecuada en `plantillas/`
3. Crear un nuevo archivo para la historia
4. Numerar la iteracion de forma secuencial
5. Completar la informacion antes de pedirle trabajo al agente
6. Mantener alineado el contenido con la tarea real en Wrike
7. Actualizar el archivo con evidencia, decisiones y aprendizajes

## Flujo recomendado para la demo del juego
1. Tomar `baseline-00-version-inicial.md` como fuente del estado actual
2. Elegir `plantilla-feature.md` o `plantilla-fix.md`
3. Crear el requerimiento real en `requerimientos/`
4. Completar:
   - objetivo,
   - contexto actual,
   - cambio solicitado o problema,
   - alcance y no alcance,
   - criterios de aceptacion,
   - requerimientos no funcionales,
   - validacion y evidencia esperada
5. Pedirle al agente primero investigar y planear
6. Pedirle luego implementar
7. Cerrar la historia con pruebas, evidencia, code review y aprendizajes

## Que cambio en las plantillas del juego
- Ahora incluyen `ID o referencia` y `baseline de referencia`
- Ahora piden `reglas base del juego relacionadas`
- Ahora incluyen `componentes o archivos probablemente afectados`
- Ahora incluyen `requerimientos no funcionales`
- Ahora incluyen `validacion tecnica esperada`
- Ahora incluyen `resultado de code review`

## Regla practica para el laboratorio del juego
Las plantillas del Memory Game deben ser mas simples que las de Osiris, pero no informales.
La idea es que una historia nueva quede lo suficientemente clara para que:
- una persona la entienda,
- el agente pueda planearla,
- y el equipo la revise con criterios concretos

## Regla del laboratorio
La construccion de la version inicial del juego no hace parte del experimento metodologico.
El laboratorio comienza a partir de la siguiente iteracion sobre esta baseline.

## Relacion con Wrike
Wrike sigue siendo la fuente oficial de seguimiento y estado.
Esta carpeta sirve como apoyo para:
- exponer el laboratorio de forma ordenada,
- versionar ejemplos de especificacion,
- documentar la baseline del producto,
- y dejar trazabilidad del esquema que queremos usar con IA.
