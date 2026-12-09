---
title: "Cómo crear flashcards con IA y repasarlas con repaso espaciado"
seoTitle: "Cómo crear flashcards con IA y repasarlas en Anki"
description: "Aprende a generar tarjetas de estudio con IA, revisarlas, importarlas a Anki y repasarlas con repaso espaciado para recordar más con menos horas."
section: estudiantes
pubDate: 2026-12-07
draft: false
---

Para crear flashcards con IA, pega tus [apuntes](/estudiantes/herramientas-gratuitas-apuntes-clase) en un asistente, pídele tarjetas de pregunta y respuesta con un formato fijo, revisa cada una contra tu material y pásalas a una aplicación de repaso espaciado como Anki. La IA te ahorra el trabajo de redactar; el aprendizaje llega al repasar las tarjetas de memoria, poco a poco y a lo largo de los días, no al generarlas.

## Por qué funcionan las flashcards

Dos ideas están detrás de este método y las dos tienen respaldo en la investigación sobre aprendizaje.

**Recuperación activa.** Según el manual de Anki, intentar recordar la respuesta antes de mirarla funciona mejor que leer o escuchar de forma pasiva, y los fallos te enseñan qué material necesitas repasar. En un estudio clásico de Karpicke y Roediger (2008), los participantes aprendían traducciones de palabras con una especie de tarjetas informáticas. Los autores concluyeron que seguir recuperando las palabras tras el primer acierto era lo que más ayudaba a retenerlas, mientras que seguir estudiándolas sin ponerse a prueba aportaba poco.

**Repaso espaciado.** Consiste en repetir el contenido repartido en el tiempo, justo cuando estás a punto de olvidarlo, en vez de concentrarlo todo en una tarde. Una revisión de Cepeda y colaboradores (2006), que reunió 839 comparaciones de 317 experimentos, encontró que el intervalo óptimo entre sesiones depende de cuánto tiempo necesitas recordar el contenido: cuanto más lejos esté [el examen](/estudiantes/preparar-examen-en-7-dias), más conviene espaciar. Y la revisión de Dunlosky y colaboradores (2013) calificó tanto la práctica de recuperación como el estudio distribuido como técnicas de alta utilidad.

## Qué herramientas puedes usar

| Opción | Para qué sirve | Nota |
|---|---|---|
| Anki | Repaso espaciado con tarjetas propias | Su manual describe el algoritmo clásico SM-2 y el más reciente FSRS como alternativa |
| Asistente de IA (ChatGPT, Gemini, Claude u otro) | Redactar las tarjetas a partir de tus apuntes | Revisa siempre el resultado |
| Hoja de cálculo | Preparar las tarjetas en columnas antes de importarlas | Se guarda como texto plano |

Anki es un programa independiente de la IA: la IA te ayuda a crear el contenido y Anki programa cuándo te lo muestra. Comprueba en la web oficial las plataformas disponibles y sus condiciones, porque pueden variar y en algunas plataformas las condiciones son distintas.

## Paso 1: elige bien el material

Genera tarjetas solo de lo que de verdad tienes que recordar: definiciones, fórmulas, fechas, vocabulario, causas y efectos. Para temas que exigen comprender (por ejemplo, un razonamiento largo) las tarjetas por sí solas se quedan cortas; combínalas con ejercicios.

## Paso 2: pide tarjetas con un formato fijo

Un [prompt](/dia-a-dia/como-escribir-buenos-prompts) que funciona bien:

> "Con estos apuntes de [asignatura], crea tarjetas de estudio. Reglas: una sola idea por tarjeta; la pregunta debe poder responderse en una o dos frases; no uses preguntas de sí o no; usa solo la información del texto; si no hay suficiente información para una tarjeta, no la crees. Devuélvelas en una tabla con dos columnas: Pregunta y Respuesta, separadas por un tabulador."

La regla de "una idea por tarjeta" es una recomendación habitual entre quienes usan repaso espaciado, no una norma oficial, pero evita tarjetas largas en las que aciertas la mitad y no sabes si cuenta como acierto.

También conviene pedir variedad:

- Tarjetas de definición ("¿Qué es la ósmosis?").
- Tarjetas de relación ("¿Qué diferencia hay entre mitosis y meiosis?").
- Tarjetas de hueco: una frase con un término oculto, que Anki permite con su tipo de nota de cloze (rellenar huecos).

## Paso 3: revisa antes de estudiar

Este paso no es opcional: una tarjeta con un dato erróneo se convierte en un error que memorizas muy bien. Revisa cada tarjeta contra tus apuntes y borra o corrige las que:

- tengan cifras, fechas o nombres que no coincidan con el original;
- sean ambiguas (varias respuestas posibles);
- junten varias ideas;
- pregunten por algo irrelevante para tu examen.

Si una tarjeta no la puedes explicar con tus palabras, vuelve al material antes de estudiarla.

## Paso 4: importa las tarjetas a Anki

