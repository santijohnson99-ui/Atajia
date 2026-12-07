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
Cloudflare Pages (proyecto `atajia`) compila y publica solo cada vez que se hace push a `main`.

Para los artículos programados, `.github/workflows/deploy.yml` reconstruye la web cada día
a las 05:00 UTC llamando a un Deploy Hook de Cloudflare. Necesita un secreto en GitHub
(Settings → Secrets and variables → Actions): `CF_DEPLOY_HOOK`, con la URL del Deploy Hook
(Cloudflare → Workers & Pages → atajia → Settings → Deploy Hooks).
