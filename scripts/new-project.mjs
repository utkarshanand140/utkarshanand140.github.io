// npm run new:project "Project name" [photo]
// Makes src/content/work/<slug>/index.mdx from project-template.mdx. With a photo the project starts out large.
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..'), work = join(root, 'src/content/work');
const stop = (message) => { console.error(`\n${message}\n`); process.exit(1); };
const [title = '', photo, ...extra] = process.argv.slice(2).map((a) => a.trim());
if (!title || extra.length) stop('Use it like this, with quotes around the name:\n  npm run new:project "Project name"\n  npm run new:project "Project name" path/to/photo.jpg');

const slug = title.normalize('NFKD').replace(/[\u0300-\u036f'’]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
if (!slug) stop('The name needs at least one letter or number from A to Z or 0 to 9, for the web address.');
const folder = join(work, slug);
if (existsSync(folder)) stop(`src/content/work/${slug}/ already exists. Nothing was changed.`);

// Photo first: if it can't be read, nothing has been created yet. Re-encoding drops metadata such as GPS.
let cover;
if (photo) {
  const { default: sharp } = await import('sharp');
  const file = resolve(process.env.INIT_CWD ?? '.', photo);
  if (!existsSync(file)) stop(`There is no photo at ${file}. Nothing was created.`);
  try {
    cover = await sharp(file).rotate().resize({ width: 2000, height: 2000, fit: 'inside', withoutEnlargement: true }).jpeg({ quality: 85 }).toBuffer();
  } catch (e) { stop(`This photo can't be read (${e.message}). Try a JPG or PNG. Nothing was created.`); }
}

const others = readdirSync(work, { withFileTypes: true }).filter((d) => d.isDirectory())
  .flatMap((d) => ['index.mdx', 'index.md'].map((f) => join(work, d.name, f))).filter(existsSync).map((f) => readFileSync(f, 'utf8'));
const order = Math.max(0, ...others.map((t) => Number(t.match(/^order:\s*(\d+)/m)?.[1] ?? 0))) + 1;
// Background and text pairs with good contrast. The first one no other project uses is taken.
const colours = [['#0f4c4a', '#e8f3ee'], ['#e6d3b3', '#2a2012'], ['#34465e', '#eef3f9'], ['#a8431f', '#fff3ea'], ['#d5cfe6', '#1d1830'], ['#3c5a2a', '#f1f6e6']];
const [bg, fg] = colours.find(([c]) => !others.some((t) => t.includes(c))) ?? colours[order % colours.length];

const values = {
  title: JSON.stringify(title), year: new Date().getFullYear(), order, bg, fg,
  tier: cover ? 'lead' : 'standard',
  cover: cover ? 'cover: ./cover.jpg\ncoverAlt: "TODO: what the photo shows, for people who can\'t see it"'
    : '# For tier: lead, put a photo in this folder and use these two lines:\n# cover: ./cover.jpg\n# coverAlt: What the photo shows',
};
const text = readFileSync(join(root, 'scripts/project-template.mdx'), 'utf8').replace(/\{\{(\w+)\}\}/g, (_, k) => values[k]);
mkdirSync(folder);
if (cover) writeFileSync(join(folder, 'cover.jpg'), cover);
writeFileSync(join(folder, 'index.mdx'), text);

console.log(`
Made src/content/work/${slug}/index.mdx${cover ? ' and cover.jpg' : ''}

1. Run "npm run dev" and open http://localhost:4321/work/${slug}/
2. Open index.mdx and replace every TODO
3. Delete the "draft: true" line when it is ready to publish
`);
