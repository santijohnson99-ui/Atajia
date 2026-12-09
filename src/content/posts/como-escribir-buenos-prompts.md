---
title: "Cómo escribir buenos prompts: una fórmula de 4 partes con ejemplos"
seoTitle: "Cómo escribir buenos prompts: fórmula de 4 partes"
description: "Aprende a pedirle cosas a la IA para obtener respuestas útiles a la primera. Fórmula sencilla con ejemplos para estudiar, trabajar y organizar tu día."
section: dia-a-dia
pubDate: 2026-12-07
draft: false
---

Para que una IA te dé buenas respuestas, escribe una instrucción con cuatro partes: rol, contexto, tarea y formato. Si la respuesta es genérica o no sirve, casi siempre el problema no es la herramienta, sino cómo se lo has pedido. Un "prompt" no es más que una instrucción, y mejorarla es más fácil de lo que parece.

Esta fórmula coincide en lo esencial con lo que recomiendan las guías oficiales de OpenAI, Anthropic y Google: ser explícito, dar contexto, mostrar ejemplos y decir qué formato quieres. Esas guías están pensadas sobre todo para desarrolladores, pero sus principios se aplican igual cuando escribes en el chat de cualquier asistente.

## La fórmula: rol, contexto, tarea y formato

Una instrucción completa tiene cuatro partes:

1. **Rol:** quién quieres que sea la IA. Una frase basta para centrar el tono y el enfoque.
2. **Contexto:** qué situación tienes, para quién es y qué necesitas. Si añades el motivo de la petición, la IA puede ajustar mejor su respuesta.
3. **Tarea:** qué quieres que haga exactamente, con límites claros (longitud, qué incluir, qué evitar).
4. **Formato:** cómo quieres la respuesta: lista, tabla, correo, párrafos, número de palabras.

### Ejemplo malo

> Dame ideas para un regalo.

### Ejemplo bueno

> **Rol:** Eres un experto en regalos.
> **Contexto:** Busco un regalo para mi padre, que tiene 62 años, le gusta el senderismo y tengo un presupuesto de 40 €.
> **Tarea:** Propón 6 ideas originales.
> **Formato:** Una lista con el precio aproximado y una frase explicando por qué le gustaría.

La diferencia en el resultado es enorme: la primera petición obliga a la IA a adivinar casi todo, la segunda le deja poco margen para el error. Los precios que devuelva serán aproximados, así que compruébalos en la tienda.

## Ejemplo antes y después en el trabajo

Imagina que necesitas [un correo](/negocios/plantillas-correo-clientes-10-casos-reales) para pedir a un proveedor que adelante una entrega. Este caso es ilustrativo.

**Antes:**

> Escribe un correo a un proveedor para que entregue antes.

Obtendrás un texto correcto pero impersonal, con frases de relleno y sin datos, que tendrás que reescribir casi entero.

**Después:**

> Actúa como asistente de compras de una pequeña empresa.
> Contexto: mi proveedor, Marta, se comprometió a entregar 200 cajas el 20 de enero, pero un cliente nos ha adelantado un pedido y las necesito el 13 de enero. Llevamos tres años trabajando juntos y la relación es cordial.
> Tarea: redacta un correo pidiendo que adelante la entrega, reconociendo que es un cambio incómodo y ofreciendo flexibilidad (por ejemplo, entrega parcial el 13 y el resto el 20).
> Formato: máximo 120 palabras, tono cercano y profesional, asunto incluido, en español de España. Si te falta algún dato, pregúntamelo antes.

El segundo prompt tarda un minuto más en escribirse, pero ahorra varias rondas de correcciones. Además, puedes reutilizarlo cambiando solo los datos.

## Cinco trucos que funcionan casi siempre

### 1. Da ejemplos de lo que quieres

Si pegas un texto tuyo y dices "escribe con este estilo", la IA se adapta mucho mejor que con adjetivos vagos como "informal pero profesional". Las guías de los tres proveedores recomiendan los ejemplos: mejor pocos y variados que muchos parecidos, porque un exceso puede hacer que la IA copie el patrón al pie de la letra.

> Escribe un mensaje de bienvenida para nuevos socios de mi club de lectura. Imita el tono de este ejemplo: "[pega aquí un mensaje tuyo]". No repitas sus frases, solo el estilo.

### 2. Pide que pregunte antes de responder

> Antes de responder, hazme las preguntas que necesites para hacerlo bien.

Esto evita respuestas a ciegas cuando la tarea es compleja. Una buena comprobación, que propone Anthropic en su documentación, es imaginar que le das la instrucción a una persona sin contexto: si esa persona se quedaría con dudas, la IA también.

### 3. Divide las tareas grandes

En lugar de "escribe mi trabajo completo", pide primero un índice, luego cada apartado por separado y revisa cada uno. Google recomienda dividir las tareas complejas en partes, de modo que la salida de un paso alimente el siguiente. Obtendrás mejor calidad y más control.

### 4. Pide varias versiones

> Dame 3 versiones: una breve, una detallada y una más cercana.

Elegir es más fácil que acertar a la primera.

### 5. Corrige sobre la marcha

