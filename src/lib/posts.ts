import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

/** Artículos publicados: revisados (draft: false) y con fecha ya cumplida.
 *  Una reconstrucción diaria publica automáticamente los programados. */
export async function getPublished() {
  const now = new Date();
  const all = await getCollection('posts');
  return all
    .filter((p) => !p.data.draft && p.data.pubDate <= now)
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf() || a.data.title.localeCompare(b.data.title, 'es'));
}

export function fmtDate(d: Date) {
  return d.toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });
}

/** Minutos de lectura aproximados (unas 200 palabras por minuto). */
export function readingTime(post: Post) {
  const words = (post.body ?? '').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

// Otras guías de la misma sección, empezando por la que sigue a la actual.
export function related(posts: Post[], current: Post, n = 3) {
  const same = posts.filter((p) => p.data.section === current.data.section);
  const i = same.findIndex((p) => p.id === current.id);
  const out: Post[] = [];
  for (let k = 1; k < same.length && out.length < n; k++) out.push(same[(i + k) % same.length]);
  return out;
}
