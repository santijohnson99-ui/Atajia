// Hook PreToolUse: antes de cualquier "git push" compila la web.
// Si la compilación falla, bloquea la subida (código 2) y enseña el error a Claude.
import { execSync } from 'node:child_process';

let raw = '';
for await (const chunk of process.stdin) raw += chunk;
let cmd = '';
try { cmd = JSON.parse(raw)?.tool_input?.command ?? ''; } catch { process.exit(0); }
if (!/\bgit\b[^\n|;&]*\bpush\b/.test(cmd)) process.exit(0);

const cwd = process.env.CLAUDE_PROJECT_DIR || process.cwd();
try {
  execSync('npm run build', { cwd, stdio: 'pipe', encoding: 'utf8' });
  process.exit(0);
} catch (e) {
  const out = `${e.stdout ?? ''}\n${e.stderr ?? ''}`.trim().split('\n').slice(-30).join('\n');
  process.stderr.write(`Subida bloqueada: "npm run build" ha fallado. Arregla el error antes de hacer push.\n\n${out}\n`);
  process.exit(2);
}
