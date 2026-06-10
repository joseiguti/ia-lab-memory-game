# AGENTS.md

## Proyecto
Este repositorio es un laboratorio de IA para probar una forma de trabajo basada en especificaciones usando un proyecto pequeno de Memory Game.

El objetivo no es solo construir el juego, sino validar un flujo de entrega donde:
- el trabajo parte de una especificacion estructurada,
- un agente de IA puede investigar, planear, implementar y validar,
- y una persona revisa el resultado contra los criterios de aceptacion.

## Objetivo del producto
Construir un Memory Game simple y jugable para navegador.

## Alcance tecnico
- Solo frontend
- Sin backend
- Sin autenticacion
- Sin base de datos
- Sin APIs externas salvo que se pidan explicitamente

## Stack preferido
- Vite
- TypeScript
- Vitest
- CSS basico o una estrategia de estilos simple
- Minimo de dependencias externas

Si el repositorio aun no esta inicializado con este stack, el agente puede prepararlo solo cuando se le pida explicitamente crear la base inicial del proyecto.

## Modelo de trabajo
El agente debe trabajar en este orden:
1. Leer primero el ticket o la especificacion
2. Extraer los criterios de aceptacion
3. Identificar supuestos, restricciones y vacios
4. Producir un plan corto de implementacion
5. Implementar en cambios pequenos y revisables
6. Ejecutar validaciones
7. Reportar que hizo, que valido y cualquier riesgo pendiente

No se debe empezar a programar sin entender el comportamiento solicitado.

## Fuente de verdad
La fuente de verdad del comportamiento es la especificacion de la tarea entregada por el usuario o por el ticket.

Como contexto adicional del laboratorio, usar:
- `docs-lab/baseline-00-version-inicial.md` para entender el estado actual reconocido del producto,
- `docs-lab/README.md` para entender como se organiza la documentacion del laboratorio,
- `docs-lab/plantillas/` como referencia para futuras features o fixes,
- y `docs-lab/osiris/` como referencia para escenarios tipo monolito PHP + REST.

Cuando haya ambiguedad:
- no inventar comportamiento de producto en silencio,
- declarar el supuesto de forma explicita,
- preferir el comportamiento mas simple que siga siendo consistente con la especificacion.

## Reglas de desarrollo
- Mantener el codigo simple y legible
- Preferir funciones pequenas con nombres claros
- Evitar abstracciones innecesarias
- No agregar librerias salvo que resuelvan una necesidad real
- No agregar backend
- No agregar persistencia salvo que se solicite
- No modificar archivos no relacionados
- No hacer refactors amplios salvo que sean necesarios para la tarea pedida

## Comportamiento esperado del juego
Salvo que una tarea diga lo contrario, el Memory Game debe seguir estas reglas base:
- el tablero contiene pares de cartas,
- las cartas inician boca abajo,
- el jugador puede revelar dos cartas por turno,
- las parejas correctas permanecen visibles,
- las parejas incorrectas se vuelven a ocultar despues de un tiempo corto,
- el jugador no puede revelar una tercera carta mientras una pareja se esta evaluando,
- el juego detecta la finalizacion cuando todas las parejas han sido encontradas,
- el juego debe ofrecer una forma visible de reiniciar la partida.

## Reglas de UX
- La interfaz debe ser simple y comprensible
- El juego debe poder jugarse en navegadores de escritorio
- Evitar animaciones excesivamente complejas
- El estado del juego debe comunicarse de forma visible
- La accesibilidad y la claridad tienen prioridad sobre la complejidad visual

## Estructura sugerida
Una estructura razonable es:

- `src/main.ts`
- `src/App.ts`
- `src/game/`
- `src/components/`
- `src/styles/`
- `tests/` o pruebas junto al codigo

El agente puede ajustar la estructura si existe una razon clara, pero debe mantenerla simple.

## Pruebas
Para cada cambio con impacto real:
- validar el comportamiento afectado,
- agregar o actualizar pruebas cuando sea practico,
- no reportar exito sin verificacion.

Como minimo, validar:
- reglas de volteo de cartas,
- logica de coincidencias,
- bloqueo del turno durante la evaluacion,
- comportamiento de reinicio,
- deteccion de victoria.

## Definicion de terminado
Una tarea se considera terminada cuando:
- el comportamiento solicitado esta implementado,
- los criterios de aceptacion se cumplen,
- las pruebas relevantes pasan o la validacion manual queda documentada,
- no se cambio comportamiento no relacionado,
- los supuestos y riesgos residuales quedan reportados.

## Salida esperada del agente
Al completar una tarea, el agente debe reportar:
- que cambio,
- que archivos toco,
- como valido el comportamiento,
- que supuestos hizo,
- que limitaciones o seguimientos quedan pendientes.

## No objetivos de este laboratorio
Salvo que se pida explicitamente, no agregar:
- login
- multijugador en linea
- servicios backend
- analitica
- monetizacion
- sistemas complejos de animacion
- librerias grandes de manejo de estado

## Revision humana
Todo cambio debe pasar por revision humana antes del merge.
El agente asiste la implementacion, pero no reemplaza la revision ni la aceptacion funcional.
