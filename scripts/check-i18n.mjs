#!/usr/bin/env node
// i18n key check for Offgrid.
// Lists keys referenced via t('...') / i18n.t('...') that are missing from any app language.
//
// Rules:
//  - namespaces = file names in src/i18n/locales/<lang>/*.json; default namespace "common"
//  - "ns:key" selects a namespace explicitly
//  - `const { t } = useTranslation('ns')` / `const { t: tc } = useTranslation()` bind a
//    variable to a namespace; the nearest binding ABOVE the call (same file) wins
//  - function parameters named like a t-function (`t: (k: string ...) => string`) default to common
//  - plural keys: `key` is satisfied by key, key_one, key_other, key_zero, ... (i18next v21+ JSON v4)
//  - template keys (`status.${s}`) are checked as patterns: at least one match per language,
//    and the set of matches must be identical in every language
//  - every language has the keys English has (plural keys in exactly that language's CLDR plural forms)
//  - unused keys are listed for information only (never fail): a key counts as used when a
//    t() call or template matches it, or its text appears as a string literal ('ns:key' or
//    'key') somewhere in src (keys kept in data, e.g. `{ labelKey: 'x.y' }`)
//
// Usage: node check-i18n.mjs [projectRoot]
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(process.argv[2] ?? process.cwd());
const localesDir = path.join(root, 'src/i18n/locales');
// English first: the reference every other language is compared with.
const LANGS = fs.readdirSync(localesDir).filter((d) => fs.statSync(path.join(localesDir, d)).isDirectory()).sort((a, b) => (a === 'en' ? -1 : b === 'en' ? 1 : a.localeCompare(b)));
const DEFAULT_NS = 'common';
const PLURAL_SUFFIXES = ['', '_zero', '_one', '_two', '_few', '_many', '_other'];

function flatten(obj, prefix = '', out = new Set()) {
  for (const [k, v] of Object.entries(obj)) {
    const key = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === 'object') flatten(v, key, out);
    else out.add(key);
  }
  return out;
}

const keys = {}; // lang -> ns -> Set
for (const lang of LANGS) {
  keys[lang] = {};
  for (const f of fs.readdirSync(path.join(localesDir, lang))) {
    if (!f.endsWith('.json')) continue;
    keys[lang][f.replace(/\.json$/, '')] = flatten(JSON.parse(fs.readFileSync(path.join(localesDir, lang, f), 'utf8')));
  }
}
const namespaces = new Set(LANGS.flatMap((l) => Object.keys(keys[l])));

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (/\.(tsx?|jsx?)$/.test(e.name) && !/\.test\./.test(e.name)) out.push(p);
  }
  return out;
}

function has(lang, ns, key) {
  const set = keys[lang][ns];
  if (!set) return false;
  return PLURAL_SUFFIXES.some((s) => set.has(key + s));
}

function matches(lang, ns, re) {
  const set = keys[lang][ns];
  if (!set) return [];
  return [...set].filter((k) => re.test(k)).map((k) => k.replace(/_(zero|one|two|few|many|other)$/, ''));
}

let checked = 0;
const used = new Set(); // "ns:key" of static calls
const usedPatterns = []; // { ns, re } of template calls
let allSource = '';
const missing = [];
const dynamic = [];
const unknownBinding = [];

