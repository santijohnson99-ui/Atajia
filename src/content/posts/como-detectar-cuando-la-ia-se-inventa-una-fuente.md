---
title: "Cómo detectar cuándo la IA se inventa una fuente o un dato"
description: "Las IA pueden inventar citas, autores y datos con total seguridad. Aprende a comprobar cada referencia con Google Scholar, DOI y Crossref en pocos minutos."
section: estudiantes
pubDate: 2026-12-07
draft: false
---

Para saber si una IA se ha inventado una fuente, no te fíes de lo convincente que parezca: busca la referencia fuera del chat. Si el título exacto no aparece en Google Scholar, el DOI no abre ningún artículo (o abre uno distinto) y ni el catálogo de una biblioteca ni Crossref la reconocen, trátala como falsa hasta que se demuestre lo contrario. Comprobar una referencia lleva entre uno y tres minutos, y te ahorra entregar un trabajo con citas que no existen.

## Qué es una alucinación y por qué ocurre

Se llama "alucinación" a una respuesta de un modelo de lenguaje que suena bien pero es falsa: un autor que no escribió eso, un artículo que nunca se publicó, una cifra sin origen. No es un fallo ocasional de "mala suerte". OpenAI explica en un artículo propio que estos errores nacen, en parte, de cómo se entrena y se evalúa a los modelos: las pruebas suelen premiar acertar y no penalizan lo suficiente el inventar, así que adivinar compensa más que reconocer que no se sabe. Además, los datos aislados y poco frecuentes (una fecha, un número de página, el título exacto de un artículo concreto) no se pueden deducir de patrones del lenguaje, y ahí es donde más se falla.

Por eso las referencias bibliográficas son terreno peligroso. Un modelo sabe cómo es una cita (apellidos, año, revista, volumen) y puede generar una que tiene toda la forma de ser real sin serlo.

Hay estudios que lo han medido. Un trabajo publicado en *Scientific Reports* en 2023 (Walters y Wilder) pidió a ChatGPT referencias sobre varios temas y comprobó cada una. Con GPT-3.5, un 55 % de las obras citadas eran inventadas; con GPT-4, un 18 %. Y entre las que sí existían, un 43 % (GPT-3.5) y un 24 % (GPT-4) tenían errores importantes en autores, títulos, fechas o datos de la revista. Son modelos de 2023 y los actuales han cambiado, así que no sirven para saber cuánto falla hoy una herramienta concreta. Lo útil es la lección: incluso cuando la fuente existe, los detalles pueden estar mal.

## Método de verificación en 5 pasos

Aplica estos pasos a cada fuente que te dé una IA, empezando por las que vayas a citar en tu trabajo.

### 1. Busca el título exacto en Google Scholar

Copia el título y pégalo entre comillas en Google Scholar. La propia ayuda de Scholar recomienda las comillas para buscar un título concreto. Si el artículo existe, debería salir como primer resultado con los mismos autores y el mismo año. Si solo salen trabajos "parecidos" sobre el tema, desconfía.

Ten en cuenta que Scholar tampoco es infalible: su ayuda reconoce que no garantiza una cobertura completa y que su extracción automática puede dar datos bibliográficos erróneos. Que algo no aparezca no prueba por sí solo que sea falso (puede ser un libro, un informe o una tesis poco indexada), pero sí te obliga a seguir comprobando.

### 2. Comprueba el DOI

Muchos artículos científicos tienen un DOI, un identificador persistente formado por un prefijo y un sufijo separados por una barra, por ejemplo `10.1000/182`. Si una IA te da un DOI, escríbelo detrás de `https://doi.org/` y mira dónde te lleva. El sistema de DOI redirige a la página del recurso registrado.

Fíjate en tres cosas:

- Si no abre nada o da error, el DOI probablemente sea inventado o esté mal copiado.
- Si abre un artículo, comprueba que el título y los autores coinciden con los de la cita. Es habitual que un DOI real apunte a un trabajo completamente distinto.
- Si el artículo no tiene DOI (libros, informes, trabajos antiguos), este paso no sirve y pasas al siguiente.

### 3. Consulta Crossref

Crossref es una organización que reúne los metadatos de publicaciones académicas, y su API pública es de acceso libre y no exige registro. Sirve para comprobar si una referencia existe aunque no tengas el DOI. Puedes pegar en la barra del navegador una dirección como esta, cambiando el texto por el título que quieres verificar:

`https://api.crossref.org/works?query.bibliographic=Fabrication+and+errors+in+the+bibliographic+citations+generated+by+ChatGPT&rows=1`

Te devolverá en formato JSON la obra que mejor encaja, con su DOI, su título y los autores. Es menos amigable que Google Scholar, pero muy útil para confirmar que el DOI y el título van juntos. Si el primer resultado no se parece a lo que buscabas, es otra señal de alarma.

### 4. Busca libros en catálogos de bibliotecas

Para libros y capítulos, busca el título y el autor en el catálogo de tu biblioteca universitaria o en WorldCat, un catálogo mundial de bibliotecas que permite ver qué centros tienen cada obra. Comprueba editorial, año y, si existe, el ISBN. En ciencias de la salud, PubMed es otra base gratuita fiable para confirmar que un artículo está indexado.

### 5. Verifica que la fuente dice realmente lo que se le atribuye

Existe una variante más sutil: la referencia es real, pero no contiene la afirmación. Abre el resumen (o el texto completo, si puedes) y busca la cifra o la idea. Si la IA dice que "el estudio de 2019 demostró que..." y el estudio trata de otra cosa, la cita es engañosa aunque exista.

