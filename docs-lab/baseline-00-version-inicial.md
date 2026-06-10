# Baseline 00 - Version inicial

## Estado
Implementada y validada

## Objetivo
Documentar la primera version jugable del Memory Game que servira como punto de partida para las siguientes iteraciones del laboratorio.

## Contexto
Esta version ya existe y no hace parte del experimento metodologico.
Su funcion es servir como base estable para probar el proceso de trabajo con IA en features y fixes posteriores.

## Funcionalidad incluida
- Interfaz simple y jugable en navegador
- Tablero aleatorio con pares de cartas
- Volteo de dos cartas por turno
- Deteccion de coincidencias
- Persistencia visual de parejas acertadas
- Ocultamiento de parejas incorrectas despues de una espera corta
- Bloqueo de interacciones mientras se resuelve un turno
- Deteccion de victoria
- Boton visible para reiniciar la partida
- Contador de movimientos
- Indicador de parejas encontradas
- Indicador de estado del juego

## Funcionalidad excluida de esta baseline
- Sonidos
- Persistencia de puntajes
- Backend
- Autenticacion
- Niveles de dificultad
- Animaciones complejas
- Guardado de progreso
- Modo multijugador

## Reglas vigentes de negocio
- Cada carta pertenece a una unica pareja.
- Una carta ya revelada o acertada no debe poder seleccionarse de nuevo.
- No se debe permitir un tercer volteo mientras el sistema evalua una pareja.
- El tablero debe inicializarse en orden aleatorio.
- El juego finaliza cuando todas las parejas han sido descubiertas.

## Stack tecnico
- Vite
- TypeScript
- Vitest
- CSS simple sin framework visual

## Estructura tecnica relevante
- `src/main.ts`: render, eventos y ciclo principal del juego
- `src/game/engine.ts`: logica de juego y reglas de turno
- `src/style.css`: estilos de la interfaz
- `tests/engine.test.ts`: pruebas de la logica principal

## Validacion ejecutada
- `npm test`: pruebas aprobadas
- `npm run build`: build exitoso
- Validacion manual en navegador sobre `localhost:5173`

## Riesgos conocidos
- No existe persistencia de puntajes ni progreso
- No existe selector de dificultad
- No hay pruebas de interfaz, solo de logica
- No hay pipeline CI configurado todavia

## Uso de esta baseline
Las siguientes iteraciones del laboratorio deben asumir que este estado ya existe.
Los cambios futuros deben describirse como:
- `feature-XX-...`
- `fix-XX-...`

## Siguientes iteraciones candidatas
- Agregar selector de dificultad
- Agregar temporizador
- Agregar resumen de fin de partida
- Agregar accesibilidad de teclado
- Corregir bugs sobre estados intermedios o clics rapidos

## Aprendizajes iniciales para IA
- La logica del juego ya esta separada del render, lo que facilita agregar pruebas y cambios incrementales.
- Las siguientes historias deben describir el delta del cambio, no volver a explicar todo el producto.
