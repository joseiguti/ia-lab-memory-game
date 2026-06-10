# Requerimiento - Feature 01

## Tipo
Feature

## ID o referencia
LAB-FEATURE-01

## Baseline de referencia
baseline-00-version-inicial.md

## Nombre corto
Agregar puntaje y feedback visual temporal al acertar una pareja

## Objetivo
Hacer que la partida sea mas clara y gratificante para el jugador mostrando progreso mediante un puntaje simple y una confirmacion visual temporal cada vez que encuentra una pareja.

## Contexto actual
El juego ya permite:
- revelar dos cartas por turno,
- detectar coincidencias,
- contar movimientos,
- mostrar parejas encontradas,
- y detectar victoria.

Actualmente no existe:
- un sistema de puntaje,
- ni una capa visual temporal que confirme un acierto sobre el tablero.

## Cambio solicitado
Agregar:
- un puntaje visible durante la partida,
- reglas simples y entendibles para calcular ese puntaje,
- y una capa temporal sobre el tablero que aparezca solo cuando el jugador acierta una pareja.

Cuando el jugador falle una pareja:
- no debe mostrarse esa capa temporal,
- y el flujo actual del turno debe mantenerse.

## Reglas base del juego relacionadas
- Cada turno permite revelar solo dos cartas.
- Las parejas correctas permanecen visibles.
- Las parejas incorrectas se vuelven a ocultar despues de la espera actual.
- El juego detecta victoria cuando todas las parejas han sido encontradas.
- El reinicio debe devolver el juego a un estado limpio.

## Componentes o archivos probablemente afectados
- `src/main.ts`
- `src/game/engine.ts`
- `src/style.css`
- `tests/engine.test.ts`

## Alcance
- Mostrar un bloque visible de `Puntaje` en el panel de estado.
- Iniciar el puntaje en `0` al comenzar una partida.
- Sumar `100` puntos por cada pareja encontrada correctamente.
- Restar `10` puntos por cada turno incorrecto.
- El puntaje no debe bajar de `0`.
- Reiniciar el puntaje al reiniciar la partida.
- Mostrar una capa temporal encima del tablero al acertar una pareja.
- El mensaje temporal debe desaparecer automaticamente despues de un tiempo corto.

## No alcance
- No agregar ranking, leaderboard o historial de puntajes.
- No guardar puntaje entre partidas.
- No agregar sonido o animaciones complejas.
- No mostrar overlay cuando el jugador falla.
- No modificar las reglas base de victoria o de movimientos.

## Criterios de aceptacion
1. El juego muestra un puntaje visible desde el inicio de la partida.
2. El puntaje inicia en `0`.
3. Cada pareja acertada suma `100` puntos.
4. Cada turno incorrecto resta `10` puntos.
5. El puntaje nunca muestra valores negativos.
6. Al reiniciar la partida, el puntaje vuelve a `0`.
7. Cuando el jugador acierta una pareja, aparece una capa temporal sobre el tablero con un mensaje de acierto.
8. La capa temporal desaparece automaticamente sin requerir accion del usuario.
9. Cuando el jugador falla una pareja, no aparece ninguna capa temporal.
10. El agregado de puntaje y feedback visual no rompe el conteo de movimientos, la deteccion de victoria ni el reinicio.

## Reglas de negocio
- Un acierto se considera valido solo cuando las dos cartas del turno coinciden.
- El puntaje se actualiza al resolverse el turno, no al primer clic.
- El puntaje minimo permitido es `0`.
- La capa temporal de acierto solo aparece en coincidencias reales.
- La capa temporal no debe alterar la resolucion normal del turno ni bloquear el juego mas alla de lo que ya hace el delay actual.

## Requerimientos no funcionales

### Mantenibilidad
- La logica de puntaje debe vivir en una parte clara del flujo de estado del juego.
- El feedback temporal no debe acoplar de forma innecesaria la logica del motor con el render.
- Evitar duplicar condiciones de acierto en multiples lugares.

### UX y accesibilidad
- El puntaje debe ser legible y visible en la interfaz actual.
- El mensaje temporal de acierto debe entenderse rapidamente.
- El overlay no debe tapar permanentemente el tablero ni confundir al jugador.

### Performance
- El overlay temporal no debe causar renders o timers innecesarios.
- El cambio no debe degradar perceptiblemente la respuesta del tablero.

### Pruebas y calidad
- Agregar o ajustar pruebas para cubrir suma de puntaje por acierto.
- Agregar o ajustar pruebas para cubrir resta por fallo con piso en `0`.
- Validar manualmente la aparicion y desaparicion del overlay de acierto.

## Impacto tecnico esperado
- `engine.ts` probablemente necesitara extender el estado del juego para soportar puntaje.
- `main.ts` probablemente necesitara manejar el feedback temporal de acierto en la UI.
- `style.css` probablemente necesitara estilos para el puntaje y el overlay temporal.
- `tests/engine.test.ts` probablemente necesitara nuevos casos para puntaje.

## Riesgo de regresion
- Medio
- El cambio toca la resolucion del turno y agrega estado nuevo que debe mantenerse sincronizado con el render.

## Validacion tecnica esperada
- `npm test`
- `npm run build`
- Validacion manual en navegador
- Revisar que el puntaje suba al acertar
- Revisar que el puntaje baje al fallar sin ir a negativo
- Revisar que el overlay aparezca solo al acertar
- Revisar que el reinicio limpie puntaje y overlay

## Evidencia esperada
- Captura del puntaje visible en la interfaz.
- Captura o video de un acierto mostrando el overlay temporal.
- Captura o video de un fallo donde no aparece overlay.
- Resultado de pruebas.
- Nota breve de validacion manual.

## Definicion de terminado
- El puntaje existe y sigue las reglas definidas.
- El overlay temporal aparece solo en aciertos.
- El overlay desaparece automaticamente.
- No hay regresiones conocidas en movimientos, reinicio o victoria.
- Revision humana completada.

## Resultado de code review
Pendiente

## Resultado de la iteracion
Pendiente

## Aprendizajes para IA
Pendiente
