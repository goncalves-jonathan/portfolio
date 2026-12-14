// The syntax hook, run as Claude Code runs it after an Edit or a Write.
const { test } = require('node:test');
const assert = require('node:assert');
const { spawnSync } = require('node:child_process');
const { mkdtempSync, writeFileSync, rmSync } = require('node:fs');
const { tmpdir } = require('node:os');
const path = require('node:path');

const HOOK = path.join(__dirname, '..', 'ai-kit', 'hooks', 'check-syntax.mjs');

function afterWrite(name, content) {
  const dir = mkdtempSync(path.join(tmpdir(), 'hook-'));
  const file = path.join(dir, name);
  writeFileSync(file, content);
  const r = spawnSync(process.execPath, [HOOK], {
    input: JSON.stringify({ hook_event_name: 'PostToolUse', tool_name: 'Write', tool_input: { file_path: file } }),
    encoding: 'utf8',
  });
  rmSync(dir, { recursive: true, force: true });
  return { code: r.status, why: r.stderr };
}

test('a broken script is reported with its line', () => {
  const r = afterWrite('app.js', 'const a = 1;\nfunction f( {\n');
  assert.strictEqual(r.code, 2);
  assert.match(r.why, /app\.js:\d+/);
});

test('a broken script inside a page is caught, at the right line of the page', () => {
  const page = '<!doctype html>\n<title>t</title>\n<script>\nlet ok = 1;\nif (ok {\n</script>\n';
  const r = afterWrite('page.html', page);
  assert.strictEqual(r.code, 2);
  assert.match(r.why, /page\.html:5:/);
});

test('modules and JSON blocks are read as what they are', () => {
  const page = '<script type="module">import x from "./x.js"; export const y = x;</script>\n'
    + '<script type="application/ld+json">{"@type":"Person"}</script>';
  assert.strictEqual(afterWrite('ok.html', page).code, 0);
});

test('a correct file passes silently', () => {
  assert.strictEqual(afterWrite('ok.js', 'export const sum = (a, b) => a + b;\n').code, 0);
});

test('files that are not code are ignored', () => {
  assert.strictEqual(afterWrite('notes.md', 'function ( broken').code, 0);
});
