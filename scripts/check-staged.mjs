// Pre-commit guard: blocks large files, credential files and secret-looking content.
import { execFileSync } from 'node:child_process';
import { MAX_FILE_BYTES, findSecrets, isForbiddenName } from './secret-rules.mjs';

const git = (...args) => execFileSync('git', args, { encoding: 'buffer', maxBuffer: 1 << 30 });

const staged = git('diff', '--cached', '--name-only', '--diff-filter=ACMR', '-z')
  .toString('utf8')
  .split('\0')
  .filter(Boolean);

const problems = [];
for (const path of staged) {
  if (isForbiddenName(path)) {
    problems.push(`${path}: this kind of file must not be committed`);
    continue;
  }
  const blob = git('show', `:${path}`);
  if (blob.length > MAX_FILE_BYTES) {
    problems.push(
      `${path}: ${(blob.length / 1024).toFixed(0)} KB exceeds ${MAX_FILE_BYTES / 1024} KB`,
    );
    continue;
  }
  if (blob.includes(0)) continue; // binary file: size check only
  for (const name of findSecrets(blob.toString('utf8'))) {
    problems.push(`${path}: looks like it contains a ${name}`);
  }
}

if (problems.length > 0) {
  console.error(
    'Commit blocked by pre-commit check:\n' + problems.map((p) => `  - ${p}`).join('\n'),
  );
  process.exit(1);
}
