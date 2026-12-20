// Regression: new Hangar 101 icon applied site-wide, and the Apple
// touch icon stays public (middleware must not treat /apple-icon.png
// as the private /app area).
import { readFileSync, existsSync } from 'node:fs';
import assert from 'node:assert';

const pngSize = (path) => {
  const b = readFileSync(path);
  assert.equal(b.subarray(1, 4).toString(), 'PNG', `${path} is PNG`);
  return [b.readUInt32BE(16), b.readUInt32BE(20)];
};

for (const [path, size] of [
  ['public/logo.png', 512],
  ['public/favicon.png', 512],
  ['public/icon-512.png', 512],
  ['public/icon-maskable-512.png', 512],
  ['public/icon-192.png', 192],
  ['public/apple-icon.png', 180],
  ['src/app/icon.png', 512],
  ['src/app/apple-icon.png', 180],
]) {
  assert.ok(existsSync(path), `${path} exists`);
  assert.deepEqual(pngSize(path), [size, size], `${path} is ${size}x${size}`);
}
assert.ok(existsSync('public/favicon.ico'), 'favicon.ico exists');

const middleware = readFileSync('src/middleware.ts', 'utf8');
assert.ok(!middleware.includes("pathname.startsWith('/app')"), 'no bare /app prefix match');
assert.ok(middleware.includes("pathname.startsWith('/app/')"), 'segment match for /app/');

console.log('icon assets ok');
