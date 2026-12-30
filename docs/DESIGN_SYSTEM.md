# Dirección visual de la etapa 2

El usuario eligió la línea familiar y luminosa. En la portada móvil se priorizan un título redondeado sobre blanco y la ilustración panorámica debajo. En las tarjetas, el mismo marco admite tanto un paseo de curso como un encuentro de empresa. La alternativa campestre proponía marfil, terracota y títulos de estilo editorial en esos mismos elementos.

Usar Nunito para títulos, DM Sans para lectura, verde profundo para texto, azul piscina para acciones y amarillo para acentos. La marca de sol, campo y agua es provisional. Las ilustraciones están identificadas como referencias. La captura de Instagram orienta el ambiente, sin reutilizar retratos ni avisos comerciales.

El sistema se define en src/styles/global.css. Verde #073F37 para encabezados, verde #087459 para acciones sobre blanco, azul #00789C para enlaces y amarillo #FFD438 para el botón de cotización con texto oscuro. Las fuentes variables se sirven localmente. La navegación usa un menú desplegable nativo en anchos de hasta 1100 px. Bajo 761 px, la portada separa texto e imagen. Las tarjetas pasan de cuatro a dos y luego a una por fila. La interacción mantiene foco visible y respeta movimiento reducido.

## Comprobación visual

[Portada de escritorio](previews/escritorio.jpg) · [Portada móvil](previews/movil.jpg) · [Tarjetas de instalaciones](previews/instalaciones.jpg)

Se revisaron anchos de 320, 390, 1024 y 1440 px. El título se mantiene en tres líneas en las vistas principales. La navegación y las preguntas frecuentes funcionan con teclado sin JavaScript. La portada local usa la foto elevada de las dos piscinas entregada por el usuario. Las tarjetas y la galería mantienen ilustraciones de referencia.
