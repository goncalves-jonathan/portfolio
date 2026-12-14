#!/usr/bin/env node
// Claude Code PreToolUse hook for the Bash tool.
// Claude Code sends the tool call as JSON on stdin; exit code 2 refuses the command and the
// reason on stderr goes back to the AI, which then corrects itself. A refusal is a rule
// speaking, not a bug to work around.
//
// Sanitized version of the guardrails I run at work: every rule below exists because the
// mistake actually happened once (a deploy to the wrong service, a cron installed by accident,
// a commit that swept up another session's work...). Company names and IDs are removed.

import { readFileSync } from 'node:fs';

const RULES = {
  pinnedCli: { tool: 'wrangler', version: '4.119.0' },      // never run an unpinned deploy CLI
  accountVar: 'CLOUDFLARE_ACCOUNT_ID',                     // two cloud accounts: always say which one
  protectedPrefixes: ['test:'],                            // looks like test data, holds real customer requests
};

// Blank out quoted text so a commit message that *mentions* a command is not refused.
function withoutQuotes(cmd) {
  return cmd.replace(/"(?:[^"\\]|\\.)*"|'[^']*'/g, (m) => m[0] + ' '.repeat(Math.max(0, m.length - 2)) + m[0]);
}

export function check(command, env = {}) {
  const raw = String(command || '');
  const cmd = withoutQuotes(raw);
  const { tool, version } = RULES.pinnedCli;

  if (new RegExp(`\\bnpx\\s+${tool}(?!@)\\b`).test(cmd))
    return `unpinned ${tool}: write \`npx ${tool}@${version}\` so every deploy uses the version that was tested.`;

  const usesCli = new RegExp(`\\b${tool}(@[\\d.]+)?\\s`).test(cmd);
  if (usesCli && /\b(deploy|kv|r2|d1|secret|pages)\b/.test(cmd)) {
    const inline = new RegExp(`\\b${RULES.accountVar}=\\w+`).test(raw);
    if (!inline && !env[RULES.accountVar])
      return `${RULES.accountVar} missing: there are two accounts, and without it the command goes to the wrong one.`;
  }

  if (usesCli && /\bdeploy\b/.test(cmd) && !/\bpages\s+deploy\b/.test(cmd) && !/(\s-c\s|\s--config[\s=])/.test(cmd + ' '))
    return '`deploy` without `-c <config>` deploys the default service, not the one you think: name the config file.';

  if (usesCli && /\bkv\s+(key|bulk)\b/.test(cmd) && !/--remote\b/.test(cmd))
    return '`kv` without `--remote` works on a LOCAL copy: it reports success and changes nothing in production.';

  if (/\bkv\s+bulk\s+delete\b/.test(cmd))
    return 'bulk delete refused: read each key, then delete them one by one.';

  for (const p of RULES.protectedPrefixes) {
    const m = raw.match(/\bkv\s+key\s+delete\s+["']?([^\s"']+)/);
    if (m && m[1].startsWith(p))
      return `refusing to delete \`${m[1]}\`: the \`${p}\` prefix holds real customer requests, not test data.`;
  }

  if (/\bgit\s+add\s+(-A\b|--all\b|\.(\s|$))/.test(cmd))
    return 'several sessions share this folder: `git add <your paths>` only, never everything.';

  if (/\bgit\s+push\b[^|;&]*(--force\b|\s-f\b)/.test(cmd) && !/--force-with-lease\b/.test(cmd))
    return 'force push refused: it can erase a teammate\'s commits. Use `--force-with-lease` after checking `git log`.';

  return null;
}

// Run as a hook: read the call, refuse with exit code 2 when a rule matches.
if (process.argv[1]?.replace(/\\/g, '/').endsWith('hooks/guardrails.mjs')) {
  let call = {};
  try { call = JSON.parse(readFileSync(0, 'utf8') || '{}'); } catch { process.exit(0); }
  const reason = check(call?.tool_input?.command, process.env);
  if (reason) { process.stderr.write('Refused by guardrails: ' + reason + '\n'); process.exit(2); }
  process.exit(0);
}
