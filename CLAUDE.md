# Atajia (atajia.es): contexto del proyecto

Blog en español (España) monetizado con Google AdSense. Lo opera Claude con revisión humana del dueño. El objetivo es que requiera poca atención del dueño.

## Estado actual (9 dic 2026)
- Web EN PRODUCCIÓN: https://atajia.es (www redirige a atajia.es con la Redirect Rule "Redirect from WWW to root" de Cloudflare, 301, conserva ruta y parámetros; http redirige a https).
- Hosting: Cloudflare Pages, proyecto `atajia` (dominio interno https://atajia-web.pages.dev, porque se creó como `atajia-web` y luego se renombró; renombrar no cambia ese dominio). Tiene los dominios atajia.es y www.atajia.es. Despliegue automático al hacer push a `main`. El 7 dic 2026 sustituyó al proyecto original, que se quedó enlazado al repo borrado y se eliminó. Build `npm run build`, salida `dist`, directorio raíz vacío (la raíz del repo), NODE_VERSION=22.
- Repo: github.com/santijohnson99-ui/Atajia (privado). El código está en la RAÍZ del repo. El 7 dic 2026 el dueño borró y volvió a crear el repo con este nombre para quitar la antigua subcarpeta `atajia/`; la app de GitHub "Cloudflare Workers and Pages" se reinstaló con acceso solo a este repo.
- Copia local: `C:\Users\Santi\Proyectos\Atajia`. Git usa la cuenta `santijohnson99-ui` para este repo (en el ordenador hay otra cuenta, `hispaorg`, para otros proyectos).
- DNS en Cloudflare (plan Free). Dominio comprado en OVH, nameservers apuntados a Cloudflare.
- Correo: Cloudflare Email Routing, hola@atajia.es reenvía a la cuenta Gmail del dueño (destino verificado). MX, SPF y DKIM publicados; catch-all desactivado. Sin DMARC todavía.
- Publicación programada: `.github/workflows/deploy.yml` se ejecuta cada día a las 05:00 UTC y hace POST al Deploy Hook `github-cron-diario` del proyecto, guardado en el secreto de GitHub `CF_DEPLOY_HOOK` (probado a mano el 7 dic 2026: funciona). También se puede lanzar a mano desde la pestaña Actions.
- Google Search Console: propiedad de dominio verificada (registro TXT en DNS) y sitemap enviado: https://atajia.es/sitemap-index.xml
- 30 artículos publicados (todos `draft: false`, revisados y aprobados por el dueño). 3 más aprobados y programados: modo estudio de ChatGPT (9 dic), reclamar al banco el dinero de un fraude (11 dic) y deducir suscripciones de IA siendo autónomo (14 dic).
- AdSense: SOLICITADO el 9 dic 2026 (sitio verificado con la etiqueta meta y revisión pedida). En espera de la revisión de Google (de días a 2-4 semanas; aviso por correo). ID de editor `ca-pub-8256520147114889` en `src/consts.ts`, `public/ads.txt` y etiqueta meta `google-adsense-account` en `Base.astro`. Mientras se revisa: no hacer cambios grandes en la web.

## Decisiones tomadas
- Marca: Atajia. Autor público: "Redacción Atajia" (seudónimo). Idioma: español de España.
- Público: estudiantes, autónomos/pequeños negocios, población general (tecnología y herramientas de IA).
- Secciones: `estudiantes`, `negocios`, `dia-a-dia`.
- Contenido semiautomático: Claude redacta, el dueño revisa y aprueba antes de publicar.
- Presupuesto bajo (hosting gratuito). Datos legales reales ya publicados en `src/pages/aviso-legal.astro`.

## Stack
Astro 5 estático: content collections (glob loader + zod), @astrojs/sitemap, @astrojs/rss. Artículos en `src/content/posts/*.md`.

Frontmatter: `title`, `seoTitle?` (máx. 60; título para Google si `title` pasa de 60), `description` (máx. 170 caracteres), `section` (estudiantes | negocios | dia-a-dia), `pubDate`, `updatedDate?`, `draft` (por defecto true).
URLs sin barra final: `build.format: 'file'` en `astro.config.mjs` (Cloudflare Pages sirve `/seccion/slug` con 200; no cambiarlo o volverán las redirecciones 308). Cada artículo nuevo debe llevar 2-4 enlaces internos en el texto a guías relacionadas.
`getPublished()` (src/lib/posts.ts) muestra solo `!draft && pubDate <= ahora`. Una fecha futura programa la publicación; el workflow diario reconstruye la web para que salga ese día.

Archivos clave: `src/consts.ts` (SITE, SECTIONS con colores, y FEATURED/QUICK: guías elegidas para la portada), `src/components/Search.astro` (buscador; índice en `src/pages/buscar.json.ts`), `src/components/GuideCard.astro`, `src/content.config.ts`, `src/layouts/Base.astro`, `src/components/CookieBanner.astro` (carga el script de AdSense solo tras consentimiento y si `adsenseId` está definido), páginas legales (privacidad, cookies, aviso-legal), `public/robots.txt`, `public/ads.txt`, `public/_headers` (cabeceras de Cloudflare Pages: `noindex` para `/buscar.json` y `/rss.xml`, que deben seguir siendo públicos porque los usan el buscador y los lectores de feeds).
`CALENDARIO_CONTENIDO.md` lista los 30 temas.

## Estándar de calidad de los artículos (importante para AdSense)
Google penaliza el contenido de IA producido en masa y de poco valor. Cada artículo debe tener:
- Entre 1.300 y 1.800 palabras, información útil y verificada, no relleno.
- Secciones "Errores comunes" y "Preguntas frecuentes", y "Fuentes" con enlaces oficiales y comprobados.
- Datos y precios actuales comprobados en fuentes oficiales (las herramientas de IA cambian rápido).
- Revisión y aprobación del dueño antes de poner `draft: false`.
- Ritmo sostenible: 2-3 artículos nuevos por semana, no volcados masivos.

## Automatizaciones
- `npm run check` (`scripts/check-posts.mjs`): revisa palabras, descripción, secciones obligatorias, enlaces de Fuentes y enlaces internos. `npm run check -- <archivo>` para uno solo. Avisa (nota) si hay menos de 2 o más de 4 enlaces internos.
- Skill del proyecto `nuevo-articulo` (`.claude/skills/nuevo-articulo/SKILL.md`): proceso completo para redactar una guía y dejarla en `draft: true`.
- Hook en `.claude/settings.json`: antes de cualquier `git push`, ejecuta `npm run build` y bloquea la subida si falla.
- `.github/workflows/enlaces.yml`: cada lunes revisa los enlaces externos de los artículos y abre un issue en GitHub si alguno falla (acepta 403/429, que suelen ser bloqueos a robots).

## Pendientes (por orden de prioridad)
1. Cuando AdSense apruebe el sitio: (a) el dueño crea el mensaje RGPD en AdSense > Privacidad y mensajes (CMP certificado por Google, obligatorio en el EEE) y Claude quita `CookieBanner.astro` para que no haya dos avisos, revisando también `cookies.astro` y `privacidad.astro`; (b) activar anuncios automáticos desde AdSense; (c) el dueño completa datos fiscales y bancarios en Pagos y verifica el PIN postal (llega al alcanzar unos 10 €). Si lo rechazan, corregir el motivo antes de volver a solicitar.
2. Redactar 2-3 artículos nuevos por semana, con investigación y fuentes oficiales, para aprobación del dueño.
3. Revisar con calma los enlaces de "Fuentes" de los 30 artículos (se comprobaron solo con WebFetch) y actualizar los de herramientas que cambien.
4. Opcional: registro DMARC para el correo, enlaces internos entre artículos, imágenes propias/OG por artículo.

## Reglas de trabajo
- Publicar solo contenido aprobado por el dueño. No inventar datos ni fuentes.
- Commits pequeños y claros. Antes de push, ejecutar `npm run build` en la raíz del repo y comprobar que compila.
- Acciones irreversibles (dinero, cuentas, envío de mensajes en nombre del dueño) siempre con confirmación explícita.
- Hablar con el dueño en español, de forma directa y sin jerga.
