# Atajia (atajia.es)

Sitio estático hecho con Astro. Los artículos son archivos Markdown en `src/content/posts/`.

## Publicar un artículo
1. Crea o revisa un archivo `.md` en `src/content/posts/`.
2. En la cabecera, pon `draft: false` y una `pubDate` (la fecha de publicación).
3. Haz commit en la rama `main`. Una acción de GitHub reconstruye el sitio cada día y publica
   los artículos cuya fecha ya haya llegado.

## Comandos
- `npm install`: instala dependencias
- `npm run dev`: servidor local en http://localhost:4321
- `npm run build`: genera la carpeta `dist/`

## Configuración
- `src/consts.ts`: nombre, pseudónimo (`author`), correo y el ID de AdSense (`adsenseId`).
- `public/ads.txt`: pon tu línea de AdSense cuando te aprueben.
- `src/pages/aviso-legal.astro`: completa los campos `[COMPLETAR]` con tus datos reales (obligatorio por ley).

## Despliegue (Cloudflare Pages)
Secrets necesarios en GitHub (Settings → Secrets → Actions):
`CLOUDFLARE_API_TOKEN` y `CLOUDFLARE_ACCOUNT_ID`.