No empieces de cero si no te convence. Di qué falla: "Más corto", "menos formal", "añade un ejemplo" o "quita la segunda idea". Las respuestas mejoran con cada ajuste. Las guías oficiales hablan de iterar: reformular, cambiar el orden de la información o replantear la tarea hasta dar con lo que funciona.

## Trucos extra para casos concretos

- **Separa las partes con marcas claras.** Si pegas un texto largo, ponlo entre comillas, entre líneas de guiones o con una etiqueta tipo "TEXTO:" para que la IA distinga tus instrucciones del material. Las guías de OpenAI, Anthropic y Google mencionan el uso de delimitadores, Markdown o etiquetas.
- **Pon el material largo primero y la pregunta al final.** Las pautas de Anthropic y de Google sobre textos extensos coinciden en este orden.
- **Pide que se base solo en tu texto.** "Usa solo el texto que te paso; si no está, dímelo."
- **Indica a quién va dirigido.** "Para alguien que no sabe nada de fiscalidad" cambia mucho la respuesta.

## Plantillas para copiar

**Plantilla general:**

> Actúa como [rol]. Mi situación es [contexto]. Quiero que [tarea]. Dame la respuesta en formato [formato]. Si te falta información, pregúntamela antes.

**Plantilla para mejorar un texto tuyo:**

> Actúa como editor de textos en español de España. Te paso un texto mío dirigido a [público]. Mejora la claridad y corrige errores sin cambiar mi voz ni añadir datos nuevos. Devuélveme el texto corregido y, debajo, una lista de los cambios principales. Texto: [pega aquí]

**Plantilla para organizar tu semana:**

> Actúa como asistente de organización. Tengo estas tareas: [lista]. Dispongo de [horas] al día y de lunes a viernes. Prioriza según urgencia e importancia y propón un horario semanal en una tabla. Si falta algún dato, pregúntamelo.

Guarda las que uses a menudo en tus notas y cámbialas según lo que necesites. Con la práctica, escribir prompts se vuelve automático.

## Errores comunes

- **Ser demasiado vago.** Cuanto más contexto des, mejor. "Hazlo bien" no es una instrucción.
- **Pedir muchas cosas a la vez.** Mezclar cinco tareas en un solo mensaje diluye todas. Sepáralas.
- **Dar por buenos los datos.** La IA puede [inventar cifras o fuentes](/estudiantes/como-detectar-cuando-la-ia-se-inventa-una-fuente). Verifica lo importante.
- **Compartir datos privados.** No pegues contraseñas, datos bancarios ni información confidencial de otras personas. La Agencia Española de Protección de Datos aconseja describir un caso ficticio en lugar de uno real cuando necesites ayuda.
- **Alargar el prompt sin criterio.** Más texto no siempre es mejor: añade lo que cambia la respuesta y quita lo que sobra.
- **Abandonar tras el primer intento.** Con un par de ajustes suele salir lo que buscabas.

## Preguntas frecuentes

### ¿Hace falta usar siempre las cuatro partes?

No. Para una duda simple basta una pregunta clara. La fórmula ayuda cuando la respuesta importa o cuando la primera salida te ha parecido genérica. Empieza por el contexto y la tarea, que son lo más decisivo, y añade rol y formato si los necesitas.

### ¿Escribir en inglés da mejores resultados que en español?

No hace falta escribir en inglés para usar estos asistentes, que admiten el español. Las guías oficiales consultadas no establecen que haya que escribir en inglés, así que no lo tomes como regla. Si notas un resultado peor, reformula la petición o pide expresamente español de España.

### ¿Sirve la misma fórmula en ChatGPT, Gemini y Claude?

Sí, porque los principios básicos (claridad, contexto, ejemplos, formato e iteración) aparecen en las guías de los tres proveedores. Cada modelo tiene sus particularidades, de modo que si uno responde peor a un prompt, ajústalo con las mismas ideas en lugar de empezar de cero.

### ¿Qué hago si la IA sigue inventando datos?

Pídele que use solo el texto que le das, que indique cuándo no sabe algo y que distinga lo que afirma con seguridad de lo que supone. Aun así, comprueba cifras, nombres y fuentes por tu cuenta, porque ningún prompt garantiza que no se equivoque.

## Fuentes

- [OpenAI: guía de prompt engineering](https://developers.openai.com/api/docs/guides/prompt-engineering): instrucciones explícitas, ejemplos, delimitadores y estructura del mensaje.
- [Anthropic: mejores prácticas de prompting para Claude](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices): claridad, contexto, ejemplos, etiquetas, rol y orden con textos largos.
- [Anthropic: visión general de prompt engineering](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview).
- [Google: estrategias de prompting en la API de Gemini](https://ai.google.dev/gemini-api/docs/prompting-strategies): instrucciones claras, formato, ejemplos, contexto, dividir tareas e iterar.
- [AEPD: decálogo Cuidado con lo que le confías](https://www.aepd.es/prensa-y-comunicacion/notas-de-prensa/aepd-publica-decalogo-recomendaciones-proteger-privacidad-al-usar-ia) (27 de enero de 2026), sobre no compartir datos personales con la IA.
