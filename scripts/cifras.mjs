// Actualiza las cifras desde la PC cuando GitHub Actions no está disponible.
// Hace lo mismo que .github/workflows/profile.yml, con la sesión de `gh`.
//   npm run cifras
import { execFileSync } from 'node:child_process';
import { ROOT } from './lib/kit.mjs';

const PATHS = ['assets/generated', 'data'];
const out = (cmd, args) => execFileSync(cmd, args, { cwd: ROOT, encoding: 'utf8' }).trim();
const run = (cmd, args, env) => execFileSync(cmd, args, { cwd: ROOT, stdio: 'inherit', env: { ...process.env, ...env } });

if (out('git', ['status', '--porcelain'])) throw new Error('Hay cambios sin commit: guárdalos antes de actualizar las cifras.');
if (out('git', ['branch', '--show-current']) !== 'main') throw new Error('Cambia a la rama main antes de actualizar las cifras.');

run('git', ['pull', '--rebase', '--quiet']);
run(process.execPath, ['scripts/build.mjs'], { GH_TOKEN: out('gh', ['auth', 'token']) });

if (out('git', ['status', '--porcelain', '--', ...PATHS])) {
  run('git', ['add', '--', ...PATHS]);
  run('git', ['commit', '--quiet', '-m', 'chore: actualiza las cifras del perfil']);
  run('git', ['push', '--quiet']);
  console.log('✓ cifras publicadas');
} else console.log('· sin cambios');
