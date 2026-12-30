# Disponibilidad y confirmación manual

Solo el administrador registra o confirma reservas en Directus. No hay escritura pública. El visitante recibe únicamente fechas disponibles y opciones habilitadas. Los días sin publicación, bloqueados, o reservados aparecen idénticos y sin explicación individual. Consultar por WhatsApp no crea una reserva ni una pre-reserva.

La instalación local habilita los días futuros completos para consultar por el complejo completo en modalidad exclusiva. No establece horas comerciales. Solo las reservas confirmadas y los bloqueos retiran fechas. Las pendientes no afectan la disponibilidad. La configuración inicial se aplica una vez al migrar el catálogo base sin reservas ni reglas.

## Cuándo aparece una fecha

1. El administrador habilita el recurso y la modalidad. Las modalidades marcadas como pendientes de confirmación quedan fuera.
2. Define al menos una jornada con publicación habilitada. Una regla sin día de semana se aplica todos los días de su intervalo, con extremos inclusivos. Una regla de fecha única tiene prioridad, después se consideran servicio, rango y día de la semana. Desactivar una excepción de fecha única permite cerrar el día. Una regla deshabilitada suprime el grupo de igual prioridad.
3. La fecha se muestra cuando queda al menos una jornada futura completa para los filtros solicitados. Si no hay un servicio seleccionado se consideran las reglas generales. Para un servicio concreto se incluyen sus reglas y las generales de respaldo. El usuario sigue consultando la modalidad y el espacio concretos con el equipo.
4. Las consultas usan America/Santiago, desde el mes actual y hasta 18 meses después. El día completo termina al comenzar el día siguiente en hora local. Una reserva administrativa puede cruzar medianoche y bloquea todos los turnos con los que coincide.

## Ocupación

Se comparan intervalos [inicio, término). Dos jornadas consecutivas no se solapan. Solo bloquean las confirmadas y los bloqueos administrativos. Las pendientes pueden coincidir con otros registros. Al confirmar se vuelve a comprobar el intervalo. Borradores, cancelaciones, finalizadas y expiradas quedan fuera.

El espacio principal y los adicionales se tratan como un conjunto. El complejo completo y las modalidades exclusivas interfieren con todos los demás recursos. Dos espacios distintos solo pueden coexistir si comparten modalidad no exclusiva y hay una regla activa de compatibilidad para ese par en cualquier orden. El mismo recurso nunca se comparte. No se ha supuesto que los salones sean independientes.

PostgreSQL serializa cambios de reglas y reservas sobre una fila privada y comprueba conflictos dentro de la misma transacción. El administrador puede ingresar compromisos fuera del horario público. La disponibilidad publicada limita las consultas, no el registro de compromisos adquiridos por otros canales. Los horarios de preparación y cierre deben incluirse en el intervalo bloqueado.

## Pendientes comerciales

Aforos, días y horarios reales, antelación, márgenes de limpieza, modalidades y compatibilidades siguen por confirmar. Ningún horario de ejemplo se aplica al complejo.
