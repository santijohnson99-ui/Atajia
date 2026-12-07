// Índice ligero para el buscador (se genera al compilar).
import { getPublished } from '../lib/posts';
import { SECTIONS } from '../consts';

export async function GET() {
  const posts = await getPublished();
  const data = posts.map((p) => ({
    t: p.data.title,
    d: p.data.description,
    s: SECTIONS[p.data.section].short,
    c: p.data.section,
    u: `/${p.data.section}/${p.id}`,
  }));
  return new Response(JSON.stringify(data), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}
