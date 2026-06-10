# Ejemplo de requerimiento claro para Osiris

## Tipo
Feature

## Sistema afectado
- `osiris`

## Modulo
- `Campanias`

## Nombre corto
Agregar filtro y columna de vigencia en el listado de campanias

## Objetivo
Permitir que el equipo comercial y operativo identifique rapidamente que campanias estan vigentes al momento de consultar el listado administrativo, sin necesidad de entrar al detalle de cada registro.

## Contexto actual
El modulo de campanias ya permite crear y editar campañas con rangos de fechas, productos, hoteles, canales y sucursales.

Actualmente el usuario puede ver el listado de campañas, pero no cuenta con:
- una columna visible que indique si la campaña esta vigente hoy,
- ni un filtro explicito para listar solo campañas vigentes o no vigentes.

En el modelo ya existe la propiedad `vigencia` y logica asociada de busqueda, por lo que el requerimiento se enfoca principalmente en exponer esta capacidad de forma usable en la interfaz administrativa.

## Cambio solicitado
Agregar en la pantalla administrativa de campañas:
- una columna `Vigencia actual`,
- un filtro `Vigencia`,
- y una etiqueta visual que indique si la campaña esta `Vigente` o `No vigente`.

## Capas afectadas
- `view`
- `model`
- `grid`

## Archivos probablemente afectados
- `protected/views/campanias/admin.php`
- `protected/views/campanias/_search.php`
- `protected/views/campanias/grid.php`
- `protected/models/TblCampanas.php`

## Alcance
- Mostrar columna `Vigencia actual` en la grilla administrativa de campañas.
- Permitir filtrar por:
  - `Todas`
  - `Vigentes`
  - `No vigentes`
- Calcular la vigencia con base en:
  - estado activo de la campaña,
  - fecha actual,
  - rangos activos en `tbl_campanas_fechas` para el tipo de fecha de vigencia de producto.
- Mantener el comportamiento actual de los demas filtros.

## No alcance
- No cambiar la logica de negocio de creacion o edicion de campañas.
- No agregar nuevos campos en base de datos.
- No modificar APIs externas ni `rest-osiris`.
- No cambiar reportes ni exportaciones en esta iteracion.

## Criterios de aceptacion
1. En el listado administrativo de campañas existe una columna visible llamada `Vigencia actual`.
2. Cada campaña muestra `Vigente` cuando la fecha y hora actual cae dentro de un rango activo de vigencia de producto y la campaña esta activa.
3. Cada campaña muestra `No vigente` cuando no cumple la condicion anterior.
4. El filtro `Vigencia` permite listar correctamente solo campañas vigentes o solo campañas no vigentes.
5. El filtro no rompe los filtros existentes por nombre, codigo, estado, sucursal, canal u hotel.
6. Si no se selecciona filtro de vigencia, el listado mantiene el comportamiento actual.

## Reglas de negocio
- Una campaña solo puede considerarse `Vigente` si `estado = true`.
- La vigencia debe evaluarse contra fechas activas del tipo de fecha de vigencia de producto.
- Si una campaña no tiene rango activo aplicable para la fecha actual, debe mostrarse como `No vigente`.
- La hora actual hace parte de la evaluacion, no solo la fecha.

## Permisos o perfiles impactados
- Usuarios con acceso administrativo al modulo de campañas.

## Requerimientos no funcionales

### Mantenibilidad y diseno
- Reutilizar la logica existente de `vigencia` en el modelo siempre que sea consistente con el comportamiento esperado.
- Evitar duplicar reglas de vigencia en multiples vistas o helpers si pueden resolverse desde la capa adecuada.
- Mantener el cambio acotado al modulo de campañas y sin refactor amplio no solicitado.

### Seguridad
- Respetar los permisos actuales del modulo administrativo de campañas.
- No exponer datos adicionales no visibles hoy para el perfil actual.
- Si se ajusta una consulta manual o condicion SQL, evitar concatenacion insegura y mantener el patron de validacion existente.

### Performance
- El nuevo filtro no debe degradar de forma sensible el tiempo de carga del listado administrativo.
- Si la consulta necesita joins adicionales, revisar que no duplique registros ni dispare costos innecesarios.
- Si se detecta impacto visible en volumen medio o alto, documentarlo como riesgo antes de cerrar.

### Compatibilidad y soporte
- No romper los filtros actuales del listado.
- No cambiar la estructura visual general de la grilla fuera de la nueva columna y el nuevo filtro.
- Si el calculo de vigencia produce casos dudosos, dejar evidencia suficiente para que soporte o QA pueda diagnosticar.

## Impacto en datos
- Sin cambios de esquema.
- Sin migraciones.
- Sin scripts manuales de base de datos.

## Riesgo de regresion
- `Medio`

### Motivo del riesgo
El filtro usa joins y condiciones sobre fechas en la busqueda de campañas. Un cambio incorrecto puede afectar:
- rendimiento del listado,
- resultados de filtros actuales,
- o clasificacion incorrecta de vigencia.

## Validacion tecnica esperada
- Validacion manual del listado con campañas vigentes y no vigentes.
- Validacion manual combinando filtro de vigencia con otros filtros.
- Revision de la consulta generada por el modelo si se detectan resultados inconsistentes.
- Confirmacion visual de que la columna no rompe la grilla actual.

## Evidencia esperada
- Captura del listado mostrando la nueva columna.
- Captura del filtro `Vigencia`.
- Evidencia de al menos:
  - una campaña vigente,
  - una campaña no vigente,
  - y una prueba combinada con otro filtro.

## Consideraciones de despliegue
- No requiere migracion.
- No requiere ventana especial de despliegue.
- Si aparece degradacion en el rendimiento del listado, el cambio debe poder revertirse a nivel de codigo.

## Definicion de terminado
- La columna y el filtro existen y funcionan.
- Los criterios de aceptacion se cumplen.
- Se valida que no se rompen filtros actuales.
- Existe evidencia funcional adjunta.
- El cambio pasa revision tecnica.

## Nota para demo
Este ejemplo muestra como deberia verse un requerimiento suficientemente claro para que:
- negocio entienda el objetivo,
- desarrollo identifique capas y archivos,
- QA sepa que validar,
- y un agente de IA pueda planear e implementar sin improvisar.
