import { readFileSync, readdirSync, writeFileSync, mkdirSync } from 'node:fs';

// Log secret redactor: replace, in this exact order,
//   (1) API tokens  /(sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g            -> [KEY]
//   (2) emails      /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g -> [EMAIL]
//   (3) cards       /\b(?:\d{4}[- ]?){3}\d{4}\b/g                -> [CARD]
// leaving every other character untouched, byte for byte.
//
// The text is handled as latin1 so each byte maps to exactly one char:
// non-ASCII bytes pass through unchanged and the ASCII-only patterns
// above match exactly as specified. Three native regex replace passes
// keep all scanning in the engine's C++ regex implementation, which is
// the fastest correct option for dense log text.

function redact(buf: Buffer): string {
  return buf
    .toString('latin1')
    .replace(/(sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g, '[KEY]')
    .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '[EMAIL]')
    .replace(/\b(?:\d{4}[- ]?){3}\d{4}\b/g, '[CARD]');
}

// File mode when the harness provides /input/<id>.in; otherwise stdin.
let files = null;
try {
  files = readdirSync('/input').filter((f) => f.endsWith('.in'));
} catch {
  files = null;
}

if (files && files.length > 0) {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
  mkdirSync(outDir, { recursive: true });
  for (const f of files) {
    writeFileSync(outDir + '/' + f.slice(0, -3) + '.out', redact(readFileSync('/input/' + f)), 'latin1');
  }
} else if (process.argv[2]) {
  process.stdout.write(redact(readFileSync(process.argv[2])), 'latin1');
} else {
  process.stdout.write(redact(readFileSync(0)), 'latin1');
}
