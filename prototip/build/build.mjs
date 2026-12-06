// Builds prototip/index.html from one source of numbers.
//   data/merged-prs-raw.json  <- gh search prs --author RizgarOzan --merged --limit 1000 --json repository,number,title,closedAt,url
//   data/proof.json           <- derived here (counts per repo, totals), committed so anyone can check
//   src/index.html + src/tr.json -> index.html  ({{token}} replaced in both languages)
// Usage: node prototip/build/build.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => readFileSync(join(root, p), 'utf8');
const ASOF = '2026-12-06';
const OWNER = 'RizgarOzan';
// Rızgar's call (konsey RAPOR, Adım 1): snapclaim was a hackathon/team repo. Left out of the
// headline until he decides; the full count is kept in proof.json.
const EXCLUDE = ['Parithosh-Varma/snapclaim'];

const raw = JSON.parse(read('data/merged-prs-raw.json'));
const outside = raw.filter((p) => !p.repository.nameWithOwner.startsWith(OWNER + '/'));
const counted = outside.filter((p) => !EXCLUDE.includes(p.repository.nameWithOwner));
const per = {};
for (const p of counted) (per[p.repository.nameWithOwner] ||= []).push(p);
const repos = Object.entries(per).sort((a, b) => b[1].length - a[1].length);

// Repos shown by name, with one real PR each (numbers checked against raw).
const SHOW = [
  ['embeddings-benchmark/mteb', 'mteb', 5615],
  ['kornia/kornia', 'kornia', 4898],
  ['docling-project/docling', 'docling', 4297],
  ['CoplayDev/unity-mcp', 'unity-mcp', 1418],
  ['HKUDS/LightRAG', 'LightRAG', 3976],
  ['mozilla/ai-dev', 'mozilla/ai-dev', 7024],
  ['mdn/browser-compat-data', 'MDN browser-compat-data', 30513],
  ['huggingface/sentence-transformers', 'sentence-transformers', 4061],
  ['BabylonJS/Babylon.js', 'Babylon.js', 19100],
];
const shown = SHOW.map(([full, label, pr]) => {
  const list = per[full] || [];
  const ex = list.find((p) => p.number === pr);
  if (!ex) throw new Error(`example PR ${full}#${pr} is not in the merged list`);
  return { full, label, count: list.length, example: { number: pr, title: ex.title, url: ex.url },
    search: `https://github.com/${full}/pulls?q=is%3Apr+author%3A${OWNER}+is%3Amerged` };
});

const proof = {
  asof: ASOF,
  source: 'gh search prs --author RizgarOzan --merged --limit 1000',
  all_merged: raw.length,
  outside_merged: outside.length,
  outside_repos: new Set(outside.map((p) => p.repository.nameWithOwner)).size,
  excluded: EXCLUDE.map((r) => ({ repo: r, merged: outside.filter((p) => p.repository.nameWithOwner === r).length })),
  headline_merged: counted.length,
  headline_repos: repos.length,
  per_repo: Object.fromEntries(repos.map(([k, v]) => [k, v.length])),
  shown,
};
writeFileSync(join(root, 'data/proof.json'), JSON.stringify(proof, null, 2) + '\n');

const fmt = (n) => n.toLocaleString('en-US');
const t = {
  asof_en: '6 December 2026',
  excluded: proof.excluded[0].merged,
  unity: per['CoplayDev/unity-mcp'].length,
  kornia: per['kornia/kornia'].length,
  asof_tr: '6 Aralık 2026',
  total: fmt(proof.headline_merged),
  repos: fmt(proof.headline_repos),
  mteb: per['embeddings-benchmark/mteb'].length,
  top3: shown.slice(0, 3).reduce((s, r) => s + r.count, 0),
  shown_sum: shown.reduce((s, r) => s + r.count, 0),
  rest: proof.headline_merged - shown.reduce((s, r) => s + r.count, 0),
  rest_repos: proof.headline_repos - shown.length,
  chip_rest: proof.headline_merged - shown.slice(0, 6).reduce((s, r) => s + r.count, 0),
  chip_rest_repos: proof.headline_repos - 6,
  gh_all: `https://github.com/search?q=author%3A${OWNER}+is%3Apr+is%3Amerged+-user%3A${OWNER}${EXCLUDE.map((r) => '+-repo%3A' + encodeURIComponent(r)).join('')}&type=pullrequests`,
};
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
// first-screen strip: repo + count, each a link to the list on GitHub
t.oss_chips = shown.slice(0, 6).map((r) =>
  `<li><a href="${r.search}"><span class="chip-n">${r.count}</span> <span class="chip-r">${r.label}</span></a></li>`).join('\n          ');
t.oss_rows = shown.map((r) =>
  `<tr><th scope="row">${r.label}</th><td class="n"><a href="${r.search}" aria-label="${r.count} merged in ${r.label}">${r.count}</a></td><td><a href="${r.example.url}">#${r.example.number}</a> <span class="pr-t">${esc(r.example.title)}</span></td></tr>`).join('\n        ');

const fill = (s) => s.replace(/\{\{(\w+)\}\}/g, (m, k) => {
  if (!(k in t)) throw new Error(`unknown token ${m}`);
  return String(t[k]);
});
const tr = JSON.parse(read('src/tr.json'));
for (const k of Object.keys(tr)) tr[k] = fill(tr[k]);
const html = fill(read('src/index.html'))
  .replace('/*TR*/{}', () => JSON.stringify(tr).replace(/</g, '\\u003c'));
const left = html.match(/\{\{\w+\}\}/);
if (left) throw new Error('unfilled ' + left[0]);
writeFileSync(join(root, 'index.html'), html);

// every data-i18n key needs a Turkish string, and the reverse
const keys = [...html.matchAll(/data-i18n(?:-[a-z]+)?="([^"]+)"/g)].map((m) => m[1]);
const missing = keys.filter((k) => !(k in tr));
const unused = Object.keys(tr).filter((k) => !keys.includes(k));
if (missing.length) throw new Error('no Turkish for: ' + missing.join(', '));
if (unused.length) console.warn('Turkish strings not used:', unused.join(', '));
console.log(`index.html written. headline ${t.total} PRs / ${t.repos} repos (all outside: ${proof.outside_merged} / ${proof.outside_repos}); ${keys.length} translated nodes`);