## Ejemplo práctico paso a paso

Imagina que preparas un trabajo sobre sueño y rendimiento académico y le pides a una IA: "Dame tres referencias académicas sobre el efecto de dormir poco en las notas universitarias". Te devuelve esta (es una referencia inventada por nosotros, solo para ilustrar el proceso):

> García, M. y Torres, L. (2018). *Privación de sueño y calificaciones en universitarios españoles*. Revista Española de Psicología Educativa, 12(3), 45-62. DOI: 10.1234/repe.2018.0456

Procedimiento:

1. **Google Scholar:** buscas `"Privación de sueño y calificaciones en universitarios españoles"`. No hay coincidencia exacta. Primera señal de alerta.
2. **DOI:** abres `https://doi.org/10.1234/repe.2018.0456`. Da error. Segunda señal.
3. **Crossref:** pegas el título en la consulta de la API. Los resultados son artículos sobre otros temas.
4. **Revista:** buscas la "Revista Española de Psicología Educativa". Si no la encuentras, ya tienes la confirmación. Si existiera, mirarías si el volumen 12 contiene ese artículo.
5. **Conclusión:** descartas la referencia y usas tu propia búsqueda en Scholar o en el catálogo de tu biblioteca para encontrar trabajos reales sobre el tema.

Una forma más segura de pedirlo es cambiar el enfoque:

> Estoy buscando literatura académica sobre sueño y rendimiento universitario. No me des referencias bibliográficas completas. Dame 6 términos de búsqueda en inglés y en español, y las bases de datos donde buscarlos. Si te cito un dato concreto, dime que no puedes garantizar que sea correcto.

Así usas la IA para lo que hace bien (orientar la búsqueda) y dejas la parte delicada, encontrar y leer las fuentes, en tus manos.

## Checklist rápida de verificación

Antes de incluir cualquier fuente en un trabajo, comprueba:

- [ ] El título exacto aparece en Google Scholar, en un catálogo o en la web de la revista.
- [ ] El DOI, si lo hay, abre el mismo artículo (no otro).
- [ ] Autores, año y revista coinciden en al menos dos sitios independientes.
- [ ] La revista o la editorial existen y publican de verdad ese tipo de contenido.
- [ ] Has abierto la fuente y has encontrado la afirmación en su texto.
- [ ] Las cifras (porcentajes, fechas, tamaños de muestra) coinciden con el original.
- [ ] Citas tú la fuente original, no "lo que dijo la IA".

## Errores comunes

- **Fiarte de que "tiene pinta de real".** Una cita con DOI, número de volumen y páginas puede ser completamente falsa. La apariencia formal no prueba nada.
- **Pedirle a la IA que verifique sus propias fuentes.** Preguntar "¿estás seguro de que existe?" suele generar una respuesta igual de segura. Verifica fuera del chat.
- **Comprobar solo que "algo parecido existe".** Que haya un artículo con un título similar no valida una cita con autores o año distintos.
- **Copiar la [bibliografía](/estudiantes/citar-apa-7-bibliografia) entera sin abrir ninguna fuente.** Aunque todas existan, puede que no digan lo que se afirma.
- **Dar por buenos los datos sin cita.** Las cifras sueltas ("el 70 % de los estudiantes...") también se inventan. Si no encuentras de dónde salen, no las uses.
- **Pensar que un modelo con búsqueda web no se equivoca.** Puede enlazar páginas reales y resumirlas mal. Abre siempre el enlace.

## Preguntas frecuentes

**¿Puedo citar lo que me dice la IA?**
No como fuente. Una IA no es una fuente primaria. Úsala para orientarte, localiza la fuente real, léela y cítala a ella. Consulta además las normas de tu centro sobre el uso de IA en trabajos: cambian mucho entre asignaturas y universidades.

**¿Qué hago si no encuentro una referencia pero creo que existe?**
Busca por partes (apellido del autor y palabras clave del título), prueba en el catálogo de tu biblioteca y, si es un libro, pregunta al personal bibliotecario, que suele ayudar con estas búsquedas. Si tras eso no aparece, no la incluyas.

**¿Las IA que citan enlaces son más fiables?**
Pueden ayudar porque te dan un sitio concreto donde mirar, pero no eliminan el riesgo. El enlace puede no respaldar la frase o la frase puede estar mal resumida. Comprueba siempre el contenido.

**¿Sirve de algo hacerlo con trabajos pequeños?**
Sí. Un solo dato inventado en un trabajo puede costarte la nota y, según las normas de tu centro, algo más. Dedicar unos minutos a verificar es una inversión pequeña frente a ese riesgo.

## Fuentes

- Walters, W. H. y Wilder, E. I. (2023). Fabrication and errors in the bibliographic citations generated by ChatGPT. *Scientific Reports*: [texto completo en PubMed Central](https://pmc.ncbi.nlm.nih.gov/articles/PMC10484980)
- OpenAI: [Why language models hallucinate](https://openai.com/index/why-language-models-hallucinate/)
- Google Scholar: [Ayuda de Google Scholar](https://scholar.google.com/intl/en/scholar/help.html)
- DOI Foundation: [Qué es un DOI](https://www.doi.org/the-identifier/what-is-a-doi/)
- Crossref: [Documentación de la REST API](https://www.crossref.org/documentation/retrieve-metadata/rest-api/)
- WorldCat: [Catálogo mundial de bibliotecas](https://search.worldcat.org/)