Según el manual de Anki, el programa importa archivos de texto plano con campos separados por comas, punto y coma o tabuladores, siempre que estén en codificación UTF-8. Cada línea es una nota, y durante la importación eliges el mazo y a qué campo corresponde cada columna. Si un campo contiene comas o saltos de línea, debe ir entre comillas dobles. Si trabajas con Excel o Word, el manual indica guardar antes en texto plano. Antes de importar, usa la vista previa para comprobar que el separador es el correcto.

Un consejo: importa primero un grupo pequeño (10 o 15 tarjetas) para verificar que el formato sale bien, y después el resto.

## Paso 5: repasa con constancia

Anki te muestra las tarjetas que tocan cada día y, según cómo valores tu recuerdo, programa la siguiente aparición. Su manual explica que cada recuerdo logrado alarga el intervalo. Reglas prácticas:

- **Un poco cada día** es mejor que un maratón semanal. Reserva 15 o 20 minutos fijos.
- **Responde antes de mirar.** Si das la vuelta a la tarjeta sin intentar recordar, pierdes el beneficio de la recuperación.
- **Valora con honestidad.** Si dudaste, no marques que la sabías.
- **Añade tarjetas nuevas poco a poco** para no acumular repasos pendientes.

Sobre el algoritmo, el manual describe FSRS como alternativa a SM-2, con un parámetro de retención deseada (90 % por defecto), que ajusta el intervalo: si lo subes, repasarás más a menudo. Además, FSRS necesita varios cientos de repasos para ajustarse a ti. Para empezar, los valores por defecto bastan.

## Ejemplo práctico: biología, tema de la célula

Tienes un apartado de apuntes sobre orgánulos. Pegas el texto y usas el prompt anterior. La IA te devuelve, por ejemplo:

| Pregunta | Respuesta |
|---|---|
| ¿Qué función principal tienen las mitocondrias? | Producir energía utilizable por la célula mediante la respiración celular. |
| ¿Qué diferencia hay entre retículo endoplasmático liso y rugoso? | El rugoso tiene ribosomas adheridos; el liso no. |

Compruebas con tus apuntes y detectas una tarjeta que afirma algo que tu profesor no explicó así; la corriges. Guardas el resultado como texto separado por tabuladores, lo importas en un mazo "Biología - Célula" y repasas diez minutos al día hasta el examen. Tras cada sesión de clase añades las tarjetas nuevas.

## Errores comunes

- **Generar cientos de tarjetas y no estudiar ninguna.** Pocas tarjetas buenas y repasadas valen más.
- **No revisar el contenido de la IA.** Los errores se fijan en la memoria.
- **Tarjetas demasiado largas.** Si la respuesta es un párrafo, divídela.
- **Repasar de forma pasiva.** Intenta contestar mentalmente antes de ver la respuesta.
- **Abandonar el repaso unos días y rendirse.** Al volver, las pendientes se acumulan; reduce las nuevas y ponte al día poco a poco.
- **Usar solo tarjetas.** Complétalas con problemas, esquemas o explicar el tema en voz alta.

## Preguntas frecuentes

### ¿Necesito Anki o vale cualquier app?

Vale cualquiera que haga repaso espaciado. Anki es una opción muy extendida con manual abierto; comprueba en su web las condiciones de cada plataforma.

### ¿Cuántas tarjetas debo crear al día?

No hay una cifra oficial. Lo razonable es que los repasos diarios te lleven un tiempo que puedas mantener. Si te agobia, baja el ritmo de tarjetas nuevas.

### ¿Puedo pedir a la IA que invente preguntas sobre un tema sin apuntes?

Puedes, pero es más arriesgado: sin tu material, aumenta la probabilidad de errores. Es mejor dar tus apuntes o un texto fiable como base.

### ¿Las flashcards sirven para todas las asignaturas?

Funcionan mejor para información que hay que recordar con precisión. Para materias de razonamiento, úsalas como apoyo y practica además con ejercicios.

## Fuentes

- [Manual de Anki: recuperación activa y repaso espaciado](https://docs.ankiweb.net/background.html)
- [Manual de Anki: importar archivos de texto](https://docs.ankiweb.net/importing/text-files.html)
- [Manual de Anki: opciones de mazo (FSRS)](https://docs.ankiweb.net/deck-options.html)
- [Karpicke y Roediger (2008), resumen de la Universidad de Washington en San Luis](https://source.washu.edu/2008/02/practicing-information-retrieval-is-key-to-memory-retention-study-finds/)
- [Cepeda et al. (2006), Psychological Bulletin, en PubMed](https://pubmed.ncbi.nlm.nih.gov/16719566/)
- [APS: Which Study Strategies Make the Grade? (Dunlosky et al., 2013)](https://www.psychologicalscience.org/news/releases/which-study-strategies-make-the-grade.html)

Datos de herramientas consultados en diciembre de 2026.
