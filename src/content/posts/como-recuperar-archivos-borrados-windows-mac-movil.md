---
title: "Cómo recuperar archivos borrados en Windows, Mac y móvil"
description: "Qué hacer si borras un archivo por error: papelera, Historial de archivos, Time Machine, nube y qué esperar de los programas de recuperación."
section: dia-a-dia
pubDate: 2026-12-07
draft: false
---

Sí, muchas veces se puede recuperar un archivo borrado, pero casi siempre gracias a algo que ya existía antes del borrado: la papelera, [una copia de seguridad](/negocios/copias-de-seguridad-autonomos-guia-sencilla) o una versión guardada en la nube. Si no hay nada de eso, los programas de recuperación pueden funcionar en algunos casos, sin garantías, y cuanto menos uses el dispositivo después del borrado, mejores son las opciones. Esta guía te explica el orden lógico para intentarlo en Windows, Mac, iPhone y Android sin empeorar la situación.

## Primero, no toques nada más

Cuando borras un archivo de forma definitiva, el sistema suele marcar ese espacio como libre, pero los datos pueden seguir ahí hasta que otro archivo los pise. Microsoft lo explica así en la documentación de su herramienta de recuperación: cualquier actividad nueva en el equipo puede sobrescribir lo borrado, y por eso recomienda usar el ordenador lo mínimo posible mientras intentas recuperarlo.

Por tanto, antes de nada:

- No instales programas nuevos en la unidad donde estaba el archivo, ni siquiera el programa de recuperación.
- No descargues archivos ni grabes fotos o vídeos nuevos si el borrado fue en el móvil o en una tarjeta de memoria.
- No formatees el disco ni crees particiones nuevas. Microsoft advierte de que crear una partición después de perder datos reduce las opciones de recuperarlos.
- Si la unidad es un disco externo o una tarjeta, desconéctala y no la sigas usando hasta tener un plan.

## Orden recomendado: de lo más fácil a lo menos probable

1. La papelera (si el archivo está ahí, es inmediato).
2. Las versiones anteriores o la copia de seguridad del sistema.
3. La nube (OneDrive, iCloud, Google Fotos y similares).
4. Un programa de recuperación como último recurso.

## Windows

### La Papelera de reciclaje

Abre la Papelera desde el escritorio, localiza el archivo, haz clic con el botón derecho y elige Restaurar. Vuelve a la carpeta de origen. Ten en cuenta que los archivos borrados con Mayús + Supr, los de unidades USB y los de carpetas de red normalmente no pasan por la papelera.

### Historial de archivos y versiones anteriores

Si tenías activado el Historial de archivos, Windows guarda copias periódicas de tus bibliotecas (Documentos, Imágenes, Vídeos, Música) y de Escritorio en una unidad externa o ubicación de red. Según la ayuda de Microsoft, para recuperar algo abres el Explorador de archivos, haces clic derecho en la carpeta que contenía el archivo y eliges Restaurar versiones anteriores. Después eliges la versión que te interesa y puedes previsualizarla antes de restaurar.

Dos detalles importantes de la propia ayuda de Microsoft:

- Es una función que hay que haber activado antes, y necesita una unidad externa o una ubicación de red conectada. Si nunca la configuraste, no hay copias que restaurar.
- Si restauras sobre la ubicación original, reemplazas la versión actual y esa acción no se puede deshacer. Usa la opción Restaurar en... para guardar la copia en otra carpeta y comparar.

### OneDrive

Si tus carpetas se sincronizan con OneDrive, el archivo borrado puede estar en su papelera, que se consulta desde la web de OneDrive (Papelera de reciclaje). Los elementos no se conservan para siempre, así que no lo dejes para dentro de unos meses. Ojo: los archivos que estaban marcados como solo en línea no aparecen en la papelera del ordenador.

### Windows File Recovery

