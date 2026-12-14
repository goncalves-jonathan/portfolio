// The AI guardrails, run exactly as Claude Code runs them: the tool call as JSON on stdin,
// exit code 2 = refused. Each risky command below is a mistake that really happened once.
const { test } = require('node:test');
const assert = require('node:assert');
const { spawnSync } = require('node:child_process');
const path = require('node:path');

const HOOK = path.join(__dirname, '..', 'ai-kit', 'hooks', 'guardrails.mjs');
const ACCOUNT = 'CLOUDFLARE_ACCOUNT_ID=abc123 ';

function run(command, env = {}) {
  const clean = { ...process.env };
  delete clean.CLOUDFLARE_ACCOUNT_ID;
  const r = spawnSync(process.execPath, [HOOK], {
    input: JSON.stringify({ hook_event_name: 'PreToolUse', tool_name: 'Bash', tool_input: { command } }),
    env: { ...clean, ...env }, encoding: 'utf8',
  });
  return { code: r.status, why: r.stderr };
}

const refused = [
  ['unpinned deploy CLI', ACCOUNT + 'npx wrangler deploy -c wrangler-api.toml', /unpinned/],
  ['no account named', 'npx wrangler@4.119.0 deploy -c wrangler-api.toml', /two accounts/],
  ['deploy without its config', ACCOUNT + 'npx wrangler@4.119.0 deploy', /default service/],
  ['kv on the local copy', ACCOUNT + 'npx wrangler@4.119.0 kv key list --binding DATA', /LOCAL/],
  ['bulk delete', ACCOUNT + 'npx wrangler@4.119.0 kv bulk delete keys.json --remote', /one by one/],
  ['real data behind a test prefix', ACCOUNT + 'npx wrangler@4.119.0 kv key delete test:42 --remote', /real customer/],
  ['sweeping another session\'s work', 'git add -A && git commit -m wip', /your paths/],
  ['force push', 'git push --force origin main', /force push/],
];
for (const [name, cmd, why] of refused) {
  test('refuses: ' + name, () => {
    const r = run(cmd);
    assert.strictEqual(r.code, 2, cmd);
    assert.match(r.why, why);
  });
}

const allowed = [
  ['pinned, named account, named config', ACCOUNT + 'npx wrangler@4.119.0 deploy -c wrangler-api.toml'],
  ['account given by the environment', 'npx wrangler@4.119.0 deploy -c wrangler-api.toml', { CLOUDFLARE_ACCOUNT_ID: 'abc123' }],
  ['remote kv read', ACCOUNT + 'npx wrangler@4.119.0 kv key get zz-1 --remote --binding DATA'],
  ['own test artefact deleted', ACCOUNT + 'npx wrangler@4.119.0 kv key delete zz-1 --remote'],
  ['adding named paths', 'git add index.html tests/guardrails.test.js'],
  ['a commit message that only mentions a risky command', 'git commit -m "explain why git add -A is refused"'],
  ['safe force push', 'git push --force-with-lease origin feature'],
  ['everyday command', 'ls -la && node --test'],
];
for (const [name, cmd, env] of allowed) {
  test('allows: ' + name, () => {
    const r = run(cmd, env);
    assert.strictEqual(r.code, 0, cmd + ' -> ' + r.why);
  });
}

test('a malformed call never blocks the AI', () => {
  const r = spawnSync(process.execPath, [HOOK], { input: 'not json', encoding: 'utf8' });
  assert.strictEqual(r.status, 0);
});
