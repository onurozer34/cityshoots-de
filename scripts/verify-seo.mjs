import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('C:/Users/Refika ÖZER/.gemini/antigravity/scratch/cityshoots/dist');

function walk(dir) {
  let results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results = results.concat(walk(full));
    } else if (entry.name.endsWith('.html')) {
      results.push(full);
    }
  }
  return results;
}

const htmlFiles = walk(distDir);
console.log(`Total HTML pages built: ${htmlFiles.length}`);
if (htmlFiles.length === 0) {
  console.error('No HTML files found in dist!');
  process.exit(1);
}

const errors = [];
const warnings = [];
let einzelLinks = 0;
let authLinks = 0;

for (const file of htmlFiles) {
  const rel = path.relative(distDir, file).replace(/\\/g, '/');
  if (rel === '404.html') continue;
  const html = fs.readFileSync(file, 'utf8');

  const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
  const title = titleMatch ? titleMatch[1].trim() : '';
  if (!title) errors.push(`${rel}: missing <title>`);
  else if (title.length < 25 || title.length > 70) {
    warnings.push(`${rel}: title length ${title.length} ("${title}")`);
  }

  const descMatch = html.match(/<meta name="description" content="([^"]*)"/i);
  const desc = descMatch ? descMatch[1].trim() : '';
  if (!desc) errors.push(`${rel}: missing meta description`);
  else if (desc.length < 80 || desc.length > 170) {
    warnings.push(`${rel}: description length ${desc.length}`);
  }

  if (!html.includes('rel="canonical"')) errors.push(`${rel}: missing canonical`);
  for (const lang of ['de', 'en', 'tr', 'ru', 'uk', 'ar', 'x-default']) {
    if (!html.includes(`hreflang="${lang}"`)) errors.push(`${rel}: missing hreflang=${lang}`);
  }

  const h1Count = (html.match(/<h1[\s>]/g) || []).length;
  if (h1Count !== 1) errors.push(`${rel}: expected 1 <h1>, got ${h1Count}`);

  const ldBlocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
  if (ldBlocks.length === 0) errors.push(`${rel}: missing JSON-LD`);
  for (const b of ldBlocks) {
    try { JSON.parse(b[1]); } catch (e) { errors.push(`${rel}: invalid JSON-LD: ${e.message}`); }
  }

  const imgs = [...html.matchAll(/<img\b[^>]*>/gi)].map((m) => m[0]);
  for (const img of imgs) {
    if (!/\balt="[^"]+"/i.test(img)) errors.push(`${rel}: image missing alt: ${img}`);
    if (!/\bwidth="/i.test(img) || !/\bheight="/i.test(img)) errors.push(`${rel}: image missing dimensions: ${img}`);
  }

  if (/[▶⏸⏯■▲▼❚]/.test(html)) errors.push(`${rel}: raw Unicode UI symbol detected`);

  einzelLinks += (html.match(/https:\/\/einzelshooting\.de/g) || []).length;
  authLinks += (html.match(/gesetze-im-internet\.de|dwd\.de|berlin\.de|hamburg\.de|frankfurt\.de|muenchen\.de|koeln\.de|duesseldorf\.de|dpma\.de|wikipedia\.org|w3\.org/g) || []).length;
}

console.log(`Editorial links to einzelshooting.de across entire site: ${einzelLinks}`);
console.log(`Authoritative outbound links across entire site: ${authLinks}`);
if (warnings.length > 0) {
  console.log('Warnings (title/desc bounds):');
  warnings.forEach((w) => console.log('  -', w));
}
if (errors.length > 0) {
  console.error('SEO Audit Errors:');
  errors.forEach((e) => console.error('  -', e));
  process.exit(1);
}
console.log('ALL SEO, SCHEMA, HREFLANG, AND ACCESSIBILITY CHECKS PASSED!');
