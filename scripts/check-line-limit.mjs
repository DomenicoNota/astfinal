// Fails if any hand-written source file is longer than the line limit.
// Usage: node scripts/check-line-limit.mjs
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { extname, join, relative } from 'node:path';

const MAX_LINES = 70;
const ROOT = process.cwd();
const CHECKED_FOLDERS = ['src', 'scripts'];
const CHECKED_ROOT_FILES = ['vite.config.ts', 'index.html'];
const CHECKED_EXTENSIONS = new Set(['.ts', '.tsx', '.css', '.js', '.mjs', '.html']);
// Static assets such as illustrations are exempt.
const IGNORED_FOLDERS = new Set(['node_modules', 'dist', 'assets']);

function collectFiles(folder) {
  return readdirSync(folder).flatMap((name) => {
    const path = join(folder, name);
    if (statSync(path).isDirectory()) {
      return IGNORED_FOLDERS.has(name) ? [] : collectFiles(path);
    }
    return CHECKED_EXTENSIONS.has(extname(name)) ? [path] : [];
  });
}

function countLines(path) {
  const text = readFileSync(path, 'utf8').replace(/\n$/, '');
  return text === '' ? 0 : text.split('\n').length;
}

const files = [
  ...CHECKED_FOLDERS.flatMap((folder) => collectFiles(join(ROOT, folder))),
  ...CHECKED_ROOT_FILES.map((name) => join(ROOT, name)),
];
const results = files.map((path) => ({ path: relative(ROOT, path), lines: countLines(path) }));
const tooLong = results.filter((result) => result.lines > MAX_LINES);

if (tooLong.length > 0) {
  console.error(`These files exceed ${MAX_LINES} lines:`);
  tooLong.forEach(({ path, lines }) => console.error(`  ${path}: ${lines} lines`));
  process.exit(1);
}

const longest = Math.max(...results.map((result) => result.lines));
console.log(`✓ ${results.length} files checked. All within ${MAX_LINES} lines (longest: ${longest}).`);
