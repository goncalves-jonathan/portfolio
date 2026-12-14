#!/usr/bin/env node
// Claude Code PostToolUse hook for Edit and Write.
// Right after the AI writes a file, Node parses its JavaScript (a .js/.mjs file, or the inline
// <script> blocks of an .html page). A broken file is reported with exit code 2 and the line,
// so the AI fixes it before anything else runs, and a page never ships with a syntax error.

import { readFileSync, writeFileSync, mkdtempSync, rmSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join, extname } from 'node:path';

function nodeCheck(code, isModule) {
  const dir = mkdtempSync(join(tmpdir(), 'chk-'));
  const file = join(dir, isModule ? 'part.mjs' : 'part.js');
  try {
    writeFileSync(file, code);
    const r = spawnSync(process.execPath, ['--check', file], { encoding: 'utf8' });
    if (r.status === 0) return null;
    const line = (r.stderr.match(/part\.m?js:(\d+)/) || [])[1];
    const why = (r.stderr.split('\n').find((l) => /Error/.test(l)) || 'syntax error').trim();
    return { line: line ? Number(line) : null, why };
  } finally { rmSync(dir, { recursive: true, force: true }); }
}

export function checkFile(path) {
  const ext = extname(path).toLowerCase();
  const text = readFileSync(path, 'utf8');
  if (ext === '.js' || ext === '.mjs') {
    const e = nodeCheck(text, ext === '.mjs' || /^\s*(import|export)\s/m.test(text));
    return e ? [`${path}:${e.line ?? '?'}: ${e.why}`] : [];
  }
  if (ext === '.html') {
    const errors = [];
    const re = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;
    let m;
    while ((m = re.exec(text))) {
      const attrs = m[1];
      if (/\bsrc\s*=/.test(attrs) || /type\s*=\s*["']?(application\/(ld\+)?json|importmap|text\/template)/i.test(attrs)) continue;
      const startLine = text.slice(0, m.index).split('\n').length;
      const e = nodeCheck(m[2], /type\s*=\s*["']?module/i.test(attrs));
      if (e) errors.push(`${path}:${e.line ? startLine + e.line - 1 : startLine}: ${e.why}`);
    }
    return errors;
  }
  return [];
}

if (process.argv[1]?.replace(/\\/g, '/').endsWith('hooks/check-syntax.mjs')) {
  let call = {};
  try { call = JSON.parse(readFileSync(0, 'utf8') || '{}'); } catch { process.exit(0); }
  const path = call?.tool_input?.file_path;
  if (!path) process.exit(0);
  let errors = [];
  try { errors = checkFile(path); } catch { process.exit(0); }
  if (errors.length) { process.stderr.write('Broken JavaScript, fix it before going on:\n' + errors.join('\n') + '\n'); process.exit(2); }
  process.exit(0);
}
