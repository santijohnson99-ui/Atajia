---
name: nuevo-articulo
description: Redactar un artículo nuevo de Atajia (guía en español de España) siguiendo el estándar de calidad para AdSense, desde la investigación hasta dejarlo como borrador para que el dueño lo apruebe. Usar cuando se pida escribir, redactar o preparar una guía o artículo nuevo para atajia.es.
---

# Artículo nuevo para Atajia

Objetivo: una guía útil, verificada y revisable, nunca relleno. El dueño la aprueba antes de publicarse.

## 1. Elegir y acotar el tema
- Si no se indica tema, propón 2-3 que no estén ya publicados (mira `src/content/posts/` y `CALENDARIO_CONTENIDO.md`) y pregunta cuál.
- Una guía resuelve UN problema concreto del público de una sección: `estudiantes`, `negocios` o `dia-a-dia`.

## 2. Investigar en fuentes oficiales
- Comprueba cada dato, precio, plan, menú o límite en la web o la ayuda oficial de la herramienta, o en organismos oficiales (BOE, Agencia Tributaria, INCIBE, AEPD, Banco de España...).
- Anota la URL de cada fuente. No inventes datos ni fuentes: si no se puede verificar, no se escribe.
- Indica en el texto el mes y año en que se consultó la información cuando cambie a menudo.

## 3. Redactar
- Archivo: `src/content/posts/<slug-corto-en-minusculas>.md`.
- Frontmatter:
  ```yaml
  ---
  title: "Título claro con el problema que resuelve"
  seoTitle: "Versión de máx. 60 caracteres (solo si title pasa de 60)"
  description: "Resumen de máx. 170 caracteres."
  section: estudiantes | negocios | dia-a-dia
  pubDate: AAAA-MM-DD
  draft: true
  ---
  ```
- Estructura: entradilla que responda la pregunta en 2-4 frases, secciones `##` con pasos y ejemplos reales, y al final, en este orden:
  `## Errores comunes`, `## Preguntas frecuentes` (preguntas en `###`), `## Fuentes` (lista de enlaces https oficiales).
- Entre 1.300 y 1.800 palabras. Español de España, tono directo, sin jerga innecesaria.
- 2-4 enlaces internos en el texto a guías relacionadas, con el formato `[texto](/seccion/slug)` (sin barra final).
- `draft: true` SIEMPRE. Solo el dueño decide pasarlo a `false`.

## 4. Comprobar
1. `npm run check -- src/content/posts/<archivo>.md` y corrige todos los errores.
2. `npm run build` debe terminar sin errores.
3. Relee buscando datos sin fuente y frases de relleno.

## 5. Entregar para revisión
- Commit pequeño ("Borrador: <tema> (draft: true)").
- Al dueño, en español y sin jerga: tema, resumen de 3-4 líneas, fuentes principales y cualquier dato que conviene que revise especialmente. Pregunta si lo aprueba y qué fecha de publicación quiere.
- Al aprobarlo: `draft: false` y la `pubDate` acordada (una fecha futura lo programa; el workflow diario lo publica ese día).
- Ritmo: 2-3 artículos por semana como máximo. No volcados masivos.
