import { getCollection } from 'astro:content';

/** Artículos publicados: revisados (draft: false) y con fecha ya cumplida.
 *  Una reconstrucción diaria publica automáticamente los programados. */
export async function getPublished() {
  const now = new Date();
  const all = await getCollection('posts');
  return all
    .filter((p) => !p.data.draft && p.data.pubDate <= now)
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export function fmtDate(d: Date) {
  return d.toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });
}
