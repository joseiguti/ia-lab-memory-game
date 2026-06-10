# Requerimiento - Fix 01

## Tipo
Fix

## ID o referencia
LAB-FIX-01

## Baseline de referencia
baseline-00-version-inicial.md

## Nombre corto
Las cartas ya acertadas se cierran despues de un fallo

## Problema actual
Cuando el jugador ya encontro una o mas parejas y despues falla en un turno, las cartas previamente acertadas se cierran visualmente.

## Contexto
El juego actual mantiene visibles las parejas encontradas y bloquea su interaccion.
Para esta demo se introdujo un bug intencional donde, tras una seleccion incorrecta, todas las cartas vuelven a cerrarse visualmente, incluso las que ya estaban encontradas.

## Reglas base del juego relacionadas
- Las parejas correctas permanecen visibles.
- Una carta ya acertada no debe poder seleccionarse de nuevo.
- No se debe permitir un tercer volteo mientras el sistema evalua una pareja.

## Componentes o archivos probablemente afectados
- `src/game/engine.ts`
- `src/main.ts`
- `tests/engine.test.ts`

## Datos de prueba o precondiciones
- Tener al menos una pareja ya acertada.
- Continuar la partida con cartas restantes sin acertar.
- Realizar un turno incorrecto con dos cartas que no coinciden.

## Pasos para reproducir
1. Iniciar una partida nueva.
2. Encontrar correctamente una pareja.
3. Seleccionar luego dos cartas que no coincidan.
4. Esperar la resolucion del turno.

## Resultado actual
Las cartas del turno incorrecto se cierran, pero tambien se cierran visualmente las parejas que ya habian sido encontradas.

## Resultado esperado
Solo deben cerrarse las dos cartas del turno incorrecto.
Las parejas ya acertadas deben permanecer visibles y bloqueadas durante el resto de la partida.

## Alcance
- Corregir el cierre visual indebido de parejas ya acertadas.
- Restaurar el comportamiento esperado de visibilidad para cartas `matched`.
- Asegurar que el estado visual siga alineado con la logica del juego.

## No alcance
- No agregar nuevas mecanicas de juego.
- No cambiar el sistema de puntaje o movimientos.
- No redisenar la interfaz.

## Requerimientos no funcionales

### Mantenibilidad
- Corregir la causa del bug sin meter una condicion fragil solo para este caso.
- Mantener la separacion entre logica del juego y render.

### UX y accesibilidad
- Las cartas acertadas deben seguir siendo distinguibles visualmente.
- El estado del tablero no debe confundir al jugador despues de un fallo.

### Performance
- La correccion no debe introducir renders o recalculos innecesarios.

### Pruebas y calidad
- Agregar o ajustar una prueba automatica para cubrir el escenario:
  - pareja acertada previa,
  - turno incorrecto posterior,
  - pareja acertada sigue visible o preservada correctamente.

## Criterios de aceptacion
1. Si el jugador falla un turno, solo las dos cartas incorrectas vuelven a cerrarse.
2. Las parejas ya acertadas permanecen visibles despues de cualquier fallo posterior.
3. Las cartas ya acertadas siguen bloqueadas y no pueden volver a seleccionarse.
4. Existe una prueba automatica o ajuste de pruebas que cubre este caso.
5. El juego sigue funcionando sin regresiones en victoria, reinicio y conteo de movimientos.

## Escenarios relacionados a validar
- Ganar una partida despues de haber fallado al menos una vez.
- Reiniciar la partida luego de tener parejas acertadas.
- Intentar seleccionar una carta ya acertada.

## Analisis de impacto esperado
- `engine.ts` puede estar cerrando mas cartas de las debidas.
- `main.ts` puede estar renderizando mal la visibilidad de cartas acertadas.
- Existe un gap de pruebas porque el escenario no esta cubierto hoy.

## Riesgo de regresion
- [Medio]
- La correccion toca la relacion entre estado logico y estado visual de las cartas.

## Validacion tecnica esperada
- `npm test`
- `npm run build`
- Validacion manual en navegador
- Confirmar visualmente que una pareja acertada sigue visible despues de un fallo

## Evidencia esperada
- Captura o video del bug actual.
- Captura o video del comportamiento corregido.
- Resultado de pruebas.
- Nota breve de validacion manual.

## Definicion de terminado
- El problema fue corregido.
- Se validaron los escenarios relacionados.
- No hay regresiones conocidas en las reglas base del juego.
- Revision humana completada.

## Resultado de code review
Pendiente

## Resultado de la iteracion
Pendiente

## Aprendizajes para IA
Pendiente