for (const file of walk(path.join(root, 'src'))) {
  const src = fs.readFileSync(file, 'utf8');
  allSource += src;
  const rel = path.relative(root, file);
  const lines = src.split('\n');
  // Bindings: { name, ns, line }
  const bindings = [];
  const hookRe = /const\s*\{([^}]*)\}\s*=\s*useTranslation\(\s*(?:'([^']*)'|"([^"]*)")?\s*\)/g;
  for (let m; (m = hookRe.exec(src)); ) {
    const line = src.slice(0, m.index).split('\n').length;
    const ns = m[2] ?? m[3] ?? DEFAULT_NS;
    for (const part of m[1].split(',')) {
      const [orig, alias] = part.split(':').map((s) => s.trim());
      if (orig === 't') bindings.push({ name: alias || 't', ns, line });
    }
  }
  // t-typed function params default to common.
  const paramRe = /\b([A-Za-z_$][\w$]*)\s*:\s*\(\s*k\s*:\s*string/g;
  for (let m; (m = paramRe.exec(src)); ) {
    bindings.push({ name: m[1], ns: DEFAULT_NS, line: src.slice(0, m.index).split('\n').length, param: true });
  }
  const names = [...new Set([...bindings.map((b) => b.name), 'i18n.t'])];
  const esc = (s) => s.replace(/[.$]/g, '\\$&');
  const callRe = new RegExp(`(?<![\\w$.])(${names.map(esc).join('|')})\\(\\s*(?:'([^']*)'|"([^"]*)"|\`([^\`]*)\`)`, 'g');
  for (let m; (m = callRe.exec(src)); ) {
    const line = src.slice(0, m.index).split('\n').length;
    const name = m[1];
    let ns = DEFAULT_NS;
    if (name !== 'i18n.t') {
      const b = bindings.filter((x) => x.name === name && x.line <= line).sort((a, c) => c.line - a.line)[0];
      if (!b) {
        unknownBinding.push(`${rel}:${line}  ${name}(…) has no useTranslation binding above it`);
        continue;
      }
      ns = b.ns;
    }
    checked++;
    let raw = m[2] ?? m[3] ?? m[4];
    const isTemplate = m[4] !== undefined;
    let keyNs = ns;
    const colon = raw.indexOf(':');
    if (colon > 0 && namespaces.has(raw.slice(0, colon))) {
      keyNs = raw.slice(0, colon);
      raw = raw.slice(colon + 1);
    }
    if (isTemplate && raw.includes('${')) {
      const re = new RegExp('^' + raw.split(/\$\{[^}]*\}/).map((p) => p.replace(/[.*+?^()|[\]\\{}]/g, '\\$&')).join('[^.]+') + '$');
      usedPatterns.push({ ns: keyNs, re });
      const per = Object.fromEntries(LANGS.map((l) => [l, [...new Set(matches(l, keyNs, re))].sort()]));
      const ref = per[LANGS[0]];
      const notes = LANGS.slice(1).flatMap((l) => {
        const only = per[l].filter((k) => !ref.includes(k));
        const lacks = ref.filter((k) => !per[l].includes(k));
        return [...(only.length ? [`only in ${l}: ${only.join(', ')}`] : []), ...(lacks.length ? [`${l} lacks: ${lacks.join(', ')}`] : [])];
      });
      const empty = LANGS.filter((l) => !per[l].length);
      const problem = empty.length || notes.length;
      dynamic.push(
        `${problem ? '!!' : 'ok'} ${rel}:${line}  ${keyNs}:${raw}  →  ${ref.length} match(es)` +
          (notes.length ? '; ' + notes.join('; ') : '') +
          (empty.length ? '; NO MATCH in ' + empty.join('/') : ''),
      );
      continue;
    }
    used.add(`${keyNs}:${raw}`);
    const absent = LANGS.filter((l) => !has(l, keyNs, raw));
    if (absent.length) missing.push(`${rel}:${line}  ${keyNs}:${raw}  missing in ${absent.join(', ')}`);
  }
}

// Every language against English (whole catalog): same keys, and plural keys in exactly the language's plural forms.
const SUFFIX = /_(zero|one|two|few|many|other)$/;
const asymmetric = [];
for (const ns of namespaces) {
  const en = keys.en[ns] ?? new Set();
  const enPlural = new Set([...en].filter((k) => SUFFIX.test(k)).map((k) => k.replace(SUFFIX, '')));
  const enPlain = new Set([...en].filter((k) => !SUFFIX.test(k)));
  for (const lang of LANGS.slice(1)) {
    const set = keys[lang][ns] ?? new Set();
    const forms = new Intl.PluralRules(lang).resolvedOptions().pluralCategories;
    for (const k of enPlain) if (!set.has(k)) asymmetric.push(`${ns}:${k} missing in ${lang}`);
    for (const b of enPlural) for (const f of forms) if (!set.has(`${b}_${f}`)) asymmetric.push(`${ns}:${b}_${f} missing in ${lang}`);
    for (const k of set) {
      const plural = SUFFIX.test(k) && enPlural.has(k.replace(SUFFIX, ''));
      if (plural ? !forms.includes(k.match(SUFFIX)[1]) : !enPlain.has(k)) asymmetric.push(`${ns}:${k} in ${lang} only`);
    }
  }
}

// Keys nothing seems to use (informational: dynamic lookups the patterns above can't see).
const literals = new Set([...allSource.matchAll(/'([^'\n]+)'|"([^"\n]+)"|`([^`$\n]+)`/g)].map((m) => m[1] ?? m[2] ?? m[3]));
const unused = [];
for (const ns of namespaces) {
  for (const full of keys.en[ns] ?? []) {
    const k = full.replace(/_(zero|one|two|few|many|other)$/, '');
    const hit =
      used.has(`${ns}:${k}`) ||
      usedPatterns.some((p) => p.ns === ns && p.re.test(k)) ||
      literals.has(`${ns}:${k}`) ||
      literals.has(k);
    if (!hit && !unused.includes(`${ns}:${k}`)) unused.push(`${ns}:${k}`);
  }
}

const section = (title, list) => {
  console.log(`\n== ${title} (${list.length})`);
  for (const l of list) console.log('  ' + l);
};
console.log(`checked ${checked} t() calls`);
section("Static keys missing", missing);
section('Dynamic (template) keys', dynamic);
section('Calls with unresolved t binding (check manually)', unknownBinding);
section('Keys that differ from English', asymmetric);
section('Keys no t() call or string literal uses (informational)', unused);
process.exitCode = missing.length || asymmetric.length || dynamic.some((d) => d.startsWith('!!')) ? 1 : 0;
