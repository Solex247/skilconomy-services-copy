// Runs the same checks as .github/workflows/backend-ci.yml, on your machine.
//   npm run ci            everything except the Docker build
//   npm run ci -- --docker   also build the production Docker image
// Needs Docker Desktop running (for the test database) and a .env.test file.
import { spawnSync } from 'node:child_process';

const withDocker = process.argv.includes('--docker');
const results = [];

function run(label, command) {
  console.log(`\n\x1b[36m▶ ${label}\x1b[0m\n  $ ${command}`);
  const started = Date.now();
  const { status } = spawnSync(command, { stdio: 'inherit', shell: true });
  const seconds = ((Date.now() - started) / 1000).toFixed(1);
  results.push({ label, ok: status === 0, seconds });
  if (status !== 0) {
    console.error(`\n\x1b[31m✖ ${label} failed. Fix it before pushing: GitHub would fail here too.\x1b[0m`);
    summary();
    process.exit(1);
  }
}

function summary() {
  console.log('\n──────── summary ────────');
  for (const r of results) console.log(`${r.ok ? '\x1b[32m✔' : '\x1b[31m✖'}\x1b[0m ${r.label} (${r.seconds}s)`);
}

// 1. Files that exist only on your laptop are the most common reason CI fails when local passes.
const untracked = spawnSync('git ls-files --others --exclude-standard -- src test prisma scripts package.json package-lock.json', {
  shell: true, encoding: 'utf8',
}).stdout.trim();
if (untracked) {
  console.error(`\x1b[31m✖ These files are not committed, so GitHub will not have them:\x1b[0m\n${untracked}\n\nRun git add / git commit for them first.`);
  process.exit(1);
}
<<<<<<< HEAD
=======
// 1b. Source files hidden by .gitignore never show up above, yet CI cannot build without them
// (a bare "storage" rule once hid the whole src/storage folder). Generated code is expected to be ignored.
const ignored = spawnSync('git ls-files --others --ignored --exclude-standard -- src test prisma scripts', {
  shell: true, encoding: 'utf8',
}).stdout.split('\n').map((f) => f.trim()).filter((f) => f && !f.startsWith('src/generated/') && !f.endsWith('.log'));
if (ignored.length) {
  console.error(`\x1b[31m✖ These source files are ignored by .gitignore, so GitHub will not have them:\x1b[0m\n${ignored.join('\n')}\n\nFix the .gitignore rule that matches them (see: git check-ignore -v <file>), then git add them.`);
  process.exit(1);
}
>>>>>>> 479ab172eb8bd641e47d9a0d6fd1474df7799dbb
results.push({ label: 'All source files are committed', ok: true, seconds: '0.0' });

run('package-lock.json matches package.json (what npm ci needs)', 'npm ci --dry-run --ignore-scripts');
run('Prisma schema is valid', 'npx prisma validate');
run('Prisma client generates', 'npx prisma generate');
run('TypeScript type check', 'npm run typecheck');
run('Production build compiles', 'npm run build');
run('Unit tests', 'npm test');
run('Test database is up', 'npm run db:test:up');
run('Migrations apply to the test database', 'npm run db:test:migrate');
run('Integration and e2e tests', 'npm run test:e2e');
run('Dependency audit (production, high+)', 'npm audit --omit=dev --audit-level=high');
if (withDocker) run('Docker image builds', 'docker build -t skilconomy-backend:ci .');

summary();
<<<<<<< HEAD
console.log('\n\x1b[32mAll checks passed. Safe to push.\x1b[0m');
=======
console.log('\n\x1b[32mAll checks passed. Safe to push.\x1b[0m');
>>>>>>> 479ab172eb8bd641e47d9a0d6fd1474df7799dbb
