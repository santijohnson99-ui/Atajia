# Atajia (atajia.es): contexto del proyecto

Blog en español (España) monetizado con Google AdSense. Lo opera Claude con revisión humana del dueño. El objetivo es que requiera poca atención del dueño.

## Estado actual (7 dic 2026)
- Web EN PRODUCCIÓN: https://atajia.es (www redirige a atajia.es con regla 301 de Cloudflare).
- Hosting: Cloudflare Pages (proyecto `atajia-web`, https://atajia-web.pages.dev, con los dominios atajia.es y www.atajia.es), despliegue automático al hacer push a `main`. El 7 dic 2026 sustituyó al proyecto `atajia`, que se quedó enlazado al repo borrado y se eliminó. Build `npm run build`, salida `dist`, directorio raíz vacío (la raíz del repo), NODE_VERSION=22.
- Repo: github.com/santijohnson99-ui/Atajia (privado). El código está en la RAÍZ del repo. El 7 dic 2026 el dueño borró y volvió a crear el repo con este nombre para quitar la antigua subcarpeta `atajia/`; la app de GitHub "Cloudflare Workers and Pages" se reinstaló con acceso solo a este repo.
- Copia local: `C:\Users\Santi\Proyectos\Atajia`. Git usa la cuenta `santijohnson99-ui` para este repo (en el ordenador hay otra cuenta, `hispaorg`, para otros proyectos).
- DNS en Cloudflare (plan Free). Dominio comprado en OVH, nameservers apuntados a Cloudflare.
- Correo: Cloudflare Email Routing, hola@atajia.es reenvía a la cuenta Gmail del dueño. La verificación del destino puede estar pendiente de que el dueño pulse el enlace.
- Google Search Console: propiedad de dominio verificada (registro TXT en DNS) y sitemap enviado: https://atajia.es/sitemap-index.xml
- 30 artículos publicados (todos `draft: false`, revisados y aprobados por el dueño).
- AdSense: NO solicitado todavía. `adsenseId` vacío en `src/consts.ts` y `ads.txt` con marcador.

## Decisiones tomadas
- Marca: Atajia. Autor público: "Redacción Atajia" (seudónimo). Idioma: español de España.
- Público: estudiantes, autónomos/pequeños negocios, población general (tecnología y herramientas de IA).
- Secciones: `estudiantes`, `negocios`, `dia-a-dia`.
- Contenido semiautomático: Claude redacta, el dueño revisa y aprueba antes de publicar.
- Presupuesto bajo (hosting gratuito). Datos legales reales ya publicados en `src/pages/aviso-legal.astro`.

## Stack
Astro 5 estático: content collections (glob loader + zod), @astrojs/sitemap, @astrojs/rss. Artículos en `src/content/posts/*.md`.

Frontmatter: `title`, `description` (máx. 170 caracteres), `section` (estudiantes | negocios | dia-a-dia), `pubDate`, `updatedDate?`, `draft` (por defecto true).
`getPublished()` (src/lib/posts.ts) muestra solo `!draft && pubDate <= ahora`. Una fecha futura programa la publicación, pero necesita un rebuild diario (ver pendientes).

Archivos clave: `src/consts.ts` (SITE y SECTIONS), `src/content.config.ts`, `src/layouts/Base.astro`, `src/components/CookieBanner.astro` (carga el script de AdSense solo tras consentimiento y si `adsenseId` está definido), páginas legales (privacidad, cookies, aviso-legal), `public/robots.txt`, `public/ads.txt`.
`CALENDARIO_CONTENIDO.md` lista los 30 temas.

## Estándar de calidad de los artículos (importante para AdSense)
Google penaliza el contenido de IA producido en masa y de poco valor. Cada artículo debe tener:
- Entre 1.300 y 1.800 palabras, información útil y verificada, no relleno.
- Secciones "Errores comunes" y "Preguntas frecuentes", y "Fuentes" con enlaces oficiales y comprobados.
- Datos y precios actuales comprobados en fuentes oficiales (las herramientas de IA cambian rápido).
- Revisión y aprobación del dueño antes de poner `draft: false`.
- Ritmo sostenible: 2-3 artículos nuevos por semana, no volcados masivos.

## Pendientes (por orden de prioridad)
1. Crear el workflow `.github/workflows/deploy.yml` en la raíz del repo (se perdió al recrear el repo). Es un cron diario que hace POST a un Deploy Hook de Cloudflare. Falta crear el Deploy Hook en Cloudflare Pages (Settings > Builds > Deploy hooks) y el secreto de GitHub `CF_DEPLOY_HOOK`. Solo hace falta para publicar artículos programados.
2. Solicitar AdSense cuando Search Console muestre páginas indexadas (pasos de datos personales y bancarios los hace el dueño). Después poner el ID de editor en `adsenseId` (`src/consts.ts`) y en `public/ads.txt`.
3. Redactar 2-3 artículos nuevos por semana, con investigación y fuentes oficiales, para aprobación del dueño.
4. Revisar con calma los enlaces de "Fuentes" de los 30 artículos (se comprobaron solo con WebFetch) y actualizar los de herramientas que cambien.
5. Opcional: registro DMARC para el correo, enlaces internos entre artículos, imágenes propias/OG por artículo.

## Reglas de trabajo
- Publicar solo contenido aprobado por el dueño. No inventar datos ni fuentes.
- Commits pequeños y claros. Antes de push, ejecutar `npm run build` en la raíz del repo y comprobar que compila.
- Acciones irreversibles (dinero, cuentas, envío de mensajes en nombre del dueño) siempre con confirmación explícita.
- Hablar con el dueño en español, de forma directa y sin jerga.