Microsoft ofrece en la Microsoft Store una aplicación de línea de comandos llamada Windows File Recovery. Sirve para intentar recuperar archivos de discos internos, discos externos y memorias USB que ya no están en la papelera; no recupera desde la nube ni desde carpetas de red. Tiene un modo Regular, pensado para borrados recientes en discos NTFS sanos, y un modo Extensive, para borrados antiguos, discos formateados o dañados y unidades FAT o exFAT. Microsoft sugiere empezar por el modo Regular si dudas.

Requisitos que conviene recordar: el origen y el destino de la recuperación deben ser unidades o particiones distintas. Si solo tienes un disco, necesitas un USB o un disco externo como destino. Y la propia página reconoce que el espacio liberado puede haberse sobrescrito, sobre todo en unidades SSD, así que no hay garantía.

## Mac

### La Papelera

Abre la Papelera del Dock, busca el archivo y recupéralo con el botón derecho (Devolver). Si ya la vaciaste, pasa al siguiente punto.

### Time Machine

Si tienes una copia de Time Machine, el proceso que describe Apple es este: abre la carpeta donde estaba el archivo, abre Time Machine, navega por las copias con las flechas, selecciona lo que quieras y pulsa Restaurar. El elemento vuelve a su ubicación original. Necesitas, como es lógico, que el disco de copia esté disponible. Además, en muchas apps puedes recuperar una versión anterior de un documento desde Archivo > Restaurar a > Explorar todas las versiones.

Restaurar el equipo entero desde una copia es otro proceso, más drástico: Apple indica que antes hay que reinstalar macOS. No lo uses si solo quieres un documento.

### iCloud Drive

Si guardabas el archivo en iCloud Drive, Apple permite recuperar archivos eliminados durante los últimos 30 días desde iCloud.com (apartado Eliminado recientemente). Apple pide no modificar ni borrar nada en iCloud Drive mientras recuperas, para no interrumpir el proceso.

## iPhone y iPad

- **Fotos y vídeos:** van al álbum Eliminado (en Utilidades), donde permanecen 30 días. Se desbloquea con Face ID o Touch ID. Después de ese plazo se borran definitivamente.
- **Archivos:** en la app Archivos, el apartado Eliminados recientemente conserva los elementos 30 días y permite recuperarlos a su ubicación original.

## Android

- **Google Fotos:** abre la app, ve a Colecciones y entra en Papelera. Mantén pulsada la foto o vídeo y toca Restaurar. Según Google, los elementos con copia de seguridad permanecen 30 días en la papelera; si la vaciaste o los borraste de forma definitiva, no se pueden recuperar.
- **Tarjeta SD:** Google señala que las fotos eliminadas pueden seguir en una tarjeta extraíble, así que no la formatees ni la uses.
- **Galería y gestor de archivos:** muchas galerías y gestores de archivos de fabricantes tienen su propia papelera. Los nombres y plazos varían según la marca, así que búscala en los menús de la app que usaste.

## Programas de recuperación: expectativas realistas

Existen aplicaciones de terceros, gratuitas y de pago, que escanean el disco buscando datos que no se han sobrescrito. Algunas ideas para no llevarte un chasco ni un susto:

- Funcionan mejor justo después del borrado y en discos mecánicos o tarjetas. En SSD y en móviles modernos las posibilidades suelen ser menores; Microsoft ya avisa de que en SSD el espacio puede haberse sobrescrito.
- Recuperar no es lo mismo que recuperar bien: a veces los archivos salen corruptos o sin su nombre original.
- Desconfía de las promesas de recuperación garantizada. No he encontrado en los soportes oficiales de Apple o Google un método para recuperar en un móvil archivos borrados definitivamente más allá de papeleras y copias; si un programa te lo promete al 100 %, tómalo con cautela.
- Descárgalos solo de la web oficial del desarrollador y guarda lo recuperado en otra unidad. Un programa de recuperación tiene acceso a todo tu disco.
- Si los datos son muy valiosos (trabajo, fotos irremplazables) y el disco hace ruidos o no se detecta, deja de usarlo y consulta con un servicio profesional.

