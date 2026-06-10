# Requerimientos no funcionales para Osiris

## Objetivo
Definir donde y como capturar requerimientos no funcionales para que no dependan de memoria, criterio individual o prompts improvisados.

## Regla principal
Los no funcionales no deberian vivir en un solo lugar.
Deben repartirse en tres niveles:

1. Base global del proyecto.
2. Spec puntual del cambio.
3. Verificacion en code review y cierre.

## 1. Base global del proyecto
Aplica a casi cualquier cambio.

Ejemplos:
- no hardcodear secretos,
- respetar permisos existentes,
- mantener responsabilidades claras,
- evitar duplicar logica de negocio,
- seguir patrones del proyecto,
- no introducir SQL inseguro,
- dejar errores y logs utiles.

Lugar recomendado:
- `AGENTS.md`,
- documento de estandares tecnicos,
- checklist de revisiones.

## 2. Spec puntual del cambio
Aplica solo a ese requerimiento.

Ejemplos:
- el nuevo filtro no debe degradar el listado,
- la solucion debe reutilizar la logica actual de vigencia,
- no debe tocar `rest-osiris`,
- debe mantener compatibilidad con un endpoint actual,
- debe dejar evidencia de un caso borde,
- debe agregar logs temporales o permanentes.

Lugar recomendado:
- seccion `Requerimientos no funcionales` en la spec.

## 3. Verificacion
Los no funcionales no sirven si nadie los revisa.

Deben pasar por:
- `code review`,
- validacion tecnica,
- QA,
- definicion de terminado.

## Categorias sugeridas

### Seguridad
- permisos,
- validaciones,
- sanitizacion,
- datos sensibles,
- manejo de errores.

### Mantenibilidad y diseno
- claridad de codigo,
- responsabilidades,
- reutilizacion,
- consistencia con arquitectura,
- deuda tecnica introducida o evitada.

### Performance
- tiempos de respuesta,
- costo de queries,
- volumen de datos,
- impacto en listados o procesos batch.

### Compatibilidad
- no romper flujos actuales,
- backward compatibility,
- compatibilidad temporal entre proyectos.

### Observabilidad y soporte
- logs,
- trazabilidad,
- mensajes utiles para diagnostico,
- evidencia esperada.

## Recomendacion practica para Osiris
Para cada ticket real:

- poner lo funcional en `Cambio solicitado`, `Alcance` y `Criterios de aceptacion`,
- poner lo no funcional en `Requerimientos no funcionales`,
- y validar ambos en `Code review`, `QA` y `Definicion de terminado`.

## Ejemplos de no funcionales bien escritos
- La solucion debe reutilizar la logica existente de vigencia y evitar duplicarla en la vista.
- El cambio no debe degradar perceptiblemente el tiempo de carga del listado administrativo.
- Deben respetarse los permisos actuales del modulo y no exponerse datos adicionales.
- La correccion debe atacar la causa del bug y no solo ocultar el sintoma.
- Si se toca una consulta sensible, dejar evidencia de validacion con datos vigentes y no vigentes.
