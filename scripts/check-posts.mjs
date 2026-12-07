// Revisor de artículos: comprueba el estándar de calidad de CLAUDE.md.
// Uso: npm run check                 (todos los artículos)
//      npm run check -- archivo.md   (solo los indicados)
// Sale con código 1 si algún artículo tiene errores.
import { readFileSync, readdirSync } from 'node:fs';
import { join, basename } from 'node:path';

const DIR = 'src/content/posts';
const SECTIONS = ['estudiantes', 'negocios', 'dia-a-dia'];
const MIN_WORDS = 1300, MAX_WORDS = 1800, MAX_DESC = 170;
const REQUIRED = ['Errores comunes', 'Preguntas frecuentes', 'Fuentes'];

const args = process.argv.slice(2);
// Mapa slug -> sección de todos los artículos, para comprobar los enlaces internos.
const ALL = Object.fromEntries(readdirSync(DIR).filter((f) => f.endsWith('.md')).map((f) => {
  const sec = readFileSync(join(DIR, f), 'utf8').match(/^section:\s*['"]?([\w-]+)/m)?.[1];
  return [f.replace(/\.md$/, ''), sec];
}));
const files = args.length ? args : readdirSync(DIR).filter((f) => f.endsWith('.md')).map((f) => join(DIR, f));

function frontmatter(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!m) return { data: null, body: text };
  const data = {};
  for (const line of m[1].split(/\r?\n/)) {
    const kv = line.match(/^(\w+):\s*(.*)$/);
    if (kv) data[kv[1]] = kv[2].trim().replace(/^(['"])(.*)\1$/, '$2');
  }
  return { data, body: text.slice(m[0].length) };
}

let failed = 0;
for (const file of files) {
  const errors = [], notes = [];
  const { data, body } = frontmatter(readFileSync(file, 'utf8'));
  if (!data) errors.push('Falta el bloque de frontmatter (---).');
  else {
    if (!data.title) errors.push('Falta "title".');
    if (!data.description) errors.push('Falta "description".');
    else if ([...data.description].length > MAX_DESC) errors.push(`"description" tiene ${[...data.description].length} caracteres (máx. ${MAX_DESC}).`);
    if (!SECTIONS.includes(data.section)) errors.push(`"section" debe ser ${SECTIONS.join(' | ')}.`);
    if (!data.pubDate || isNaN(new Date(data.pubDate))) errors.push('"pubDate" falta o no es una fecha válida.');
    if (data.draft === undefined) notes.push('Sin "draft": se tratará como borrador (true).');
    else if (data.draft === 'true') notes.push('Borrador (draft: true): no se publica hasta que el dueño lo apruebe.');
  }

  // Palabras del cuerpo, sin bloques de código ni URLs.
  const prose = body.replace(/```[\s\S]*?```/g, ' ').replace(/https?:\/\/\S+/g, ' ');
  const words = prose.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
  if (words < MIN_WORDS || words > MAX_WORDS) errors.push(`${words} palabras (debe estar entre ${MIN_WORDS} y ${MAX_WORDS}).`);

  const h2 = [...body.replace(/```[\s\S]*?```/g, '').matchAll(/^##\s+(.+?)\s*$/gm)].map((m) => m[1]);
  for (const name of REQUIRED) {
    const n = h2.filter((h) => h.toLowerCase() === name.toLowerCase()).length;
    if (n === 0) errors.push(`Falta la sección "## ${name}".`);
    if (n > 1) errors.push(`La sección "## ${name}" aparece ${n} veces.`);
  }

  const fuentes = body.split(/^##\s+Fuentes\s*$/m)[1]?.split(/^##\s/m)[0] ?? '';
  const links = fuentes.match(/https:\/\/[^\s)>\]]+/g) ?? [];
  if (h2.some((h) => h.toLowerCase() === 'fuentes') && links.length === 0) errors.push('La sección "Fuentes" no tiene enlaces https.');
  const http = fuentes.match(/http:\/\/[^\s)>\]]+/g) ?? [];
  if (http.length) notes.push(`${http.length} enlace(s) sin https en Fuentes.`);

  const internalLinks = [...body.matchAll(/\]\(\/(estudiantes|negocios|dia-a-dia)\/([^)\s#?]+)[^)]*\)/g)];
  const internal = internalLinks.length;
  for (const [, sec, slug] of internalLinks) {
    if (slug.endsWith('/')) errors.push(`Enlace interno con barra final: /${sec}/${slug}`);
    else if (!(slug in ALL)) errors.push(`Enlace interno a una guía que no existe: /${sec}/${slug}`);
    else if (ALL[slug] !== sec) errors.push(`Enlace interno con sección equivocada: /${sec}/${slug} (está en /${ALL[slug]}).`);
  }
  if (internal < 2 || internal > 4) notes.push(`Enlaces internos en el texto: ${internal} (lo recomendado son 2-4).`);

  // En mayúsculas a propósito: "todo" y "pendiente" son palabras normales en español.
  const placeholder = body.match(/\b(TODO|PENDIENTE|XXX)\b|lorem ipsum|\[(cita|fuente|enlace)\]/);
  if (placeholder) errors.push(`Texto provisional sin terminar: "${placeholder[0]}".`);

  const name = basename(file);
  if (errors.length) {
    failed++;
    console.log(`✗ ${name} (${words} palabras)`);
    for (const e of errors) console.log(`    error: ${e}`);
  } else {
    console.log(`✓ ${name} (${words} palabras, ${links.length} fuentes)`);
  }
  for (const n of notes) console.log(`    nota: ${n}`);
}

console.log(`\n${files.length - failed} de ${files.length} artículos cumplen el estándar.`);
process.exit(failed ? 1 : 0);