## Ejemplo práctico: borré una carpeta del escritorio en Windows

Imagina que has borrado por error la carpeta Facturas 2026 del Escritorio y ya vaciaste la Papelera. Un orden razonable sería:

1. Dejar de trabajar con el equipo lo imprescindible y no instalar nada.
2. Comprobar en OneDrive (web) si el Escritorio se sincronizaba y si la carpeta está en su papelera.
3. En el Explorador, clic derecho en Escritorio, Restaurar versiones anteriores, por si el Historial de archivos tenía una copia. Restaurar en otra carpeta, no encima.
4. Mirar si tienes una copia manual en un USB, en el correo o en una nube.
5. Solo si nada de lo anterior funciona, probar Windows File Recovery en modo Regular, guardando en un disco externo.

## Errores comunes

- Seguir usando el equipo con normalidad después del borrado, que aumenta el riesgo de sobrescribir los datos.
- Restaurar sobre la ubicación original sin comprobar antes qué versión es la buena.
- Instalar el programa de recuperación en el mismo disco del que quieres rescatar los archivos.
- Pensar que la nube es una copia de seguridad: si borras un archivo sincronizado, también desaparece de los otros dispositivos (aunque suele quedar un tiempo en la papelera de la nube).
- Esperar demasiado: las papeleras de Fotos, iCloud y similares tienen plazos de 30 días.

## Evitar que vuelva a pasar

Una regla sencilla es la de tener tus archivos importantes en al menos dos sitios distintos, uno de ellos fuera del ordenador. Activa el Historial de archivos o Time Machine con un disco externo, y deja la copia de fotos en la nube activada. Comprueba de vez en cuando que puedes abrir un archivo de la copia: una copia que nunca has probado es solo una esperanza.
## Preguntas frecuentes

**¿Se puede recuperar un archivo que borré hace meses?**
Depende de si existe una copia o una versión anterior. Sin ella, y si has seguido usando el equipo, es poco probable. Las papeleras de la nube y de las apps tienen plazos de 30 días en los servicios que hemos revisado.

**¿Vaciar la papelera lo borra para siempre?**
Para el sistema sí, pero los datos pueden seguir físicamente en el disco hasta que se sobrescriban. Por eso a veces un programa de recuperación tiene éxito, y por eso no conviene seguir usando la unidad.

**¿Es seguro usar un programa de recuperación?**
Puede serlo si lo descargas del desarrollador oficial y guardas lo recuperado en otra unidad. Evita los que piden desactivar el antivirus o vienen de sitios no oficiales.

**¿Y si el archivo estaba en un disco externo o una tarjeta SD?**
Desconéctalo ya y no escribas nada en él. Esas unidades no suelen pasar por la papelera, así que la recuperación dependerá de una copia o de un programa de recuperación.

## Fuentes

- Microsoft: [Windows File Recovery](https://support.microsoft.com/en-us/windows/experience/backup-recovery/windows-file-recovery)
- Microsoft: [Copia de seguridad y restauración con el Historial de archivos](https://support.microsoft.com/es-ES/Windows/Experience/backup-recovery/backup-and-restore-with-file-history)
- Apple: [Restaurar archivos con Time Machine en la Mac](https://support.apple.com/es-lamr/guide/mac-help/mh11422)
- Apple: [Recuperar fotos eliminadas en iPhone, iPad, Mac o Vision Pro](https://support.apple.com/es-lamr/124460)
- Apple: [Recuperar archivos eliminados en iCloud.com](https://support.apple.com/es-lamr/guide/icloud/mmae56ea1ca5/icloud)
- Google: [Recuperar fotos y vídeos eliminados en Google Fotos](https://support.google.com/photos/answer/9343482?hl=es)
