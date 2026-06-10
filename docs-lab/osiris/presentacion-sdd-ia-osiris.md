# Presentacion - SDD + IA para Osiris

## 1. Objetivo
Mostrar como llevar `Spec-Driven Development + IA` a un contexto real como `Osiris + rest-osiris`.

## 2. Problema actual
- Tickets informales o incompletos
- Dependencia de conocimiento tribal
- Cambios que tocan monolito + REST sin contrato explicito
- Validacion manual dispersa
- Riesgo de regresion en capas relacionadas

## 3. Propuesta
Pasar de un flujo basado en interpretacion individual a un flujo basado en artefactos:
- spec maestra
- spec tecnica por proyecto
- contexto persistente en el repo
- implementacion asistida por IA
- validacion tecnica y funcional

## 4. Artefactos del modelo
- `Wrike`: fuente oficial del trabajo y aprobaciones
- `Spec maestra`: describe el cambio end-to-end
- `Spec local de osiris`: delta tecnico del monolito
- `Spec local de rest-osiris`: delta tecnico del API
- `AGENTS.md`: reglas permanentes para el agente
- `PR/MR + CI`: validacion y revision humana

## 5. Donde vive cada cosa
- `Wrike`: objetivo, alcance, criterios de aceptacion, responsables, estado
- `Repo`: baseline, specs tecnicas, contexto IA, evidencia tecnica durable
- `CI/Jenkins`: pruebas, build, gates y evidencia de validacion

## 6. Flujo propuesto
1. Negocio o analista crea la `spec maestra` en Wrike.
2. Lider tecnico descompone el cambio por proyecto.
3. Cada repo recibe su `spec tecnica local`.
4. La IA lee:
   - spec maestra
   - spec local
   - baseline
   - `AGENTS.md`
5. La IA propone plan y analisis de impacto.
6. Se implementa por repo.
7. Se validan pruebas tecnicas y flujo end-to-end.
8. Se cierra en Wrike con evidencia y aprendizajes.

## 7. Modelo de especificacion

```mermaid
flowchart TD
    A["Wrike - Spec maestra"] --> B["Spec tecnica - osiris"]
    A --> C["Spec tecnica - rest-osiris"]
    B --> D["AGENTS.md - osiris"]
    C --> E["AGENTS.md - rest-osiris"]
    D --> F["Implementacion + PR/MR"]
    E --> F
    F --> G["CI / Jenkins / validacion"]
    G --> H["Evidencia + cierre en Wrike"]
```

## 8. Roles
- Negocio / analista:
  define la necesidad, alcance y criterios de aceptacion
- Lider tecnico:
  define el corte por proyecto, riesgo e integracion
- Dev + IA:
  investigan, planean, implementan y validan
- QA / UAT:
  valida el flujo completo y la evidencia

## 9. Ejemplo de cambio
`Nueva regla de validacion de campaña`

### Spec maestra
- Objetivo: aplicar una nueva regla de elegibilidad de campaña
- Criterio: la UI debe reflejar correctamente si aplica o no
- Impacta: `osiris` y `rest-osiris`

### Spec local en rest-osiris
- Ajustar endpoint de validacion
- Devolver motivo de rechazo
- Validar compatibilidad de respuesta

### Spec local en osiris
- Consumir el nuevo campo de respuesta
- Mostrar el mensaje correcto en UI
- Validar flujo con perfil y datos reales

## 10. Que gana el equipo
- Menos ambiguedad antes de desarrollar
- Mejor trazabilidad de cambios
- Mejor contexto para la IA
- Menos regresiones por cambios cruzados
- Mejor capacidad de auditar decisiones

## 11. Riesgos si se hace mal
- Convertir la spec en burocracia
- Duplicar informacion sin criterio
- No mantener baseline ni plantillas
- Pedirle a la IA cambios sin contrato ni contexto suficiente

## 12. Regla practica
- La spec maestra vive en Wrike
- La spec tecnica vive en cada repo
- La baseline se actualiza cuando el estado base cambia
- Todo cambio relevante deja evidencia y aprendizajes

## 13. Piloto recomendado
- Empezar con 1 feature que toque ambos proyectos
- Medir:
  - claridad inicial
  - tiempo hasta primer plan
  - retrabajo
  - comentarios de code review
  - regresiones
- Ajustar plantillas despues de 2 o 3 iteraciones

## 14. Mensaje final
La propuesta no busca documentar por documentar.
Busca transformar tickets ambiguos en artefactos consumibles por:
- negocio,
- desarrollo,
- QA,
- y agentes de IA.
